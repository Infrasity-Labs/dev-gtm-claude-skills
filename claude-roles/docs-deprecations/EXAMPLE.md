# Example run: Deprecations

A recorded run of `/docs-deprecations` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Announce the deprecation of lattice dry-run. Facts are in release/commits.md (#502) and release/deprecations-policy.md. Find every mention in docs/.

## The result

# Deprecation: `lattice dry-run`

> Lattice and all its data are made up (sample project). The `tools/lattice` CLI is a stand-in; its output below shows only what that stand-in prints, not real product behaviour.

Status: draft for owner approval. All dates are **proposed**. Source facts: `release/commits.md` (#502) and `release/deprecations-policy.md`.

## 1. Deprecation record

| Field | Value |
|---|---|
| What | The command `lattice dry-run` |
| Since version | 1.0.0-rc1 (#502 is in the commit range v0.9.2 to v1.0.0-rc1). The exact tag that first prints the warning is to confirm with the maintainer |
| Removal version | 1.2 (from #502) |
| Replacement | `lattice plan` |
| Reason | to confirm with the maintainer (#502 gives none) |
| Behavioural differences | None documented. In the stand-in CLI, `dry-run` prints a warning to stderr and then runs the same code as `plan` (same output, exit code 0). To confirm against the real CLI |
| Who is affected | Anyone calling `lattice dry-run` in scripts or CI, or by habit. Usage data: none exists (`release/deprecations-policy.md`), so the number of affected users is unknown. Signals that people ask about it: AI question #17 "Does `lattice dry-run` still work in 1.0?" (`signals/ai-questions.md`); search "dry run" 61 searches with 0 clicks (`data/docs-search-queries.csv`, 44 in the previous 30 days); ticket 105 "Shadow copy vs dry run, which one?" |
| Removal date | Not announced. Open decision |

## 2. Timeline (all proposed)

| Phase | Version | Date | Notes |
|---|---|---|---|
| Announcement | with 1.0.0 (or this docs release) | proposed: date of the 1.0.0 release | Changelog, docs banner, community post |
| Warning release | 1.0.0-rc1 onward, every 1.x until removal | proposed: same as above | CLI prints the warning on every call |
| Removal release | 1.2 | proposed: not set, owner to choose | `dry-run` returns "unknown command" |

Minimum notice period: **none approved**. Proposal for the owner: at least one full minor release with the warning (1.1) before 1.2, and no fixed number of days until the owner decides. No calendar dates are chosen here.

## 3. Replacement guide

| Before | After | Difference |
|---|---|---|
| `lattice dry-run` | `lattice plan` | None documented; see record |
| `lattice dry-run` in CI | `lattice plan` | Exit code and output same in the stand-in; verify on the real CLI |

Stand-in run (made-up data, one migration, `DATABASE_URL` set):

```
$ lattice dry-run
warning: `lattice dry-run` is deprecated and will be removed in 1.2. Use `lattice plan`.
plan [simulated]: 1 migration(s), 1 statement(s), lock risk low (6/100), estimated 1s
  - 001.sql
$ lattice plan
plan [simulated]: 1 migration(s), 1 statement(s), lock risk low (6/100), estimated 1s
  - 001.sql
```

Do not confuse with `lattice shadow run` (runs the migration on a copy of the schema and reports lock risk; see `/docs/concepts/shadow-copy`). It is a different command and is not the replacement.

Fix for scripts: `sed -i 's/lattice dry-run/lattice plan/g' ci.sh` (check your own files first).

## 4. In-product signals

**CLI warning (stderr).** The stand-in already prints:
`warning: lattice dry-run is deprecated and will be removed in 1.2. Use lattice plan.`
Proposed final text, adding the link (the stand-in does not print a link yet):
`warning: "lattice dry-run" is deprecated and will be removed in 1.2. Use "lattice plan" instead. Details: https://docs.lattice-demo.example/docs/reference/cli#deprecated-lattice-dry-run`
(The URL is a sample, not a real site. The anchor needs the CLI reference edit in section 5.)

**API headers:** not applicable. No API endpoint is deprecated.

**Docs banner** (top of the CLI reference and the changelog entry):
> **Deprecated.** `lattice dry-run` is deprecated since 1.0.0-rc1 and will be removed in 1.2. Use `lattice plan`. See [Deprecated: dry-run](/docs/reference/cli#deprecated-lattice-dry-run).

## 5. Docs pages that mention the item

**Search method.** Case-insensitive search `dry` (and the pattern `dry[- _]?run`) over every file under `docs/`, `mdx/`, `snippets/`, `examples/`, `api/`, `README.md` and `product-brief.md`; then a pattern search of the whole project for `dry[- _]?run`. Live site: not searched (`https://docs.lattice-demo.example` is a made-up host).

**Files searched in docs/ (32):** `_sidebar.md`, `changelog.md`, `community.md`, `faq.md`, `index.md`, `init.md`, `install.md`, `internal-notes.md`, `lock-risk.md`, `migrating.md`, `mysql.md`, `postgres.md`, `quickstart.md`, `roadmap.md`, `rollback.md`, `run.md`, `sqlite.md`, `tips.md`, `write-migration.md`, `cloud/*` (4), `concepts/*` (4), `reference/*` (5).

**Result: no page under `docs/` mentions `dry-run` or "dry run".** Zero matches in `docs/`, `mdx/`, `snippets/`, `examples/`, `api/`. Matches elsewhere in the project (not docs pages): `tools/lattice` (the warning code), `release/*`, `signals/ai-questions.md`, `signals/search-fixes-shipped.md`, the two search-query CSVs and one support ticket CSV.

So the old command is undocumented: nothing needs a removal. The risk is that users know it from elsewhere and the docs say nothing about its fate. Edits needed:

| Page | Finding | Edit |
|---|---|---|
| `docs/reference/cli.md` | Lists commands `init, plan, apply, status, version`; no `dry-run` (also no `shadow run` or `config migrate`, a separate gap) | Add a section "Deprecated: `lattice dry-run`" (the anchor target above) with the banner, replacement table and removal version 1.2 |
| `docs/changelog.md` | 1.0.0-rc1 entry does not mention #502 | Add: "Deprecates `lattice dry-run`; removed in 1.2. Use `lattice plan`." |
| `docs/faq.md` | No entry | Add "Does `lattice dry-run` still work?" answering: yes with a warning, removed in 1.2, use `plan` (answers AI question #17 and the search "dry run") |
| `docs/concepts/shadow-copy.md` | Related, not a mention; ticket 105 confuses it with dry run | Add one sentence: "Shadow copy is not `dry-run`; `lattice plan` replaces the deprecated `dry-run`" |
| `docs/tips.md` | "Review the plan before you apply." | No edit needed (already says plan) |

**Unsearched, to verify:** live docs site; Algolia index `lattice-docs`; `README.md` of the real repo; `--help` text of the real CLI; shell completions; release notes and blog posts; CI templates and the docker image docs.

## 6. Announcement text

**Changelog / community post / email** (dates proposed, owner to confirm):

> **Deprecation: `lattice dry-run` will be removed in 1.2**
> `lattice dry-run` is deprecated as of 1.0.0-rc1. It still works and prints a warning. It will be removed in version 1.2 (release date: not yet announced). Use `lattice plan` instead; the output is the same in our checks.
> **Action required:** search your scripts and CI files for `lattice dry-run` and replace it with `lattice plan` before you upgrade to 1.2. Details: https://docs.lattice-demo.example/docs/reference/cli#deprecated-lattice-dry-run
> Reason: to confirm with the maintainer. Questions: community forum.

Blocked until a reason is supplied: the skill forbids announcing a removal without a reason, so do not publish before the owner fills it.

## 7. Policy page draft (`release/deprecations-policy.md` says none exists)

> # Deprecation policy (draft, all values proposed)
> - **Notice:** a feature is announced as deprecated at least [N, owner to choose] minor releases before removal.
> - **Warning phase:** from the announcement release the CLI prints a warning with the replacement and a docs link; the docs page carries a banner; the API sends `Deprecation` and `Sunset` headers.
> - **Removal:** only in a minor or major release named in the announcement.
> - **Exceptions:** security or legal issues may shorten the notice; the maintainer posts the reason and new date in the changelog.
> - **Record:** each deprecation has a record (what, since, removal, replacement, reason, who is affected).

## 8. Open decisions

1. Removal date or release date for 1.2, and the minimum notice period (proposed: at least the 1.1 release).
2. Reason for the deprecation (not in #502).
3. Exact version that first emits the warning; real behavioural differences between `dry-run` and `plan`.
4. Whether to add a docs link to the CLI warning (stand-in prints none).
5. Policy values (notice length, exceptions) in section 7.
6. Usage data: none exists; decide whether to collect it before removal.
7. Check the live site, which could not be searched.
