import { sb, serve, json, needAdmin, HttpErr } from "../_shared/lib.ts";

serve(async (req) => {
  await needAdmin(req);
  const b = await req.json().catch(() => ({} as any));
  if (b.a === "page") {
    const key = String(b.key || "");
    if (!["about", "terms", "privacy"].includes(key)) throw new HttpErr(400, "input");
    const body = String(b.body || "").slice(0, 20000), am = String(b.body_am || "").slice(0, 20000);
    const { error } = await sb.from("site_pages").upsert({ key, body: body || null, body_am: am || null, updated_at: new Date().toISOString() });
    if (error) throw new Error(error.message);
    return json({ ok: true });
  }
  if (b.a === "reldel") {
    const id = +b.id;
    if (!id) throw new HttpErr(400, "input");
    const { error } = await sb.from("events").delete().eq("id", id).eq("type", "release");
    if (error) throw new Error(error.message);
    return json({ ok: true });
  }
  if (b.a === "relclr") {
    const { error } = await sb.from("app_config").update({ version: "", build: 0, update_url: null, changelog: null, changelog_am: null }).eq("id", 1);
    if (error) throw new Error(error.message);
    return json({ ok: true });
  }
  throw new HttpErr(400, "input");
});
