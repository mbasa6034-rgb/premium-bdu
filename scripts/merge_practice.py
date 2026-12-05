"""Merge a generated practice exam into its chapter file.

Usage:  python3 scripts/merge_practice.py practice-drafts/<file>.json [more files...]

The draft file looks like:
  {"course": "...", "chapter": "...", "no": 3, "practice": [ ...questions... ]}

The script finds the chapter file under content/subjects/ (same course,
same chapter number, and same chapter title), then adds or replaces one
item in its "items" list:
  {"kind": "practice", "title": "Practice Exam", "title_am": "...", "data": {"items": [...]}}
Notes and other items in the chapter are left untouched.
"""
import glob
import json
import os
import re
import sys

KIND = "practice"
TITLE = "Practice Exam"
TITLE_AM = "የልምምድ ፈተና"


def load(path):
    with open(path, encoding="utf-8-sig") as fh:
        return json.load(fh, strict=False)


def find_chapter(course, no, title):
    hits = []
    for f in glob.glob("content/subjects/*/*.json"):
        if os.path.basename(f).strip() in ("subject.json",):
            continue
        try:
            c = load(f)
        except Exception:
            continue
        if not isinstance(c, dict) or c.get("exam") or "items" not in c:
            continue
        try:
            same_no = int(c.get("no")) == int(no)
        except (TypeError, ValueError):
            continue
        if c.get("course") == course and same_no:
            hits.append((f, c))
    if len(hits) != 1:
        sys.exit("Expected exactly 1 chapter file for %r chapter %s, found %d: %s"
                 % (course, no, len(hits), [h[0] for h in hits]))
    f, c = hits[0]
    if c.get("title") != title:
        sys.exit("Chapter title mismatch in %s:\n  chapter file: %r\n  draft file:   %r"
                 % (f, c.get("title"), title))
    return f, c


for draft in sys.argv[1:]:
    d = load(draft)
    for k in ("course", "chapter", "no", "practice"):
        if k not in d:
            sys.exit("%s: missing '%s'" % (draft, k))
    if not isinstance(d["practice"], list) or not d["practice"]:
        sys.exit("%s: 'practice' must be a non-empty list" % draft)

    path, ch = find_chapter(d["course"], d["no"], d["chapter"])
    item = {"kind": KIND, "title": TITLE, "title_am": TITLE_AM,
            "data": {"items": d["practice"]}}

    items = ch["items"]
    idx = [i for i, it in enumerate(items)
           if it.get("kind") == KIND and it.get("title") == TITLE]
    if idx:
        items[idx[0]] = item
        action = "replaced"
    else:
        items.append(item)
        action = "added"

    with open(path, "w", encoding="utf-8") as fh:
        json.dump(ch, fh, ensure_ascii=False, indent=2)
    print("%s practice exam (%d questions) in %s" % (action, len(d["practice"]), path))
