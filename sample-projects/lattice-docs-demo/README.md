# Lattice docs demo (sample data)

A small, made-up docs project to try the `docs-gap-finder` skill end to end. Lattice is an invented product. Everything in `docs/` and `data/` is invented, including every number. The three competitor sites in `competitors.md` are real, and the skill opens them live.

## What is in here

| Path | What it stands in for |
| --- | --- |
| `docs/` | Your docs repo (one Markdown file per page, with its URL in the front matter) |
| `mdx/`, `snippets/` | MDX pages and shared snippets |
| `product-brief.md`, `competitors.md`, `docs-site.md` | Product brief, competitor docs, docs platform and search provider |
| `data/` | Search, analytics, page feedback and support ticket exports |
| `signals/` | Funnel, first-run timings, product events, GitHub issues, team capacity, earlier periods of search and tickets, docs changes shipped, AI questions |
| `release/` | Commits to 1.0.0-rc1, previous release notes, engineer answers, deprecation policy |
| `api/` | OpenAPI spec and a Python SDK |
| `examples/` | A Go sample and the API snippets under test |
| `tools/lattice` | A runnable stand-in for the `lattice` CLI. It uses SQLite, and `postgres://` and `mysql://` URLs are simulated |
| `tools/mock_cloud.py` | A stand-in server for the Cloud API: `python3 tools/mock_cloud.py 8791` (tokens `demo-writer-token` and `demo-readonly-token`) |
| `tools/prepare-data.mjs` | Turns your own exports into the files in `data/` |

## Run a skill

1. Install the skill you want, for example: `npx skills add Infrasity-Labs/dev-gtm-claude-skills --skill docs-gap-finder`
2. Open Claude Code in this folder: `cd lattice-docs-demo && claude`
3. Type the skill name and its prompt from the list at the bottom of this file, for example:

       /docs-gap-finder We ship Lattice 1.0 in six weeks. Audit the docs in ./docs against product-brief.md, using the files in ./data and the competitors in competitors.md. Tell me what is missing and why people stall before hello world.

Each skill writes its report into a folder named after its group, such as `docs-audit/`, `quickstarts/` or `changelog/`, with the date in the file name.

## Check your setup

`bash tools/check-demo.sh` runs 15 quick checks on the two stand-ins and the data tool (needs python3 and node). Run it once before you start.

## Connect your tools

To read live data instead of the CSV files, copy `.mcp.json.example` to `.mcp.json`, keep the servers you use, and set the variables it names (`GITHUB_PAT`, `GOOGLE_APPLICATION_CREDENTIALS`, `GOOGLE_CLOUD_PROJECT`). Claude Code asks you to approve project servers the first time. PostHog, Intercom and Algolia sign you in through the browser: run `/mcp` in Claude Code. Then say in your prompt which tool to use, for example "Read the last 30 days of docs search data from Algolia instead of data/docs-search-queries.csv". `CLAUDE.md` in this folder already tells Claude to prefer a connector when one is available.

## Use your own data

1. Export what you have into a folder, for example `raw/`. Any file names work. See the skill page for where to find each export.
2. Run `node tools/prepare-data.mjs raw`. It reads the column names of every CSV in the folder, works out which is site search, page analytics, support tickets or page feedback, and writes the four files in `data/`. It tells you what it recognised, what it could not use and what is missing. Nothing leaves your machine, and it has no dependencies.
3. Replace `docs/` with your docs repo (or tell the skill your sitemap URL), and edit `product-brief.md` for your product.
4. Open Claude Code in the folder and run the same prompt, changed to name your product.

`raw-exports-example/` has four small exports in common shapes (Google Search Console, GA4, a Zendesk-style ticket export, a feedback export) so you can see step 2 work: `node tools/prepare-data.mjs raw-exports-example`. Run it in a copy of this folder, because it overwrites the files in `data/`.

The skill reads CSV, Markdown and plain text as they are, so step 2 is optional. It makes the counts reliable because every file then has the same columns.

If your support or analytics tool has an MCP server, you can add it to Claude Code (`claude mcp add`) and ask Claude to export the last 30 days into `raw/`.

## Prompts for each skill

- `/docs-gap-finder` We ship Lattice 1.0 in six weeks. Audit the docs in ./docs against product-brief.md, using the files in ./data and the competitors in competitors.md. Tell me what is missing and why people stall before hello world.
- `/docs-search-logs` What are people searching for in our docs? Which searches return nothing, and what should we write or rename? The search export is data/docs-search-queries.csv and the pages are in docs/.
- `/docs-drop-off-map` Our quickstart takes 25 minutes and people vanish. Map the docs funnel and tell me which page loses readers. Page analytics are in data/docs-analytics.csv, product funnel numbers in signals/funnel.csv, the intended path is quickstart, install, init, write-migration, run, and the page text is in docs/.
- `/docs-support-themes` What do users keep asking? Turn the tickets in data/support-tickets.csv into docs fixes and tell me which ones are really product bugs. Pages are in docs/ and release facts are in release/commits.md.
- `/docs-quickstart-writer` Our quickstart takes 25 minutes. Rewrite getting started so a new user reaches a first success in about five minutes. The current page is docs/quickstart.md. tools/lattice is a runnable stand-in for the CLI (it uses SQLite, so no database server is needed). Release facts are in release/commits.md and failures in data/support-tickets.csv.
- `/docs-first-run-test` Test our quickstart (docs/quickstart.md) as a brand new user on this machine. Does it work? How long to first success? tools/lattice is the runnable stand-in for the lattice binary; work in a scratch folder. Compare with release/commits.md.
- `/docs-copy-paste-check` People say our quickstart commands fail when pasted. Audit the code blocks in docs/ and examples/api-samples.md and fix them. Shell is bash on macOS and Linux. tools/lattice is a runnable stand-in for the CLI and tools/mock_cloud.py a stand-in API server. Product version is 1.0.0-rc1.
- `/docs-env-setup` Several pages say different things about installing and DATABASE_URL (docs/install.md, docs/postgres.md, docs/mysql.md, docs/reference/env.md, docs/faq.md, docs/quickstart.md) and users are confused. Write one authoritative setup page. Facts are in product-brief.md and release/commits.md, failures in data/support-tickets.csv.
- `/docs-endpoint-pages` Turn api/openapi.yaml into reference pages that explain when to use each endpoint, with working examples. Run the examples against tools/mock_cloud.py on port 8791; tokens are in api/README.md.
- `/docs-api-use-cases` The endpoints are documented but nobody knows the flow. Write API recipes for our customers. The spec is api/openapi.yaml, the stand-in server is tools/mock_cloud.py, jobs come from data/support-tickets.csv and product-brief.md. Languages: curl and Go.
- `/docs-error-codes` What does E1042 mean? Document our error codes and improve the error messages. Evidence is in data/support-tickets.csv, data/docs-search-queries.csv, api/openapi.yaml and docs/reference/exit-codes.md. tools/lattice reproduces E1042 when LATTICE_LOCK_HELD=1 is set. product-brief.md states what E1042 means.
- `/docs-auth-guide` People get 401s and do not know why. Write the auth guide for the Lattice Cloud API. The spec is api/openapi.yaml, tokens and scopes are in api/README.md, and tools/mock_cloud.py is a stand-in server you can call.
- `/docs-use-case-guides` Our docs only describe features. What guides should we have, and write the top one. Demand evidence is in data/ (search, tickets, feedback), product facts in product-brief.md and release/commits.md. tools/lattice is a runnable stand-in for the CLI.
- `/docs-how-to-drafts` Turn these two support answers into docs pages: tickets 4 and 8 in data/support-tickets.csv, with the engineer answers in release/engineer-answers.md. Existing pages are in docs/, release facts in release/commits.md.
- `/docs-migration-guides` Write the Flyway to Lattice migration guide. Ticket 6 in data/support-tickets.csv says 'I already have 200 Flyway migrations. How do I baseline?' Check Flyway's real docs. Lattice facts are in product-brief.md, release/commits.md and docs/migrating.md.
- `/docs-concept-pages` Users do not understand how shadow runs work. Write the concept pages for shadow copy and lock risk. Current pages are docs/concepts/shadow-copy.md and docs/lock-risk.md; tickets and feedback are in data/. Run tools/lattice shadow run in a scratch folder to see real output.
- `/docs-sample-writer` The Create plan and Approve plan reference pages have no examples. Write minimal runnable samples in Go. The spec is api/openapi.yaml, the stand-in server is tools/mock_cloud.py, and Go is installed.
- `/docs-language-ports` Port our Go create-plan sample (examples/create_plan.go) to Python and Node so every reader has an example. Run the ports against tools/mock_cloud.py; Python 3 and Node are installed.
- `/docs-snippet-tests` Our docs examples keep breaking after releases and we learn about it from users. Design snippet tests and a CI job for this docs repo (docs/, examples/api-samples.md, mdx/). CI is GitHub Actions. tools/lattice and tools/mock_cloud.py are runnable stand-ins for the product.
- `/docs-sdk-examples` Our SDK reference lists signatures with no examples. Add examples for each method. The SDK is in api/sdk-python/, the spec is api/openapi.yaml, and the stand-in server is tools/mock_cloud.py.
- `/docs-nav-review` Review our docs navigation. docs/_sidebar.md is the sidebar tree; usage data is in data/docs-analytics.csv and data/docs-search-queries.csv; tickets and feedback are in data/.
- `/docs-page-templates` Our pages are inconsistent. Create page templates for quickstart, how-to, concept, reference and troubleshooting pages. Representative pages are docs/quickstart.md, docs/write-migration.md, docs/concepts/shadow-copy.md, docs/reference/config.md and docs/cloud/approvals.md. The platform is described in docs-site.md.
- `/docs-search-tuning` Our docs search returns poor results. Tune it. The search export is data/docs-search-queries.csv, the provider is in docs-site.md, tickets are in data/support-tickets.csv and pages in docs/.
- `/docs-style-guide` Write a style guide from our docs. Sample pages are docs/install.md, docs/write-migration.md, docs/run.md, docs/reference/config.md and docs/cloud/approvals.md. Product naming is in product-brief.md.
- `/docs-release-notes` Write the release notes for 1.0.0-rc1 from release/commits.md. The audience is in product-brief.md. Match the format of release/previous-release-notes.md.
- `/docs-breaking-changes` What breaks in 1.0.0-rc1 for users? Commits are in release/commits.md, docs in docs/, tickets in data/support-tickets.csv. We follow semver.
- `/docs-upgrade-guides` Write the upgrade guide from 0.9.2 to 1.0.0-rc1. Facts are in release/commits.md, docs/changelog.md and data/support-tickets.csv. tools/lattice is a runnable stand-in; try `lattice config migrate` in a scratch folder.
- `/docs-deprecations` Announce the deprecation of lattice dry-run. Facts are in release/commits.md (#502) and release/deprecations-policy.md. Find every mention in docs/.
- `/docs-llms-txt` Create llms.txt for our docs. The site base is https://docs.lattice-demo.example, pages are in docs/ with docs/_sidebar.md as the nav, and product-brief.md and docs-site.md describe the product and platform.
- `/docs-markdown-export` Make our docs available as clean Markdown for AI tools. MDX sources are in mdx/ and snippets/, plain pages in docs/. The site base is https://docs.lattice-demo.example.
- `/docs-agent-snippets` Write AGENTS.md and CLAUDE.md snippets so coding agents use Lattice correctly. Facts are in product-brief.md and release/commits.md; run tools/lattice --help for real commands. Mistakes agents make: --driver, lattice.toml, dry-run, MYSQL_URL.
- `/docs-ai-answer-check` Check how well AI assistants can answer questions about Lattice from our docs. The questions are in signals/ai-questions.md, the source of truth is product-brief.md, release/commits.md and docs/. You are the only assistant available; say so and do not invent answers from other tools.
- `/docs-page-ratings` Which pages are rated badly and why? Ratings are in data/page-feedback.csv, page views in data/docs-analytics.csv, other signals in data/.
- `/docs-comment-triage` Triage the feedback comments in data/page-feedback.csv against the page text in docs/ and release/commits.md. Draft replies. Owners are Docs, Product and Support.
- `/docs-issue-links` Link our docs feedback and tickets to GitHub issues. signals/github-issues.csv is the open tracker, feedback is data/page-feedback.csv, tickets data/support-tickets.csv. Do not create real issues; draft them.
- `/docs-fix-queue` Build the docs fix queue. Raw signals are in data/ and signals/; capacity and priorities are in signals/team.md; the docs are in docs/.
- `/docs-docs-report` Write the monthly docs report. Funnel is signals/funnel.csv, search is data/docs-search-queries.csv and signals/search-queries-previous-30-days.csv, plus tickets, ratings and analytics in data/. Docs changes shipped are in signals/docs-changes-shipped.csv.
- `/docs-time-to-hello` How long does it take to reach hello world? The quickstart is docs/quickstart.md, participant timings are in signals/first-run-timings.csv, product events in signals/product-events.csv. Also run the quickstart yourself with tools/lattice in a scratch folder.
- `/docs-search-misses` Compare search misses across two periods: data/docs-search-queries.csv is the current period, signals/search-queries-previous-30-days.csv the previous one, signals/search-fixes-shipped.md says what changed. Pages are in docs/.
- `/docs-ticket-deflection` Did our docs changes deflect tickets? Tickets are data/support-tickets.csv and signals/support-tickets-previous-90-days.csv, changes shipped are signals/docs-changes-shipped.csv, cost per ticket is in signals/support-cost.md.
