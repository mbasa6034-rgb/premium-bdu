import { sb, serve, json, who, HttpErr } from "../_shared/lib.ts";

const cut = (h: string, f: number) => {
  const n = Math.floor(h.length * f);
  const i = h.lastIndexOf("</", n);
  const e = i > 0 ? h.indexOf(">", i) : -1;
  return e > 0 ? h.slice(0, e + 1) : h.slice(0, n);
};
const EX = ["practice", "mid", "final", "test"];

function sampleNotes(rows: any[]) {
  const notes = rows.filter((r) => !EX.includes(r.kind));
  let budget = Math.floor(notes.reduce((s, r) => s + String(r.data?.html || "").length, 0) / 3);
  const out: any[] = [];
  for (const r of notes) {
    if (budget <= 0) break;
    const h = String(r.data?.html || "");
    const take = h.length <= budget ? h : cut(h, budget / h.length);
    out.push({ ...r, data: { ...r.data, html: take } });
    budget -= take.length;
  }
  return out;
}

function samplePractice(rows: any[]) {
  let left = 10;
  const out: any[] = [];
  for (const r of rows.filter((r) => r.kind === "practice")) {
    if (left <= 0) break;
    const its = (r.data?.items || []).slice(0, left);
    left -= its.length;
    out.push({ ...r, data: { ...r.data, items: its } });
  }
  return out;
}

serve(async (req) => {
  const b = await req.json().catch(() => ({}));
  const id = Number(b.chapter_id);
  if (!id) throw new HttpErr(400, "input");
  const w = await who(req);
  if (!w) throw new HttpErr(401, "auth");
  const { data: ch } = await sb.from("chapters").select("id,no,course_id").eq("id", id).maybeSingle();
  if (!ch) throw new HttpErr(404, "nf");
  let full = !!(w.p.is_admin || w.p.is_premium);
  if (!full) {
    const { data: pu } = await sb.from("purchases").select("id").eq("user_id", w.u.id).eq("course_id", ch.course_id).limit(1);
    full = !!(pu && pu.length);
  }
  const { data: rows } = await sb.from("chapter_content").select("*").eq("chapter_id", id).order("part").order("id");
  const all = rows || [];
  if (full) return json(all);
  if (ch.no != 1) return json([]);
  return json([...sampleNotes(all), ...samplePractice(all)]);
});
