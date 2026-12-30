# Example run: Snippet Tests

A recorded run of `/docs-snippet-tests` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our docs examples keep breaking after releases and we learn about it from users. Design snippet tests and a CI job.

## The result

# Snippet tests: Lattice docs (code-samples/snippet-tests-2026-12-29.md)

Based on sample data (FICTIONAL) for the repo layout. CI system: **GitHub Actions, assumed** (not stated by the user). Action versions (`checkout@v6`, `setup-python@v7`, `setup-node@v7`, `setup-go@v7`) come from GitHub's PostgreSQL service-container page and the actions READMEs opened on 2026-12-29. The owner must choose the product-in-CI approach (see Design, item 4); this report proposes a stand-in server and flags it.

## Inventory
Repo: `docs-repo-sample/docs/` (3 pages, 11 fenced blocks, found by scanning the files).
| Page | Line | Language | Kind | Class |
|---|---|---|---|---|
| api.md | 3 | python | program | runnable with sample files (needs the stand-in API and `LATTICE_TOKEN`) |
| api.md | 10 | javascript | program | runnable with sample files |
| api.md | 17 | go | program | runnable |
| api.md | 25 | bash | command | runnable, output is a timestamp so assert exit code only |
| config.md | 3 | yaml | config | illustrative only |
| config.md | 11 | bash | command (curl) | runnable with sample files |
| config.md | 17 | text | output | output of the previous block (asserted by it, not run) |
| quickstart.md | 5 | bash | command (docker pull) | illustrative only (needs the network and the image) |
| quickstart.md | 11 | bash | command (`$ lattice plan`) | illustrative only (binary not available in CI yet; has a `$` prompt, a copy-paste defect) |
| quickstart.md | 17 | bash | command (`lattice apply` on `$PRODUCTION_DATABASE_URL`) | destructive: never run |
| quickstart.md | 23 | text | output | output of the previous command |

Counts by language: bash 5, text 2, python 1, javascript 1, go 1, yaml 1 (total 11).
Counts by class: runnable 1 (go) plus runnable bash echo 1 = 2; runnable with sample files 3; illustrative 3 (yaml, docker pull, `lattice plan`); destructive 1; output 2. Total 11.

## Marker syntax
Authors declare intent in the fence info string. A fence in a runnable language with no `test=` attribute is reported as UNMARKED (stage 1 report only, stage 3 fails the build).
| Attribute | Meaning |
|---|---|
| `test=run` | execute in CI |
| `test=skip` | illustrative, never executed |
| `test=never` | destructive, documented as unsafe; the runner also refuses a `test=run` block that contains PRODUCTION, `rm -rf`, DROP TABLE or `lattice apply` |
| `expect="<regex>"` | stdout must match the regex (otherwise exit code 0 only) |
| `flaky=quarantine` | failure is reported but does not fail the build (max 14 days, owner named in the PR) |

Example:
````
```python test=run expect="^True$"
import json, os, urllib.request
...
```
````
Never assert on timestamps, ids or durations; use `expect` on stable text only.

## Design
1. **Extraction:** snippets stay as fenced blocks for now and are extracted by `tools/doc_snippets.py`. Trade-off: fenced blocks are simple to write but drift from tested files. Preferred long term: real files under `docs/snippets/` included by the docs build, so the tested file and the published text are the same bytes. Stage 3 migrates the runnable ones.
2. **Runner:** one fresh temporary directory per snippet (files `snippet.sh`, `.py`, `.mjs`, `.go`), a 60 second timeout (`SNIPPET_TIMEOUT`), exit code and optional regex assertion. Toolchains are pinned in the workflow: Python 3.13, Node 22, Go 1.23 (not verified as the versions the docs recommend). Containers per language are not used in stage 1 because the runner image has all three toolchains; add them only if versions conflict.
3. **Secrets:** `LATTICE_TOKEN` comes from `secrets.LATTICE_SANDBOX_TOKEN` and falls back to the stand-in test token. No real secret is stored in the repo.
4. **Product in CI (owner decision, flagged):** the real Lattice Cloud API does not exist in this sample run and a real service would need a sandbox account. Proposed default: a stand-in server (`mock_lattice_cloud.py`) that enforces the spec's statuses; replace it with recorded responses or a sandbox when one exists. Snippets should read the host from `LATTICE_API_URL`; the sample snippets hard-code the stand-in address, which is stage 2 cleanup.
5. **Failure handling:** pull request failures show in the check. Nightly (05:00 UTC) failures open a GitHub issue with the run link; the docs owner is the assignee (set a CODEOWNERS or team rule). Flaky snippets are quarantined with `flaky=quarantine` and a 14 day limit. The nightly run is also the drift detector: change the installed toolchain or release it targets and it fails first. A nightly run against the latest product release needs the real binary or image in the job: not designed here (the binary is fictional).

## Runner code: `tools/doc_snippets.py`
```python
#!/usr/bin/env python3
"""Run code fences in docs that opt in with test=run. Usage: doc_snippets.py [--report-only] docs/"""
import os, re, subprocess, sys, tempfile, pathlib

FENCE = re.compile(r"^```(\w*)([^\n]*)\n(.*?)^```$", re.S | re.M)
ATTR = re.compile(r'(\w[\w-]*)=("[^"]*"|\S+)')
RUNNERS = {  # language -> (file name, command)
    "bash": ("snippet.sh", ["bash", "-e", "snippet.sh"]),
    "python": ("snippet.py", [sys.executable, "snippet.py"]),
    "javascript": ("snippet.mjs", ["node", "snippet.mjs"]),
    "go": ("snippet.go", ["go", "run", "snippet.go"]),
}
FORBIDDEN = re.compile(r"PRODUCTION|rm -rf|DROP TABLE|\blattice apply\b")
TIMEOUT = int(os.environ.get("SNIPPET_TIMEOUT", "60"))


def blocks(path):
    text = path.read_text()
    for m in FENCE.finditer(text):
        lang, rest, code = m.group(1), m.group(2), m.group(3)
        attrs = {k: v.strip('"') for k, v in ATTR.findall(rest)}
        yield text.count("\n", 0, m.start()) + 1, lang, attrs, code


def run(lang, code):
    name, cmd = RUNNERS[lang]
    with tempfile.TemporaryDirectory() as d:  # clean directory per snippet
        pathlib.Path(d, name).write_text(code)
        return subprocess.run(cmd, cwd=d, capture_output=True, text=True, timeout=TIMEOUT)


def main():
    report_only = "--report-only" in sys.argv
    root = pathlib.Path([a for a in sys.argv[1:] if not a.startswith("--")][0])
    failed, passed, skipped, unmarked, quarantined = [], 0, 0, [], []
    for md in sorted(root.rglob("*.md")):
        for line, lang, attrs, code in blocks(md):
            where = f"{md}:{line}"
            mode = attrs.get("test")
            if lang in RUNNERS and mode is None:
                unmarked.append(where)
                continue
            if mode in (None, "skip", "never"):
                skipped += 1
                continue
            if FORBIDDEN.search(code):
                failed.append((where, "forbidden pattern in a test=run snippet"))
                continue
            try:
                r = run(lang, code)
            except subprocess.TimeoutExpired:
                failed.append((where, f"timeout after {TIMEOUT}s"))
                continue
            problem = None
            if r.returncode != 0:
                problem = f"exit {r.returncode}: {r.stderr.strip()[:200]}"
            elif "expect" in attrs and not re.search(attrs["expect"], r.stdout):
                problem = f"output {r.stdout.strip()[:80]!r} does not match /{attrs['expect']}/"
            if problem and attrs.get("flaky") == "quarantine":
                quarantined.append((where, problem))
            elif problem:
                failed.append((where, problem))
            else:
                passed += 1
    print(f"passed {passed}, failed {len(failed)}, skipped {skipped}, quarantined {len(quarantined)}, unmarked {len(unmarked)}")
    for w in unmarked:
        print("UNMARKED", w)
    for w, p in quarantined:
        print("QUARANTINED", w, p)
    for w, p in failed:
        print("FAIL", w, p)
    sys.exit(1 if failed and not report_only else 0)


main()
```

## CI workflow: `.github/workflows/docs-snippets.yml`
```yaml
name: docs-snippets
on:
  pull_request:
    paths:
      - "docs/**"
      - "tools/doc_snippets.py"
  schedule:
    - cron: "0 5 * * *"
  workflow_dispatch:

permissions:
  contents: read
  issues: write

jobs:
  snippets:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - name: Check out repository code
        uses: actions/checkout@v6
      - uses: actions/setup-python@v7
        with:
          python-version: "3.13"
      - uses: actions/setup-node@v7
        with:
          node-version: "22"
      - uses: actions/setup-go@v7
        with:
          go-version: "1.23"
      - name: Start the stand-in API
        run: |
          python3 mock_lattice_cloud.py 8791 &
          for i in 1 2 3 4 5 6 7 8 9 10; do curl -s -o /dev/null http://127.0.0.1:8791/ && break; sleep 1; done
      - name: Run documentation snippets
        env:
          LATTICE_TOKEN: ${{ secrets.LATTICE_SANDBOX_TOKEN || 'test-writer-token' }}
        run: python3 tools/doc_snippets.py docs
      - name: Open an issue when the nightly run fails
        if: failure() && github.event_name == 'schedule'
        env:
          GH_TOKEN: ${{ github.token }}
        run: |
          gh issue create --title "Docs snippets failed $(date -u +%F)" \
            --body "See $GITHUB_SERVER_URL/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID"
```

## Rollout (three stages)
1. **Report only (week 1):** add the runner and run `python3 tools/doc_snippets.py --report-only docs`. Output lists every UNMARKED block (8 runnable-language blocks in the sample repo). No build fails.
2. **Mark and fix (weeks 2 to 3):** authors add `test=run`, `skip` or `never` to every block, move hard-coded hosts to `LATTICE_API_URL`, fix failing snippets. Turn on the pull request check for files under `docs/`.
3. **Enforce (week 4):** UNMARKED becomes a failure; move runnable blocks to real files under `docs/snippets/`; add the nightly issue step; review the quarantine list weekly.

## Verification status
Run locally on 2026-12-29 (macOS arm64, Python 3.12.7, Node 23.6.0, Go 1.27.1) against the stand-in on port 8791, copying the sample docs to a temp folder and adding markers:
- Report-only on the unmarked sample: `passed 0, failed 0, skipped 3, quarantined 0, unmarked 8`, exit 0 (8 UNMARKED blocks listed).
- Marked sample: `passed 5, failed 0, skipped 6, quarantined 0, unmarked 0`, exit 0. The five that ran: the python, javascript and go programs, the bash echo, and the curl command (asserting `200`).
- Negative checks: a wrong `expect` regex failed with the actual output shown; a snippet that throws was quarantined; a `test=run` block containing `lattice apply` and `$PRODUCTION_DATABASE_URL` was refused. Exit code 1 for failures.
- Not run: the GitHub Actions workflow itself (only parsed as YAML, 7 steps); the `gh issue create` step; the nightly schedule; the `|| 'test-writer-token'` secret fallback expression on GitHub. Whether `gh` is preinstalled on `ubuntu-latest` is not verified. The Lattice binary snippets (`lattice plan`, `lattice apply`) cannot run: the product is fictional.
