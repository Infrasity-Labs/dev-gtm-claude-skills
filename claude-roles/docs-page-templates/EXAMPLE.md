# Example run: Page Templates

A recorded run of `/docs-page-templates` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our pages are inconsistent. Create page templates for quickstart, how-to, concept, reference and troubleshooting pages. Representative pages are docs/quickstart.md, docs/write-migration.md, docs/concepts/shadow-copy.md, docs/reference/config.md and docs/cloud/approvals.md. The platform is described in docs-site.md.

## The result

# Lattice docs page templates

Lattice and all its data are made up (sample project). Facts below come from `product-brief.md`, `docs-site.md` and the five sample pages. Nothing here describes a real product.

Platform: Docusaurus-style Markdown with YAML front matter (`title`, `url`, `last_updated`), Tabs and Callout in MDX (`docs-site.md`). No style guide exists in the project, so these templates define only structure; wording rules belong in a style guide.

## 1. Review of the sample pages

| Page | Type today | Problems found |
| --- | --- | --- |
| `docs/quickstart.md` | Quickstart | No prerequisites (no Go, no database, no connection string format). Step 2 uses `--driver`, and step 3 uses `lattice.toml`; both are removed or renamed in 1.0.0-rc1 (`docs/changelog.md`). Hard-coded "Version: 0.9.2" in the body, which goes stale. Expected output is one quoted line ("1 migration applied") and only at the end, not after each step. No next steps. |
| `docs/write-migration.md` | How-to | No prerequisites or goal sentence. Code sample is an indented block with no language and no output. No verification step (how do I know the file is picked up?). "Keep migrations small" is advice with no reason or number. No related links. `last_updated` is 2026-06-30, older than the 1.0 rename. |
| `docs/concepts/shadow-copy.md` | Concept | Says what it is, but not why it exists, how it differs from the new "shadow run" in 1.0, or its limits (permissions are mentioned, no failure mode). No links to the how-to or reference. |
| `docs/reference/config.md` | Reference | "How long to wait" for `apply.timeout` omits unit (seconds) and default (30s, from the brief). No type, default or example per key. No full example file. `db` does not mention `DATABASE_URL`. |
| `docs/cloud/approvals.md` | Mixed concept and how-to | Explains the feature and gives one configuration sentence in the same page. No numbered steps, no prerequisites beyond a database, no result (approvers get an email and a Slack message, per brief), and no troubleshooting. |

Repeated problems (counted by reading the five files): missing prerequisites in 3 of the 3 task pages (quickstart, write-migration, approvals); no related-links section in 5 of 5; no version scope in 5 of 5 (only quickstart states a version, as a stale body line); no verification or expected output in 2 of 3 task pages (write-migration, approvals; quickstart has one line at the end); one page mixes types (approvals).

## 2. Type definitions

Six types, under the limit of eight. Diataxis mapping: quickstart is a short tutorial, how-to, reference, explanation (called "concept" here), plus troubleshooting and changelog.

| Type | Reader is... | Page is for | Must not contain |
| --- | --- | --- | --- |
| Quickstart | New, wants a first working result in under 10 minutes | One path from install to a verified result | Options, alternatives, theory, every flag |
| How-to | Knows the basics, has a goal | Steps to achieve one task | Background explanation, full option lists, more than one goal |
| Concept | Wants to understand | What something is, why it exists, how it works, limits | Step-by-step tasks, exhaustive option tables |
| Reference | Looking up a fact | Complete, accurate, consistently structured facts | Tutorials, opinions, narrative |
| Troubleshooting | Has a symptom or error | Symptom to cause to fix, scannable by error text | Feature explanation, first-time setup |
| Changelog | Upgrading or checking what changed | Per-version list of changes, with breaking changes first | Marketing, tutorials, unreleased promises |

That makes **6 templates**. (Tutorial is intentionally not a separate type; the quickstart covers it. Add one only if a long learning path is written.)

## 3. Templates

Shared front matter. The platform requires `title`, `url`, `last_updated`. Templates add `type` (needed for linting) and `applies_to` (version scope, replaces "Version: 0.9.2" in body). `type` and `applies_to` are proposals: check that Docusaurus accepts custom front matter keys (it does by default, but this was not run here).

```yaml
---
title: <Sentence-case title>
url: /docs/<path>
last_updated: YYYY-MM-DD
type: quickstart | how-to | concept | reference | troubleshooting | changelog
applies_to: ">=1.0"   # version range the page is true for
---
```

### 3.1 Quickstart template

Length: 300 to 600 words, 4 to 7 steps. Time to complete stated at top.

````markdown
---
title: Quickstart
url: /docs/quickstart
last_updated: YYYY-MM-DD
type: quickstart
applies_to: ">=1.0"
---

# Quickstart

<One sentence: what you will have at the end.> Takes about <N> minutes.

## Before you begin

- <Tool and minimum version.>
- <Account, access or credential, with where to get it.>

## 1. <Verb phrase>

<One or two sentences.>

```bash
<command>
```

You should see:

```text
<expected output>
```

## 2. <Verb phrase>
(repeat; every step with a command shows expected output)

## Next steps

- <How-to for the most likely next task.>
- <Concept page that explains what just happened.>
- If something failed: <link to troubleshooting.>
````

What each section answers: Before you begin: can I start now? Steps: what do I type and what proves it worked? Next steps: where do I go from here?

### 3.2 How-to template

Length: 150 to 500 words. One goal, title starts with a verb ("Write a migration").

````markdown
---
title: <Verb> <object>
url: /docs/<slug>
last_updated: YYYY-MM-DD
type: how-to
applies_to: ">=1.0"
---

# <Verb> <object>

<One sentence: the goal and when you need it.>

## Prerequisites

- <What must already be true, with link.>

## Steps

1. <Imperative step.>

   ```<lang>
   <code>
   ```

2. <Imperative step.>

## Verify

<Command or observable result that proves success, with expected output.>

## If it fails

<One to three most common failures, each linking to the troubleshooting page.>

## Related

- <Concept page> / <Reference page>
````

Answers: Goal: am I on the right page? Prerequisites: can I do this now? Verify: did it work? Related: where is the why and the full options?

### 3.3 Concept template

Length: 300 to 800 words. Title is a noun. No numbered procedures.

````markdown
---
title: <Noun>
url: /docs/concepts/<slug>
last_updated: YYYY-MM-DD
type: concept
applies_to: ">=1.0"
---

# <Noun>

<Definition in one or two sentences.>

## Why it exists

<The problem it solves and what happens without it.>

## How it works

<Mechanism in plain prose; a diagram if it has more than three parts.>

## Limits and trade-offs

<What it does not do, costs, permissions, known edge cases.>

## Related

- Task: <how-to link>
- Lookup: <reference link>
- Compare: <neighbouring concept link>
````

Answers: Definition: what is this? Why: should I care? Limits: when does it not apply?

### 3.4 Reference template

Length: as long as needed, but one subject per page. Consistent entry shape; no narrative.

````markdown
---
title: <Subject> reference
url: /docs/reference/<slug>
last_updated: YYYY-MM-DD
type: reference
applies_to: ">=1.0"
---

# <Subject> reference

<One sentence: what this page lists and where it applies.>

## <Group>

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `<key>` | <type> | `<default>` or none | <What it does, including unit and allowed values.> |

## Example

```<lang>
<complete valid example>
```

## Related

- <How-to that uses these items.>
````

Answers: Table: what are the exact name, type, default, unit? Example: what does a valid whole look like?

### 3.5 Troubleshooting template

Length: one problem per H2, 50 to 150 words each. H2 is the exact error text or symptom.

````markdown
---
title: Troubleshoot <area>
url: /docs/<slug>
last_updated: YYYY-MM-DD
type: troubleshooting
applies_to: ">=1.0"
---

# Troubleshoot <area>

<One sentence: which problems this page covers.>

## <Exact error text or symptom>

**Cause:** <Why it happens, one or two sentences.>

**Fix:**

1. <Step.>
2. <Step.>

**Check:** <How to confirm it is fixed.>

If this does not help: <where to ask, what to include.>
````

Answers: H2: is this my problem? Cause: why? Fix: what do I do? Check: is it solved?

### 3.6 Changelog template

Length: one H2 per version, newest first. Breaking changes always first and each says what to do.

````markdown
---
title: Changelog
url: /docs/changelog
last_updated: YYYY-MM-DD
type: changelog
---

# Changelog

## <version> (YYYY-MM-DD)

### Breaking changes
- <Change.> **Action:** <what to do.> ([upgrade guide](<link>))

### Added
- <Feature, with link to its page.>

### Changed
- <Change.>

### Fixed
- <Fix.>

### Deprecated / Removed
- <Item.> Use <replacement>.
````

Omit empty subsections. `applies_to` is omitted because the page covers all versions.

## 4. Filled examples (Lattice, made-up)

### 4.1 Filled how-to: write a migration

````markdown
---
title: Write a migration
url: /docs/write-migration
last_updated: 2026-12-30
type: how-to
applies_to: ">=1.0"
---

# Write a migration

Add a schema change that Lattice can plan and apply.

## Prerequisites

- A Lattice project with `lattice.yaml` ([Quickstart](/docs/quickstart)).

## Steps

1. Create a file in `migrations/` with a number prefix, for example `migrations/0001_users.sql`.

   ```sql
   CREATE TABLE users (id serial primary key, email text);
   ```

2. Keep each file to one logical change so lock risk is easy to read in the plan.

## Verify

```bash
lattice plan
```

The plan lists `0001_users.sql`. <expected output to be taken from a real 1.0 run>

## If it fails

- Exit code 2 means bad configuration; see [Exit codes](/docs/reference/exit-codes).

## Related

- [Shadow copy](/docs/concepts/shadow-copy)
- [Config reference](/docs/reference/config)
````

Not verified: exact `lattice plan` output was not captured for 1.0 and is left as a placeholder marker for the author; the filled page must replace it before merging. Also `lattice plan` as a command name is assumed from the brief ("plans a migration"); check `docs/reference/cli.md`.

### 4.2 Filled reference: config keys

````markdown
---
title: Config reference
url: /docs/reference/config
last_updated: 2026-12-30
type: reference
applies_to: ">=1.0"
---

# Config reference

Keys you can set in `lattice.yaml`. In 0.9 and earlier the file was `lattice.toml`.

## Keys

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `db` | string | none | Database connection string. The `DATABASE_URL` environment variable works for every driver. |
| `apply.timeout` | integer (seconds) | `30` | How long `lattice apply` waits for a lock before failing. |
| `migrations.dir` | string | see note | Folder with migration files. |

## Example

```yaml
db: postgres://user:pass@localhost:5432/app
apply:
  timeout: 60
migrations:
  dir: migrations
```

## Related

- [Write a migration](/docs/write-migration)
````

Not verified: the default for `migrations.dir` and the exact meaning of the timeout (waiting for a lock) are not in the sources; the brief only says "`apply.timeout`, default 30s, in seconds". The author must confirm before publishing; "waits for a lock" is an assumption and must be checked.

### 4.3 Filled troubleshooting: E1042

````markdown
---
title: Troubleshoot locks
url: /docs/troubleshooting-locks
last_updated: 2026-12-30
type: troubleshooting
applies_to: ">=1.0"
---

# Troubleshoot locks

Covers errors raised when a migration cannot get a lock.

## E1042

**Cause:** The migration needs a lock that another session already holds.

**Fix:**

1. Wait for the other session to finish, or find and end it.
2. Run `lattice apply` again. To wait longer, raise `apply.timeout` in `lattice.yaml` (seconds; default 30).

**Check:** `lattice apply` finishes with exit code 0.

If this does not help: open an issue with the full error text and your database version.
````

Everything in this example (cause, `apply.timeout`) comes from the brief. The idea that `apply.timeout` governs lock waiting is an assumption.

## 5. Pre-merge checklists

Every type, first the common items:

- [ ] Front matter has `title`, `url`, `last_updated`, `type` (and `applies_to` where the template has it).
- [ ] `last_updated` is the date of the last substantive edit.
- [ ] Exactly one H1, no skipped heading levels.
- [ ] No body lines that hardcode a version (use `applies_to`).
- [ ] Page is one type only; nothing from the "must not contain" column.

**Quickstart**
- [ ] Time estimate and prerequisites at top.
- [ ] 7 or fewer steps.
- [ ] Every command has expected output.
- [ ] A reviewer ran the steps on a clean machine and it worked.
- [ ] Next steps link to a how-to, a concept and troubleshooting.

**How-to**
- [ ] Title starts with a verb; one goal.
- [ ] Prerequisites listed with links.
- [ ] Steps are numbered, one action each.
- [ ] A Verify section shows how to confirm success.
- [ ] Links to the matching concept and reference.

**Concept**
- [ ] Opens with a one or two sentence definition.
- [ ] Explains why it exists.
- [ ] States limits and permissions.
- [ ] No numbered procedure.
- [ ] Links to a how-to and a reference.

**Reference**
- [ ] Every item has name, type, default and unit.
- [ ] Entries all use the same shape.
- [ ] Example is complete and valid.
- [ ] Values match the shipped software for the `applies_to` range.
- [ ] No narrative.

**Troubleshooting**
- [ ] Each H2 is the exact error text or symptom.
- [ ] Each entry has cause, fix and check.
- [ ] Error codes match the exit codes and error reference.
- [ ] Says where to get help.

**Changelog**
- [ ] Newest version first, with date.
- [ ] Breaking changes first, each with an action.
- [ ] Removed items name the replacement.
- [ ] Links to the upgrade guide for breaking changes.

## 6. Lint ideas

| Check | Tool | How |
| --- | --- | --- |
| Front matter has required keys and valid `type` | `ajv-cli` or a small Node script with `gray-matter` against a JSON Schema; or `remark-lint-frontmatter-schema` | Schema requires `title`, `url`, `last_updated` (date), `type` enum |
| One H1, no skipped heading levels | `markdownlint` (rules MD001, MD025) | Run in CI |
| Required headings per type | `remark` plugin or a script keyed on `type` | For example how-to requires `Prerequisites`, `Steps`, `Verify` |
| Code fences have a language | `markdownlint` (MD040) | CI |
| Broken links | `lychee` for external links; Docusaurus build with `onBrokenLinks: 'throw'` for internal | CI on pull request |
| Prose style, hard-coded versions | `Vale` with a custom rule for `Version: \d` patterns | CI |
| Stale pages | Script comparing `last_updated` to a threshold (for example 180 days) | Scheduled job |
| Duplicate or non-unique titles | Script or `remark-lint-no-duplicate-headings` | CI |

None of these tools were run in this session; the configurations are proposals.

## 7. Adoption plan

1. **Pilot (week 1 to 2):** Rewrite the five sample pages with the templates: `docs/quickstart.md`, `docs/write-migration.md`, `docs/concepts/shadow-copy.md`, `docs/reference/config.md`, `docs/cloud/approvals.md`. Split `approvals.md` into a concept page and a how-to ("Require approval for a migration"), which makes 6 pages.
2. **Measure:** For each pilot page, record review time (opened to approved) and number of review comments, and compare with the last three pages merged per type. No baseline exists in this project, so collect the baseline first. Also check page feedback in `data/page-feedback.csv` for the pilot URLs before and after.
3. **Adjust (week 3):** Remove template sections reviewers or authors say add no value; change length guidance.
4. **Roll out (week 4 onward):** Put the six templates in the repo (for example `docs/_templates/`, excluded from the build), add the checklist as a pull-request template, turn on front matter and heading lint as warnings, then as errors after one month.
5. **Migrate old pages:** When a page is edited for any reason, convert it. Prioritise pages touched by the 1.0 rename (`lattice.toml` to `lattice.yaml`, `--driver` removal), since they must change anyway.

Owner for templates and lint: the docs lead (to be named by the team).

## 8. Limits and not verified

- No style guide was found; wording, tone and terminology rules are out of scope.
- No Docusaurus build was run; custom front matter keys, MDX components in templates and the lint configs are untested.
- Filled examples use facts from the brief only; the `lattice plan` output, `migrations.dir` default and lock-waiting behaviour of `apply.timeout` were not available and are flagged where used.
- The tutorial type (Diataxis) was not given its own template; the quickstart covers it.
