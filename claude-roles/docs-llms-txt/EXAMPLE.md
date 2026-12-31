# Example run: llms.txt

A recorded run of `/docs-llms-txt` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Create llms.txt for our docs. The site base is https://docs.lattice-demo.example, pages are in docs/ with docs/_sidebar.md as the nav, and product-brief.md and docs-site.md describe the product and platform.

## The result

# llms.txt for Lattice docs

**Status: draft: pages not opened on the live site.** `https://docs.lattice-demo.example` does not resolve (`getaddrinfo ENOTFOUND`), so the link check was **not run**. Notes were written from the source Markdown files in `docs/` and the brief, not from the live pages. Lattice and all its data are made up.

## Format confirmed (llmstxt.org)
Read https://llmstxt.org/ (v2.1) and https://llmstxt.org/changes.html. Rules applied:
- Order: optional BOM, H1 (the only required part), blockquote summary, optional standalone `Base URL:` line, detail blocks (paragraphs, lists, H3+; H1/H2 reserved), then H2 sections with an optional short summary and a list of `[name](url)` links with an optional `: note`.
- Relative links resolve against `Base URL:` (or the fetch URL); external links stay absolute.
- v2.1 dropped the special `Optional` section (v2 kept it only as a convention without mechanical meaning), so the last section is called "Secondary".
- llms.txt may sit at the root or any subpath; the most specific file wins. Agents should link to LLM-friendly content, ideally Markdown versions (`page.md` or `page.html.md`) advertised with `rel="alternate" type="text/markdown"` and `rel="describedby"`.
- `llms-full.txt` is **not defined** on either page. It is a local convention here.

## Page classification (from `docs/_sidebar.md`, `docs/` and `docs-site.md`)
- Essential: Welcome, Quickstart, Install, Init, Write a migration, Run, Rollback, Reference pages, Exit codes.
- Useful: Concepts pages, Lock risk, PostgreSQL/MySQL/SQLite notes, Migrating from other tools (not in the sidebar, linked only from the FAQ), Cloud pages, FAQ.
- Secondary: Changelog, Roadmap, Tips, Community.
- Skipped: **Team structure notes** (`/docs/internal-notes`) is marked internal ("Do not share outside the company") but is in the live sidebar. It is excluded here. Tell the docs owner it should probably not be public. `_sidebar.md` is navigation only.
- No standalone error-code page exists. The brief's E1042 (lock held by another session) is not in any docs page, so it is not in llms.txt.

## llms.txt content (30 links, 3791 bytes)

```markdown
# Lattice

> Lattice is a made-up open-source command line tool (one Go binary) that runs database migrations safely for backend teams. It plans a migration, runs it on a shadow copy of the schema, shows lock risk and estimated duration, then applies it, and a failed migration rolls back. It supports PostgreSQL 12 to 16 and MySQL 5.7 and 8.0 (SQLite is in beta) on macOS, Linux and Windows, with a Docker image and a GitHub Actions setup step.

Base URL: https://docs.lattice-demo.example/

Notes for agents:

- Lattice and these docs are sample data, not a real product.
- Lattice 1.0 is upcoming. It renames `lattice.toml` to `lattice.yaml`, removes the `--driver` flag from `init`, and adds "shadow run". Some pages may still show older names; check the Changelog for the version a page describes.
- `DATABASE_URL` is the connection-string variable for every driver. `LATTICE_DB` is deprecated and `MYSQL_URL` was removed in 0.9.

## Getting started

Install, create a project, write and run a first migration.

- [Welcome](docs): What is Lattice and where do I start?
- [Quickstart](docs/quickstart): How do I go from install to my first applied migration?
- [Install](docs/install): How do I install the binary and check it works?
- [Init](docs/init): What does `lattice init` create and how do I set the connection string?
- [Write a migration](docs/write-migration): How do I name and write a migration file?
- [Run](docs/run): How do I apply pending migrations with `lattice apply`?
- [Rollback](docs/rollback): What happens when a migration fails, and how do I undo one that succeeded?

## Concepts

- [Concepts](docs/concepts): Which core ideas does Lattice document?
- [Shadow copy](docs/concepts/shadow-copy): How does Lattice test a migration on a temporary copy of the schema, and what does the database user need?
- [Migration graph](docs/concepts/graph): In what order do migrations run, and is branching supported?
- [Drivers](docs/concepts/drivers): Which drivers exist and what does a driver do?
- [Lock risk](docs/lock-risk): What does the 0 to 100 lock risk score in the plan mean?

## Guides

- [PostgreSQL notes](docs/postgres): Which PostgreSQL versions and SSL default does Lattice use?
- [MySQL notes](docs/mysql): What are the MySQL transactional DDL limits, and how is the connection set?
- [SQLite (beta)](docs/sqlite): What is the status of SQLite support?
- [Migrating from other tools](docs/migrating): How do I adopt an existing database?
- [Lattice Cloud](docs/cloud): What do the hosted dashboards, approvals and audit log add?
- [Approvals](docs/cloud/approvals): How do I require approval before a migration runs?
- [Audit log](docs/cloud/audit-log): How do I see who planned, approved and applied a migration?

## API reference

- [Reference](docs/reference): Where are the CLI, config, environment and exit-code references?
- [CLI reference](docs/reference/cli): Which commands exist and what do plan, apply and status do?
- [Config reference](docs/reference/config): Which keys can I set in `lattice.yaml`?
- [Environment](docs/reference/env): Which environment variable sets the connection string?
- [Cloud API](docs/cloud/api): What is the Cloud API base URL, how do I authenticate, and which endpoints exist?

## Errors

- [Exit codes](docs/reference/exit-codes): What do exit codes 0, 1 and 2 mean?
- [FAQ](docs/faq): Quick answers on connection strings and existing databases.

## Secondary

Useful for context, rarely needed to complete a task.

- [Changelog](docs/changelog): Which version changed what, including the 1.0.0-rc1 renames?
- [Roadmap](docs/roadmap): What is planned next?
- [Tips and tricks](docs/tips): What are the general good practices for migrations?
- [Community](docs/community): Where do I ask questions or report bugs?
```

Content issues found in the source pages (not fixed here, inputs untouched). The agent notes in the file steer around them, but the pages themselves disagree with the brief:
- Quickstart still uses `lattice.toml` and `init --driver postgres`; Init and the Changelog say `lattice.yaml` and no `--driver`.
- `reference/env` presents `LATTICE_DB` as current (brief: deprecated); `postgres` uses `DATABASE_URL`; `mysql` uses `MYSQL_URL` (brief: removed in 0.9) and says only MySQL 5.7 (brief: 5.7 and 8.0).
- Install lists only macOS Intel and Linux x86_64 (brief adds Apple silicon and arm64, Docker, GitHub Action).
Fix these before publishing, or agents will follow the contradicting pages.

## Link check
**Not run.** Reason: the site is unreachable from this environment (DNS failure on `docs.lattice-demo.example`; it is a made-up host). Substitute checks:
- A small parser (Python, run in a scratch folder, since deleted) confirmed: 1 H1, 6 H2 sections, 30 list links, all unique, every link has a `: note`.
- All 30 link paths map to an existing source file in `docs/` (`docs/<path>.md` or `index.md`): 30 of 30. 19 appear in `_sidebar.md`; the other 11 are reached from the Concepts, Reference and Cloud index pages or the FAQ.
- Not verified: that live URLs return 200, whether redirects exist, and whether `.md` versions of pages are served. Links therefore use the extensionless URLs from the sidebar. If the site serves Markdown, switch to `.md` URLs and re-run the check.

## llms-full.txt plan (local convention)
- Contents: concatenate, in llms.txt order, the Markdown source of the 30 linked pages, each preceded by `# <title>` and its canonical URL, with front matter removed. Exclude `internal-notes`, `_sidebar`, the changelog archive and any gated Cloud pages.
- Size: current total is 7,201 bytes of source (computed). Set a limit of about 400 KB (roughly 100k tokens, assumed budget). The build fails if exceeded. If it gets too large, move Secondary pages out first, then Guides.
- Update trigger: regenerate on every docs build/deploy and whenever `docs/` or `_sidebar.md` changes. Both files are generated from the same page list.

## Publishing steps
1. Put the file at the site root: `https://docs.lattice-demo.example/llms.txt` (a `/docs/llms.txt` copy would also be valid per the spec and the most specific wins). Put `llms-full.txt` next to it.
2. Serve with `Content-Type: text/plain; charset=utf-8` (`text/markdown` also acceptable) and no auth. [INFERENCE: llmstxt.org pages read did not specify a content type.]
3. Optionally add `Link: </llms.txt>; rel="describedby"` headers and `rel="alternate" type="text/markdown"` for Markdown page versions.
4. robots.txt: do not disallow `/llms.txt` or `/llms-full.txt`. Do not put these files in the sitemap unless you want them indexed. Keep sitemap.xml for the full page list.
5. Build: the Docusaurus-style site (docs-site.md) can use a plugin such as `docusaurus-plugin-llms` (listed on llmstxt.org, not tested here) or a script that reads `_sidebar.md` and front matter titles. Run the parser check in CI so a missing H1 or a link to a missing page fails the build.
6. After launch: run the link check against the live site, then test by asking an agent questions with only llms.txt as the starting point (llmstxt.org guideline).

## URLs opened
- https://llmstxt.org/ (ok)
- https://llmstxt.org/changes.html (ok)
- https://docs.lattice-demo.example/ (failed: ENOTFOUND)
