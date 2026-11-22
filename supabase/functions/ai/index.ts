import { sb, serve, json, who, needAdmin, limit, HttpErr, sha256hex } from "../_shared/lib.ts";

const L = (l: unknown) => (l === "am" ? "Answer in Amharic (Ethiopic script)." : "Answer in English.");
const MATH = "Write maths as plain text: no LaTeX, no backslashes, no dollar signs. Write fractions as (a)/(b), roots as √(x), powers as x² or x^3, and symbols as ×, ÷, ≤, ≥, π, θ.";
const s = (x: unknown) => String(x ?? "").slice(0, 800);
const parse = (t: string) => { try { return JSON.parse(t); } catch { return {}; } };
const plain = (h: unknown) => String(h ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
type P = { name: string; url: string; key: string; model: string };

async function providers(): Promise<P[]> {
  const { data } = await sb.from("ai_keys").select("name,url,key,model").eq("enabled", true).order("created_at").limit(10);
  const list: P[] = (data || []).map((k: any) => ({ name: k.name, url: k.url, key: k.key, model: k.model }));
  const g = Deno.env.get("GROQ_API_KEY");
  if (g) list.push({ name: "groq", url: "https://api.groq.com/openai/v1/chat/completions", key: g, model: "openai/gpt-oss-120b" });
  if (!list.length) return list;
  const st = Math.floor(Math.random() * list.length);
  return [...list.slice(st), ...list.slice(0, st)];
}
async function ai(messages: any[], asJson = false): Promise<string> {
  for (const p of await providers()) {
    try {
      const r = await fetch(p.url, { method: "POST", headers: { Authorization: `Bearer ${p.key}`, "Content-Type": "application/json" }, body: JSON.stringify({ model: p.model, messages, temperature: 0.3, ...(asJson ? { response_format: { type: "json_object" } } : {}) }) });
      if (!r.ok) continue;
      const t = (await r.json()).choices?.[0]?.message?.content ?? "";
      if (t) return t;
    } catch {}
  }
  throw new HttpErr(502, "ai");
}
async function cached(key: string, make: () => Promise<string>) {
  const { data } = await sb.from("ai_cache").select("value").eq("key", key).maybeSingle();
  if (data) return data.value as string;
  const v = await make();
  if (v) await sb.from("ai_cache").upsert({ key, value: v });
  return v;
}
async function chap(id: number) {
  const { data } = await sb.from("chapters").select("id,title").eq("id", id).maybeSingle();
  if (!data) throw new HttpErr(404, "chapter");
  return data;
}
async function notes(id: number) {
  const { data } = await sb.from("chapter_content").select("kind,data").eq("chapter_id", id);
  return (data || []).map((r: any) => plain(r.data?.html)).join("\n").slice(0, 12000);
}
async function tier(uid: string): Promise<"admin" | "premium" | ""> {
  const { data: pr } = await sb.from("profiles").select("is_premium,is_admin").eq("id", uid).maybeSingle();
  if (pr?.is_admin) return "admin";
  if (pr?.is_premium) return "premium";
  const { count } = await sb.from("purchases").select("course_id", { count: "exact", head: true }).eq("user_id", uid);
  return (count || 0) > 0 ? "premium" : "";
}

serve(async (req) => {
  const b = await req.json().catch(() => ({} as any));
  const a = b.action;
  if (["drafts", "gen", "approve", "reject"].includes(a)) {
    await needAdmin(req);
    if (a === "drafts") {
      const { data } = await sb.from("ai_drafts").select("id,chapter_id,items,created_at").eq("status", "pending").order("created_at", { ascending: false }).limit(50);
      return json({ drafts: data || [] });
    }
    if (a === "gen") {
      const ch = await chap(+b.chapter_id);
      const t = await notes(ch.id);
      if (!t) throw new HttpErr(404, "empty");
      const text = await ai([
        { role: "system", content: 'Create 10 multiple-choice questions from the notes, 4 options each, one correct. Return JSON {"items":[{"q":"","options":["","","",""],"answer":0,"explain":""}]} where answer is the index 0-3. English only. ' + MATH },
        { role: "user", content: t },
      ], true);
      const items = (parse(text).items || []).filter((x: any) => x && x.q && Array.isArray(x.options) && x.options.length === 4 && Number.isInteger(x.answer) && x.answer >= 0 && x.answer < 4);
      if (!items.length) throw new HttpErr(502, "ai");
      const { error } = await sb.from("ai_drafts").insert({ chapter_id: ch.id, items });
      if (error) throw new Error(error.message);
      return json({ ok: true, count: items.length });
    }
    if (a === "approve") {
      const { data: d } = await sb.from("ai_drafts").select("*").eq("id", b.id).maybeSingle();
      if (!d || d.status !== "pending") throw new HttpErr(404, "draft");
      const { error } = await sb.from("chapter_content").insert({ chapter_id: d.chapter_id, kind: "questions", title: "Practice (AI)", part: 0, data: { items: d.items } });
      if (error) throw new Error(error.message);
      await sb.from("ai_drafts").update({ status: "approved" }).eq("id", b.id);
      const { data: cv } = await sb.from("content_version").select("version").eq("id", 1).maybeSingle();
      await sb.from("content_version").update({ version: (cv?.version || 0) + 1 }).eq("id", 1);
      return json({ ok: true });
    }
    await sb.from("ai_drafts").update({ status: "rejected" }).eq("id", b.id);
    return json({ ok: true });
  }

  const w = await who(req);
  if (!w) throw new HttpErr(401, "auth");
  const t = await tier(w.u.id);
  if (!t) throw new HttpErr(403, "premium");
  if (t !== "admin") await limit(`ai:${w.u.id}`, 60, 86400);

  if (a === "ask") {
    let title = "", ctx = String(b.context || "").slice(0, 500);
    if (b.chapter_id) {
      const ch = await chap(+b.chapter_id);
      title = ch.title;
      ctx += "\n" + (await notes(ch.id)).slice(0, 4000);
    }
    const msgs = (Array.isArray(b.messages) ? b.messages : []).slice(-10)
      .filter((m: any) => m && (m.role === "user" || m.role === "assistant"))
      .map((m: any) => ({ role: m.role, content: String(m.content || "").slice(0, 1500) }));
    if (b.q) msgs.push({ role: "user", content: String(b.q).slice(0, 1500) });
    if (!msgs.length) throw new HttpErr(400, "q");
    const style = b.mode === "simple"
      ? "Rewrite the explanation in very simple words: short sentences, one idea per line, everyday analogies. Start with a 🧩 headline, then a 💡 key idea, then numbered 🪜 steps, then a ✅ one-line takeaway. Use a few relevant emojis (🔍 ⚡ 🌍 🔥 📐), not too many."
      : "Explain in depth with these sections, each with a heading and an emoji: 🎯 Big idea (one line); 📚 Key concepts (define each term in bold); 📐 Formula or rule (plain text); 🪜 Step-by-step working; 🌍 Real-life example or analogy; ⚠️ Common mistakes; ✅ Quick summary. Use ## headings and **bold** for key terms. Be thorough but clear.";
    const text = await ai([
      { role: "system", content: `You are a patient, expert tutor for Bahir Dar University students.${title ? ` Topic: "${title}".` : ""}${ctx.trim() ? `\nUse this material when relevant:\n${ctx}` : ""}\n${style} ${MATH} ${L(b.lang)}` },
      ...msgs,
    ]);
    return json({ text });
  }
  if (a === "cards") {
    const topic = String(b.topic || "").slice(0, 200);
    if (!topic) throw new HttpErr(400, "topic");
    const text = await ai([
      { role: "system", content: `Make 8 flashcards about the topic. Return JSON {"cards":[{"front":"","back":""}]}. Front: the name or question. Back: the formula or definition, then one short meaning line. ${MATH} ${L(b.lang)}` },
      { role: "user", content: topic },
    ], true);
    return json({ cards: (parse(text).cards || []).filter((x: any) => x && x.front && x.back).slice(0, 12) });
  }
  if (a === "explain") {
    const text = await cached("exp:" + (await sha256hex([b.q, b.your, b.correct, b.lang].map(s).join("|"))), () =>
      ai([
        { role: "system", content: `Explain briefly (max 90 words) why the student's answer is wrong and why the correct answer is right. ${MATH} ${L(b.lang)}` },
        { role: "user", content: `Question: ${s(b.q)}\nStudent answer: ${s(b.your)}\nCorrect answer: ${s(b.correct)}` },
      ]));
    return json({ text });
  }
  if (a === "summary") {
    const ch = await chap(+b.chapter_id);
    const t2 = await notes(ch.id);
    if (!t2) throw new HttpErr(404, "empty");
    const len = b.len === "1" ? "about 80 words" : b.len === "5" ? "about 400 words" : "a complete structured summary covering every section";
    const text = await cached("sum:" + (await sha256hex([t2, b.len, b.lang].join("|"))), () =>
      ai([
        { role: "system", content: `Summarize these chapter notes in ${len}. Use bullet points and keep key terms. ${MATH} ${L(b.lang)}` },
        { role: "user", content: t2 },
      ]));
    return json({ text });
  }
  if (a === "glossary") {
    const ch = await chap(+b.chapter_id);
    const t2 = await notes(ch.id);
    if (!t2) throw new HttpErr(404, "empty");
    const text = await cached("gl:" + (await sha256hex([t2, b.lang].join("|"))), () =>
      ai([
        { role: "system", content: 'Extract 12 key terms from the notes. Return JSON {"terms":[{"en":"","am":"","def":""}]} where am is the Amharic term and def is a short English definition. ' + MATH },
        { role: "user", content: t2 },
      ], true));
    return json({ terms: parse(text).terms || [] });
  }
  if (a === "misconceptions") {
    const items = (Array.isArray(b.items) ? b.items : []).slice(0, 10).map((x: any) => `Q: ${s(x.q)} | Student: ${s(x.your)} | Correct: ${s(x.correct)}`).join("\n");
    if (!items) return json({ items: [] });
    const text = await cached("mis:" + (await sha256hex([items, b.lang].join("|"))), () =>
      ai([
        { role: "system", content: `For each wrong answer, name the likely misconception and a short fix. Return JSON {"items":[{"misconception":"","fix":""}]}, one per question in order. ${MATH} ${L(b.lang)}` },
        { role: "user", content: items },
      ], true));
    return json({ items: parse(text).items || [] });
  }
  throw new HttpErr(400, "action");
});
