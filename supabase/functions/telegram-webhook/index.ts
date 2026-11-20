import { sb, env, serve, json, say, tg, esc, RPC, setting, setSetting, publish, audienceUsers, notifyPayment, createReset, tgDownload, type Audience } from "../_shared/lib.ts";

const ADMIN = () => env("TELEGRAM_ADMIN_ID");
const normPhone = (s: string) => { let p = s.replace(/[\s-]/g, ""); if (p.startsWith("+251")) p = "0" + p.slice(4); else if (p.startsWith("251")) p = "0" + p.slice(3); return p; };
const okPhone = (p: string) => /^0[79]\d{8}$/.test(p);
const profileByPhone = async (p: string) => (await sb.from("profiles").select("*").eq("phone", p).maybeSingle()).data as Record<string, any> | null;
const getState = async () => { try { return JSON.parse((await setting("tg_state")) || "null"); } catch { return null; } };
const setState = (s: unknown) => setSetting("tg_state", JSON.stringify(s));

const HELP = `<b>Commands</b>
revoke device id 09XXXXXXXX
grant premium 09XXXXXXXX
remove premium 09XXXXXXXX
reset password 09XXXXXXXX
user 09XXXXXXXX
list pending
add discount 3 10  (3+ subjects = 10%)
remove discount 3
list discounts
set price &lt;subject&gt; &lt;amount&gt;
set version 12 required
mute logins / unmute logins / digest logins
send announcement
cancel`;

async function guardPhone(raw: string) {
  const p = normPhone(raw);
  if (!okPhone(p)) { await say("That is not a valid phone number."); return null; }
  const u = await profileByPhone(p);
  if (!u) { await say("No account with that phone number."); return null; }
  return u;
}

function parseAud(t: string): Audience {
  const a: Audience = { premium: "all" };
  for (const part of t.split(/[|\n]/)) {
    const m = part.match(/^\s*(\w+)\s*=\s*(.+?)\s*$/); if (!m) continue;
    const k = m[1].toLowerCase(), v = m[2], list = v.split(",").map((x) => x.trim()).filter(Boolean);
    if (k.startsWith("field")) a.fields = list; else if (k.startsWith("campus")) a.campuses = list;
    else if (k.startsWith("phone")) a.phones = list.map(normPhone);
    else if (k === "premium" || k === "plan") { const x = v.toLowerCase(); a.premium = x.startsWith("prem") ? "premium" : x.startsWith("free") ? "free" : "all"; }
  }
  return a;
}
const audText = (a: Audience) => [`plan: ${a.premium || "all"}`, a.fields?.length ? `fields: ${a.fields.join(", ")}` : "", a.campuses?.length ? `campuses: ${a.campuses.join(", ")}` : "", a.phones?.length ? `phones: ${a.phones.length}` : ""].filter(Boolean).join(" · ");

async function draftFrom(m: any) {
  const text = (m.text || m.caption || "").trim();
  const d: any = { media_url: null, media_kind: null };
  const f = m.photo ? { id: m.photo[m.photo.length - 1].file_id, kind: "image", ext: "jpg" }
    : m.voice ? { id: m.voice.file_id, kind: "audio", ext: "ogg" }
    : m.audio ? { id: m.audio.file_id, kind: "audio", ext: "mp3" }
    : m.document ? { id: m.document.file_id, kind: "file", ext: (m.document.file_name || "bin").split(".").pop() } : null;
  if (f) {
    const dl = await tgDownload(f.id);
    const path = `announce/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${String(f.ext).toLowerCase().replace(/[^a-z0-9]/g, "")}`;
    const up = await sb.storage.from("content-media").upload(path, dl.bytes, { contentType: dl.mime, upsert: true });
    if (up.error) throw new Error("media upload: " + up.error.message);
    d.media_url = `${env("SUPABASE_URL")}/storage/v1/object/public/content-media/${path}`; d.media_kind = f.kind;
  }
  if (!text && !d.media_url) return null;
  const part = (s: string) => { const l = s.trim().split("\n"); return { title: (l[0] || "Announcement").slice(0, 100), body: l.slice(1).join("\n").trim() }; };
  const parts = text.split(/\n-{3,}\n/); const en = part(parts[0] || "Announcement");
  d.title = en.title; d.body = en.body;
  if (parts[1]) { const am = part(parts[1]); d.title_am = am.title; d.body_am = am.body; }
  return d;
}
async function preview(draft: any) {
  const n = (await audienceUsers(draft.audience)).length;
  const txt = `<b>Preview</b>\n\n<b>${esc(draft.title)}</b>\n${esc(draft.body)}${draft.title_am ? `\n\n<b>${esc(draft.title_am)}</b>\n${esc(draft.body_am)}` : ""}${draft.media_url ? `\n\nAttachment: ${draft.media_kind}` : ""}\n\nAudience: ${esc(audText(draft.audience))}\nRecipients: <b>${n}</b>`;
  await say(txt, { reply_markup: { inline_keyboard: [[{ text: "✅ Publish", callback_data: "pub" }, { text: "Cancel", callback_data: "cn" }]] } });
}

async function pending() {
  const { data } = await sb.from("payments").select("*").eq("status", "pending").order("created_at").limit(20);
  if (!data?.length) return say("No pending payments.");
  for (const p of data) {
    const { data: s } = await sb.storage.from("receipts").createSignedUrl(p.receipt_path, 600);
    const { data: cs } = await sb.from("courses").select("title").in("id", p.course_ids || []);
    const cap = `<b>Payment #${p.id}</b>\n${esc(p.full_name)} · ${esc(p.phone)}\n${esc(p.campus)} · ${esc(p.field_of_study)}\n${esc((cs || []).map((c: any) => c.title).join(", "))}\nDiscount ${p.discount_pct}% · <b>${p.total} ETB</b>`;
    const kb = { inline_keyboard: [[{ text: "✅ Approve", callback_data: `ap:${p.id}` }, { text: "❌ Decline", callback_data: `dc:${p.id}` }]] };
    if (s?.signedUrl) await tg("sendPhoto", { chat_id: ADMIN(), photo: s.signedUrl, caption: cap, parse_mode: "HTML", reply_markup: kb }); else await say(cap, { reply_markup: kb });
  }
}

async function userCard(u: Record<string, any>) {
  const { data: pu } = await sb.from("purchases").select("course_id").eq("user_id", u.id);
  const { data: cs } = pu?.length ? await sb.from("courses").select("title").in("id", pu.map((x: any) => x.course_id)) : { data: [] as any[] };
  await say(`<b>${esc(u.full_name || "—")}</b> · ${esc(u.phone)}\n${esc(u.campus || "")} · ${esc(u.field_of_study || "")}\nPlan: ${u.is_admin ? "admin" : u.is_premium ? "premium" : "free"}\nSubjects: ${esc((cs || []).map((c: any) => c.title).join(", ") || "none")}\nDevice: ${u.device_id ? "locked" : "not locked"}\nApp: ${esc(u.app_version || "—")}\nLast seen: ${esc(u.last_seen || "—")}`);
}

async function command(text: string) {
  let t = text.replace(/^\/(\w+)@\w+/, "/$1").replace(/^\//, "").replace(/^revoke_device_id/i, "revoke device id").replace(/\s+/g, " ").trim();
  const lc = t.toLowerCase(); let m: RegExpMatchArray | null;
  if (lc === "start" || lc === "help") return say(HELP);
  if (lc === "cancel") { await setState(null); return say("Cancelled."); }
  if ((m = t.match(/^revoke device id (\S+)$/i))) {
    const u = await guardPhone(m[1]); if (!u) return;
    if (!u.device_id) return say(`No device was locked for <b>${esc(u.full_name)}</b>.`);
    await RPC.revoke(u.phone); return say(`✅ Device lock cleared for <b>${esc(u.full_name)}</b> (${esc(u.phone)}). Name, password, payments and premium are unchanged. Their next login on any phone binds that phone.`);
  }
  if ((m = t.match(/^(grant|remove) premium (\S+)$/i))) {
    const u = await guardPhone(m[2]); if (!u) return; const on = m[1].toLowerCase() === "grant";
    await RPC.premium(u.phone, on); return say(`${on ? "✅ Premium granted to" : "Premium removed from"} <b>${esc(u.full_name)}</b>.`);
  }
  if ((m = t.match(/^reset password (\S+)$/i))) {
    const u = await guardPhone(m[1]); if (!u) return; const code = await createReset(u.phone);
    return say(`Reset code for <b>${esc(u.full_name)}</b>: <code>${code}</code>\nTell it to the student by phone. It works once for 24 hours. This is a code, not their password.`);
  }
  if ((m = t.match(/^user (\S+)$/i))) { const u = await guardPhone(m[1]); if (u) await userCard(u); return; }
  if (lc === "list pending") return pending();
  if ((m = t.match(/^add discount (\d+) (\d+(?:\.\d+)?)$/i))) { await sb.from("discount_tiers").upsert({ min_subjects: +m[1], percent: +m[2] }, { onConflict: "min_subjects" }); return say(`✅ ${m[1]}+ subjects → ${m[2]}% off.`); }
  if ((m = t.match(/^remove discount (\d+)$/i))) { await sb.from("discount_tiers").delete().eq("min_subjects", +m[1]); return say(`Removed the tier for ${m[1]} subjects.`); }
  if (lc === "list discounts") { const { data } = await sb.from("discount_tiers").select("*").order("min_subjects"); return say(data?.length ? data.map((d: any) => `${d.min_subjects}+ subjects → ${d.percent}%`).join("\n") : "No discount tiers."); }
  if ((m = t.match(/^set price (.+) (\d+(?:\.\d+)?)$/i))) {
    const { data } = await sb.from("courses").select("id,title,slug").or(`title.ilike.%${m[1].replace(/[,()]/g, " ")}%,slug.eq.${m[1].replace(/[,()]/g, " ")}`);
    if (!data?.length) return say("No subject matches that name.");
    if (data.length > 1) return say("More than one subject matches:\n" + data.map((c: any) => esc(c.title)).join("\n") + "\nUse a more exact name.");
    await sb.from("courses").update({ price: +m[2], edited_in_app: true }).eq("id", data[0].id); return say(`✅ ${esc(data[0].title)} now costs ${m[2]} ETB.`);
  }
  if ((m = t.match(/^set version (\d+)(?: required)?$/i))) { await sb.from("app_config").upsert({ id: 1, min_build: +m[1] }, { onConflict: "id" }); return say(`✅ Build ${m[1]} or newer is now required. Older apps are blocked until they update.`); }
  if ((m = t.match(/^(mute|unmute|digest) logins$/i))) { const v = ({ mute: "mute", unmute: "off", digest: "digest" } as any)[m[1].toLowerCase()]; await setSetting("tg_mute_auth", v); return say(v === "off" ? "Login and logout alerts are on." : v === "mute" ? "Login and logout alerts are muted." : "Login and logout alerts are replaced by a daily digest."); }
  if (lc === "send announcement") { await setState({ step: "content" }); return say("Send the announcement now.\nText, photo with caption, voice, audio or file.\nTip: first line = title. Put --- on its own line, then the Amharic version.\nSend <b>cancel</b> to stop."); }
  return say("I did not understand that. Send <b>help</b>.");
}

async function onMessage(m: any) {
  const st = await getState(), text = (m.text || "").trim();
  if (st && /^\/?cancel$/i.test(text)) { await setState(null); return say("Cancelled."); }
  if (st?.step === "content" && !(m.text && /^\/\w+/.test(text))) {
    const d = await draftFrom(m); if (!d) return say("I need some text or a file.");
    await setState({ step: "audience", draft: d });
    return say("Who should get it?\nTap a button, or type filters like:\n<code>field=Nursing, Law | campus=Peda | premium=free | phones=0911111111,0922222222</code>", { reply_markup: { inline_keyboard: [[{ text: "Everyone", callback_data: "au:all" }, { text: "Premium", callback_data: "au:premium" }, { text: "Free", callback_data: "au:free" }]] } });
  }
  if (st?.step === "audience" && m.text) {
    st.draft.audience = parseAud(text); await setState({ step: "confirm", draft: st.draft }); return preview(st.draft);
  }
  if (!text) return;
  return command(text);
}

async function onCallback(q: any) {
  const data: string = q.data || "";
  const done = (t?: string) => tg("answerCallbackQuery", { callback_query_id: q.id, text: t });
  const strip = () => tg("editMessageReplyMarkup", { chat_id: q.message.chat.id, message_id: q.message.message_id, reply_markup: { inline_keyboard: [] } });
  let m: RegExpMatchArray | null;
  if ((m = data.match(/^(ap|dc):([0-9a-f-]{36})$/))) {
    const id = m[2], { data: p } = await sb.from("payments").select("status,full_name").eq("id", id).maybeSingle();
    if (!p) return done("Payment not found");
    if (p.status !== "pending") { await strip(); return done("Already " + p.status); }
    await RPC.decide(id, m[1] === "ap"); await notifyPayment(id); await strip(); await done(m[1] === "ap" ? "Approved" : "Declined");
    return say(`${m[1] === "ap" ? "✅ Approved" : "❌ Declined"}: payment #${id} (${esc(p.full_name)}).`);
  }
  const st = await getState();
  if ((m = data.match(/^au:(all|premium|free)$/)) && st?.step === "audience") { st.draft.audience = { premium: m[1] }; await setState({ step: "confirm", draft: st.draft }); await done(); return preview(st.draft); }
  if (data === "cn") { await setState(null); await strip(); await done("Cancelled"); return; }
  if (data === "pub" && st?.step === "confirm") {
    await setState(null); await strip(); await done("Publishing…");
    const r = await publish({ ...st.draft, created_by: null });
    return say(`✅ Published. ${r.recipients} recipients, ${r.pushed} push notifications sent.`);
  }
  return done();
}

serve(async (req) => {
  if (req.headers.get("x-telegram-bot-api-secret-token") !== env("TELEGRAM_WEBHOOK_SECRET")) return new Response("forbidden", { status: 403 });
  const u = await req.json().catch(() => null); if (!u) return json({ ok: true });
  try {
    if (u.callback_query) { if (String(u.callback_query.from?.id) === ADMIN()) await onCallback(u.callback_query); }
    else if (u.message) { if (String(u.message.from?.id) === ADMIN()) await onMessage(u.message); }
  } catch (e) { console.error(e); await say("⚠️ Error: " + esc((e as Error).message)); }
  return json({ ok: true });
});
