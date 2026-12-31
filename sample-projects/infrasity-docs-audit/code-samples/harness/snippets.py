#!/usr/bin/env python3
"""Docs snippet runner. Standard library only (Python 3.12). Exit 1 on any failure.

Usage: snippets.py [--docs DIR] [--mode pr|nightly] [--report FILE] [--inventory]
Markers (see README): info-string attributes `snippet=<class>` or a comment line
`<!-- snippet: <class> reason="..." -->` directly above the fence.
Classes: syntax | run | sample | skip | destructive
"""
import argparse, json, os, re, shlex, shutil, subprocess, sys, tempfile, time
from collections import Counter
from pathlib import Path

CLASSES = {"syntax", "run", "sample", "skip", "destructive"}
FENCE = re.compile(r"^(?P<ind>[ \t]*)(?P<tick>`{3,})(?P<info>[^\n`]*)\n(?P<body>.*?)^(?P=ind)(?P=tick)[ \t]*$", re.S | re.M)
MARK_COMMENT = re.compile(r"<!--\s*snippet:\s*(\w+)(?:\s+reason=\"([^\"]*)\")?\s*-->\s*$")
SCHEMA_DIR = Path(__file__).parent / "schemas"
TIMEOUT = int(os.environ.get("SNIPPET_TIMEOUT", "20"))


def dedent(body, ind):
    return "".join(l[len(ind):] if l.startswith(ind) else l.lstrip(" \t") if not l.strip() else l
                   for l in body.splitlines(True))


def extract(path):
    text = path.read_text(encoding="utf-8")
    out = []
    for m in FENCE.finditer(text):
        line = text.count("\n", 0, m.start()) + 1
        info = m.group("info").strip()
        lang = (info.split() or [""])[0]
        attrs = dict(re.findall(r'(\w+)=("[^"]*"|\S+)', info))
        attrs = {k: v.strip('"') for k, v in attrs.items()}
        cls = attrs.get("snippet")
        before = text[:m.start()].rstrip("\n").splitlines()
        if cls is None and before:
            c = MARK_COMMENT.search(before[-1].strip())
            if c:
                cls = c.group(1)
        out.append(dict(file=str(path), line=line, lang=lang or "text", cls=cls, attrs=attrs,
                        body=dedent(m.group("body"), m.group("ind"))))
    return out


def sh_syntax(s):
    r = subprocess.run(["bash", "-n"], input=s["body"], text=True, capture_output=True, timeout=TIMEOUT)
    return r.returncode == 0, r.stderr.strip()


def curl_payloads(body):
    """Yield (url, json_text) for each curl call, without running curl."""
    toks = shlex.split(body.replace("\\\n", " "))
    calls, cur = [], None
    for t in toks:
        if t == "curl":
            cur = []; calls.append(cur)
        elif cur is not None:
            cur.append(t)
    for c in calls:
        url = next((t for t in c if t.startswith("http")), None)
        data = next((c[i + 1] for i, t in enumerate(c) if t in ("-d", "--data", "--data-raw") and i + 1 < len(c)), None)
        yield url, data


def check_schema(obj, schema):
    errs = []
    for k in schema.get("required", []):
        if k not in obj:
            errs.append(f"missing required field {k}")
    for k, v in obj.items():
        p = schema["properties"].get(k)
        if p is None:
            if schema.get("additionalProperties") is False:
                errs.append(f"unknown field {k}")
            continue
        if p["type"] == "string":
            if not isinstance(v, str): errs.append(f"{k} must be string"); continue
            if len(v) < p.get("minLength", 0) or len(v) > p.get("maxLength", 10**9):
                errs.append(f"{k} length {len(v)} outside limits")
        if p["type"] == "array":
            if not isinstance(v, list): errs.append(f"{k} must be array"); continue
            if len(v) > p.get("maxItems", 10**9): errs.append(f"{k} has too many entries")
            for i in v:
                if not isinstance(i, str) or len(i) > p["items"]["maxLength"]: errs.append(f"{k} entry invalid")
    return errs


def curl_check(s):
    """Static check: JSON body parses and matches schema chosen by `schema=` attribute."""
    errs = []
    for url, data in curl_payloads(s["body"]):
        if data is None:
            continue
        try:
            obj = json.loads(data)
        except json.JSONDecodeError as e:
            errs.append(f"{url}: body is not valid JSON: {e}")
            continue
        name = s["attrs"].get("schema")
        if name:
            errs += [f"{url}: {e}" for e in check_schema(obj, json.loads((SCHEMA_DIR / f"{name}.json").read_text()))]
    return not errs, "; ".join(errs)


def ts_syntax(s):
    if not shutil.which("npx"):
        return None, "npx not available"
    with tempfile.NamedTemporaryFile("w", suffix=".ts", delete=False) as f:
        f.write(s["body"])
    try:
        r = subprocess.run(["npx", "--yes", "esbuild@0.24.0", f.name, "--log-level=error", "--outfile=/dev/null"],
                           capture_output=True, text=True, timeout=120)
        return r.returncode == 0, (r.stderr or r.stdout).strip()
    finally:
        os.unlink(f.name)


def json_syntax(s):
    try:
        json.loads(s["body"]); return True, ""
    except json.JSONDecodeError as e:
        return False, str(e)


def run_cmd(s):
    """Only for `run` or `sample`: execute in a throwaway dir with a scrubbed env and a timeout."""
    env = {"PATH": os.environ["PATH"], "HOME": tempfile.gettempdir(), "CI": "1"}
    for name in s["attrs"].get("env", "").split(","):
        if name and name in os.environ: env[name] = os.environ[name]
    with tempfile.TemporaryDirectory() as d:
        if s["cls"] == "sample":
            src = s["attrs"].get("fixture")
            if src: shutil.copytree(src, d, dirs_exist_ok=True)
        r = subprocess.run(["bash", "-eu", "-o", "pipefail", "-c", s["body"]], cwd=d, env=env,
                           text=True, capture_output=True, timeout=TIMEOUT)
    out = r.stdout
    exp = s["attrs"].get("expect")  # regex; omit to assert exit code only
    if r.returncode != 0:
        return False, f"exit {r.returncode}: {r.stderr.strip()[:300]}"
    if exp and not re.search(exp, out):
        return False, f"stdout did not match /{exp}/"
    return True, ""


def check_snippet(s, mode):
    lang, cls = s["lang"], s["cls"]
    if cls is None:
        return "fail", "no snippet marker (add snippet=<class>)"
    if cls not in CLASSES:
        return "fail", f"unknown class {cls}"
    if cls in ("skip", "destructive"):
        return "skip", s["attrs"].get("reason", "")
    if s["attrs"].get("quarantine"):  # e.g. quarantine=DOCS-123: runs, never fails the build
        st, msg = check_snippet({**s, "attrs": {k: v for k, v in s["attrs"].items() if k != "quarantine"}}, mode)
        return ("quarantined" if st == "fail" else st), f"{s['attrs']['quarantine']}: {msg}"
    checks = []
    if lang in ("bash", "sh", "shell"):
        checks.append(sh_syntax)
        if "curl" in s["body"]: checks.append(curl_check)
    elif lang in ("ts", "tsx", "js", "jsx", "typescript", "javascript"):
        checks.append(ts_syntax)
    elif lang == "json":
        checks.append(json_syntax)
    elif lang == "text":
        return "skip", "output or prose block"
    else:
        return "fail", f"no checker for language {lang}"
    for c in checks:
        ok, msg = c(s)
        if ok is None: return "skip", msg
        if not ok: return "fail", msg
    if cls in ("run", "sample") and lang in ("bash", "sh", "shell") and (mode == "nightly" or s["attrs"].get("pr") == "1"):
        ok, msg = run_cmd(s)
        if not ok: return "fail", msg
        return "pass", "executed"
    return "pass", "syntax"


# ---------- links and anchors ----------
LINK = re.compile(r"\]\((/[^)\s]*)\)")
HEAD = re.compile(r"\[#([a-z0-9-]+)\]\s*$", re.M)
SLUG_STRIP = re.compile(r"[^\w\s-]")


def slug(h):
    return re.sub(r"\s", "-", SLUG_STRIP.sub("", h.lower()).strip())


def anchors(path):
    t = path.read_text(encoding="utf-8")
    a = set(HEAD.findall(t))
    for m in re.finditer(r"^#{1,6}\s+(.*?)(?:\s*\[#[^\]]*\])?\s*$", t, re.M):
        a.add(slug(m.group(1)))
    return a


def check_links(docs, static_ok):
    pages = {}
    for p in docs.rglob("*.md"):
        rel = p.relative_to(docs).with_suffix("").as_posix()
        pages[rel] = p
        if rel.endswith("/index") or rel == "index":
            pages[rel[: -len("index")].rstrip("/")] = p
    cache, fails, n = {}, [], 0
    for p in docs.rglob("*.md"):
        for m in LINK.finditer(p.read_text(encoding="utf-8")):
            n += 1
            target, _, frag = m.group(1).partition("#")
            key = target.strip("/")
            if target in static_ok or key.rsplit("/", 1)[0] in ("images",) or key.startswith("images/"):
                continue
            if key not in pages:
                fails.append(f"{p}: broken link {m.group(1)}"); continue
            if frag:
                cache.setdefault(key, anchors(pages[key]))
                if frag not in cache[key]:
                    fails.append(f"{p}: missing anchor {m.group(1)}")
    return n, fails


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--docs", default="docs")
    ap.add_argument("--mode", choices=["pr", "nightly"], default="pr")
    ap.add_argument("--report", default="snippet-report.json")
    ap.add_argument("--static-ok", default="/llms.txt,/llms-full.txt,/sitemap.xml", help="site-level paths that are not docs pages")
    ap.add_argument("--allow-unmarked", action="store_true", help="stage 1 rollout: report unmarked snippets as warnings")
    a = ap.parse_args()
    docs = Path(a.docs)
    snippets = [s for p in sorted(docs.rglob("*.md")) for s in extract(p)]
    results, counts = [], Counter()
    for s in snippets:
        t0 = time.time()
        try:
            st, msg = check_snippet(s, a.mode)
        except subprocess.TimeoutExpired:
            st, msg = "fail", f"timeout after {TIMEOUT}s"
        if st == "fail" and s["cls"] is None and a.allow_unmarked:
            st = "warn"
        counts[(s["lang"], st)] += 1
        results.append(dict(file=s["file"], line=s["line"], lang=s["lang"], cls=s["cls"], status=st, msg=msg, secs=round(time.time() - t0, 2)))
        print(f"{st.upper():5} {s['file']}:{s['line']} [{s['lang']}/{s['cls']}] {msg}")
    n, link_fails = check_links(docs, set(a.static_ok.split(",")))
    for f in link_fails: print("FAIL ", f)
    print(f"\nsnippets: {len(snippets)}  internal links checked: {n}  link failures: {len(link_fails)}")
    Path(a.report).write_text(json.dumps(dict(snippets=results, link_failures=link_fails, links_checked=n), indent=2))
    bad = [r for r in results if r["status"] == "fail"]
    sys.exit(1 if bad or link_fails else 0)


if __name__ == "__main__":
    main()
