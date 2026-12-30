# Example run: llms.txt Writer

A recorded run of `/ai-search-llms-txt-writer` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write our llms.txt so AI tools can find our docs. We are Lattice, a database migration tool. Don't promise it will boost citations.

## The result

# llms.txt draft, 2026-12-29

Labels: the full file below is for **Alembic (https://alembic.sqlalchemy.org/en/latest/), a real public docs site used as a stand-in, not the client**. The Lattice draft in section 2 is built from the **fictional brief** and contains no verified links.

## 1. Format rules read (step 1)
Opened https://llmstxt.org/ on 2026-12-29; the page states "The /llms.txt file, v2.1", author Jeremy Howard, published September 3, 2024. Rules taken from the opened text:
- File named `llms.txt` at the site root or at any subpath (e.g. `/docs/llms.txt`); a file covers the URLs under its path; the most specific one wins.
- Sections in this order: optional BOM; an H1 with the project or site name (the only required section); a blockquote with a short summary; an optional standalone `Base URL: https://.../` line; zero or more markdown blocks (paragraphs, lists, code blocks or H3+ subheadings; H1 and H2 are reserved); zero or more H2 sections, each with an optional summary paragraph and a file list.
- File list items: a markdown hyperlink `[name](url)` (relative to Base URL, relative to the file's own URL, or absolute), optionally followed by `:` and notes.
- The proposal recommends linking LLM-friendly (markdown) versions of pages, and describes `rel="alternate" type="text/markdown"` and `rel="describedby"` link relations.
- The v2.1 text I opened does not define an "Optional" section, so I did not use that name; lower priority pages sit in a plain H2 named "Lower priority".

## 2. Existing file check (step 2)
- https://alembic.sqlalchemy.org/en/latest/llms.txt returned HTTP 404.
- https://alembic.sqlalchemy.org/llms.txt returned HTTP 200 with content-type text/html (the body is the docs HTML page, 98,396 bytes): a soft 404, so no real llms.txt exists. Plan: create, not edit.
- For contrast, https://atlasgo.io/llms.txt is a real file (HTTP 200, text/plain, starts with `# Atlas` and a blockquote summary).

## 3. The file (stand-in: Alembic)
```markdown
# Alembic

> Alembic is a lightweight database migration tool for usage with the SQLAlchemy Database Toolkit for Python. It creates, manages and runs change management scripts for a relational database.

These docs are versioned; the links below point at the `latest` documentation.

## Docs

- [Front Matter](https://alembic.sqlalchemy.org/en/latest/front.html): Project homepage, installation, community and bug-reporting information; states that Alembic is hosted on GitHub under the SQLAlchemy organization.
- [Tutorial](https://alembic.sqlalchemy.org/en/latest/tutorial.html): Full introduction to the migration environment: creating an environment, editing alembic.ini or pyproject.toml, creating and running a first and second migration.
- [Auto Generating Migrations](https://alembic.sqlalchemy.org/en/latest/autogenerate.html): How `alembic revision --autogenerate` compares the database with application table metadata, what it detects and does not detect, and how to run `alembic check`.
- [Working with Branches](https://alembic.sqlalchemy.org/en/latest/branches.html): What a branch is in a migration stream, merging branches, explicit branches, multiple bases and branch dependencies.
- [Generating SQL Scripts (Offline Mode)](https://alembic.sqlalchemy.org/en/latest/offline.html): Generating migrations as SQL scripts with the `--sql` option instead of running them, for settings where DDL access is restricted.
- [Running Batch Migrations for SQLite and Other Databases](https://alembic.sqlalchemy.org/en/latest/batch.html): Batch mode for SQLite, which has almost no ALTER support, by copying tables; covers reflection, constraints, offline mode and other databases.
- [The Importance of Naming Constraints](https://alembic.sqlalchemy.org/en/latest/naming.html): Why constraint naming conventions matter and how to integrate them into operations and autogenerate.
- [Cookbook](https://alembic.sqlalchemy.org/en/latest/cookbook.html): Collection of how-tos for extending Alembic, such as building an up-to-date database from scratch, conditional migration elements and replaceable objects.

## Reference

- [Operation Reference](https://alembic.sqlalchemy.org/en/latest/ops.html): Documentation of migration directives used within `upgrade()` and `downgrade()` functions.
- [API Details](https://alembic.sqlalchemy.org/en/latest/api/index.html): Entry point to Alembic internal API pages; the page says most of it is not needed for rudimentary use.
- [Commands (API)](https://alembic.sqlalchemy.org/en/latest/api/commands.html): Internal API for the command invocation system; for developers who want to extend Alembic.
- [Configuration (API)](https://alembic.sqlalchemy.org/en/latest/api/config.html): Internal API for the Config object that carries configuration into the Alembic environment.
- [Operation Directives (API)](https://alembic.sqlalchemy.org/en/latest/api/operations.html): Internal API for defining migration operation directives, operation plugins and extending existing operations.
- [Autogeneration (API)](https://alembic.sqlalchemy.org/en/latest/api/autogenerate.html): Public API of the autogeneration system: getting diffs, customizing revision generation, custom operation directives.
- [Runtime Objects](https://alembic.sqlalchemy.org/en/latest/api/runtime.html): EnvironmentContext and MigrationContext, the objects in play once `env.py` is loaded.
- [Script Directory](https://alembic.sqlalchemy.org/en/latest/api/script.html): ScriptDirectory object, programmatic access to version files, plus Revision and write hooks.
- [Plugins](https://alembic.sqlalchemy.org/en/latest/api/plugins.html): Plugin system, added in version 1.18.0, for third-party extensions; covers installing, enabling autogenerate plugins and writing a plugin.

## Lower priority

- [DDL Internals](https://alembic.sqlalchemy.org/en/latest/api/ddl.html): Constructs that generate migration instructions, with per-dialect implementations for MySQL, MS-SQL, PostgreSQL and SQLite.
- [API Overview](https://alembic.sqlalchemy.org/en/latest/api/overview.html): Technical overview of the internal API; the page says regular users do not need it.
- [Exception Objects](https://alembic.sqlalchemy.org/en/latest/api/exceptions.html): Exceptions, including the one raised when diffs are detected by the check command (added in 1.9.0).
- [Changelog](https://alembic.sqlalchemy.org/en/latest/changelog.html): Release-by-release list of changes.
```

Link-list sections use absolute URLs. Descriptions are taken from each page's H1, opening paragraph and section headings (opened 2026-12-29).

### Markdown availability (step 6)
Tested https://alembic.sqlalchemy.org/en/latest/tutorial.md: 404. https://alembic.sqlalchemy.org/en/latest/_sources/tutorial.rst: 200 (served as reStructuredText, content-type text/prs.fallenstein.rst); `_sources/tutorial.rst.txt` is 404. The proposal prefers Markdown, so the file links the HTML pages. Recommendation: add `.md` renditions or `rel="alternate" type="text/markdown"` links; dev effort for a Sphinx site is a build-step change (a Markdown builder or a post-process), roughly 1 to 3 days including testing [INFERENCE, not measured].

## 4. Page table
| URL | Description | Verified status |
|---|---|---|
| https://alembic.sqlalchemy.org/en/latest/front.html | Project homepage, installation, community and bug-reporting information; states that Alembic is hosted on GitHub under the SQLAlchemy organization. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/tutorial.html | Full introduction to the migration environment: creating an environment, editing alembic.ini or pyproject.toml, creating and running a first and second migration. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/autogenerate.html | How `alembic revision --autogenerate` compares the database with application table metadata, what it detects and does not detect, and how to run `alembic check`. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/branches.html | What a branch is in a migration stream, merging branches, explicit branches, multiple bases and branch dependencies. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/offline.html | Generating migrations as SQL scripts with the `--sql` option instead of running them, for settings where DDL access is restricted. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/batch.html | Batch mode for SQLite, which has almost no ALTER support, by copying tables; covers reflection, constraints, offline mode and other databases. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/naming.html | Why constraint naming conventions matter and how to integrate them into operations and autogenerate. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/cookbook.html | Collection of how-tos for extending Alembic, such as building an up-to-date database from scratch, conditional migration elements and replaceable objects. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/ops.html | Documentation of migration directives used within `upgrade()` and `downgrade()` functions. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/api/index.html | Entry point to Alembic internal API pages; the page says most of it is not needed for rudimentary use. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/api/commands.html | Internal API for the command invocation system; for developers who want to extend Alembic. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/api/config.html | Internal API for the Config object that carries configuration into the Alembic environment. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/api/operations.html | Internal API for defining migration operation directives, operation plugins and extending existing operations. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/api/autogenerate.html | Public API of the autogeneration system: getting diffs, customizing revision generation, custom operation directives. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/api/runtime.html | EnvironmentContext and MigrationContext, the objects in play once `env.py` is loaded. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/api/script.html | ScriptDirectory object, programmatic access to version files, plus Revision and write hooks. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/api/plugins.html | Plugin system, added in version 1.18.0, for third-party extensions; covers installing, enabling autogenerate plugins and writing a plugin. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/api/ddl.html | Constructs that generate migration instructions, with per-dialect implementations for MySQL, MS-SQL, PostgreSQL and SQLite. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/api/overview.html | Technical overview of the internal API; the page says regular users do not need it. | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/api/exceptions.html | Exceptions, including the one raised when diffs are detected by the check command (added in 1.9.0). | opened 2026-12-29, HTTP 200 |
| https://alembic.sqlalchemy.org/en/latest/changelog.html | Release-by-release list of changes. | opened 2026-12-29, HTTP 200 |

Also opened for context: the docs home https://alembic.sqlalchemy.org/en/latest/ (source of the blockquote summary). No page had a robots meta tag (noindex) in its HTML; none is behind a login. Page selection criteria: tutorial and task guides first (autogenerate, branches, offline, batch, naming, cookbook), then operation reference and API pages by relevance to a user, with internals-only pages in the last section. 21 listed pages, all opened.

## 5. Install instructions
- Serve the file at `https://<domain>/llms.txt` (for docs-only coverage, `/docs/llms.txt`), content type `text/plain; charset=utf-8` (or `text/markdown`), HTTP 200, UTF-8.
- Do not return an HTML shell with 200 for it. Link it from robots.txt as a comment optionally (atlasgo.io does this in a comment) and keep it out of noindex rules.
- Maintenance rule: update the file in the same release as any docs page add, rename or removal; re-run a link check (every URL must return 200) at each release and at least monthly; re-read llmstxt.org for format changes every quarter.

## 6. Lattice header-only draft (from the FICTIONAL brief; links not run)
```markdown
# Lattice

> Lattice is an open-source (Apache-2.0) command line tool, written in Go, that plans a database migration, runs it in a shadow copy, shows lock risk and estimated duration, then applies it with automatic rollback if checks fail. It supports PostgreSQL and MySQL; SQLite is in beta.

## Docs
- not run: pages at lattice-sample.example cannot be opened, so no link or description is written
```
The Lattice link list must be completed only after the real pages are opened and verified.

## 7. What we know and do not know
- Google: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (opened; the URL https://developers.google.com/search/docs/appearance/ai-features redirected to it) says "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search (including its generative AI capabilities), as Google Search itself doesn't use them", and that creating LLMS.txt files "will neither harm nor help" visibility in Google Search.
- OpenAI, Anthropic, Perplexity: opened their crawler pages (https://developers.openai.com/api/docs/bots, https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler, https://docs.perplexity.ai/docs/resources/perplexity-crawlers). The bot descriptions say nothing about reading a site's llms.txt (searched the saved page text for "llms"; the only hits were OpenAI's and Perplexity's own docs pages pointing to their own /llms.txt index for AI agents, and unrelated Anthropic help-article link text). So: OpenAI and Perplexity publish an llms.txt for their own docs (verified on the opened pages), but no statement that their crawlers or assistants read other sites' files was found on those pages. A summarising web search claimed no statement exists from any of the three; that was a secondary, unopened claim: not verified.
- llmstxt.org itself says it is a proposal and that "thousands of sites publish" one; adoption is not the same as engines reading it.
- No engine support is guaranteed and this file must not be sold as a citation lever. Its value: a curated index for agents that choose to fetch it, and a forcing function for page quality.
