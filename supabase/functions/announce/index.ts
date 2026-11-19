import { serve, json, needAdmin, publish, notifyPayment, HttpErr, limit } from "../_shared/lib.ts";

serve(async (req) => {
  const w = await needAdmin(req);
  const b = await req.json().catch(() => ({}));
  if (b.action === "notify_payment") return json({ pushed: await notifyPayment(Number(b.payment_id)) });
  await limit(`announce:${w.u.id}`, 30, 3600);
  if (!b.title) throw new HttpErr(400, "title");
  const r = await publish({ title: String(b.title).slice(0, 120), title_am: b.title_am, body: String(b.body || "").slice(0, 4000), body_am: b.body_am, media_url: b.media_url, media_kind: b.media_kind, pinned: !!b.pinned, audience: b.audience, created_by: w.u.id });
  return json({ ok: true, ...r });
});
