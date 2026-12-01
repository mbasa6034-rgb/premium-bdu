import json
import glob
import os
import re
import sys

E = []
W = []


def err(message):
    E.append(message)


EX = ("questions", "quiz", "mid", "final", "mock", "test")
KINDS = ("notes",) + EX

IMG = re.compile(
    r'^[a-z0-9][a-z0-9/_.-]*\.(png|jpe?g|webp|svg|gif)$'
)


def img_ok(src, where):
    if not isinstance(src, str):
        return

    if re.match(r'^(https?:|data:)', src):
        return

    s = re.sub(r'^/?(media/)?', '', src)

    if not IMG.match(s):
        err(
            "%s: bad image name '%s' "
            "(lowercase letters, digits, - _ . / only)"
            % (where, src)
        )
    elif not os.path.exists(
        os.path.join("content", "media", s)
    ):
        err(
            "%s: image file missing content/media/%s"
            % (where, s)
        )


def imgs(obj, where):
    for m in re.findall(
        r'src=\\?["\']([^"\'\\]+)',
        json.dumps(obj, ensure_ascii=False)
    ):
        img_ok(m, where)

    if isinstance(obj, dict):
        for k in ("img", "image"):
            if isinstance(obj.get(k), str):
                img_ok(obj[k], where)


def check_q(q, i, where, ids):
    w = "%s q%d" % (where, i + 1)

    if not isinstance(q, dict):
        err(w + ": not an object")
        return

    if not (
        q.get("q")
        or q.get("question")
        or q.get("text")
    ):
        err(w + ": missing question text")

    o = (
        q.get("options")
        or q.get("o")
        or q.get("choices")
    )

    if not isinstance(o, list) or len(o) < 2:
        err(w + ": needs at least 2 options")
        return

    a = q.get(
        "answer",
        q.get("a", q.get("correct"))
    )

    if a is None:
        err(w + ": missing answer")

    elif isinstance(a, int):
        if not 0 <= a < len(o):
            err(w + ": answer index out of range")

    elif isinstance(a, str):
        if not (
            (len(a) == 1 and
             "ABCDEFGH".find(a.upper()) in range(len(o)))
            or a in o
        ):
            err(
                w + ": answer '%s' not found in options"
                % a
            )

    else:
        err(w + ": bad answer type")

    if "id" in q:
        if q["id"] in ids:
            err(w + ": duplicate id %s" % q["id"])
        ids.add(q["id"])

    imgs(q, w)


def check_am(items, where):
    am = [
        any(k.endswith("_am") for k in q)
        for q in items
        if isinstance(q, dict)
    ]

    if any(am) and not all(am):
        W.append(
            "%s: some questions have Amharic fields "
            "and some do not" % where
        )

    for i, q in enumerate(items):
        if isinstance(q, dict) and q.get("q_am"):
            if len(q.get("options_am", [])) != len(
                q.get("options", [])
            ):
                err(
                    "%s q%d: options_am length differs "
                    "from options" % (where, i + 1)
                )

            if q.get("explain") and not q.get("explain_am"):
                W.append(
                    "%s q%d: explain_am missing"
                    % (where, i + 1)
                )


def check_exam(c, where):
    if c.get("year") is None:
        err(where + ": exam needs 'year'")

    qs = c.get("items") or c.get("questions")

    if not isinstance(qs, list) or not qs:
        err(where + ": exam has no questions")
        return

    ids = set()

    for i, q in enumerate(qs):
        check_q(q, i, where, ids)

    check_am(qs, where)


def check_chapter(c, where, free_default=None):
    if not isinstance(c, dict):
        err(where + ": chapter must be an object")
        return

    for k in ("no", "title"):
        if k not in c:
            err(where + ": missing '%s'" % k)

    if not c.get("title_am"):
        W.append(where + ": title_am missing")

    items = c.get("items", [])

    if not isinstance(items, list):
        err(where + ": items must be an array")
        return

    if not items:
        err(where + ": chapter has no items")
        return

    ids = set()

    for j, it in enumerate(items):
        w = "%s item%d" % (where, j + 1)

        if not isinstance(it, dict):
            err(w + ": item must be an object")
            continue

        k = it.get("kind")

        if k not in KINDS:
            err(w + ": kind must be one of %s" % (KINDS,))
            continue

        if not it.get("title"):
            err(w + ": missing title")

        d = it.get("data")

        if not isinstance(d, dict):
            err(w + ": missing data")
            continue

        if k == "notes":
            if not isinstance(d.get("html"), str) or not d.get("html", "").strip():
                err(w + ": notes html is empty")
            imgs(d, w)

        else:
            qs = d.get("items")

            if not isinstance(qs, list) or not qs:
                err(w + ": no questions")
            else:
                for i, q in enumerate(qs):
                    check_q(q, i, w, ids)

                check_am(qs, w)


slugs = set()

files = [
    f for f in sorted(
        glob.glob("content/**/*.json", recursive=True)
    )
    if os.path.basename(f) not in ("settings.json", "curriculum.json")
]

for f in files:
    try:
        with open(f, encoding="utf-8-sig") as file:
            c = json.load(file, strict=False)

    except Exception as e:
        err("%s: invalid JSON (%s)" % (f, e))
        continue

    if not isinstance(c, dict):
        err(f + ": top-level JSON value must be an object")
        continue

    elif "chapters" in c:
        for k in (
            "slug",
            "name",
            "year",
            "semester",
            "tracks"
        ):
            if k not in c:
                err("%s: missing '%s'" % (f, k))

        if not c.get("name_am"):
            W.append(f + ": name_am missing")

        slug = c.get("slug")

        if slug in slugs:
            err(
                "%s: duplicate slug %s"
                % (f, slug)
            )

        if slug:
            slugs.add(slug)

        t = c.get("tracks")

        if not (
            isinstance(t, list)
            and t
            and all(x in ("natural", "social") for x in t)
        ):
            err(
                f + ": tracks must be a LIST such as "
                "[\"natural\"], [\"social\"] or "
                "[\"natural\", \"social\"] (the word \"all\" "
                "breaks the database upload)"
            )

        chapters = c.get("chapters")

        # Empty chapters are allowed for registered subjects.
        if not isinstance(chapters, list):
            err(f + ": chapters must be an array")
            continue

        nos = set()

        for ch in chapters:
            if not isinstance(ch, dict):
                err(f + ": chapter must be an object")
                continue

            no = ch.get("no")

            if no in nos:
                err(
                    "%s: duplicate chapter no %s"
                    % (f, no)
                )

            nos.add(no)

            check_chapter(
                ch,
                "%s ch%s" % (f, no)
            )

    elif c.get("exam") in ("mid", "final", "test"):
        check_exam(c, f)

    elif "items" in c:
        check_chapter(c, f)

    elif "course" in c and "chapter" in c:
        # Import-source format used by scripts/import-content.mjs.

        if not str(c.get("course", "")).strip():
            err(f + ": missing course name")

        if not str(c.get("chapter", "")).strip():
            err(f + ": missing chapter title")

        notes = c.get("notes")

        if notes is not None:
            if (
                not isinstance(notes, dict)
                or not isinstance(notes.get("html"), str)
                or not notes.get("html", "").strip()
            ):
                err(
                    f + ": notes.html is missing or empty"
                )
            else:
                imgs(notes, f + " notes")

        for field in ("questions", "practice"):
            qs = c.get(field, [])

            if not isinstance(qs, list):
                err(
                    f + ": '{field}' must be an array"
                )
                continue

            ids = set()

            for i, q in enumerate(qs):
                check_q(q, i, f + " " + field, ids)

            check_am(qs, f + " " + field)

        if (
            not notes
            and not c.get("questions")
            and not c.get("practice")
        ):
            err(
                f + ": no notes, questions, "
                "or practice content found"
            )

    else:
        err(
            f + ": unknown format "
            "(needs 'chapters', legacy 'items', "
            "or import-source 'course'/'chapter')"
        )


# Validate translations

try:
    with open("i18n/en.json", encoding="utf-8") as file:
        en = json.load(file)

    with open("i18n/am.json", encoding="utf-8") as file:
        am = json.load(file)

except Exception as e:
    err("i18n: cannot load translation files (%s)" % e)
    en = {}
    am = {}

if isinstance(en, dict) and isinstance(am, dict):
    for k in sorted(set(en) - set(am)):
        err("i18n: key '%s' missing in am.json" % k)

    for k in sorted(set(am) - set(en)):
        err("i18n: key '%s' missing in en.json" % k)

    for k, v in am.items():
        if not isinstance(v, str) or not v.strip():
            err("i18n: empty or invalid am value for %s" % k)

        elif sorted(re.findall(r"\{\w+\}", v)) != sorted(
            re.findall(r"\{\w+\}", en.get(k, ""))
        ):
            err(
                "i18n: placeholders differ in '%s'" % k
            )


# Validate translation keys used in JavaScript

used = set()

for f in glob.glob("app/assets/www/*.js"):
    if f.endswith("i18n-data.js"):
        continue

    try:
        with open(f, encoding="utf-8") as file:
            s = file.read()
    except Exception as e:
        err("%s: cannot read JavaScript (%s)" % (f, e))
        continue

    for call in re.findall(
        r"\b(?:T|tt)\(([^()]*(?:\([^()]*\)[^()]*)*)\)",
        s
    ):
        for k in re.findall(
            r"(?:^|[?:])\s*'([a-z0-9_]+)'(?!\s*\+)",
            call
        ):
            used.add(k)

for k in sorted(used):
    if k not in en and not k.endswith("_"):
        err(
            "i18n: key '%s' used in code "
            "but missing in en.json" % k
        )


# ---------------------------------------------------------------
# PERMANENT CHECKS: folders, names, tracks, order, chapter numbers
# ---------------------------------------------------------------

def load_json(path):
    try:
        with open(path, encoding="utf-8-sig") as fh:
            return json.load(fh, strict=False)
    except Exception:
        return None


plan = {}
plan_path = "content/curriculum.json"

if os.path.exists(plan_path):
    cj = load_json(plan_path)

    if not isinstance(cj, dict) or not isinstance(cj.get("subjects"), list):
        err(plan_path + ": needs a 'subjects' list")
    else:
        used = {"natural": {}, "social": {}}

        for e in cj["subjects"]:
            slug = e.get("slug")
            tr = [t for t in ("natural", "social") if e.get(t)]

            if not slug or not e.get("name") or not tr:
                err(plan_path + ": bad entry %r" % (e,))
                continue

            nums = {e[t] for t in tr}

            if len(nums) != 1:
                err("%s: %s must have the same number in both tracks" % (plan_path, slug))
                continue

            for t in tr:
                if e[t] in used[t]:
                    err("%s: number %s used twice in %s track (%s, %s)"
                        % (plan_path, e[t], t, used[t][e[t]], slug))
                used[t][e[t]] = slug

            plan[slug] = {
                "name": e["name"],
                "tracks": tr,
                "sort": nums.pop(),
                "year": cj.get("year", 1),
                "semester": cj.get("semester", 1),
            }

for sj in sorted(glob.glob("content/subjects/*/subject.json")):
    folder = os.path.dirname(sj)
    slug = os.path.basename(folder)
    sub = load_json(sj)

    if not isinstance(sub, dict):
        continue

    if sub.get("slug") != slug:
        err("%s: slug '%s' must equal the folder name '%s'" % (sj, sub.get("slug"), slug))

    if plan:
        exp = plan.get(slug)

        if not exp:
            W.append("%s: not listed in content/curriculum.json" % sj)
        else:
            if sub.get("name") != exp["name"]:
                err("%s: name must be exactly '%s' (curriculum.json)" % (sj, exp["name"]))
            if sub.get("tracks") != exp["tracks"]:
                err("%s: tracks must be %s (curriculum.json)" % (sj, json.dumps(exp["tracks"])))
            if sub.get("sort") != exp["sort"]:
                err("%s: sort must be %s (curriculum.json)" % (sj, exp["sort"]))
            if sub.get("year") != exp["year"] or sub.get("semester") != exp["semester"]:
                err("%s: year/semester must be %s/%s (curriculum.json)"
                    % (sj, exp["year"], exp["semester"]))

    seen = {}

    for cf in sorted(glob.glob(folder + "/chapter-*.json")):
        ch = load_json(cf)

        if not isinstance(ch, dict):
            continue

        if ch.get("course") != sub.get("name"):
            err("%s: course '%s' must be exactly '%s' (the subject name in subject.json)"
                % (cf, ch.get("course"), sub.get("name")))

        if ch.get("year", 1) != sub.get("year") or ch.get("semester", 1) != sub.get("semester"):
            err("%s: year/semester must match subject.json" % cf)

        m = re.search(r"chapter-(\d+)\.json$", cf)

        if m and ch.get("no") != int(m.group(1)):
            err("%s: file name says chapter %s but \"no\" is %s"
                % (cf, m.group(1), ch.get("no")))

        seen.setdefault(ch.get("no"), []).append(cf)

    for no, fl in seen.items():
        if len(fl) > 1:
            err("duplicate chapter %s in %s: %s" % (no, folder, ", ".join(fl)))

for cf in sorted(glob.glob("content/subjects/*/chapter-*.json")):
    if not os.path.exists(os.path.join(os.path.dirname(cf), "subject.json")):
        err(cf + ": folder has no subject.json")

for cf in sorted(glob.glob("content/subjects/*.json")):
    W.append(cf + ": loose file; put it in its own folder content/subjects/<slug>/")



# Print results

for w in W:
    print("WARN", w)

for e in E:
    print("ERROR", e)

print(
    "validated %d content file(s); "
    "%d error(s), %d warning(s)"
    % (len(files), len(E), len(W))
)

sys.exit(1 if E else 0)
