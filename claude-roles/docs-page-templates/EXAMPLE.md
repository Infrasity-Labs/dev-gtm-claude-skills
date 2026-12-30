# Example run: Page Templates

A recorded run of `/docs-page-templates` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our contributors write inconsistent docs. Define page templates so every new page follows a standard, and tell me how to roll it out.

## The result

# Page templates for the Lattice docs (examples use FICTIONAL sample facts)

Date: 2026-12-29. Platform was not named, so every template is plain Markdown with YAML front matter. Field names can be renamed to match Docusaurus, Mintlify, Starlight or MkDocs later (not verified against any of them).

## 1. What the sample pages show
Classification of the six sampled pages (sample files sample-pages.md A to E and quickstart-current.md):

| Page | Type it tries to be | Repeated problem found |
|------|---------------------|------------------------|
| /docs/install (A) | how-to | no prerequisites, no verification output ("It should work."), `$` prompt in code, lower-case "sqlite" |
| /docs/write-migration (B) | tutorial plus how-to mixed | passive voice ("gets created by the user"), advice and steps mixed, no expected output |
| /docs/run (C) | how-to | "click here" link text, rollback behaviour explained inside a task page |
| /docs/reference/config (D) | reference | key "apply.timeout - How long to wait" has no unit, default or type |
| /docs/cloud/approvals (E) | how-to | feature intro, steps and a prerequisite note in one paragraph; "ie." and "leverage" |
| quickstart-current.md | quickstart | step 3 says "see the configuration page" instead of the command; no expected output anywhere; wrong flag and file name (the sample says real 0.9.x behaviour is --db and lattice.yaml) |

## 2. Type list (7 types, limit is 8)
The split follows Diataxis (tutorial, how-to, reference, explanation; read at https://diataxis.fr/), plus three types software docs need.

| Type | Purpose | Must not contain |
|------|---------|------------------|
| Quickstart | One path to a first working result in under 10 minutes | choices, theory, edge cases |
| How-to | Get one specific job done by a reader who already has the basics (https://diataxis.fr/how-to-guides/: goal-oriented, written from the user's problem) | background theory, a tour of all options |
| Concept (explanation) | Build understanding of one topic (https://diataxis.fr/explanation/) | step-by-step instructions |
| Reference | Austere, complete description of the machinery, consulted not read (https://diataxis.fr/reference/) | tutorials, opinions |
| Troubleshooting | Symptom to cause to fix | feature introductions |
| Release notes | What changed in one version and what to do | marketing copy |
| Tutorial | Learning by doing a meaningful project (https://diataxis.fr/tutorials/) | decision trees, exhaustive options |

## 3. Templates (copy-ready)
Shared front matter keys: `title`, `description` (one sentence, used by search), `type`, `product_version`, `last_verified` (date a human ran the steps), `keywords`.

### 3.1 Quickstart
```markdown
---
title: "Quickstart: <outcome in user words>"
description: "<One sentence: what you will have working at the end.>"
type: quickstart
product_version: "<x.y.z>"
last_verified: "<YYYY-MM-DD>"
keywords: ["<search word>", "<search word>"]
---

# Quickstart: <outcome>

Time: <N> minutes. You will end with: <observable result>.

## Before you start
- <OS and version>
- <Account or credential needed, with the link to get it>

## 1. <Verb phrase>
<One sentence of context.>

```bash
<exact command>
```

Expected output:

```text
<exact output>
```

## 2. <Verb phrase>
...

## Verify it worked
<Command or screen that proves success, with expected output.>

## If something went wrong
- <Most common symptom>: <fix>. More: [Troubleshooting](<link>)

## Next steps
- <Two links at most, by job>
```

### 3.2 How-to
```markdown
---
title: "<Verb> <object>"
description: "<One sentence: the job this page gets done.>"
type: how-to
product_version: "<x.y.z>"
last_verified: "<YYYY-MM-DD>"
keywords: ["<search word>"]
---

# <Verb> <object>

Use this when <situation>. If you are new to <product>, start with [Quickstart](<link>).

## Prerequisites
- <item with version>

## Steps
1. <Action.>
   ```bash
   <command>
   ```
   Expected: <what you should see>
2. ...

## Verify
<How to confirm the goal was reached.>

## Related
- <Reference page>, <Concept page>
```

### 3.3 Concept
```markdown
---
title: "<Topic> explained"
description: "<One sentence: what you will understand after reading.>"
type: concept
product_version: "<x.y.z>"
last_verified: "<YYYY-MM-DD>"
keywords: ["<search word>"]
---

# <Topic>

<Two sentences: what it is and why it exists.>

## How it works
<Explanation, with one diagram if it helps. Alt text required.>

## Why it works this way
<Design reasons and trade-offs.>

## What it does not do
<Limits.>

## Related
- How-to: <link>. Reference: <link>.
```

### 3.4 Reference
```markdown
---
title: "<Thing> reference"
description: "<One sentence: what is listed here.>"
type: reference
product_version: "<x.y.z>"
last_verified: "<YYYY-MM-DD>"
keywords: ["<exact keys, flags, error codes>"]
---

# <Thing> reference

<One sentence of scope.>

## <Item name>
| Field | Value |
|-------|-------|
| Type | <type> |
| Default | <default> |
| Allowed values or range | <values and unit> |
| Since | <version> |
| Example | `<example>` |

<One or two sentences of behaviour. No tutorial.>
```

### 3.5 Troubleshooting
```markdown
---
title: "<Exact error text or symptom>"
description: "<One sentence: the symptom and who sees it.>"
type: troubleshooting
product_version: "<x.y.z>"
last_verified: "<YYYY-MM-DD>"
keywords: ["<exact error string>"]
---

# <Symptom in user words>

## Symptom
<Exact message or behaviour, in a code block.>

## Cause
<Why it happens. One reason per heading if several.>

## Fix
1. <Step with command>

## Still stuck
<Where to ask, and what to include (version, command, output).>
```

### 3.6 Release notes
```markdown
---
title: "<Product> <version>"
description: "<One sentence: the headline change.>"
type: release-notes
product_version: "<x.y.z>"
last_verified: "<YYYY-MM-DD>"
keywords: ["<version>"]
---

# <Product> <version> (<YYYY-MM-DD>)

## Upgrade at a glance
- Breaking changes: <count or none>
- Required action: <one line or none>

## Breaking
- <Change>. Action: <what to do>. (<PR link>)

## New
## Improved
## Fixed
## Deprecated
```

### 3.7 Tutorial
```markdown
---
title: "Build <meaningful result>"
description: "<One sentence: what the learner builds and learns.>"
type: tutorial
product_version: "<x.y.z>"
last_verified: "<YYYY-MM-DD>"
keywords: ["<search word>"]
---

# Build <result>

You will build <result> and learn <two skills>. Time: <N> minutes.

## Set up
<Exact starting state.>

## Part 1: <what the learner does>
<Action, then expected result, in every part.>

## What you built
<Recap in three sentences. Links to how-to pages for variations.>
```

## 4. Filled examples (product: Lattice, FICTIONAL)
### 4.1 Troubleshooting example, built from sample ticket 4 and commit #509
```markdown
---
title: "Migration times out after 30 seconds"
description: "Why apply stops after 30 seconds on 0.9.x and how to change the timeout."
type: troubleshooting
product_version: "1.0.0-rc1"
last_verified: "not yet verified by a human"
keywords: ["timeout", "apply.timeout", "timed out"]
---

# Migration times out after 30 seconds

## Symptom
`lattice apply` stops with a timeout on a long migration.

## Cause
In 0.9.x the default timeout was 30 seconds. In 1.0.0-rc1 the default is 5 minutes (sample commit #509).

## Fix
1. Upgrade to 1.0.0-rc1 or later, or set `apply.timeout` in `lattice.yaml`.
2. Run `lattice apply` again.

## Still stuck
Open an issue with the output of `lattice version`.
```
(The exact `lattice.yaml` value syntax for apply.timeout is not in the sample files, so the example does not invent it.)

### 4.2 Release notes example, built from sample commits
```markdown
---
title: "Lattice 1.0.0-rc1"
description: "Adds lattice shadow run, moves config to lattice.yaml and renames --driver to --db."
type: release-notes
product_version: "1.0.0-rc1"
last_verified: "not yet verified by a human"
keywords: ["1.0.0-rc1", "shadow run"]
---

# Lattice 1.0.0-rc1

## Upgrade at a glance
- Breaking changes: 2 (config format, --driver renamed to --db)
- Required action: run `lattice config migrate`

## Breaking
- Config file changes from lattice.toml to lattice.yaml. Action: run `lattice config migrate`. (#490)
- The `--driver` flag is now `--db`. (#491)

## New
- `lattice shadow run` runs a migration on a copy and reports lock risk. (#512)
```

### 4.3 Filled quickstart (head only)
```markdown
---
title: "Quickstart: run your first safe migration"
description: "Install Lattice, plan a migration and apply it to a local PostgreSQL database."
type: quickstart
product_version: "1.0.0-rc1"
last_verified: "not yet verified by a human"
keywords: ["install", "first migration"]
---

# Quickstart: run your first safe migration

Time: 10 minutes (target, not measured). You will end with one table created through `lattice apply`.

## Before you start
- A PostgreSQL database you can write to
```

## 5. Pre-merge checklists
| Type | Reviewer ticks |
|------|----------------|
| Quickstart | [ ] one path only [ ] every command has expected output [ ] has a Verify section [ ] prerequisites list versions [ ] last_verified set by someone who ran it |
| How-to | [ ] title starts with a verb [ ] states when to use it [ ] steps numbered, one action each [ ] verify step exists [ ] no theory beyond one sentence |
| Concept | [ ] explains why, not how-to steps [ ] states limits [ ] links to how-to and reference |
| Reference | [ ] every item has type, default, allowed values, unit [ ] no tutorial prose [ ] sorted predictably |
| Troubleshooting | [ ] exact error string in code block and keywords [ ] cause stated [ ] fix is numbered [ ] says what to include when asking for help |
| Release notes | [ ] breaking first [ ] each entry has an action [ ] each entry links its PR [ ] no number without a source |
| Tutorial | [ ] each part ends with a visible result [ ] no options or branching |

## 6. Lint ideas (tools verified at their pages)
- Heading rules, code fence language, single H1: markdownlint (https://github.com/DavidAnson/markdownlint; rules MD001, MD025, MD040, MD043 required-headings).
- Voice, "click here", "ie.", "leverage", term capitalisation: Vale (https://docs.vale.sh/), one rule per YAML file.
- Broken links: lychee (https://lychee.cli.rs/), supports Markdown and HTML.
- Front matter keys present and `type` in the allowed list: no third-party tool verified; use a small CI script (about 20 lines) that parses the YAML and fails on a missing key.
- "Expected output present": a custom script that fails when a bash block is not followed by a text block (this is our own check, not a tool).

## 7. Adoption plan
1. Week 1: apply templates to five pages (Quickstart, Install, Run, Config reference, one new troubleshooting page). Record review time per page before (not measured today, so measure the next 3 reviews first).
2. Week 2: add the front matter check and markdownlint to CI in warning mode.
3. Week 3: compare review time and number of review comments per page; keep a template only if reviewers say it helps.
4. Week 4: switch lint to blocking, publish the templates in CONTRIBUTING, and migrate pages in order of traffic (quickstart 3,100 views first, per sample analytics).
