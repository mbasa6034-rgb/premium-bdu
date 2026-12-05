import { sb, serve, json, who, HttpErr } from "../_shared/lib.ts";

const chunks = (h: string) => h.match(/[\s\S]*?<\/(?:p|li|h[1-6]|div|table|ul|ol|blockquote)>|[\s\S]+/gi) || [];
const take = (h: string, lim: number) => {
  let s = "", n = 0;
  for (const c of chunks(h)) { if (s && n >= lim) break; s += c; n += c.length; }
  return s;
};

serve(async (req) => {
  const b = await req.json().catch(() => ({}));
  const w = await who(req);
  if (!w) throw new HttpErr(401, "auth");
  const id = Number(b.chapter_id);
  if (!id) throw new HttpErr(400, "chapter");
  const { data: ch } = await sb.from("chapters").select("id,no,course_id").eq("id", id).maybeSingle();
  if (!ch) throw new HttpErr(404, "chapter");
  const { data: rows } = await sb.from("chapter_content").select("*").eq("chapter_id", id).order("part").order("id");
  const { data: pu } = await sb.from("purchases").select("course_id").eq("user_id", w.u.id).eq("course_id", ch.course_id).maybeSingle();
  if (w.p.is_admin || w.p.is_premium || pu) return json(rows || []);
  if (ch.no !== 1) return json([]);
  let left = (rows || []).filter((r: any) => r.kind === "notes").reduce((a: number, r: any) => a + String(r.data?.html || "").length, 0) / 3;
  let pq = 10;
  const out: any[] = [];
  for (const r of rows || []) {
    if (r.kind === "notes" && r.data?.html) {
      if (left <= 0) continue;
      const h = take(String(r.data.html), left);
      left -= h.length;
      out.push({ ...r, data: { ...r.data, html: h } });
    } else if (r.kind === "practice" && Array.isArray(r.data?.items) && pq > 0) {
      const items = r.data.items.slice(0, pq);
      pq -= items.length;
      out.push({ ...r, data: { ...r.data, items } });
    }
  }
  return json(out);
});
