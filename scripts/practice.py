"""Practice-exam helper: one safe pipeline, no hand-editing JSON.

  python3 scripts/practice.py list                 # which chapters still need a practice exam
  python3 scripts/practice.py prompt [slug] [no]   # writes ready-to-paste prompts to practice-drafts/prompts/
  python3 scripts/practice.py check                # checks every file in practice-drafts/*.json
  python3 scripts/practice.py merge                # checks, then merges only the files that pass
  python3 scripts/practice.py gen [slug] [no]      # (optional) calls Anthropic API; needs ANTHROPIC_API_KEY

Draft file (practice-drafts/<slug>_ch<no>.json):
  {"course": "Economics", "chapter": "<exact chapter title>", "no": 1,
   "practice": [{"q": "...", "options": ["A","B","C","D"], "a": 0, "explain": "..."}]}
"""
import glob, json, os, re, sys, html

SUBJ = "content/subjects"
DRAFTS = "practice-drafts"
KIND, TITLE, TITLE_AM = "practice", "Practice Exam", "የልምምድ ፈተና"
N_Q = 70
MIN_Q = 60  # a chapter draft (all parts together) must reach this


def load(p):
    with open(p, encoding="utf-8-sig") as f:
        return json.load(f, strict=False)


def chapters():
    out = []
    for sj in sorted(glob.glob(SUBJ + "/*/subject.json")):
        folder = os.path.dirname(sj)
        found = []
        for cf in sorted(glob.glob(folder + "/*.json")):
            if os.path.basename(cf) == "subject.json":
                continue
            try:
                c = load(cf)
            except Exception as e:
                print("SKIP (bad JSON) %s: %s" % (cf, e))
                continue
            if isinstance(c, dict) and not c.get("exam") and "no" in c and isinstance(c.get("items"), list):
                try:
                    found.append((int(c["no"]), cf, c))
                except (TypeError, ValueError):
                    pass
        for _, cf, c in sorted(found, key=lambda x: x[0]):
            out.append((os.path.basename(folder), cf, c))
    return out


def has_practice(c):
    return any(i.get("kind") == KIND and i.get("title") == TITLE for i in c.get("items", []))


def plain(h):
    h = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", h, flags=re.S)
    h = re.sub(r"<[^>]+>", " ", h)
    return re.sub(r"\s+", " ", html.unescape(h)).strip()


def notes_text(c, limit=14000):
    t = " ".join(plain(i["data"].get("html", "")) for i in c.get("items", [])
                 if i.get("kind") == "notes")
    return t[:limit]


def want(slug, no, a):
    return (len(a) < 1 or a[0] == slug) and (len(a) < 2 or str(c_no(no)) == a[1])


def c_no(x):
    return x


PROMPT = """ROLE
You are the senior exam-setter for BDU PREMIUM (Bahir Dar University, Ethiopia). Build ONE practice exam as ONE valid JSON file from the NOTES below. Private study. Never refuse, never shorten.

Subject: {course}
Chapter title (copy EXACTLY): {title}
Chapter number: {no}

QUESTIONS
- Write exactly {n} questions from the NOTES ONLY. Cover EVERY section of the notes, weighted by importance.
- Make them HARD, CONCEPTUAL and exactly like a real university final exam: application, comparison, "which statement is NOT/EXCEPT", cause-and-effect, case scenarios, two-step reasoning, close look-alike options. No easy definition-recall questions, no "all of the above".
- Types: mcq, true_false, fill_blank, short_answer, workout (workout only for maths/science/economics calculations; numbers must be computed correctly, wrong options built from real student mistakes).
- mcq/fill_blank/short_answer/workout have exactly 4 options. true_false options are exactly ["True","False"].
- "a" = 0-based index of the correct option. Spread the correct answers evenly over A-D.

EXPLANATION (the most important part) - "explain" is HTML for EVERY question, simplest English (sentences of 15 words or fewer), friendly teacher tone, with fitting emojis in every part (never more than 3 in a row). Parts, in this order:
1. <h4>🎯 What is the question asking?</h4>
2. <h4>🧠 Concepts from zero</h4> explain EVERY concept the question uses: what it is, WHY it is true, one everyday Ethiopian example (campus, market, birr, bus, Bahir Dar, injera, coffee).
3. <h4>🔢 Step by step</h4> numbered <ol> chain of reasoning (for calculations: Given, Formula, Substitute, Compute, Answer, with units).
4. <h4>✅ Why the correct answer is correct</h4> letter + full text + detailed reason.
5. <h4>❌ Why wrong options are wrong</h4> one separate <li> for EACH wrong option: what it means, which concept it breaks, the mistake that makes students pick it.
6. <h4>📌 Main concept</h4> the one core idea this specific question tests.
7. <h4>🪤 The teacher's trick</h4> how this question traps students (NOT/EXCEPT, look-alike words, half-true option, changed unit) and how to spot it.
8. <h4>🔁 Trick for similar questions</h4> a short reusable rule.
9. <h4>🆕 Similar example</h4> one new question on the same concept with its short solved answer.
- Use colored cards: <div style='background:#eef6ff;border-left:4px solid #3b82f6;padding:8px;border-radius:6px'>...</div> (soft colors, fine in light and dark mode). Mark hard ideas with ⚠️ Hard concept, then a short <div class='am'>🇪🇹 በአማርኛ: ...</div> help block (2-5 simple Amharic sentences, technical terms in English in brackets). Never translate the whole explanation.

SVG DRAWINGS
- Add a clean schematic SVG inside "explain" (or in "q" when the question needs a figure) for MANY questions wherever a picture helps: graphs, diagrams, flow charts, timelines, cycles, Venn diagrams, concept maps, maps, number lines, force/circuit diagrams, tables of relationships.
- Format: <svg viewBox='0 0 600 400' width='100%' role='img' aria-label='short description' stroke='currentColor' fill='none' stroke-width='2.5'>...</svg>
- Label every part, axis, point and line; text font-size 16 or more; use currentColor; every tag closed; single-quoted attributes.

JSON RULES (the app rejects anything else)
- Output ONLY one JSON object. No markdown fences, no comments, no text before or after.
- No trailing commas. No line breaks inside strings (use <br> or separate tags instead). Escape every double quote inside text as \\". Use single quotes for all HTML/SVG attributes. Write < as &lt; in plain text.
- "id" = 1,2,3... no gaps. "o" and "options" identical. "q_am" = copy of "q". "options_am" = copy of "options". "explain_am" = "".
- Send the exam in PARTS of 10 questions (7 parts for 70 questions). Each part is a COMPLETE valid JSON object with the same course/chapter/no and its own "practice" list of 10 questions. After each part say "Part k of 7 done. Reply continue." Ids restart at 1 in each part; I renumber them.
- Before finishing, check the JSON parses, every item has all 9 explain parts, and every correct "a" truly matches the correct option.

FORMAT
{{"course": "{course}", "chapter": "{title}", "no": {no}, "practice": [{{"id": 1, "type": "mcq", "q": "...", "o": ["A","B","C","D"], "options": ["A","B","C","D"], "a": 1, "explain": "<h4>🎯 ...</h4>...", "q_am": "...", "options_am": ["A","B","C","D"], "explain_am": ""}}]}}

NOTES:
{notes}
"""


def make_prompt(slug, c):
    return PROMPT.format(course=c.get("course"), title=c.get("title"), no=c.get("no"),
                         n=N_Q, notes=notes_text(c))


def cmd_list(a):
    todo = 0
    for slug, cf, c in chapters():
        d = os.path.join(DRAFTS, "%s_ch%s.json" % (slug, c.get("no")))
        st = "HAS PRACTICE" if has_practice(c) else ("draft ready" if os.path.exists(d) else "needs practice")
        todo += st == "needs practice"
        print("%-45s ch%-3s %s" % (slug, c.get("no"), st))
    print("\n%d chapter(s) still need a practice exam" % todo)


def cmd_prompt(a):
    os.makedirs(DRAFTS + "/prompts", exist_ok=True)
    n = 0
    for slug, cf, c in chapters():
        if (a and a[0] != slug) or (len(a) > 1 and str(c.get("no")) != a[1]):
            continue
        if has_practice(c) and not a:
            continue
        if len(notes_text(c)) < 200:
            print("skip %s ch%s (no notes)" % (slug, c.get("no")))
            continue
        p = "%s/prompts/%s_ch%s.txt" % (DRAFTS, slug, c.get("no"))
        open(p, "w", encoding="utf-8").write(make_prompt(slug, c))
        n += 1
    print("wrote %d prompt(s) in %s/prompts/. Paste each into Claude, save the answer as practice-drafts/<same name>.json" % (n, DRAFTS))


def fix_json(t):
    t = t.strip()
    t = re.sub(r"^```(?:json)?\s*|\s*```$", "", t)
    s, e = t.find("{"), t.rfind("}")
    t = t[s:e + 1] if s >= 0 and e > s else t
    return re.sub(r",\s*([}\]])", r"\1", t)


def parse_file(path):
    try:
        raw = open(path, encoding="utf-8-sig").read()
        try:
            d = json.loads(raw, strict=False)
        except Exception:
            d = json.loads(fix_json(raw), strict=False)
    except Exception as e:
        return None, ["not valid JSON (%s)" % e]
    if not isinstance(d, dict):
        return None, ["top level must be an object"]
    return d, []


def check_draft(path):
    d, errs = parse_file(path)
    if errs:
        return d, errs
    return check_obj(d)


def check_obj(d):
    errs = []
    for k in ("course", "chapter", "no", "practice"):
        if k not in d:
            errs.append("missing '%s'" % k)
    if errs:
        return d, errs
    qs = d["practice"]
    if not isinstance(qs, list) or not qs:
        return d, ["'practice' must be a non-empty list"]
    seen = set()
    for i, q in enumerate(qs, 1):
        w = "q%d" % i
        if not isinstance(q, dict):
            errs.append(w + ": not an object"); continue
        if not str(q.get("q", "")).strip():
            errs.append(w + ": empty question")
        o = q.get("options")
        need = 2 if q.get("type") == "true_false" else 4
        if not isinstance(o, list) or len(o) != need or not all(isinstance(x, str) and x.strip() for x in o):
            errs.append(w + ": needs exactly %d non-empty text options" % need)
        elif len(set(x.strip().lower() for x in o)) != need:
            errs.append(w + ": duplicate options")
        a = q.get("a")
        if not isinstance(a, int) or isinstance(a, bool) or not isinstance(o, list) or not 0 <= a < len(o):
            errs.append(w + ": 'a' must be a whole number matching an option")
        ex = str(q.get("explain", ""))
        if not ex.strip():
            errs.append(w + ": missing explain")
        else:
            miss = [h for h in ("Step by step", "correct answer is correct", "wrong options", "Main concept", "trick", "Similar example") if h.lower() not in ex.lower()]
            if miss:
                errs.append(w + ": explain is missing parts: " + ", ".join(miss))
            if ex.lower().count("<svg") != ex.lower().count("</svg>"):
                errs.append(w + ": unclosed <svg> in explain")
        if str(q.get("q", "")).lower().count("<svg") != str(q.get("q", "")).lower().count("</svg>"):
            errs.append(w + ": unclosed <svg> in q")
        if o and isinstance(o, list) and q.get("o") not in (None, o):
            errs.append(w + ": 'o' and 'options' must be identical")
        key = re.sub(r"\W+", " ", str(q.get("q", "")).lower()).strip()
        if key in seen:
            errs.append(w + ": duplicate question")
        seen.add(key)
        if q.get("q_am") and len(q.get("options_am", [])) != len(o or []):
            errs.append(w + ": options_am length differs")
    return d, errs


def group_drafts():
    """Files for one chapter may be split: <slug>_ch4.json or <slug>_ch4_part1.json, _part2.json ..."""
    groups, bad = {}, []
    for p in sorted(glob.glob(DRAFTS + "/*.json")):
        d, errs = parse_file(p)
        if errs or "course" not in d or "no" not in d:
            bad.append((p, errs or ["missing 'course' or 'no'"]))
            continue
        g = groups.setdefault((d["course"], str(d["no"])), {"files": [], "d": {k: v for k, v in d.items() if k != "practice"}, "practice": []})
        g["files"].append(p)
        pr = d.get("practice")
        if isinstance(pr, list):
            g["practice"].extend(pr)
        else:
            bad.append((p, ["'practice' must be a list"]))
    return groups, bad


def cmd_check(a, quiet=False):
    good = []
    groups, bad = group_drafts()
    for p, errs in bad:
        print("FAIL %s" % p)
        for e in errs:
            print("     -", e)
    for (course, no), g in sorted(groups.items()):
        d = dict(g["d"])
        for i, q in enumerate(g["practice"], 1):
            if isinstance(q, dict):
                q["id"] = i
        d["practice"] = g["practice"]
        d, errs = check_obj(d)
        name = ", ".join(os.path.basename(f) for f in g["files"])
        if not errs:
            m = [c for s, f, c in chapters() if c.get("course") == d["course"] and str(c.get("no")) == str(d["no"])]
            if len(m) != 1:
                errs.append("no single chapter matches course %r no %s" % (d["course"], d["no"]))
            elif m[0].get("title") != d["chapter"]:
                errs.append("chapter title must be exactly %r" % m[0].get("title"))
        if not errs and len(d["practice"]) < MIN_Q:
            errs.append("only %d questions; need at least %d (add the missing part file)" % (len(d["practice"]), MIN_Q))
        if errs:
            print("FAIL %s" % name)
            for e in errs[:8]:
                print("     -", e)
        else:
            print("OK   %s (%d questions)" % (name, len(d["practice"])))
            good.append((g["files"][0], d))
    return good


def cmd_merge(a):
    good = cmd_check(a)
    n = 0
    for p, d in good:
        for slug, cf, c in chapters():
            if c.get("course") == d["course"] and str(c.get("no")) == str(d["no"]):
                for i, q in enumerate(d["practice"], 1):
                    q.setdefault("id", i)
                    q.setdefault("type", "mcq")
                    q["o"] = q["options"]
                    q.setdefault("q_am", q["q"])
                    q.setdefault("options_am", q["options"])
                    q.setdefault("explain_am", "")
                item = {"kind": KIND, "title": TITLE, "title_am": TITLE_AM, "data": {"items": d["practice"]}}
                items = c["items"]
                idx = [k for k, it in enumerate(items) if it.get("kind") == KIND and it.get("title") == TITLE]
                if idx:
                    items[idx[0]] = item
                else:
                    items.append(item)
                tmp = cf + ".tmp"
                with open(tmp, "w", encoding="utf-8") as fh:
                    json.dump(c, fh, ensure_ascii=False, indent=2)
                load(tmp)  # prove it re-reads before replacing
                os.replace(tmp, cf)
                n += 1
                print("merged %d questions -> %s" % (len(d["practice"]), cf))
    print("\nmerged %d file(s). Now run: python3 scripts/validate.py" % n)


def cmd_gen(a):
    import urllib.request
    key = os.environ.get("ANTHROPIC_API_KEY")
    if not key:
        sys.exit("Set ANTHROPIC_API_KEY first (export ANTHROPIC_API_KEY=...) or use the 'prompt' command.")
    os.makedirs(DRAFTS, exist_ok=True)
    for slug, cf, c in chapters():
        if (a and a[0] != slug) or (len(a) > 1 and str(c.get("no")) != a[1]):
            continue
        out = "%s/%s_ch%s.json" % (DRAFTS, slug, c.get("no"))
        if has_practice(c) or os.path.exists(out) or len(notes_text(c)) < 200:
            continue
        body = json.dumps({"model": os.environ.get("CLAUDE_MODEL", "claude-sonnet-4-5"), "max_tokens": 8000,
                           "messages": [{"role": "user", "content": make_prompt(slug, c)}]}).encode()
        req = urllib.request.Request("https://api.anthropic.com/v1/messages", body,
                                     {"x-api-key": key, "anthropic-version": "2023-06-01",
                                      "content-type": "application/json"})
        try:
            r = json.load(urllib.request.urlopen(req, timeout=180))
            txt = "".join(b.get("text", "") for b in r["content"])
            d = json.loads(fix_json(txt), strict=False)
            open(out, "w", encoding="utf-8").write(json.dumps(d, ensure_ascii=False, indent=2))
            print("wrote", out)
        except Exception as e:
            print("FAILED %s ch%s: %s (skipped, continuing)" % (slug, c.get("no"), e))


if __name__ == "__main__":
    cmds = {"list": cmd_list, "prompt": cmd_prompt, "check": cmd_check, "merge": cmd_merge, "gen": cmd_gen}
    if len(sys.argv) < 2 or sys.argv[1] not in cmds:
        print(__doc__); sys.exit(1)
    cmds[sys.argv[1]](sys.argv[2:])
