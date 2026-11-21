import { sb, serve, json, who, needAdmin, limit, HttpErr, sha256hex } from "../_shared/lib.ts";

type P = { id: string; name: string; url: string; key: string; model: string };
const GROQ = "https://api.groq.com/openai/v1/chat/completions";
const L = (l: unknown) => (l === "am" ? "Answer in Amharic (Ethiopic script)." : "Answer in English.");
const s = (x: unknown) => String(x ?? "").slice(0, 800);
const parse = (t: string) => { try { return JSON.parse(t); } catch { return {}; } };
const plain = (h: unknown) => String(h ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

async function providers(): Promise<P[]> {
  const { data } = await sb.from("ai_keys").select("id,name,url,key,model").eq("enabled", true).order("created_at").limit(10);
  if (data?.length) return data as P[];
  const k = Deno.env.get("GROQ_API_KEY");
  return k ? [{ id: "env", name: "groq", url: GROQ, key: k, model: "openai/gpt-oss-120b" }] : [];
}

async function ai(messages: any[], asJson = false): Promise<string> {
  const today = new Date().toISOString().slice(0, 10);
  for (const p of await providers()) {
    const { data: off } = await sb.from("ai_cache").select("value").eq("key", "off:" + p.id).maybeSingle();
    if (off && off.value === today) continue;
    let r: Response;
    try {
      r = await fetch(p.url, {
        method: "POST",
        headers: { Authorization: `Bearer ${p.key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model: p.model, messages, temperature: 0.3, ...(asJson ? { response_format: { type: "json_object" } } : {}) }),
      });
    } catch { continue; }
    if (r.ok) {
      const c = (await r.json()).choices?.[0]?.message?.content;
      if (c) return c;
      continue;
    }
    if ([401, 403, 429].includes(r.status)) await sb.from("ai_cache").upsert({ key: "off:" + p.id, value: today });
    console.log("ai", p.name, r.status, (await r.text()).slice(0, 300));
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
    const text = await ai([
      { role: "system", content: `You are a Socratic tutor for Bahir Dar University students. Topic: "${ch.title}". Never give the final answer directly. Ask one or two short guiding questions, give a hint and check the student's reasoning. Under 120 words. ${L(b.lang)}\nNotes:\n${ctx}` },
      ...msgs,
    ]);
    return json({ text });
  }
  if (a === "explain") {
    const text = await cached("exp:" + (await sha256hex([b.q, b.your, b.correct, b.lang].map(s).join("|"))), () =>
      ai([
        { role: "system", content: `Explain the correct solution step by step in plain text (max 120 words). Write formulas in plain text or $...$ LaTeX, never \\( \\) delimiters. Do not guess about the student's thinking. ${L(b.lang)}` },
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
      ai([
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
      ai([
        { role: "system", content: 'Extract 12 key terms from the notes. Return JSON {"terms":[{"en":"","am":"","def":""}]} where am is the Amharic term and def is a short English definition.' },
        { role: "user", content: t },
      ], true));
    return json({ terms: parse(text).terms || [] });
  }
  if (a === "misconceptions") {
    const items = (Array.isArray(b.items) ? b.items : []).slice(0, 10).map((x: any) => `Q: ${s(x.q)} | Student: ${s(x.your)} | Correct: ${s(x.correct)}`).join("\n");
    if (!items) return json({ items: [] });
    const text = await cached("mis:" + (await sha256hex([items, b.lang].join("|"))), () =>
      ai([
        { role: "system", content: `For each wrong answer, name the likely misconception and a short fix. Return JSON {"items":[{"misconception":"","fix":""}]}, one per question in order. ${L(b.lang)}` },
        { role: "user", content: items },
      ], true));
    return json({ items: parse(text).items || [] });
  }
  if (a === "cards") {
    const topic = s(b.topic).trim();
    if (!topic) throw new HttpErr(400, "topic");
    const ctx = b.chapter_id ? (await notes(+b.chapter_id)).slice(0, 4000) : "";
    const text = await ai([
      { role: "system", content: `Create 5 flashcards for the topic. Front is a term or question. Back is a clear step-by-step explanation, with the formula written in plain text or $...$ LaTeX. If notes are given, base the cards on them. Return JSON {"cards":[{"q":"","a":""}]}. ${L(b.lang)}` },
      { role: "user", content: topic + (ctx ? "\nNotes:\n" + ctx : "") },
    ], true);
    return json({ cards: (parse(text).cards || []).filter((x: any) => x && x.q && x.a).slice(0, 8) });
  }
  throw new HttpErr(400, "action");
});
