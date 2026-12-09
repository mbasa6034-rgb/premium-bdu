import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

export const env = (k: string) => Deno.env.get(k) ?? "";
export const sb = createClient(env("SUPABASE_URL"), env("SB_SECRET") || env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });

export class HttpErr extends Error { constructor(public status: number, public code: string) { super(code); } }
export const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, GET, OPTIONS" };
export const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
export function serve(fn: (req: Request) => Promise<Response>) {
  Deno.serve(async (req) => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
    try { return await fn(req); } catch (e) {
      if (e instanceof HttpErr) return json({ error: e.code }, e.status);
      console.error(e); return json({ error: "server" }, 500);
    }
  });
}

export async function all(q: any, step = 1000, max = 200000) {
  const out: any[] = [];
  for (let f = 0; f < max; f += step) {
    const { data, error } = await q.range(f, f + step - 1);
    if (error) throw new Error(error.message);
    out.push(...(data || []));
    if (!data || data.length < step) break;
  }
  return out;
}

export async function rpc(n: string, a: Record<string, unknown> = {}) {
  const r = await sb.rpc(n, a);
  if (r.error) throw new Error(`${n}: ${r.error.message}`);
  return r.data;
}
export const RPC = {
  quote: (ids: number[]) => rpc("quote_price", { p_course_ids: ids }),
  decide: (id: string, ok: boolean) => rpc("decide_payment", { p_payment_id: id, p_approve: ok }),
  revoke: (phone: string) => rpc("revoke_device", { p_phone: phone }),
  premium: (phone: string, on: boolean) => rpc("set_premium", { p_phone: phone, p_premium: on }),
};

export async function who(req: Request) {
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer /i, "");
  if (!tok) return null;
  const { data } = await sb.auth.getUser(tok);
  const u = data?.user; if (!u) return null;
  const { data: p } = await sb.from("profiles").select("*").eq("id", u.id).maybeSingle();
  return { u, p: p || {} as Record<string, any> };
}
export async function needAdmin(req: Request) {
  const w = await who(req);
  if (!w) throw new HttpErr(401, "auth");
  if (!w.p.is_admin) throw new HttpErr(403, "forbidden");
  return w;
}

export const ip = (req: Request) => ((req.headers.get("x-forwarded-for") || "").split(",").pop() || "x").trim();

export async function limit(key: string, max: number, secs: number) {
  const r = await sb.rpc("rate_hit", { p_key: key, p_max: max, p_secs: secs });
  if (r.error) throw new Error("rate: " + r.error.message);
  if (!r.data) throw new HttpErr(429, "rate");
}

export const esc = (s: unknown) => String(s ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]!));
const TG = () => `https://api.telegram.org/bot${env("TELEGRAM_BOT_TOKEN")}`;
export const ADMIN_CHAT = () => env("TELEGRAM_ADMIN_ID");
export async function tg(method: string, body: Record<string, unknown>) {
  const r = await fetch(`${TG()}/${method}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return r.json().catch(() => ({}));
}
export const say = (text: string, extra: Record<string, unknown> = {}) => tg("sendMessage", { chat_id: ADMIN_CHAT(), text, parse_mode: "HTML", disable_web_page_preview: true, ...extra });
export async function sendPhotoBytes(bytes: Uint8Array, mime: string, caption: string, markup?: unknown) {
  const f = new FormData();
  f.set("chat_id", ADMIN_CHAT()); f.set("caption", caption); f.set("parse_mode", "HTML");
  if (markup) f.set("reply_markup", JSON.stringify(markup));
  f.set("photo", new Blob([bytes], { type: mime }), "receipt.jpg");
  const r = await fetch(`${TG()}/sendPhoto`, { method: "POST", body: f });
  return r.json().catch(() => ({}));
}
export async function tgDownload(fileId: string) {
  const f = await tg("getFile", { file_id: fileId });
  const path = f?.result?.file_path; if (!path) throw new Error("telegram getFile failed");
  const r = await fetch(`https://api.telegram.org/file/bot${env("TELEGRAM_BOT_TOKEN")}/${path}`);
  return { bytes: new Uint8Array(await r.arrayBuffer()), name: path.split("/").pop() as string, mime: r.headers.get("content-type") || "application/octet-stream" };
}
export async function setting(k: string) { const { data } = await sb.from("settings").select("value").eq("key", k).maybeSingle(); return data?.value as string | undefined; }
export async function setSetting(k: string, v: string) { await sb.from("settings").upsert({ key: k, value: v }, { onConflict: "key" }); }

let cached: { t: string; exp: number } | null = null;
const b64u = (b: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
async function fcmToken(sa: any) {
  if (cached && cached.exp > Date.now() + 60000) return cached.t;
  const now = Math.floor(Date.now() / 1000);
  const head = b64u(new TextEncoder().encode(JSON.stringify({ alg: "RS256", typ: "JWT" })));
  const claim = b64u(new TextEncoder().encode(JSON.stringify({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/firebase.messaging", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 })));
  const der = Uint8Array.from(atob(sa.private_key.replace(/-----[A-Z ]+-----/g, "").replace(/\s+/g, "")), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(`${head}.${claim}`));
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${head}.${claim}.${b64u(sig)}` }) });
  const j = await r.json(); if (!j.access_token) throw new Error("fcm auth failed");
  cached = { t: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000 };
  return cached.t;
}
export type Msg = { en: { title: string; body: string }; am?: { title: string; body: string } };
export const pushDiag: { why: string[]; tokens: number } = { why: [], tokens: 0 };
export async function pushTo(userIds: string[], m: Msg) {
  pushDiag.why = []; pushDiag.tokens = 0;
  const raw = env("FCM_SERVICE_ACCOUNT");
  if (!raw) { pushDiag.why.push("FCM_SERVICE_ACCOUNT secret missing"); return 0; }
  if (!userIds.length) { pushDiag.why.push("audience matched 0 users"); return 0; }
  let sa: any, tok: string;
  try { sa = JSON.parse(raw); } catch { pushDiag.why.push("FCM_SERVICE_ACCOUNT is not valid JSON"); return 0; }
  try { tok = await fcmToken(sa); } catch (e) { pushDiag.why.push("Google auth failed: " + String((e as Error).message || e)); return 0; }
  let sent = 0;
  for (let i = 0; i < userIds.length; i += 200) {
    const data = await all(sb.from("device_tokens").select("token,language").in("user_id", userIds.slice(i, i + 200)));
    pushDiag.tokens += data.length;
    for (let j = 0; j < data.length; j += 40) {
      await Promise.all(data.slice(j, j + 40).map(async (d: any) => {
        const t = d.language === "am" && m.am ? m.am : m.en;
        const r = await fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, { method: "POST", headers: { Authorization: `Bearer ${tok}`, "Content-Type": "application/json" }, body: JSON.stringify({ message: { token: d.token, notification: { title: t.title, body: t.body.slice(0, 200) }, data: { open: "notices" }, android: { priority: "HIGH" } } }) });
        if (r.ok) { sent++; return; }
        const txt = (await r.text().catch(() => "")).slice(0, 200);
        console.error("FCM send failed", r.status, txt);
        if (pushDiag.why.length < 3) pushDiag.why.push(`FCM ${r.status}: ${txt}`);
        if (r.status === 404 || /UNREGISTERED|registration-token-not-registered/.test(txt)) await sb.from("device_tokens").delete().eq("token", d.token);
      }));
    }
  }
  if (!pushDiag.tokens) pushDiag.why.push("no rows in device_tokens for these users (app never registered)");
  return sent;
}

export type Audience = { premium?: "all" | "premium" | "free"; fields?: string[]; campuses?: string[]; phones?: string[] };
export async function audienceUsers(a: Audience) {
  let q = sb.from("profiles").select("id,phone,is_premium");
  if (a.fields?.length) q = q.in("field_of_study", a.fields);
  if (a.campuses?.length) q = q.in("campus", a.campuses);
  if (a.phones?.length) q = q.in("phone", a.phones);
  let us: any[] = await all(q);
  if (a.premium && a.premium !== "all") {
    const paid = new Set((await all(sb.from("purchases").select("user_id"))).map((x: any) => x.user_id));
    us = us.filter((u: any) => (u.is_premium || paid.has(u.id)) === (a.premium === "premium"));
  }
  return us.map((u: any) => u.id as string);
}
export type Ann = { title: string; title_am?: string | null; body?: string; body_am?: string | null; media_url?: string | null; media_kind?: string | null; pinned?: boolean; audience?: Audience; created_by?: string | null };
export async function publish(a: Ann) {
  const aud = a.audience || { premium: "all" };
  const { error } = await sb.from("announcements").insert({ title: a.title, title_am: a.title_am || null, body: a.body || "", body_am: a.body_am || null, media_url: a.media_url || null, media_kind: a.media_kind || null, pinned: !!a.pinned, audience: aud, created_by: a.created_by || null });
  if (error) throw new Error("announcement: " + error.message);
  const ids = await audienceUsers(aud);
  const pushed = await pushTo(ids, { en: { title: a.title, body: a.body || "" }, am: a.title_am || a.body_am ? { title: a.title_am || a.title, body: a.body_am || a.body || "" } : undefined });
  return { recipients: ids.length, pushed, tokens: pushDiag.tokens, why: pushDiag.why };
}
export async function notifyPayment(paymentId: string) {
  const { data: p } = await sb.from("payments").select("user_id,status,total").eq("id", paymentId).maybeSingle();
  if (!p || p.status === "pending") return 0;
  const ok = p.status === "approved";
  return pushTo([p.user_id], ok
    ? { en: { title: "Payment approved", body: "Your subjects are now unlocked." }, am: { title: "ክፍያዎ ጸድቋል", body: "ትምህርቶችዎ ተከፍተዋል።" } }
    : { en: { title: "Payment declined", body: "Please check your receipt and try again." }, am: { title: "ክፍያዎ ውድቅ ተደርጓል", body: "ደረሰኝዎን አረጋግጠው እንደገና ይሞክሩ።" } });
}
export async function logEvent(type: string, userId: string | null, data: unknown = {}) { await sb.from("events").insert({ type, user_id: userId, data }); }
export async function sha256hex(s: string) { return [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, "0")).join(""); }

export async function createReset(phone: string) {
  const { data: p } = await sb.from("profiles").select("id").eq("phone", phone).maybeSingle();
  if (!p) throw new HttpErr(404, "no_account");
  const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 100000000).padStart(8, "0");
  await sb.from("password_resets").delete().eq("user_id", p.id);
  const { error } = await sb.from("password_resets").insert({ user_id: p.id, code_hash: await sha256hex(code + ":" + p.id), expires_at: new Date(Date.now() + 86400000).toISOString() });
  if (error) throw new Error(error.message);
  await logEvent("password_reset", p.id, { step: "code_created" });
  return code;
}
