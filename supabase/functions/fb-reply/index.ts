import { sb, serve, json, needAdmin, HttpErr, pushTo } from "../_shared/lib.ts";

serve(async (req) => {
  await needAdmin(req);
  const b = await req.json().catch(() => ({} as any));
  const id = +b.id, reply = String(b.reply || "").trim().slice(0, 1000);
  if (!id || !reply) throw new HttpErr(400, "input");
  const { data: f } = await sb.from("feedback").select("user_id").eq("id", id).maybeSingle();
  if (!f) throw new HttpErr(404, "feedback");
  const now = new Date().toISOString();
  const { error } = await sb.from("feedback").update({ reply, replied_at: now, read: true }).eq("id", id);
  if (error) throw new Error(error.message);
  await sb.from("feedback_replies").insert({ feedback_id: id, user_id: f.user_id, body: reply });
  if (f.user_id) await pushTo([f.user_id], { en: { title: "Admin replied to your feedback", body: reply.slice(0, 120) }, am: { title: "አስተዳዳሪው ለአስተያየትዎ መልስ ሰጥቷል", body: reply.slice(0, 120) } }).catch(() => {});
  return json({ ok: true });
});
