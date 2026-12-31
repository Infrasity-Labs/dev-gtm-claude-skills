# Example run: Broken Link Check

A recorded run of `/github-broken-link-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Run a link rot audit on the Lattice README before launch and give me a CI check.

## The result

# Broken link check, Lattice README (code-samples/broken-link-check-2026-12-29.md)

File checked: `sample-links-readme.md` (FICTIONAL file; the Lattice repo and site are fictional, so those links are reported as they really responded). Requests made on 2026-12-29 with `curl -sIL -m 15` and the user agent `lattice-link-check/0.1 (claude-roles test)`, one second between requests. Extraction: a small Python regex script (`](...)` and bare http links) found 14 links: 9 external, 5 relative.

## Counts by class
| Class | External | Relative | Total |
|-------|----------|----------|-------|
| 200 fine | 4 | 3 | 7 |
| Redirect, update URL | 1 | 0 | 1 |
| Broken (404 or missing target) | 2 | 2 | 4 |
| Broken (host does not resolve) | 1 | 0 | 1 |
| Not checked | 1 | 0 | 1 |
| Total | 9 | 5 | 14 |

14 links requested or classified = 14 links extracted. Each external link was requested except LinkedIn (skipped by the default allow list). Relative "fine" = 2 file-and-anchor links plus the in-page `#related` anchor.

## Broken and redirect table with fix
| File | Line | Old URL | Observed | Fix | Confidence |
|------|------|---------|----------|-----|-----------|
| sample-links-readme.md | 7 | https://github.com/lattice-sample/lattice | 404 (no redirect) | No replacement exists: product is fictional. In real use: remove or point at the new repo. Wayback API returned no snapshot (`archived_snapshots: {}`) | high that it is dead |
| sample-links-readme.md | 7 | https://lattice-sample.example/docs | curl exit 6, host could not be resolved (`.example` is a reserved name that never resolves) | remove or replace with the real docs URL; no Wayback snapshot | high |
| sample-links-readme.md | 12 | http://golang.org/doc/modules/managing-dependencies | 302 then 200, 2 redirects, final https://go.dev/doc/modules/managing-dependencies | replace with the final URL | high (final URL returned 200) |
| sample-links-readme.md | 13 | https://go.dev/doc/this-page-does-not-exist-lattice-sample | 404 | replace with https://go.dev/doc/tutorial/getting-started (returned 200) only if it matches the intent of the "old tutorial" link; otherwise remove. Wayback: no snapshot | medium (the replacement is a guess at intent) |
| sample-links-readme.md | 19 | ./sample-readme.md#roadmap | file exists, heading `roadmap` does not (headings found: installation, usage, features, contributing, license, lattice) | add the heading or change to an existing anchor such as `#features` | high |
| sample-links-readme.md | 20 | ./docs/missing.md | file does not exist | create the file or remove the link | high |

Relative links checked by testing file existence and computing GitHub-style heading slugs (lowercase, spaces to hyphens, punctuation stripped).

## Not checked list
| File | Line | URL | Reason |
|------|------|-----|--------|
| sample-links-readme.md | 22 | https://www.linkedin.com/company/example | default allow list: LinkedIn blocks bots (not requested at all; status unknown) |

## Fine (200)
go.dev/doc/install, github.com/golang-migrate/migrate/releases, img.shields.io badge, github.com/golang-migrate/migrate: all 200 with 0 redirects.

## CI workflow (.github/workflows/links.yml)
Based on the lychee-action README https://github.com/lycheeverse/lychee-action (opened) and its latest release https://github.com/lycheeverse/lychee-action/releases/tag/v2.9.0 (final URL via curl). checkout v7 from https://github.com/actions/checkout/releases/tag/v7.0.1. The `peter-evans/create-issue-from-file@v5` step is copied from that README; its own page was not opened.
```yaml
name: Links
on:
  pull_request:
  workflow_dispatch:
  schedule:
    - cron: "0 7 * * 1"
jobs:
  linkChecker:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      issues: write
    steps:
      - uses: actions/checkout@v7
      - name: Link Checker
        id: lychee
        uses: lycheeverse/lychee-action@v2
        with:
          args: --no-progress --max-concurrency 4 './**/*.md'
          fail: false
      - name: Create issue from report
        if: steps.lychee.outputs.exit_code != 0 && github.event_name == 'schedule'
        uses: peter-evans/create-issue-from-file@v5
        with:
          title: Link Checker Report
          content-filepath: ./lychee/out.md
          labels: report, automated issue
```
The workflow YAML was not run on a runner. The `args` flags are from the lychee docs link in that README (https://github.com/lycheeverse/lychee#commandline-parameters), which I did not open: flag names `--no-progress` and `--max-concurrency` are not verified.

## Ignore file (.lycheeignore at repo root, one regex per line, per the action README)
```
^https://www\.linkedin\.com/
^https?://localhost
^https://lattice-sample\.example
```
