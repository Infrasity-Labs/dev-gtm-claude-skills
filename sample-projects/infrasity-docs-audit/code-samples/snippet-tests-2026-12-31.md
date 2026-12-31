# Snippet tests for the Content Hub docs

Run on: the public docs at https://app.infrasity.com/docs, saved as 75 Markdown files in `docs/`, on 2026-12-31. The docs repo itself was not provided, so repo layout, CI and secrets are assumptions (flagged below). CI system: GitHub Actions (default, as none was stated). Product claims here are limited to what the docs state.

## 1. Inventory (counted from the 75 files)

Fenced code blocks: **2** in total. The docs are prose, tables and JSX components, not a code-heavy site. That changes the design: the job is small, but the few snippets that exist are the ones users copy.

| # | File | Line | Language | Kind | Class |
|---|---|---|---|---|---|
| 1 | docs/dev-intelligence/install-keys.md | 47 | ts | program (Next.js `middleware.ts`) | runnable with sample data (needs `@infrasity/agent-tracker` and a key to execute; syntax-checkable without) |
| 2 | docs/guides/when-the-docs-dont-have-the-answer.md | 28 | bash | command (`curl -X POST .../docs/api/docs-gap` with JSON body) | destructive for execution (it files a real GitHub issue and a Slack ping); check statically only |

By language: bash 1, ts 1, json 0, python 0, yaml 0, notebooks 0, included files 0.

Other things that behave like snippets but are not fenced blocks (counted by pattern search, so treat as approximate):

| Kind | Count | Example | Treatment |
|---|---|---|---|
| Inline-code commands | 2 | `npm install @infrasity/agent-tracker`; Express import line | Not extractable safely. Promote to fenced blocks if they should be tested |
| Inline-code env var names | 8 distinct (`INFRASITY_API_KEY`, `GITHUB_TOKEN`, `DOCS_GAP_REPO`, `DOCS_GAP_SLACK_WEBHOOK_URL`, `MCP_ENABLED`, `ORIGIN_URL`, ...) | `INFRASITY_API_KEY=` | Drift check against product config if the repo exposes it (stage 3) |
| Internal links `](/path)` | 291 occurrences, 65 distinct targets | `](/content-planning/sprints#creating-a-sprint)` | Checked by the runner: page exists and anchor exists. Result today: 0 broken |
| External links | 1 inline `](https://...)` plus bare URLs in prose | n/a | lychee, advisory on PRs |
| JSX components | 20 kinds (`Callout` 133, `Screenshot` 95, `Step` 85, `RelatedPages` 68, ...) | `<RelatedPages pages="[...]" />` | Not code samples. `Screenshot src` points to `/images/*.png`, which are not in `docs/`, so image existence is not testable from this export |
| Request/response tables | at least 2 (docs-gap fields and status codes) | `question`: 8 to 500 characters | Encoded as a JSON schema and used to validate the curl body (see below) |

Findings from reading the sample:
- Snippet 1 is indented four spaces inside a `<Step>` component. A naive extractor that wants fences at column 0 misses it. The runner handles indented fences.
- Snippet 1 says "with the snippet shown on the tab (Next.js)", but the Markdown export has no tabs. Tab-grouped snippets may be hidden in the web UI in other cases, so extraction must run on the source files, not on the rendered Markdown.
- Snippet 1 imports `@infrasity/agent-tracker/next`; the Express line in prose imports `@infrasity/agent-tracker/express`. The API shape (`withAgentTracking`, `apiKey`) cannot be verified without the package. See "Not verified".
- Snippet 2 must never run in CI: it POSTs to production and creates an issue. The docs themselves say each distinct question becomes a GitHub issue and pings Slack.

## 2. Marker syntax

Authors declare intent on every fence. Two equivalent forms; the fence attribute is preferred.

Classes: `syntax` (parse only), `run` (execute, no inputs), `sample` (execute against a fixture dir), `skip` (illustrative), `destructive` (never executed, ever).

Attributes: `snippet=<class>` (required), `reason="..."` (for skip and destructive), `schema=<name>` (validate curl JSON bodies against `schemas/<name>.json`), `expect=<regex>` (stdout must match; omit for exit code only), `env=A,B` (CI secrets passed in), `fixture=<dir>`, `pr=1` (also execute on pull requests, off by default), `quarantine=<issue>` (runs, reports, never fails the build).

Example, using the two existing snippets:

````md
```bash snippet=syntax schema=docs-gap
curl -X POST https://app.infrasity.com/docs/api/docs-gap \
  -H 'content-type: application/json' \
  -d '{"question": "Can I schedule a GEO run for a single prompt?"}'
```

```ts snippet=syntax
import { withAgentTracking } from '@infrasity/agent-tracker/next';
```

<!-- snippet: skip reason="shape of output, not input" -->
```json
{ "status": "created" }
```
````

Note: a `destructive` or `skip` snippet is still **statically checked** only when written as `syntax`. For the docs-gap curl, use `snippet=syntax schema=docs-gap` (parses bash, parses the JSON body, validates against the limits in the docs table). Use `destructive` only when even a static check would be wrong. Unmarked fences fail the build once rollout stage 2 starts.

MDX note: if the source is MDX, attributes after the language are available to remark plugins and are ignored by the renderer; the comment form also works. Confirm against the real site generator.

## 3. Extraction method

| Option | Pros | Cons |
|---|---|---|
| Real files included by the docs (`<CodeFile src="examples/next-middleware.ts" />`) | Snippets get normal tooling: tsc, eslint, unit tests, editor support. No parsing | Needs a docs component and a migration; authors edit two places |
| Fenced blocks extracted by script (**chosen**) | No migration, works with the 75 existing pages today, authors keep writing Markdown | Fragments often are not complete programs; indentation inside JSX components; needs markers |

Decision: extract fences now (only 2 exist, so cost is tiny). If TypeScript or Python samples grow past roughly 10, move those to included files and type-check them with a real `tsc` project. This is the owner's call.

## 4. Runner design

- One job per language class, no per-language containers yet. With bash and TS only, the GitHub runner plus pinned setup actions is enough. When Python or Go samples appear, add a matrix entry that runs `container: python:3.12.8-slim` style images by digest.
- Pinned versions: Python 3.12, Node 22.12.0, esbuild 0.24.0 (via `npx`), runner image `ubuntu-24.04`, actions pinned by major tag (pin by SHA if the org requires it).
- Static checks (every PR, no secrets): `bash -n`, esbuild parse of TS (type stripping and syntax, no type check), JSON parse, curl body JSON parse plus schema limits, internal links and anchors.
- Execution (nightly and release only, `run` and `sample` classes): scrubbed environment (only `PATH`, `HOME`, `CI`, plus names listed in `env=`), throwaway working directory, `bash -eu -o pipefail`, per-snippet timeout (20 s locally, 30 s nightly).
- Assertions: exit code by default; `expect=<regex>` when output matters. Never assert on timestamps, IDs, durations, ordering of unsorted output, or version strings. Match a stable token or JSON key.
- Authentication: **flagged choice for the owner.** The product needs an account. Recommended: a dedicated sandbox account with a read-only key stored as the GitHub environment secret `INFRASITY_SANDBOX_API_KEY`, used only by the nightly job. Fallback if no sandbox exists: record responses once and replay them from fixtures; the cost is drift is not detected. Pull requests from forks get no secrets, so PR checks never need them.
- Docs-gap endpoint: never called from CI. It writes to the real issue tracker and Slack. Test the contract statically with the schema; if the team wants a live check, ask the owner for a staging deployment that returns 202 without creating issues.

## 5. Files

Layout assumed in the docs repo: `tools/snippets/snippets.py`, `tools/snippets/schemas/docs-gap.json`, `.github/workflows/docs-snippets.yml`, docs under `docs/`. Copies ship in `code-samples/harness/`. Nothing in them is a secret; secrets are referenced by name only.

### tools/snippets/schemas/docs-gap.json

```json
{
  "type": "object",
  "required": ["question"],
  "additionalProperties": false,
  "properties": {
    "question": {"type": "string", "minLength": 8, "maxLength": 500},
    "searched": {"type": "array", "maxItems": 10, "items": {"type": "string", "maxLength": 300}},
    "agent": {"type": "string", "maxLength": 80},
    "source_page": {"type": "string", "maxLength": 300},
    "notes": {"type": "string", "maxLength": 1000}
  }
}
```

### tools/snippets/snippets.py

```python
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
```

### .github/workflows/docs-snippets.yml

```yaml
name: docs-snippets

on:
  pull_request:
    paths: ["docs/**", "tools/snippets/**", ".github/workflows/docs-snippets.yml"]
  push:
    branches: [main]
  release:
    types: [published]
  schedule:
    - cron: "17 3 * * *"   # nightly, 03:17 UTC
  workflow_dispatch:

permissions:
  contents: read
  issues: write   # nightly job opens or updates the failure issue

concurrency:
  group: docs-snippets-${{ github.ref }}
  cancel-in-progress: true

jobs:
  pr-checks:
    if: github.event_name != 'schedule'
    runs-on: ubuntu-24.04
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - uses: actions/setup-node@v4
        with:
          node-version: "22.12.0"
      - name: Snippet syntax, schema and internal links
        run: python3 tools/snippets/snippets.py --docs docs --mode pr --report snippet-report.json
      - name: External links (changed files only)
        uses: lycheeverse/lychee-action@v2
        with:
          args: --no-progress --max-retries 2 --timeout 20 --exclude-path docs/changelog.md --exclude '^https://hooks\.slack\.com/' --exclude '^https://example\.' --exclude 'yoursite|yourapi' './docs/**/*.md'
          fail: false   # advisory on PRs; nightly is the gate
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: snippet-report
          path: snippet-report.json

  nightly:
    if: github.event_name == 'schedule' || github.event_name == 'release' || github.event_name == 'workflow_dispatch'
    runs-on: ubuntu-24.04
    timeout-minutes: 20
    environment: docs-snippets-sandbox   # holds the sandbox key only, never a production key
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - uses: actions/setup-node@v4
        with:
          node-version: "22.12.0"
      - name: Run snippets, including run and sample classes
        id: run
        env:
          INFRASITY_API_KEY: ${{ secrets.INFRASITY_SANDBOX_API_KEY }}   # sandbox account, read-only scope
          SNIPPET_TIMEOUT: "30"
        run: python3 tools/snippets/snippets.py --docs docs --mode nightly --report snippet-report.json
        continue-on-error: true
      - name: Retry failures once to filter flakes
        if: steps.run.outcome == 'failure'
        id: retry
        env:
          INFRASITY_API_KEY: ${{ secrets.INFRASITY_SANDBOX_API_KEY }}
        run: python3 tools/snippets/snippets.py --docs docs --mode nightly --report snippet-report-retry.json
        continue-on-error: true
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: snippet-report-nightly
          path: snippet-report*.json
      - name: Open or update failure issue
        if: steps.run.outcome == 'failure' && steps.retry.outcome == 'failure'
        env:
          GH_TOKEN: ${{ github.token }}
        run: |
          title="Docs snippets failing on ${GITHUB_REF_NAME}"
          body="Run: ${GITHUB_SERVER_URL}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}"
          n=$(gh issue list --label docs-snippets --state open --search "$title in:title" --json number --jq '.[0].number // empty')
          if [ -n "$n" ]; then gh issue comment "$n" --body "$body"; else gh issue create --label docs-snippets --title "$title" --body "$body"; fi
      - name: Fail the job if the retry failed too
        if: steps.run.outcome == 'failure' && steps.retry.outcome == 'failure'
        run: exit 1
```

## 6. Failure handling

- Notified: PR author via the failing check (required status check on `main`). Nightly and release failures open or comment on one GitHub issue labelled `docs-snippets`, assigned to the docs lead (owner to name this person); route the label to the docs Slack channel with the existing GitHub app, no new secret.
- Flakiness: a nightly failure is retried once in the same run. If it still fails, the issue is opened. A snippet that fails intermittently gets `quarantine=<issue>`: it still runs and is reported, but cannot block merges. Quarantine entries must carry an issue link; review them weekly and delete after 14 days (fix or mark `skip` with a reason).
- Drift: the nightly job runs against the latest release and the sandbox account. A snippet failing nightly while PR checks passed means the product changed, not the docs: the issue goes to the product team too. The `release` trigger runs the same job right after publish.
- Rules kept: no destructive snippet executed; no real secrets in the repo; no assertions on fragile output.

## 7. Rollout in three stages

1. **Stage 1, week 1 (advisory).** Add runner, schema and workflow. Run with `--allow-unmarked` and make the job non-required. Add markers to the 2 existing snippets. Goal: green on `main`, link check clean (it is today: 291 links, 0 broken).
2. **Stage 2, weeks 2 to 3 (enforced).** Drop `--allow-unmarked`; require the check on PRs; add a PR template line "new code block has a `snippet=` marker". Promote the two inline commands to fenced blocks if they should be tested. Add lychee as required for changed files.
3. **Stage 3, month 2 (drift).** Enable nightly and release runs with the sandbox key. Add `run` and `sample` snippets where the product allows. Add a drift check of env var names in docs against the product config, and a package check: `npm view @infrasity/agent-tracker` resolves and the exports `./next` and `./express` exist.

## 8. Verification status

Run locally on 2026-12-31 (macOS, Python 3.12, Node 23.6, esbuild 0.24.0 through npx). Only the checks below were run.

| Check | Result |
|---|---|
| Runner on the unmodified `docs/` (75 files) | Found 2 snippets, both flagged "no marker" (expected, since the docs have no markers). 291 internal links checked, 0 broken |
| Runner on a scratch copy with markers added to both snippets | Both pass: TS parses with esbuild, `bash -n` passes, the curl JSON body validates against the docs-gap schema. Exit 0 |
| Mutations on the scratch copy | TS `{{` typo: caught. `"question": "Why?"` (4 characters, limit 8): caught. Bad anchor `/content-planning/sprints#nope`: caught. Bad page `/changelogg`: caught. Exit 1 each time |
| `run` class with `expect` regex, destructive skip, `quarantine=` | Passed as designed in tiny scratch fixtures |
| Workflow file | Parsed as valid YAML (PyYAML). **Not executed on GitHub Actions** |
| Not run | The workflow itself, lychee, nightly job, sandbox auth, issue creation, the live docs-gap endpoint (not called, by design), `npm install @infrasity/agent-tracker`, executing the ts snippet |

To verify the rest: push to a branch of the real docs repo and open a PR; trigger `workflow_dispatch` once the sandbox secret exists; run `act -j pr-checks` locally for a dry run.

## 9. Not verified and limits

- The docs repo, its source format (MDX or Markdown), CI and secrets management are unknown; paths in the workflow are assumptions.
- Whether the example code in snippet 1 works against the real package version is unknown: type checking would need the package and `next` installed.
- The export has no `/images`, so screenshot existence was not tested. External links were not tested here.
- Anchor slugs follow the explicit `[#id]` the export puts after headings; the real generator may differ.
- Counts of inline commands and env var names come from regex searches and may be incomplete.

## 10. What to export or connect

1. The docs repo (to confirm source format and drop the assumptions above).
2. A sandbox account and read-only key, or a recorded-response fixture set.
3. Whether a staging docs-gap endpoint exists.
