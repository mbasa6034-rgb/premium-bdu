import { sb, serve, json, needAdmin, limit, HttpErr, logEvent, sha256hex, createReset } from "../_shared/lib.ts";

serve(async (req) => {
  const b = await req.json().catch(() => ({}));
  if (b.a === "create_reset") {
    await needAdmin(req);
    return json({ code: await createReset(String(b.phone || "")) });
  }
  if (b.a === "use_reset") {
    const phone = String(b.phone || ""), code = String(b.code || ""), pw = String(b.password || "");
    if (!/^0[79]\d{8}$/.test(phone) || !/^\d{8}$/.test(code) || pw.length < 6 || pw.length > 72) throw new HttpErr(400, "input");
    await limit(`reset:${phone}`, 5, 3600);
    await limit(`reset-ip:${req.headers.get("x-forwarded-for") || "x"}`, 30, 3600);
    const { data: p } = await sb.from("profiles").select("id,is_admin").eq("phone", phone).maybeSingle();
    if (!p) throw new HttpErr(400, "code");
    const { data: r } = await sb.from("password_resets").select("*").eq("user_id", p.id).maybeSingle();
    if (!r || new Date(r.expires_at).getTime() < Date.now() || r.code_hash !== await sha256hex(code + ":" + p.id)) throw new HttpErr(400, "code");
    const u = await sb.auth.admin.updateUserById(p.id, { password: pw });
    if (u.error) throw new Error(u.error.message);
    await sb.from("password_resets").delete().eq("user_id", p.id);
    await logEvent("password_reset", p.id, { step: "used" });
    return json({ ok: true });
  }
  throw new HttpErr(400, "action");
});
