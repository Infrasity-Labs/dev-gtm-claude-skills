# Lattice docs demo (sample data)

A small, made-up docs project to try the `docs-gap-finder` skill end to end. Lattice is an invented product. Everything in `docs/` and `data/` is invented, including every number. The three competitor sites in `competitors.md` are real, and the skill opens them live.

## What is in here

| File | What it stands in for |
| --- | --- |
| `docs/` | Your docs repo (one Markdown file per page, with its URL in the front matter) |
| `product-brief.md` | A one-page brief of the product |
| `data/docs-search-queries.csv` | An export of your docs site search |
| `data/docs-analytics.csv` | Page views and exits from your web analytics |
| `data/page-feedback.csv` | "Was this helpful?" votes |
| `data/support-tickets.csv` | Support questions |
| `competitors.md` | Competitor docs sites |

## Run it

1. Install the skill: `npx skills add Infrasity-Labs/dev-gtm-claude-skills --skill docs-gap-finder`
2. Open Claude Code in this folder: `cd lattice-docs-demo && claude`
3. Type:

       /docs-gap-finder We ship Lattice 1.0 in six weeks. Audit the docs in ./docs against product-brief.md, using the files in ./data and the competitors in competitors.md. Tell me what is missing and why people stall before hello world.

The report is written to `docs-audit/gap-finder-<date>.md`.

## Use your own data

1. Export what you have into a folder, for example `raw/`. Any file names work. See the skill page for where to find each export.
2. Run `node tools/prepare-data.mjs raw`. It reads the column names of every CSV in the folder, works out which is site search, page analytics, support tickets or page feedback, and writes the four files in `data/`. It tells you what it recognised, what it could not use and what is missing. Nothing leaves your machine, and it has no dependencies.
3. Replace `docs/` with your docs repo (or tell the skill your sitemap URL), and edit `product-brief.md` for your product.
4. Open Claude Code in the folder and run the same prompt, changed to name your product.

`raw-exports-example/` has four small exports in common shapes (Google Search Console, GA4, a Zendesk-style ticket export, a feedback export) so you can see step 2 work: `node tools/prepare-data.mjs raw-exports-example`. Run it in a copy of this folder, because it overwrites the files in `data/`.

The skill reads CSV, Markdown and plain text as they are, so step 2 is optional. It makes the counts reliable because every file then has the same columns.

If your support or analytics tool has an MCP server, you can add it to Claude Code (`claude mcp add`) and ask Claude to export the last 30 days into `raw/`.
