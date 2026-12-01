import os
import json
import glob
import time
import re
import mimetypes
import urllib.request as r
import urllib.error as ue

U = os.environ["U"].rstrip("/")
K = os.environ["K"]

EX = ("questions", "quiz", "mid", "final", "mock", "test")
FREE_Q = 10


class Err(Exception):
    def __init__(self, code, body):
        super().__init__("%s %s" % (code, body))
        self.code = code
        self.body = body


def call(m, path, body=None, prefer=None, raw=None,
         ct="application/json", base="/rest/v1/", extra=None):
    h = {"apikey": K, "Content-Type": ct}

    if prefer:
        h["Prefer"] = prefer
    if extra:
        h.update(extra)

    data = raw if raw is not None else (
        json.dumps(body).encode() if body is not None else None
    )

    q = r.Request(
        U + base + path,
        method=m,
        headers=h,
        data=data
    )

    try:
        with r.urlopen(q) as x:
            t = x.read().decode()
            return json.loads(t) if t else None
    except ue.HTTPError as e:
        raise Err(e.code, e.read().decode())


def adaptive(m, path, rows, prefer=None):
    rows = [dict(x) for x in rows]

    for _ in range(10):
        try:
            return call(m, path, rows, prefer)

        except Err as e:
            mm = re.search(
                r"Could not find the '(\w+)' column",
                e.body
            )

            if e.code == 400 and mm:
                c = mm.group(1)
                print("  note: column '%s' not in database, skipped" % c)

                for x in rows:
                    x.pop(c, None)
            else:
                raise SystemExit(
                    "FAILED %s %s: %s" % (m, path, e)
                )

    raise SystemExit("too many missing columns")


def fetch(table, cols, extra="&limit=10000"):
    try:
        return call(
            "GET",
            "%s?select=%s%s" % (table, cols, extra)
        ) or [], True

    except Err:
        base = cols.replace(",edited_in_app", "")

        try:
            return call(
                "GET",
                "%s?select=%s%s" % (table, base, extra)
            ) or [], False

        except Err as e:
            raise SystemExit("FAILED read %s: %s" % (table, e))


# --------------------------------------------------
# 1. UPLOAD MEDIA
# --------------------------------------------------

for f in glob.glob("content/media/**/*", recursive=True):
    if os.path.isfile(f) and not f.endswith(".gitkeep"):
        rel = os.path.relpath(f, "content/media").replace(os.sep, "/")

        try:
            with open(f, "rb") as image_file:
                call(
                    "POST",
                    "content-media/" + rel,
                    raw=image_file.read(),
                    ct=mimetypes.guess_type(f)[0]
                    or "application/octet-stream",
                    base="/storage/v1/object/",
                    extra={"x-upsert": "true"}
                )

            print("media", rel)

        except Err as e:
            print("WARN media %s not uploaded: %s" % (rel, e))


# --------------------------------------------------
# 2. READ AND ORGANIZE CONTENT JSON FILES
#
# Supports:
#   content/subjects/global-trend/subject.json
#   content/subjects/global-trend/chapter-1.json
#   content/subjects/global-trend/chapter-2.json
#   exam files: {"exam": "mid" | "final", "course": "...", "year": 2023, "items": [...]}
#
# Also supports the old subject JSON format
# containing a "chapters" array.
# --------------------------------------------------

files = [
    f for f in sorted(
        glob.glob("content/**/*.json", recursive=True)
    )
       if os.path.basename(f) not in ("settings.json", "curriculum.json")
]

subjects = {}
folder_metadata = {}


def subject_key(year, semester, name):
    return (
        int(year),
        int(semester),
        str(name).strip()
    )


def get_subject(key):
    if key not in subjects:
        subjects[key] = {
            "name": key[2],
            "year": key[0],
            "semester": key[1],
            "chapters": [],
            "_chapter_numbers": set()
        }

    return subjects[key]


# First pass: read subject metadata and legacy subject files.
loaded = []

for f in files:
    try:
        with open(f, encoding="utf-8") as fp:
            c = json.load(fp, strict=False)
    except Exception as e:
        raise SystemExit("INVALID JSON %s: %s" % (f, e))

    if not isinstance(c, dict):
        raise SystemExit("INVALID JSON ROOT (expected object): " + f)

    loaded.append((f, c))

    if "chapters" in c:
        name = c.get("name") or c.get("course")

        if not name:
            raise SystemExit(
                "Subject file needs 'name' or 'course': " + f
            )

        key = subject_key(
            c.get("year", 1),
            c.get("semester", 1),
            name
        )

        sub = get_subject(key)

        for field in (
            "name", "name_am", "slug", "price",
            "tracks", "sort", "year", "semester"
        ):
            if field in c and c[field] is not None:
                sub[field] = c[field]

        folder_metadata[os.path.dirname(f)] = key

        # Preserve legacy files containing chapters directly.
        for chapter in c.get("chapters") or []:
            if not isinstance(chapter, dict):
                raise SystemExit(
                    "Invalid chapter entry in " + f
                )

            sub["chapters"].append(chapter)


# Second pass: add standalone chapter files and exam files.
def resolve_key(f, c, exam=False):
    parent = os.path.dirname(f)
    metadata_key = folder_metadata.get(parent)

    name = c.get("course")

    if not name and metadata_key:
        name = metadata_key[2]

    if not name:
        raise SystemExit(
            "File needs 'course' or a subject.json "
            "in the same folder: " + f
        )

    if exam:
        if metadata_key and metadata_key[2] == name:
            return metadata_key

        found = [k for k in subjects if k[2] == str(name).strip()]

        if len(found) == 1:
            return found[0]

        return subject_key(
            c.get("subject_year", 1),
            c.get("subject_semester", 1),
            name
        )

    year = c.get(
        "year",
        metadata_key[0] if metadata_key else 1
    )

    semester = c.get(
        "semester",
        metadata_key[1] if metadata_key else 1
    )

    key = subject_key(year, semester, name)

    if metadata_key and key != metadata_key:
        raise SystemExit(
            "Subject mismatch in %s. Its metadata file identifies "
            "a different course/year/semester." % f
        )

    return key


for f, c in loaded:
    # Subject metadata / legacy subject files were handled above.
    if "chapters" in c:
        continue

    if c.get("exam") in ("mid", "final", "test"):
        sub = get_subject(resolve_key(f, c, True))
        sub.setdefault("_exams", []).append((f, c))
        continue

    if "no" not in c or "items" not in c:
        raise SystemExit(
            "Chapter file must contain 'no' and 'items': " + f
        )

    sub = get_subject(resolve_key(f, c))
    sub["chapters"].append(c)


# Third pass: detect duplicate chapter numbers.
for key, sub in subjects.items():
    seen = set()

    for chapter in sub["chapters"]:
        if "no" not in chapter:
            raise SystemExit(
                "Chapter is missing 'no' in subject " + key[2]
            )

        no = int(chapter["no"])

        if no in seen:
            raise SystemExit(
                "DUPLICATE CHAPTER: %s chapter %s. "
                "Keep only one JSON file for each chapter."
                % (key[2], no)
            )

        seen.add(no)

        if "title" not in chapter or "items" not in chapter:
            raise SystemExit(
                "Chapter %s in %s needs 'title' and 'items'."
                % (no, key[2])
            )

        if not isinstance(chapter["items"], list):
            raise SystemExit(
                "Chapter items must be a list: %s chapter %s"
                % (key[2], no)
            )

    sub["chapters"].sort(key=lambda x: int(x["no"]))


# Attach exam files (mid/final) to the first chapter of the subject.
for key, sub in subjects.items():
    exams = sub.pop("_exams", [])

    if not exams:
        continue

    if not sub["chapters"]:
        sub["chapters"].append({
            "no": 0,
            "title": "Exams",
            "title_am": "ፈተናዎች",
            "items": []
        })

    first = sub["chapters"][0]
    seen_ex = set()

    for f, e in exams:
        items = e.get("items") or e.get("questions")

        if e.get("year") is None or not isinstance(items, list) or not items:
            raise SystemExit(
                "Exam file needs 'year' and a non-empty 'items': " + f
            )

        kind = e["exam"]
        year = str(e["year"])
        label = {"mid": "Mid Exam", "final": "Final Exam", "test": "Past Test"}[kind]
        title = e.get("title") or "%s %s" % (label, year)
        sig = (kind, year, title)

        if sig in seen_ex:
            raise SystemExit("DUPLICATE EXAM %s in %s" % (sig, f))

        seen_ex.add(sig)

        item = {
            "kind": kind,
            "title": title,
            "data": {"year": year, "items": items}
        }

        if e.get("title_am"):
            item["title_am"] = e["title_am"]

        first["items"].append(item)


# --------------------------------------------------
# 3. READ EXISTING SUPABASE DATA
# --------------------------------------------------

ex_courses, hc = fetch(
    "courses",
    "id,year,semester,title,edited_in_app"
)

ex_chs, hh = fetch(
    "chapters",
    "id,course_id,no,edited_in_app"
)

ecourse = {
    (c["year"], c["semester"], c["title"]): c
    for c in ex_courses
}

ech = {
    (c["course_id"], c["no"]): c
    for c in ex_chs
}

keep_c = set()
keep_ch = set()


# --------------------------------------------------
# 4. UPLOAD SUBJECTS AND CHAPTERS
# --------------------------------------------------

for (y, s, name), sub in subjects.items():

    cur = ecourse.get((y, s, name))

    if cur and cur.get("edited_in_app"):
        cid = cur["id"]
        print("SKIP course (edited in app):", name)

    else:
        row = {
            "year": y,
            "semester": s,
            "title": name,
            "name_am": sub.get("name_am"),
            "slug": sub.get("slug"),
            "price": sub.get("price"),
            "tracks": sub.get("tracks"),
            "sort": sub.get("sort")
        }

        row = {
            k: v for k, v in row.items()
            if v is not None
        }

        result = adaptive(
            "POST",
            "courses?on_conflict=year,semester,title",
            [row],
            "resolution=merge-duplicates,return=representation"
        )

        if not result:
            raise SystemExit(
                "Could not retrieve course ID for " + name
            )

        cid = result[0]["id"]

    keep_c.add(cid)

    for c in sub["chapters"]:

        no = int(c["no"])

        free = (
            bool(c["is_free"])
            if "is_free" in c
            else (
                bool(c["free"])
                if "free" in c
                else no == 1
            )
        )

        cc = ech.get((cid, no))
        keep_ch.add((cid, no))

        if cc and cc.get("edited_in_app"):
            print(
                "SKIP chapter (edited in app):",
                name,
                no
            )
            continue

        chapter_row = {
            "course_id": cid,
            "no": no,
            "title": c["title"],
            "title_am": c.get("title_am"),
            "is_free": free
        }

        chapter_row = {
            k: v for k, v in chapter_row.items()
            if v is not None
        }

        result = adaptive(
            "POST",
            "chapters?on_conflict=course_id,no",
            [chapter_row],
            "resolution=merge-duplicates,return=representation"
        )

        if not result:
            raise SystemExit(
                "Could not retrieve chapter ID: %s chapter %s"
                % (name, no)
            )

        chid = result[0]["id"]

        flt = "chapter_content?chapter_id=eq.%d" % chid

        if hh:
            flt += "&or=(edited_in_app.is.null,edited_in_app.eq.false)"

        call("DELETE", flt)

        rows = []

        for it in c["items"]:
            if not isinstance(it, dict):
                raise SystemExit(
                    "Invalid item in %s chapter %s"
                    % (name, no)
                )

            if "kind" not in it or "title" not in it or "data" not in it:
                raise SystemExit(
                    "Each item needs kind, title, and data: "
                    "%s chapter %s" % (name, no)
                )

            d = it["data"]

            base = {
                "chapter_id": chid,
                "kind": it["kind"],
                "title": it["title"]
            }

            if it.get("title_am"):
                base["title_am"] = it["title_am"]

            if it["kind"] in ("mid", "final", "test"):
                rows.append(
                    dict(
                        base,
                        part=0,
                        premium_part=True,
                        data=dict(d, total=len(d.get("items", [])))
                    )
                )

            elif it["kind"] in EX:
                qs = d.get("items", [])
                total = len(qs)

                if free:
                    rows.append(
                        dict(
                            base,
                            part=0,
                            premium_part=False,
                            data=dict(d, total=total)
                        )
                    )

                elif total > FREE_Q:
                    rows.append(
                        dict(
                            base,
                            part=0,
                            premium_part=False,
                            data=dict(
                                d,
                                items=qs[:FREE_Q],
                                total=total
                            )
                        )
                    )

                    rows.append(
                        dict(
                            base,
                            part=1,
                            premium_part=True,
                            data=dict(
                                d,
                                items=qs[FREE_Q:]
                            )
                        )
                    )

                else:
                    rows.append(
                        dict(
                            base,
                            part=0,
                            premium_part=True,
                            data=dict(d, total=total)
                        )
                    )

            else:
                rows.append(
                    dict(
                        base,
                        part=0,
                        premium_part=not free,
                        data=d
                    )
                )

        if rows:
            adaptive("POST", "chapter_content", rows)

        print(
            "OK",
            name,
            "Y%d S%d" % (y, s),
            "chapter",
            no,
            "free" if free else "premium"
        )


# --------------------------------------------------
# 5. REMOVE CONTENT NO LONGER IN REPOSITORY
# --------------------------------------------------

for ch in ex_chs:
    if (
        (ch["course_id"], ch["no"]) not in keep_ch
        and not ch.get("edited_in_app")
    ):
        call(
            "DELETE",
            "chapters?id=eq.%d" % ch["id"]
        )
        print("Removed chapter", ch["id"])


for co in ex_courses:
    if (
        co["id"] not in keep_c
        and not co.get("edited_in_app")
    ):
        call(
            "DELETE",
            "courses?id=eq.%d" % co["id"]
        )
        print("Removed course", co["id"])


# --------------------------------------------------
# 6. SETTINGS
# --------------------------------------------------

if os.path.exists("content/settings.json"):
    with open("content/settings.json", encoding="utf-8") as fp:
        st = json.load(fp)

    force = os.environ.get("FORCE_SETTINGS") == "1"

    call(
        "POST",
        "settings?on_conflict=key",
        [
            {"key": k, "value": str(v)}
            for k, v in st.items()
        ],
        "resolution=merge-duplicates"
        if force
        else "resolution=ignore-duplicates"
    )

    print(
        "OK settings (%s)"
        % ("overwritten" if force else "new keys only")
    )


# --------------------------------------------------
# 7. UPDATE APP CONTENT VERSION
# --------------------------------------------------

call(
    "PATCH",
    "content_version?id=eq.1",
    {"version": int(time.time())}
)

print("Done. Users will see the update banner.")
