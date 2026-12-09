import { sb, serve, json, who, limit, RPC, HttpErr, sendPhotoBytes, esc, logEvent } from "../_shared/lib.ts";

serve(async (req) => {
  const w = await who(req);
  if (!w) throw new HttpErr(401, "auth");
  await limit(`receipt:${w.u.id}`, 6, 3600);
  const b = await req.json().catch(() => null);
  const ids: number[] = Array.isArray(b?.course_ids) ? [...new Set<number>(b.course_ids.map(Number))].filter((x) => Number.isInteger(x) && x > 0) : [];
  if (!ids.length || ids.length > 30) throw new HttpErr(400, "subjects");
  if (typeof b?.image !== "string" || b.image.length < 100 || b.image.length > 4_000_000) throw new HttpErr(400, "image");
  const mime = b.mime === "image/png" ? "image/png" : "image/jpeg";
  const bank = typeof b.bank === "string" && /^[a-z0-9]{3,20}$/.test(b.bank) ? b.bank : null;
  if (!bank) throw new HttpErr(400, "bank");

  const { data: pend } = await sb.from("payments").select("id").eq("user_id", w.u.id).eq("status", "pending").limit(1);
  if (pend?.length) throw new HttpErr(409, "pending");

  const { data: courses } = await sb.from("courses").select("id,title").in("id", ids);
  if ((courses || []).length !== ids.length) throw new HttpErr(400, "subjects");
  const { data: owned } = await sb.from("purchases").select("course_id").eq("user_id", w.u.id).in("course_id", ids);
  if (owned?.length) throw new HttpErr(400, "owned");

  const raw = await RPC.quote(ids);
  const qt = Array.isArray(raw) ? raw[0] : raw;
  const subtotal = Number(qt?.subtotal ?? qt?.sub ?? 0);
  const pct = Number(qt?.discount_pct ?? qt?.discount_percent ?? qt?.percent ?? 0);
  const total = Math.round(Number(qt?.total ?? 0));
  if (!(total > 0)) throw new HttpErr(500, "quote");

  const bytes = Uint8Array.from(atob(b.image), (c) => c.charCodeAt(0));
  const path = `${w.u.id}/${Date.now()}.${mime === "image/png" ? "png" : "jpg"}`;
  const up = await sb.storage.from("receipts").upload(path, bytes, { contentType: mime });
  if (up.error) throw new Error("upload: " + up.error.message);

  const p = w.p;
  const { data: pay, error } = await sb.from("payments").insert({ user_id: w.u.id, phone: p.phone, full_name: p.full_name, campus: p.campus, field_of_study: p.field_of_study, course_ids: ids, bank, subtotal, discount_pct: pct, total, receipt_path: path, status: "pending" }).select("id").single();
  if (error) {
    await sb.storage.from("receipts").remove([path]);
    if (/duplicate key|one_pending_payment/.test(error.message)) throw new HttpErr(409, "pending");
    throw new Error("payment: " + error.message);
  }

  const names = (courses || []).map((c: any) => c.title).join(", ");
  const cap = `<b>New payment #${pay.id}</b>\n${esc(p.full_name)} · ${esc(p.phone)}\n${esc(p.campus)} · ${esc(p.field_of_study)}\n\n<b>Subjects:</b> ${esc(names)}\nSubtotal ${subtotal} · Discount ${pct}% · <b>Total ${total} ETB</b>\n<b>Bank:</b> ${esc(bank)}`;
  await sendPhotoBytes(bytes, mime, cap, { inline_keyboard: [[{ text: "✅ Approve", callback_data: `ap:${pay.id}` }, { text: "❌ Decline", callback_data: `dc:${pay.id}` }]] });
  await logEvent("payment", w.u.id, { payment_id: pay.id, total });
  return json({ ok: true, id: pay.id, total, discount_pct: pct });
});
