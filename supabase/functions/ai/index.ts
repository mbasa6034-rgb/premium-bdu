import { sb, serve, json, who, needAdmin, limit, HttpErr, env, sha256hex } from "../_shared/lib.ts";

const L = (l: unknown) => (l === "am" ? "Answer in Amharic (Ethiopic script)." : "Answer in English.");
const s = (x: unknown) => String(x ?? "").slice(0, 800);
const parse = (t: string) => { try { return JSON.parse(t); } catch { return {}; } };
const plain = (h: unknown) => String(h ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

async function groq(messages: any[], asJson = false): Promise<string> {
  const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${env("GROQ_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages, temperature: 0.3, ...(asJson ? { response_format: { type: "json_object" } } : {}) }),
  });
  if (!r.ok) {
    console.log("groq", r.status, (await r.text()).slice(0, 300));
    throw new HttpErr(502, "ai");
  }
  const j = await r.json();
  return j.choices?.[0]?.message?.content ?? "";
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
      const text = await groq([
        { role: "system", content: 'Create 10 multiple-choice questions from the notes, 4 options each, one correct. Return JSON {"items":[{"q":"","options":["","","",""],"answer":0,"explain":""}]} where answer is the index 0-3. English only.' },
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
  await limit(`ai:${w.u.id}`, 60, 86400);

  if (a === "ask") {
    const ch = await chap(+b.chapter_id);
    const msgs = (Array.isArray(b.messages) ? b.messages : []).slice(-10)
      .filter((m: any) => m && (m.role === "user" || m.role === "assistant"))
      .map((m: any) => ({ role: m.role, content: String(m.content || "").slice(0, 1500) }));
    const ctx = (await notes(ch.id)).slice(0, 4000);
    const text = await groq([
      { role: "system", content: `You are a Socratic tutor for Bahir Dar University students. Topic: "${ch.title}". Never give the final answer directly. Ask one or two short guiding questions, give a hint and check the student's reasoning. Under 120 words. ${L(b.lang)}\nNotes:\n${ctx}` },
      ...msgs,
    ]);
    return json({ text });
  }
  if (a === "explain") {
    const text = await cached("exp:" + (await sha256hex([b.q, b.your, b.correct, b.lang].map(s).join("|"))), () =>
      groq([
        { role: "system", content: `Explain briefly (max 90 words) why the student's answer is wrong and why the correct answer is right. ${L(b.lang)}` },
        { role: "user", content: `Question: ${s(b.q)}\nStudent answer: ${s(b.your)}\nCorrect answer: ${s(b.correct)}` },
      ]));
    return json({ text });
  }
  if (a === "summary") {
    const ch = await chap(+b.chapter_id);
    const t = await notes(ch.id);
    if (!t) throw new HttpErr(404, "empty");
    const len = b.len === "1" ? "about 80 words" : b.len === "5" ? "about 400 words" : "a complete structured summary covering every section";
    const text = await cached("sum:" + (await sha256hex([t, b.len, b.lang].join("|"))), () =>
      groq([
        { role: "system", content: `Summarize these chapter notes in ${len}. Use bullet points and keep key terms. ${L(b.lang)}` },
        { role: "user", content: t },
      ]));
    return json({ text });
  }
  if (a === "glossary") {
    const ch = await chap(+b.chapter_id);
    const t = await notes(ch.id);
    if (!t) throw new HttpErr(404, "empty");
    const text = await cached("gl:" + (await sha256hex([t, b.lang].join("|"))), () =>
      groq([
        { role: "system", content: 'Extract 12 key terms from the notes. Return JSON {"terms":[{"en":"","am":"","def":""}]} where am is the Amharic term and def is a short English definition.' },
        { role: "user", content: t },
      ], true));
    return json({ terms: parse(text).terms || [] });
  }
  if (a === "misconceptions") {
    const items = (Array.isArray(b.items) ? b.items : []).slice(0, 10).map((x: any) => `Q: ${s(x.q)} | Student: ${s(x.your)} | Correct: ${s(x.correct)}`).join("\n");
    if (!items) return json({ items: [] });
    const text = await cached("mis:" + (await sha256hex([items, b.lang].join("|"))), () =>
      groq([
        { role: "system", content: `For each wrong answer, name the likely misconception and a short fix. Return JSON {"items":[{"misconception":"","fix":""}]}, one per question in order. ${L(b.lang)}` },
        { role: "user", content: items },
      ], true));
    return json({ items: parse(text).items || [] });
  }
  throw new HttpErr(400, "action");
});
