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

Replace `docs/` with your docs repo (or give a sitemap URL), export your own search, analytics, feedback and tickets into `data/`, and change the product brief. See the skill page for where to find each export.
