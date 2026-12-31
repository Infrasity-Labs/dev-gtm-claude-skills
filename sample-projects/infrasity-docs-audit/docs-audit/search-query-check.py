#!/usr/bin/env python3
"""Query-to-page check for the Infrasity docs.

Usage:
  python3 docs-audit/search-query-check.py docs-audit/search-export-template.csv   # your export
  python3 docs-audit/search-query-check.py --probe docs-audit/probe-queries.txt    # no counts

Export columns (header row required, extra columns ignored):
  query,searches,clicks,zero_results   (clicks and zero_results optional; sessions optional)
Run from the project folder. Reads docs/*.md only. Writes nothing, prints Markdown.
Changelog and documentation-updates are ranked last so history text does not hide the real page.
Landing status: TITLE (all query words in page title), HEADING (in one heading),
BODY (all words on page, no title or heading), PARTIAL (some words), NONE.
Masks emails and long digit IDs in queries before printing.
"""
import csv, re, sys, glob, os, collections

def stem(w):
    w = w.lower()
    for s in ("ing", "es", "s"):
        if len(w) > 4 and w.endswith(s):
            return w[: -len(s)]
    return w

def toks(s):
    return [stem(w) for w in re.findall(r"[a-z0-9]+", s.lower())]

def mask(q):
    q = re.sub(r"[\w.+-]+@[\w-]+\.[\w.]+", "<email>", q)
    return re.sub(r"\b\d{6,}\b", "<id>", q)

STOP = {"the", "a", "an", "to", "how", "do", "i", "my", "in", "of", "for", "and", "on", "is", "can", "what", "with", "it"}

def load_pages():
    pages = []
    for f in sorted(glob.glob("docs/**/*.md", recursive=True)):
        t = open(f, encoding="utf-8").read()
        m = re.search(r"^url:\s*(\S+)", t, re.M)
        title = re.search(r"^title:\s*(.+)$", t, re.M)
        heads = re.findall(r"^#{2,4}\s+(.+?)(?:\s*\[#.*)?$", t, re.M)
        url = m.group(1) if m else f
        # 'Overview' pages are ambiguous: prefix the parent section for title matching
        tt = (title.group(1) if title else "")
        parent = os.path.basename(os.path.dirname(f))
        pages.append(dict(url=url, title=tt, ttoks=set(toks(tt + " " + parent.replace("-", " ") + " " + os.path.basename(f)[:-3].replace("-", " "))),
                          htoks=[set(toks(h)) for h in heads], btoks=set(toks(t))))
    return pages

def check(q, pages):
    qt = [w for w in toks(q) if w not in STOP] or toks(q)
    if not qt:
        return "NONE", "none"
    qs = set(qt)
    best = ("NONE", "none", 0)
    rank = {"TITLE": 4, "HEADING": 3, "BODY": 2, "PARTIAL": 1, "NONE": 0}
    for p in pages:
        if qs <= p["ttoks"]: st = "TITLE"
        elif any(qs <= h for h in p["htoks"]): st = "HEADING"
        elif qs <= p["btoks"]: st = "BODY"
        elif qs & p["btoks"] and len(qs & p["btoks"]) * 2 >= len(qs): st = "PARTIAL"
        else: continue
        score = rank[st] * 100 + len(qs & p["btoks"])
        if p["url"].endswith(("/changelog", "/documentation-updates")): score -= 150  # history pages: last resort
        if score > best[2]: best = (st, p["url"], score)
    return best[0], best[1]

def main():
    pages = load_pages()
    a = sys.argv[1:]
    probe = a and a[0] == "--probe"
    path = a[1] if probe else (a[0] if a else None)
    if not path: sys.exit(__doc__)
    rows = []
    if probe:
        rows = [dict(query=l.strip(), searches="") for l in open(path) if l.strip() and not l.startswith("#")]
    else:
        rows = list(csv.DictReader(open(path, encoding="utf-8")))
    merged = collections.OrderedDict()
    for r in rows:
        raw = mask(r["query"]).strip().lower()
        key = " ".join(toks(raw))
        d = merged.setdefault(key, dict(raws=set(), s=0, c=0, z=0, hasc=False, hasz=False, label=raw))
        d["raws"].add(raw)
        n = int(r.get("searches") or 0); d["s"] += n
        if r.get("clicks") not in (None, ""): d["c"] += int(r["clicks"]); d["hasc"] = True
        if r.get("zero_results") not in (None, ""): d["z"] += int(r["zero_results"]); d["hasz"] = True
    print("| query | variants merged | searches | CTR | zero-result rate | landing | page |")
    print("|---|---|---|---|---|---|---|")
    for k, d in sorted(merged.items(), key=lambda x: -x[1]["s"]):
        st, url = check(d['label'], pages)
        ctr = f"{d['c']/d['s']:.0%}" if d["hasc"] and d["s"] else "n/a"
        zr = f"{d['z']/d['s']:.0%}" if d["hasz"] and d["s"] else "n/a"
        print(f"| {d['label']} | {', '.join(sorted(d['raws']))} | {d['s'] or 'n/a'} | {ctr} | {zr} | {st} | {url} |")
    comp = os.environ.get("COMPETITORS", "")
    if comp:
        names = [c.strip().lower() for c in comp.split(",")]
        print("\nCompetitor queries:", [d["label"] for d in merged.values() if any(n in d["label"] for n in names)])

main()
