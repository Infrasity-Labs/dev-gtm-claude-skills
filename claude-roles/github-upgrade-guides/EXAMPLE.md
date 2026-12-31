# Example run: Upgrade Guides

A recorded run of `/github-upgrade-guides` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the upgrade guide from Lattice v0.9.3 to v1.0.0-rc1. We have three things that break or are deprecated. Give users a script so they do not have to edit every file by hand.

## The result

# Upgrade guide: Lattice v0.9.3 to v1.0.0-rc1 (based on sample data, FICTIONAL product)

File name per skill: `releases/upgrade-guide-v0.9.3-to-v1.0.0-rc1-2026-12-29.md`

v1.0.0-rc1 is a release candidate. Per the Go modules reference, a version with a pre-release suffix is considered unstable (https://go.dev/ref/mod#versions, opened). Try it on staging first. All facts about Lattice come from the fictional change list (`sample-release-diff.md`) and the PR and compare pages were not opened because the repo does not exist.

## TL;DR

Effort values are ESTIMATES by the author, not measured.

| Item | Type | Effort (estimate) | Action |
| --- | --- | --- | --- |
| Config key `db_url` renamed `database.url` | Breaking | 2 min per config file | Rename the key (codemod handles top-level keys) |
| Minimum Go is 1.22 (Go 1.20 unsupported) | Breaking | 10 min to 1 hour depending on how many CI and build images pin Go | Upgrade Go toolchain, local and CI |
| `lattice run` renamed `lattice apply` | Deprecated | 2 min per script or CI step | Replace the command; `run` still works with a warning until 1.2 |

## Prerequisites

- You are on v0.9.3. The change list covers only v0.9.3 to v1.0.0-rc1. If you are on an older version (the quickstart snippet pins v0.8.0), upgrade path from it is not verified.
- Go 1.22 or newer wherever you build or install Lattice.
- A staging copy of your database and config files you can back up.
- Back up config files: the codemod keeps the first original as `FILE.bak`.

## Step 1: Go 1.22 minimum (breaking)

What changed: Go 1.20 is no longer supported; minimum is Go 1.22 (change list, "breaking", no PR number in input, PR not opened).
Who is affected: anyone who runs `go install` for Lattice, builds it in CI, or imports its Go packages (`pkg/client`).

Detect:

```bash
go version
grep -rn "golang:" Dockerfile* 2>/dev/null
grep -n '^go ' go.mod
```

If any shows 1.20 or 1.21, upgrade. The exact error text that Lattice or Go prints is not verified because the input does not give it.

Before: `go 1.20` toolchain, for example `go version go1.20.x ...`.
After: `go version go1.22.x ...` or newer.

Background from the Go docs (opened: https://go.dev/doc/modules/gomod-ref): since Go 1.21 the `go` line in `go.mod` is a mandatory minimum, and "the `go` line must be greater than or equal to the `go` line of all dependencies". [INFERENCE] If Lattice's own go.mod declares `go 1.22`, a project that imports `lattice-sample/lattice/pkg/client` would need its own `go` line at 1.22 or higher. The Lattice go.mod was not opened, so this is not verified.

## Step 2: config key rename (breaking)

What changed: `db_url` is renamed `database.url`; the old key is removed (change list).
Who is affected: everyone with a Lattice YAML config (snippet 3).
Detect: `grep -rn "^[[:space:]]*db_url:" .` (the old key). Error text when the old key is still present: not verified.

Before:

```yaml
db_url: postgres://localhost:5432/app
migrations_dir: ./migrations
```

After:

```yaml
database:
  url: postgres://localhost:5432/app
migrations_dir: ./migrations
```

Mechanical: yes for top-level keys, see Codemod. Nested `db_url` keys and files that already have a `database:` block are reported for manual edit.

## Step 3: `lattice run` renamed `lattice apply` (deprecated)

What changed: `lattice run` is now `lattice apply`; `run` still works with a warning until 1.2 (change list). The date of 1.2 is not in the input, so the deadline is "before you upgrade to 1.2".
Who is affected: shell scripts, CI steps and docs that call `run` (snippet 1 does).
Detect: `grep -rnE "lattice run( |$)" .`. At runtime `run` prints a warning (exact wording not verified).

Before:

```bash
lattice run
```

After:

```bash
lattice apply
```

## Files in the sample snippets that are NOT changed by the change list

- Snippet 2 (Go client: `client.New`, `c.Plan`): no API change is listed in the change list. This guide does not call it non-breaking; confirm against the package docs (not opened). The Go minimum in Step 1 still applies. Unrelated to this release: the snippet as written does not import `fmt` and would not compile.
- Snippet 4 (GitHub Actions: `lattice-sample/setup-lattice@v1`, `lattice plan --shadow`): the change list does not say whether `setup-lattice@v1` installs v1.0.0-rc1 or which Go it needs. Not verified. `--shadow` is a new flag in this release, so it does not exist on v0.9.3.

## Install

```bash
go install github.com/lattice-sample/lattice@v1.0.0-rc1
```

The command form comes from snippet 1. Not executed (fictional module).

## Verify

1. `go version` shows 1.22 or newer.
2. After install and the config edit, run `lattice plan --shadow` on staging. Success signal from the change list: it reports lock risk and estimated duration. The exact output format is not in the input.
3. Run `lattice apply` on staging; no deprecation warning should appear (a warning means a script still calls `run`).

Three likely failures:

| Failure | Cause | Fix |
| --- | --- | --- |
| Config not picked up or rejected | `db_url` still in the file | Run the codemod or rename by hand |
| `go install` fails | Go older than 1.22 | Upgrade Go and rerun |
| Deprecation warning in CI logs | A step still calls `lattice run` | Replace it with `lattice apply` |

Error texts for these are not verified.

## Rollback

1. Reinstall the previous version: `go install github.com/lattice-sample/lattice@v0.9.3`.
2. Restore config and scripts from the `.bak` files the codemod wrote (`cp FILE.bak FILE`). Do this for scripts too. [INFERENCE] `lattice apply` probably does not exist in v0.9.3, since it is described as a rename, so scripts changed to `apply` must go back to `run` when you roll back. Not verified.
3. State to restore: none stated in the change list. The change list says nothing about one-way data changes; it only says MySQL rollback now restores column defaults.

## Codemod

Script `codemod.sh` (portable: no `\b`, no `sed -i`; BSD and GNU sed). It renames `lattice run` to `lattice apply` in any file, bumps `go install ...@v0.x.y` pins to `$TARGET` (default `v1.0.0-rc1`), and in `.yaml`/`.yml` files rewrites a top-level `db_url:`. It never rewrites nested keys or files with both `database:` and `db_url:`.

```bash
#!/usr/bin/env bash
# Lattice v0.9.x -> v1.0.0-rc1 codemod.
# Portable: POSIX character classes, no \b, no sed -i. Safe to run twice.
# Keeps the FIRST original as FILE.bak (never overwritten by a second run).
# Usage: TARGET=v1.0.0-rc1 ./codemod.sh FILE...
set -euo pipefail
TARGET="${TARGET:-v1.0.0-rc1}"
for f in "$@"; do
  [ -e "$f.bak" ] || cp "$f" "$f.bak"
  cp "$f" "$f.pre"
  # 1. lattice run -> lattice apply (deprecated; run still works until 1.2)
  # 2. pin in go install lines: github.com/lattice-sample/lattice@v0.x.y -> @TARGET
  sed -E \
    -e 's/(^|[^[:alnum:]_-])lattice run([^[:alnum:]_-]|$)/\1lattice apply\2/g' \
    -e "s#(github\.com/lattice-sample/lattice@)v0\.[0-9]+\.[0-9]+#\1${TARGET}#g" \
    "$f.pre" > "$f.tmp"
  # 3. YAML only: top-level db_url -> database.url
  case "$f" in
    *.yaml|*.yml)
      if grep -Eq '^database:' "$f.tmp" && grep -Eq '^db_url:' "$f.tmp"; then
        echo "SKIP db_url in $f: file has both database: and db_url:, edit by hand" >&2
      else
        sed -E 's/^db_url:[[:space:]]*(.*)$/database:\
  url: \1/' "$f.tmp" > "$f.tmp2" && mv "$f.tmp2" "$f.tmp"
      fi
      grep -En '^[[:space:]]+db_url:' "$f.tmp" | sed "s|^|REVIEW $f (nested db_url, not rewritten) line |" >&2 || true
      ;;
  esac
  if cmp -s "$f.tmp" "$f.pre"; then echo "unchanged $f"; else echo "changed   $f"; fi
  mv "$f.tmp" "$f"; rm -f "$f.pre"
done
```

It does not change the Go toolchain, Go client code, or the `setup-lattice` action.

Tested on 2026-12-29 on macOS (BSD sed) in a temp directory with copies of the four sample snippets plus extra fictional edge cases made by us (a CI file with `lattice run`, a nested `db_url`, an already converted file, a file with both keys, and a tricky shell line with `lattice runner` and `my-lattice run`). Real transcript:

```text
$ ./codemod.sh after/*.sh after/*.yaml after/*.yml after/main.go
changed   after/quickstart.sh
changed   after/tricky.sh
SKIP db_url in after/both.yaml: file has both database: and db_url:, edit by hand
unchanged after/both.yaml
unchanged after/converted.yaml
changed   after/lattice.yaml
REVIEW after/nested.yaml (nested db_url, not rewritten) line 3:  db_url: postgres://nested/app
unchanged after/nested.yaml
changed   after/ci-with-run.yml
unchanged after/ci.yml
unchanged after/main.go

$ diff -ru before after --exclude="*.bak"
diff -r before/ci-with-run.yml after/ci-with-run.yml
--- before/ci-with-run.yml
+++ after/ci-with-run.yml
@@ -2,5 +2,5 @@
 jobs:
   migrate:
     steps:
-      - run: lattice run
+      - run: lattice apply
       - run: lattice plan --shadow
diff -r before/lattice.yaml after/lattice.yaml
--- before/lattice.yaml
+++ after/lattice.yaml
@@ -1,2 +1,3 @@
-db_url: postgres://localhost:5432/app
+database:
+  url: postgres://localhost:5432/app
 migrations_dir: ./migrations
diff -r before/quickstart.sh after/quickstart.sh
--- before/quickstart.sh
+++ after/quickstart.sh
@@ -1,4 +1,4 @@
-go install github.com/lattice-sample/lattice@v0.8.0
+go install github.com/lattice-sample/lattice@v1.0.0-rc1
 lattice init --db postgres://localhost:5432/app
 lattice new add_users_table
-lattice run
+lattice apply
diff -r before/tricky.sh after/tricky.sh
--- before/tricky.sh
+++ after/tricky.sh
@@ -1 +1 @@
-echo "lattice runner is not the command"; lattice run --dry-run; my-lattice run
+echo "lattice runner is not the command"; lattice apply --dry-run; my-lattice run

$ ./codemod.sh ...   (second run)
unchanged after/quickstart.sh
unchanged after/tricky.sh
SKIP db_url in after/both.yaml: file has both database: and db_url:, edit by hand
unchanged after/both.yaml
unchanged after/converted.yaml
unchanged after/lattice.yaml
REVIEW after/nested.yaml (nested db_url, not rewritten) line 3:  db_url: postgres://nested/app
unchanged after/nested.yaml
unchanged after/ci-with-run.yml
unchanged after/ci.yml
unchanged after/main.go
idempotent: file checksums identical after the second run
original preserved in quickstart.sh.bak after two runs
quickstart.sh passes bash -n
lattice.yaml parses as {'database': {'url': 'postgres://localhost:5432/app'}, 'migrations_dir': './migrations'}
```

Caught while testing: the first version used `\b` word boundaries, which BSD sed does not support, so `lattice run` was silently not replaced on macOS. It also overwrote `FILE.bak` on a second run. Both are fixed in the script above.

## Sources

- https://go.dev/doc/modules/gomod-ref (opened): `go` directive is a mandatory minimum since Go 1.21.
- https://go.dev/ref/mod#versions (opened): pre-release versions are unstable.
- `sample-release-diff.md` and `sample-snippets.md` (fictional).
- Not opened: github.com/lattice-sample/lattice PRs, compare view, docs (repo does not exist).

## Not executed / not verified

- `go install ...@v1.0.0-rc1`, `lattice plan --shadow`, `lattice apply`: not executed.
- Error messages, warning text, the date of 1.2, upgrade path from v0.8.0, behavior of `setup-lattice@v1`, Go client API changes: not verified.
