# Example run: Snippet Tests

A recorded run of `/docs-snippet-tests` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our docs examples keep breaking after releases and we learn about it from users. Design snippet tests and a CI job for this docs repo (docs/, examples/api-samples.md, mdx/). CI is GitHub Actions. tools/lattice and tools/mock_cloud.py are runnable stand-ins for the product.

## The result

# Snippet tests for the Lattice docs, 2026-12-30

Lattice, its CLI (`tools/lattice`), its API stand-in (`tools/mock_cloud.py`) and all data here are made up. Results below come from running the stand-ins, not a real product.

**Chosen setup (stated, not given):** CI is GitHub Actions (given). Authentication in CI is a **sandbox approach, flagged for the owner**: each snippet that needs the Cloud API gets a fresh `mock_cloud.py` process, so no real credential is needed. When a real sandbox exists, set the repository secret `LATTICE_SANDBOX_TOKEN`; the workflow falls back to the public stand-in token `demo-writer-token`.

## 1. Inventory

Scope: `docs/` (32 Markdown files), `examples/api-samples.md`, `mdx/` (3 pages), plus `snippets/install.mdx` and `examples/create_plan.go`, which the docs include or point to. Counted with a script over fenced blocks (` ``` `), plus `grep` for inline commands.

### Fenced blocks and source files (11 fenced blocks + 1 source file)

| # | File:line | Lang | Kind | Class | Why |
| --- | --- | --- | --- | --- | --- |
| 1 | examples/api-samples.md:3 | python | program | runnable with sample data | needs the Cloud API and a token; prints `True` |
| 2 | examples/api-samples.md:10 | javascript | program | runnable with sample data | needs the Cloud API; prints the status code |
| 3 | examples/api-samples.md:17 | bash | command | runnable with sample data | curl against the Cloud API |
| 4 | examples/api-samples.md:23 | text | output | output of #3 | exact `200` |
| 5 | examples/api-samples.md:27 | bash | command | runnable | `lattice init --driver postgres`; **fails today** (flag removed in 1.0) |
| 6 | examples/api-samples.md:31 | bash | command | destructive | `lattice apply` on `$PRODUCTION_DATABASE_URL` |
| 7 | examples/api-samples.md:35 | bash | command | runnable with sample data | `$ lattice plan`, needs a project with one migration |
| 8 | examples/api-samples.md:39 | text | output | output of #7 | includes `estimated 1s`, so asserted by regex |
| 9 | mdx/quickstart.mdx:15 | bash | command | illustrative only | downloads a binary from a placeholder host |
| 10 | mdx/quickstart.mdx:22 | bash | command | illustrative only | same, Linux |
| 11 | mdx/rollback.mdx:15 | sql | command | destructive | `DROP INDEX`, needs a real database |
| 12 | examples/create_plan.go:1 | go | program (real file) | runnable with sample data | creates a plan on the Cloud API; prints `plan created: <id>` |

By language: bash 6, text 2, python 1, javascript 1, sql 1, go 1 (file). Total 12 items.

By class (the 2 `text` output blocks are not counted as snippets; they are assertions): runnable 1, runnable with sample data 5 (#1, #2, #3, #7, #12), illustrative 2, destructive 2. That is 10 snippets plus 2 output blocks.

### Not fenced, so invisible to an extractor

| Where | Count | What |
| --- | --- | --- |
| docs/install.md:15 | 1 | indented code block, `lattice version` |
| inline commands in prose | 9 | init.md 1, quickstart.md 2, reference/cli.md 3, run.md 1, snippets/install.mdx 1, mdx/lock-risk.mdx 1 |

`docs/` contains **zero fenced blocks**. Every command there is inline or indented, so the runner would test nothing in the 32 files under `docs/` until authors move commands into fenced blocks. This is the largest coverage gap. One of those inline commands is `lattice init --driver postgres` (quickstart.md:12), the same broken command as #5, and it is in the most-read page.

## 2. Marker syntax

Authors declare intent in the fence's info string. Works in `.md` and `.mdx`. No extra components, no comments inside code.

| Attribute | Meaning |
| --- | --- |
| `snippet=run` | run as is, offline, empty temp dir |
| `snippet=data` | run with sandbox: `sample=<dir>` copies an earlier sample run<dir>` into the working dir; `needs=cloud` starts a fresh stand-in API and exports `LATTICE_API` |
| `snippet=skip` / `illustrative` / `destructive` | never executed. `reason="..."` is required |
| `expect-regex="..."` | stdout must match |
| `exit=N` | expected exit code (default 0; use for error examples) |
| `timeout=N` | seconds (default 60) |
| a following block with `snippet-output=exact` or `=regex` | its body is the expected stdout of the previous code block |
| no attribute on `text`/output blocks | ignored |

Rules: every code block in a language the runner knows (bash, python, javascript, go, sql, yaml, json, toml) **must** carry `snippet=`. An unmarked block fails the lint job, so new snippets cannot slip in untested. A leading `$ ` is stripped for bash. For standalone files, the first five lines carry `// snippet: data needs=cloud expect-regex="..."`.

Example:

````markdown
```bash snippet=data needs=cloud
curl -s -o /dev/null -w "%{http_code}\n" -H "Authorization: Bearer demo-writer-token" "http://127.0.0.1:8791/v1/audit-events"
```

```text snippet-output=exact
200
```

```bash snippet=destructive reason="targets $PRODUCTION_DATABASE_URL"
lattice apply --db "$PRODUCTION_DATABASE_URL"
```
````

## 3. Extraction method and trade-offs

| Method | Pro | Con |
| --- | --- | --- |
| Real files included by the docs (preferred long term) | the file is normal code: linters, IDE, `go vet` work; one source of truth | needs an include mechanism in the docs build; authors edit two places |
| Fenced blocks extracted by script (**chosen now**) | no docs build change; what readers see is what runs; works for both `.md` and `.mdx` | fragments can lack setup; need markers; shell state is not shared between blocks |

Choice: extract fenced blocks now, because `docs/` and `mdx/` hold commands that are only prose or fences. Keep real files (like `examples/create_plan.go`) for programs longer than about 15 lines and add a `// snippet:` header. Revisit includes when the docs build supports them.

Finding in the samples: they hard-code `http://127.0.0.1:8791`. The runner replaces that exact string with the sandbox URL. Better fix: have docs say `$LATTICE_API` (default `http://127.0.0.1:PORT`) and drop the rewrite.

## 4. Runner design

- **One container per language, pinned:** the workflow uses one runner VM (`ubuntu-24.04`) with pinned toolchains, Python 3.12.7, Node 22.12.0, Go 1.23.4, and each snippet runs in its own temp working directory. [INFERENCE] If the team wants hard isolation, switch the `run` job to a matrix of language containers (`python:3.12.7-slim`, `node:22.12.0-slim`, `golang:1.23.4`) with `--only` filters; the runner needs no change.
- **Env vars:** `LATTICE_TOKEN` from the CI secret `LATTICE_SANDBOX_TOKEN` (a sandbox token, never production). `DATABASE_URL` is removed so a developer's real database can never be hit. `LATTICE_API` is set by the runner.
- **Timeout:** 60 s per snippet (`timeout=` to change), 15 min per job.
- **Assertions:** default is exit code only. Use `snippet-output=exact` for stable output such as `200`. Use `expect-regex` where output carries a number that may change (`estimated 1s`). Never assert on timestamps, durations, ids or versions; the sample asserts `plan_[0-9a-f]{8}`, not an id.
- **Isolation:** every `needs=cloud` snippet gets a fresh stand-in server on a port in 8900-8999, because the stand-in keeps state (a plan can be created once, audit events accumulate).
- **Safety:** destructive and illustrative blocks are never executed in any mode.

Sample used by snippet #7 (an earlier sample run):

`lattice.yaml`
```yaml
db: sqlite:///demo.db
apply:
  timeout: 30s
migrations:
  dir: migrations
```

`migrations/001_create_users.sql`
```sql
CREATE TABLE users (id integer primary key, email text);
```

## 5. Workflow: `.github/workflows/docs-snippets.yml`

The existing `.github/workflows/docs.yml` only builds the site on push; keep it and add this one.

```yaml
name: docs-snippets
on:
  pull_request:
    paths: ["docs/**", "examples/**", "mdx/**", "snippets/**", "an earlier sample run**", "tools/**"]
  push:
    branches: [main]
  schedule:
    - cron: "17 3 * * *"          # nightly against the latest release
  workflow_dispatch:
  repository_dispatch:
    types: [product-release]       # product repo fires this when a release is published

concurrency:
  group: docs-snippets-${{ github.ref }}
  cancel-in-progress: true

permissions:
  contents: read
  issues: write                    # nightly failures open or update one issue

jobs:
  lint:
    runs-on: ubuntu-24.04
    timeout-minutes: 5
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12.7" }
      - name: Every code block must declare snippet=...
        run: python3 an earlier sample run --lint-only

  run:
    needs: lint
    runs-on: ubuntu-24.04
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12.7" }
      - uses: actions/setup-node@v4
        with: { node-version: "22.12.0" }
      - uses: actions/setup-go@v5
        with: { go-version: "1.23.4" }
      - name: Install the product under test
        env:
          # PR and push: the build from the product's latest main. Nightly: the latest published release.
          LATTICE_CHANNEL: ${{ github.event_name == 'schedule' && 'release' || 'candidate' }}
        run: |
          # Placeholder for the real installer. In this repo tools/lattice is the stand-in CLI.
          echo "channel=$LATTICE_CHANNEL"
          chmod +x tools/lattice
      - name: Run snippets
        env:
          LATTICE_TOKEN: ${{ secrets.LATTICE_SANDBOX_TOKEN || 'demo-writer-token' }}   # sandbox token only, never a production key
        run: python3 an earlier sample run --report snippet-report.json
      - name: Upload report
        if: always()
        uses: actions/upload-artifact@v4
        with: { name: snippet-report, path: snippet-report.json }
      - name: Open or update the drift issue (nightly only)
        if: failure() && github.event_name == 'schedule'
        env: { GH_TOKEN: "${{ github.token }}" }
        run: |
          body="Nightly snippet run failed: $GITHUB_SERVER_URL/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID"
          n=$(gh issue list --label docs-snippet-drift --state open --json number --jq '.[0].number // empty')
          if [ -n "$n" ]; then gh issue comment "$n" --body "$body"
          else gh issue create --title "Docs snippets broke against the latest release" --label docs-snippet-drift --body "$body"; fi
```

Before first use, create the label once: `gh label create docs-snippet-drift`. Make the `lint` and `run` jobs required checks in branch protection.

## 6. Runner: an earlier sample run

```python
#!/usr/bin/env python3
"""Docs snippet runner. Stdlib only. See code-samples/snippet-tests-*.md for the marker syntax.

Usage: python3 an earlier sample run [--lint-only] [--only SUBSTR] [--report FILE] [--quarantine FILE]
Exit codes: 0 all good, 1 a snippet failed or an unmarked block exists, 2 runner error.
"""
import argparse, glob, json, os, random, re, shlex, shutil, socket, subprocess, sys, tempfile, time

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DOC_GLOBS = ["docs/**/*.md", "docs/**/*.mdx", "examples/*.md", "mdx/*.mdx", "snippets/*.mdx"]
FILE_GLOBS = ["examples/*.go", "examples/*.py", "examples/*.mjs", "examples/*.sh"]
CODE_LANGS = {"bash", "sh", "python", "javascript", "js", "go", "sql", "yaml", "json", "toml"}
EXEC = {"bash": ("sh", ["bash", "-eo", "pipefail"]), "sh": ("sh", ["bash", "-eo", "pipefail"]),
        "python": ("py", [sys.executable]), "javascript": ("mjs", ["node"]),
        "js": ("mjs", ["node"]), "go": ("go", ["go", "run"])}
KINDS = {"run", "data", "skip", "illustrative", "destructive"}
RUNNABLE = {"run", "data"}
# The documented base URL that snippets hard-code; the runner swaps it for the sandbox server.
DOC_BASE = "http://127.0.0.1:8791"
FENCE = re.compile(r"^(?P<ind>[ \t]*)(?P<tick>`{3,}|~{3,})(?P<info>[^\n]*)\n(?P<body>.*?)^(?P=ind)(?P=tick)[ \t]*$",
                   re.S | re.M)

def parse_info(info):
    parts = shlex.split(info.strip().strip("{}")) if info.strip() else []
    lang = parts[0].lower() if parts and "=" not in parts[0] else ""
    attrs = dict(p.split("=", 1) if "=" in p else (p, "1") for p in parts[(1 if lang else 0):])
    return lang, attrs

def extract_blocks(path):
    text = open(path, encoding="utf-8").read()
    out = []
    for m in FENCE.finditer(text):
        lang, attrs = parse_info(m.group("info"))
        body = m.group("body")
        ind = m.group("ind")
        if ind:
            body = re.sub(r"^" + re.escape(ind), "", body, flags=re.M)
        out.append({"file": os.path.relpath(path, ROOT), "line": text[:m.start()].count("\n") + 1,
                    "lang": lang, "attrs": attrs, "code": body})
    # attach expected-output blocks to the nearest preceding code block
    prev = None
    for b in out:
        if "snippet-output" in b["attrs"] and prev is not None:
            prev["expected"] = b["code"].strip("\n")
            prev["expect_mode"] = b["attrs"]["snippet-output"]
            b["is_output"] = True
        elif b["lang"] in CODE_LANGS:
            prev = b
    return out

def extract_files(path):
    head = "".join(open(path, encoding="utf-8").readlines()[:5])
    m = re.search(r"(?:#|//)\s*snippet:\s*(.*)", head)
    lang = {".go": "go", ".py": "python", ".mjs": "javascript", ".sh": "bash"}[os.path.splitext(path)[1]]
    # header form: `snippet: <kind> key=value ...`  (the first bare word is the kind)
    attrs = {}
    for i, p in enumerate(shlex.split(m.group(1)) if m else []):
        k, _, v = p.partition("=")
        attrs.update({k: v} if _ else {"snippet": k} if i == 0 else {k: "1"})
    return {"file": os.path.relpath(path, ROOT), "line": 1, "lang": lang, "attrs": attrs,
            "code": open(path, encoding="utf-8").read(), "whole_file": True}

def collect():
    blocks = []
    for g in DOC_GLOBS:
        for p in sorted(glob.glob(os.path.join(ROOT, g), recursive=True)):
            blocks += [b for b in extract_blocks(p) if not b.get("is_output")]
    for g in FILE_GLOBS:
        for p in sorted(glob.glob(os.path.join(ROOT, g))):
            blocks.append(extract_files(p))
    return [b for b in blocks if b["lang"] in CODE_LANGS]

def lint(blocks):
    errs = []
    for b in blocks:
        a, where = b["attrs"], f'{b["file"]}:{b["line"]}'
        kind = a.get("snippet")
        if kind is None:
            errs.append(f"{where}: {b['lang']} block has no snippet= marker")
        elif kind not in KINDS:
            errs.append(f"{where}: unknown snippet={kind} (use {', '.join(sorted(KINDS))})")
        elif kind in {"skip", "illustrative", "destructive"} and not a.get("reason"):
            errs.append(f"{where}: snippet={kind} needs reason=\"...\"")
        elif kind in RUNNABLE and b["lang"] not in EXEC:
            errs.append(f"{where}: no executor for {b['lang']}; mark it skip or illustrative")
        elif kind == "data" and not (a.get("sample") or a.get("needs")):
            errs.append(f"{where}: snippet=data needs sample= or needs=cloud")
    return errs

def free_port():
    for _ in range(50):
        p = 8900 + random.randint(0, 99)
        with socket.socket() as s:
            if s.connect_ex(("127.0.0.1", p)) != 0:
                return p
    raise RuntimeError("no free port in 8900-8999")

def start_cloud():
    port = free_port()
    proc = subprocess.Popen([sys.executable, os.path.join(ROOT, "tools", "mock_cloud.py"), str(port)])
    for _ in range(50):
        with socket.socket() as s:
            if s.connect_ex(("127.0.0.1", port)) == 0:
                return proc, f"http://127.0.0.1:{port}"
        time.sleep(0.1)
    proc.kill(); raise RuntimeError("mock cloud did not start")

def normalise(code, lang):
    lines = code.splitlines()
    if lang in ("bash", "sh"):
        lines = [re.sub(r"^\$ ", "", l) for l in lines]
    return "\n".join(lines) + "\n"

def run_one(b):
    a = b["attrs"]
    timeout = int(a.get("timeout", 60))
    proc = None
    work = tempfile.mkdtemp(prefix="snippet-")
    try:
        env = dict(os.environ)
        env["PATH"] = os.path.join(ROOT, "tools") + os.pathsep + env["PATH"]
        env.pop("DATABASE_URL", None)
        env.setdefault("LATTICE_TOKEN", "demo-writer-token")  # a documented public sandbox token, not a secret
        base = env.get("LATTICE_API", DOC_BASE)
        if a.get("needs") == "cloud":
            proc, base = start_cloud()
        env["LATTICE_API"] = base
        if a.get("sample"):
            src = os.path.join(ROOT, "tests", "docs-snippets", "sample files", a["sample"])
            shutil.copytree(src, work, dirs_exist_ok=True)
        code = normalise(b["code"], b["lang"]).replace(DOC_BASE, base)
        ext, cmd = EXEC[b["lang"]]
        target = os.path.join(work, "snippet_src." + ext)
        open(target, "w").write(code)
        t0 = time.time()
        try:
            r = subprocess.run(cmd + [target], cwd=work, env=env, capture_output=True, text=True, timeout=timeout)
        except subprocess.TimeoutExpired:
            return "fail", f"timeout after {timeout}s", time.time() - t0
        out = r.stdout.strip()
        if r.returncode != int(a.get("exit", 0)):
            return "fail", f"exit {r.returncode}, expected {a.get('exit', 0)}; stderr: {r.stderr.strip()[:300]}", time.time() - t0
        mode = b.get("expect_mode") or ("regex" if "expect-regex" in a else "exit")
        want = b.get("expected") if "expected" in b else a.get("expect-regex")
        if mode in ("1", "exact") and out != want.strip():
            return "fail", f"output {out!r} != expected {want.strip()!r}", time.time() - t0
        if mode == "regex" and not re.search(want.strip(), out, re.S):
            return "fail", f"output {out!r} does not match /{want.strip()}/", time.time() - t0
        return "pass", "", time.time() - t0
    finally:
        if proc: proc.kill()
        shutil.rmtree(work, ignore_errors=True)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--lint-only", action="store_true")
    ap.add_argument("--only", default="")
    ap.add_argument("--report")
    ap.add_argument("--quarantine", default=os.path.join(ROOT, "tests", "docs-snippets", "quarantine.txt"))
    args = ap.parse_args()
    blocks = [b for b in collect() if args.only in f'{b["file"]}:{b["line"]}']
    quarantined = set()
    if os.path.exists(args.quarantine):
        quarantined = {l.split("#")[0].strip() for l in open(args.quarantine) if l.split("#")[0].strip()}
    errs = lint(blocks)
    results = []
    if not args.lint_only and not errs:
        for b in blocks:
            if b["attrs"].get("snippet") not in RUNNABLE:
                continue
            key = f'{b["file"]}:{b["line"]}'
            status, msg, secs = run_one(b)
            if status == "fail" and key in quarantined:
                status = "quarantined"
            results.append({"snippet": key, "status": status, "detail": msg, "seconds": round(secs, 2)})
            print(f'{status.upper():11} {key} {msg}', flush=True)
    for e in errs:
        print("LINT       ", e)
    skipped = [b for b in blocks if b["attrs"].get("snippet") in {"skip", "illustrative", "destructive"}]
    summary = {k: sum(1 for r in results if r["status"] == k) for k in ("pass", "fail", "quarantined")}
    summary.update(skipped=len(skipped), lint_errors=len(errs), total_blocks=len(blocks))
    print("summary", json.dumps(summary))
    if args.report:
        json.dump({"summary": summary, "results": results, "lint": errs}, open(args.report, "w"), indent=2)
    sys.exit(1 if errs or summary["fail"] else 0)

if __name__ == "__main__":
    main()
```

## 7. Failure handling

- **Who is told:** on a pull request, the author sees a failed `run` check with the snippet as `file:line` and the reason, and the JSON report is attached. The docs owner is the CODEOWNER of an earlier sample run and `examples/`. Nightly or release-triggered failures open one issue labelled `docs-snippet-drift` (later runs comment on it) so the owner is notified once, not daily. Add a Slack webhook step if the team prefers chat.
- **Release gate:** the product repo sends `repository_dispatch: product-release` on each release candidate. A red run blocks the docs release for that version.
- **Flaky snippets:** a snippet that fails then passes is added to an earlier sample run as `file:line  # reason, owner, date`. The runner still runs it and prints `QUARANTINED`, but does not fail the build. Rule: an entry older than 14 days is fixed or turned into `snippet=skip` with a reason. Review the file in the weekly docs sync. Line numbers shift when pages are edited; if that becomes noisy, key on a `name=` attribute (not built).
- **Nightly drift:** the `schedule` trigger runs at 03:17 UTC against the latest published release (`LATTICE_CHANNEL=release`). PR runs use the candidate build. The nightly catches docs that were right at merge and wrong after a release.
- **Expected-failure examples** (error messages shown on purpose) use `exit=N` plus `expect-regex`, so they are tests, not exceptions.

## 8. Rollout in three stages

1. **Week 1, lint and the proven five.** Merge the runner and workflow. Add markers to the 9 fenced snippets in `examples/` and `mdx/` and the Go file header. Fix or quarantine snippet #5 (`init --driver`). Only `lint` and `run` on pull requests. Goal: a green baseline.
2. **Weeks 2-3, cover `docs/`.** Move the 9 inline commands and the indented block into fenced, marked blocks, starting with quickstart.md, init.md, run.md and install.md. Add sample files per page (sqlite project, a failing migration for the lock error). Make the checks required. Update `quickstart.md:12` to drop `--driver`, which this harness flags.
3. **Week 4 on, drift and ownership.** Turn on the nightly and `product-release` triggers, the drift issue, the quarantine review, and a coverage line in the report (runnable snippets / all fenced blocks). Add `$LATTICE_API` to the API samples and drop the base-URL rewrite. Evaluate included real files for long programs.

## 9. Verification status

Run on 2026-12-30 in a scratch copy of the repo containing the marked-up files (the originals in `examples/` and `mdx/` were not edited, so they are still unmarked):

| Check | Result |
| --- | --- |
| `run.py --lint-only` on the **unmarked** repo files | 10 lint errors, one per unmarked block (the lint works) |
| `run.py` on the marked copy: python (api-samples.md:3), javascript (:10), curl (:17), `lattice plan` (:35), Go file | **5 passed** (each Cloud snippet against a fresh stand-in on a port from 8900-8999) |
| `run.py` on `lattice init --driver postgres` (api-samples.md:27) | **failed, as it should**: exit 2, `unknown flag: --driver (removed in 1.0...)`. This is a real doc bug in the stand-in's 1.0.0-rc1 behaviour |
| summary | `{"pass": 5, "fail": 1, "skipped": 4, "lint_errors": 0}`, about 3 s |
| first Go run | failed because the temp file was named `*_test.go`; the runner was fixed to use `snippet_src.go`, then passed |

Not verified:
- `docs-snippets.yml` was parsed as YAML but **not run on GitHub Actions**. Triggers, `gh issue` steps, action versions and the pinned Node/Go versions are untested. The local runs used the Python 3.12.7, Node 23.6.0 and Go 1.27.1 installed on this machine, not the pinned CI versions.
- The `repository_dispatch` hookup from the product repo does not exist yet.
- The quarantine path, `--only` in a language matrix and per-language containers were not exercised (`--only` was run once).
- The "Install the product" step is a placeholder; there is no real installer for made-up Lattice.
- JS snippet #2 only prints the status; it passes on the exit code and the regex `^200$`.

Commands to repeat locally:

```bash
python3 an earlier sample run --lint-only
python3 an earlier sample run --only examples/api-samples.md:35
python3 an earlier sample run --report snippet-report.json
```
