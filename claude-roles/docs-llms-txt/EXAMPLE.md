# Example run: llms.txt

A recorded run of `/docs-llms-txt` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Add an llms.txt to our docs so AI tools find the right pages. Include a plan for llms-full.txt and how to publish it.

## The result

# llms.txt for Lattice docs (draft: pages not opened; FICTIONAL product)

Date: 2026-12-29. Status: draft. The docs site lattice-sample.example is fictional, so no page was opened and no link was checked. The format was checked on real pages (below).

## 1. Format confirmed from llmstxt.org
URLs opened: https://llmstxt.org/ (v2.1) and https://llmstxt.org/changes.html.
Rules found on the page:
- The file is `llms.txt` at the site root or any subpath such as `/docs/llms.txt`; it covers URLs under its path.
- Order: optional BOM; an H1 with the name (the only required part); a blockquote summary; an optional standalone `Base URL: https://.../` line; zero or more detail blocks (H1 and H2 reserved, H3 and below allowed); zero or more H2 sections, each with an optional short summary paragraph and a list of `[name](url)` links with optional `: notes`.
- Relative links resolve against `Base URL:` if present, otherwise against the URL the file was fetched from.
- The changes page says the special `Optional` section convention was dropped in v2.1, so this file uses ordinary headings (the last section is called Secondary).
- The page recommends a clean Markdown version of pages (`page.md` or `page.html.md`), plus `rel="alternate" type="text/markdown"` and `rel="describedby"` links.
- `llms-full.txt` is not defined on llmstxt.org (v2.1 page and changes page). Treat it as a local convention.

## 2. Page classification (from the sitemap sample)
- Essential: quickstart, install, init, write-migration, run, rollback, shadow-copy concept, config, CLI, env, cloud API.
- Useful: concepts graph and drivers, postgres, mysql, sqlite, migrating, approvals, audit log, exit codes, FAQ.
- Skip: /docs/internal-notes (written for the support team, not for readers), roadmap and community (little question value), marketing and blog.
- Secondary: changelog.
- Pages that do not exist yet (GitHub Actions, Docker, errors, timeouts) are left out until published.

## 3. The file (copy this into /docs/llms.txt)
```markdown
# Lattice

> Lattice is an open-source (Apache-2.0) command line tool, written in Go and shipped as a single binary, that runs database schema migrations safely. It plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, then applies it with automatic rollback if checks fail. It supports PostgreSQL and MySQL; SQLite is in beta. Lattice Cloud adds hosted dashboards, approvals and an audit log.

Base URL: https://lattice-sample.example/docs/

Notes for agents:

- The CLI command is `lattice`. The config file is `lattice.yaml` and the database flag is `--db`; older docs may mention `lattice.toml` and `--driver`.
- `lattice dry-run` is deprecated; use `lattice plan`.

## Getting started

- [Quickstart](quickstart): Install Lattice, create a first migration and apply it.
- [Install](install): How do I install the binary on my operating system?
- [Initialise a project](init): How do I create a config file for a new project?
- [Write a migration](write-migration): How do I write and name a SQL migration?
- [Run a migration](run): How do I plan and apply migrations?

## Concepts

- [Shadow copy and lock risk](concepts/shadow-copy): What does a shadow run do and how do I read lock risk?
- [Migration graph](concepts/graph): How does Lattice order migrations?
- [Database drivers](concepts/drivers): Which databases are supported and at what level?

## Guides

- [Rollback](rollback): What happens when a migration fails and how do I roll back?
- [Baseline an existing database](migrating): How do I adopt Lattice when I already have migrations from another tool?
- [PostgreSQL notes](postgres): What is specific to PostgreSQL?
- [MySQL notes](mysql): What is specific to MySQL, including 8.0?
- [SQLite notes](sqlite): What does the SQLite beta support?
- [Cloud approvals](cloud/approvals): How do approvals work in Lattice Cloud?
- [Audit log](cloud/audit-log): How do I read and export the audit log?

## API reference

- [Lattice Cloud API](cloud/api): How do I create and approve plans and list audit events over HTTP?

## Reference

- [CLI reference](reference/cli): Which commands and flags exist?
- [Configuration reference](reference/config): Which keys does lattice.yaml accept?
- [Environment variables](reference/env): Which environment variables does Lattice read, for example for the connection string?
- [Exit codes](reference/exit-codes): What do the exit codes mean?

## Errors and troubleshooting

- [FAQ](faq): What are the common questions and fixes?

## Secondary

- [Changelog](changelog): What changed in each release?
```

## 4. Structure check and link check
- Structure check run with a small parser: exactly one H1; blockquote present; 22 list items, each `[name](url): note`; no malformed items. Result: 0 problems.
- Link check: not run. Reason: lattice-sample.example is fictional and unreachable. All 22 links are relative to the Base URL and are unverified. Before publishing, open each one, remove any that are dead or redirected, and check whether Markdown versions of pages exist; if they do, point links at them.
- Notes were written from page titles and the questions in the sample feedback and tickets. No page content was read, so a note may be wrong until someone compares it with the page.

## 5. Summary check against the brief
The blockquote uses only brief facts: open source (Apache-2.0), Go, single binary, plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, applies with automatic rollback if checks fail, PostgreSQL and MySQL supported, SQLite beta, Lattice Cloud with dashboards, approvals and audit log. "Dry-run is deprecated" and the config and flag names come from the sample commit list (#490, #491, #502).

## 6. llms-full.txt plan (local convention, not in the spec)
- Include: the Getting started pages, the CLI, config and env references, rollback, shadow copy and lock risk, and the Cloud API. About 10 pages.
- Exclude: changelog, roadmap, community, internal notes and anything gated.
- Size limit: decide after measuring the concatenated size; target well under one agent context window (a number is not chosen here because the pages were not opened).
- Update trigger: regenerate in the docs build on every merge to the docs branch and on each release.
- Format: each page as a Markdown section with its canonical URL as a heading, in the same order as llms.txt.

## 7. Publishing steps
1. Place the file at https://lattice-sample.example/docs/llms.txt (path covers /docs/); add a root file at /llms.txt only if the site hosts more than docs.
2. Serve it as UTF-8 text. llmstxt.org does not state a content type (not verified).
3. Optionally add a `Link: </docs/llms.txt>; rel="describedby"` header or `<link>` element on docs pages, as the spec suggests, and `rel="alternate" type="text/markdown"` once Markdown versions exist.
4. Keep robots.txt allowing the file; llmstxt.org says llms.txt complements robots.txt and does not replace sitemap.xml.
5. Build step: generate the list from the sidebar config, take notes from each page's front matter description, fail the build on any 404.
6. Test: ask an agent questions using only the file as a starting point (the page suggests this) and record the date and tool.

## 8. URLs opened
https://llmstxt.org/ and https://llmstxt.org/changes.html
