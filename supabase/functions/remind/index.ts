import { sb, serve, json, env, HttpErr, all, pushTo, say, esc } from "../_shared/lib.ts";

serve(async (req) => {
  if (req.headers.get("x-webhook-secret") !== env("WEBHOOK_SECRET")) throw new HttpErr(403, "forbidden");
  const mode = new URL(req.url).searchParams.get("mode");
  if (mode === "pay") {
    const cut = new Date(Date.now() - 3 * 3600e3).toISOString();
    const { data } = await sb.from("payments").select("id,full_name,total,created_at").eq("status", "pending").lt("created_at", cut).order("created_at").limit(20);
    const list = data || [];
    if (list.length) await say(`⏳ <b>${list.length} payment(s) waiting over 3 hours</b>\n` + list.map((p: any) => `#${p.id} · ${esc(p.full_name)} · ${p.total} ETB`).join("\n") + "\n\nSend <b>list pending</b> to review.");
    return json({ ok: true, pending: list.length });
  }
  if (mode === "streak") {
    const since = new Date(Date.now() - 24 * 3600e3).toISOString();
    const tokens = await all(sb.from("device_tokens").select("user_id"));
    const active = new Set((await all(sb.from("practice_attempts").select("user_id").gte("created_at", since))).map((x: any) => x.user_id));
    const ids = [...new Set(tokens.map((t: any) => t.user_id).filter(Boolean))].filter((id) => !active.has(id)) as string[];
    const sent = await pushTo(ids, { en: { title: "Keep your streak 🔥", body: "Study a little today to keep your streak going." }, am: { title: "ጥናትዎን ይቀጥሉ 🔥", body: "ዛሬ ትንሽ ያጥኑ፤ ጥንካሬዎን ይቀጥሉ።" } });
    return json({ ok: true, targeted: ids.length, sent });
  }
  throw new HttpErr(400, "mode");
});
