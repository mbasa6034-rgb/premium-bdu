import { sb, env, serve, json, say, esc, setting, limit, HttpErr } from "../_shared/lib.ts";

serve(async (req) => {
  if (req.headers.get("x-webhook-secret") !== env("WEBHOOK_SECRET")) return new Response("forbidden", { status: 403 });
  const url = new URL(req.url);
  if (url.searchParams.get("digest")) {
    const since = new Date(Date.now() - 86400000).toISOString();
    const { data } = await sb.from("events").select("type").gte("created_at", since).limit(20000);
    const c: Record<string, number> = {}; (data || []).forEach((e: any) => { c[e.type] = (c[e.type] || 0) + 1; });
    await say(`<b>Daily digest</b>\nRegistrations: ${c.register || 0}\nLogins: ${c.login || 0}\nLogouts: ${c.logout || 0}\nPayments: ${c.payment || 0}\nDevice revokes: ${c.revoke || 0}\nErrors: ${c.error || 0}`);
    return json({ ok: true });
  }
  const b = await req.json().catch(() => null); const e = b?.record; if (!e) return json({ ok: true });
  if (e.type === "payment") return json({ ok: true });
  const mode = (await setting("tg_mute_auth")) || "off";
  if ((e.type === "login" || e.type === "logout") && mode !== "off") return json({ ok: true });
  let u: any = null;
  if (e.user_id) u = (await sb.from("profiles").select("full_name,phone,campus,field_of_study").eq("id", e.user_id).maybeSingle()).data;
  const who = u ? `${esc(u.full_name || "—")} · ${esc(u.phone || "")}` : "";
  const d = e.data || {};
  let msg = "";
  switch (e.type) {
    case "register": msg = `🆕 <b>New registration</b>\n${esc(u?.full_name)}\n${esc(u?.campus)} · ${esc(u?.field_of_study)}\n${esc(u?.phone)}`; break;
    case "login": msg = `🔑 Login: ${who}`; break;
    case "logout": msg = `🚪 Logout: ${who}`; break;
    case "revoke": msg = `📵 Device revoked: ${who}`; break;
    case "release": msg = `🚀 <b>New version published</b> ${esc(d.version || "")}`; break;
    case "password_reset": if (d.step === "used") msg = `🔐 Password changed by student: ${who}`; break;
    case "error":
      try { await limit("tgerr", 5, 3600); } catch (x) { if (x instanceof HttpErr) return json({ ok: true }); }
      msg = `⚠️ App error ${who}\n${esc(d.m || "")} ${esc(d.at || "")}`; break;
  }
  if (msg) await say(msg);
  return json({ ok: true });
});
