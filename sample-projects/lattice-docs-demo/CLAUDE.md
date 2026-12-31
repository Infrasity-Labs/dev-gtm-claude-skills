# Lattice docs demo (sample data)

This folder is a made-up docs project. Lattice is an invented product; every number here is invented. Use it to run the Docs Lead skills, or copy the layout for your own docs.

Where things are: pages in `docs/` and `mdx/`, exports in `data/` and `signals/`, release facts in `release/` and `product-brief.md`, the API in `api/`, stand-ins in `tools/`.

Pick a skill by what you are trying to do:

- Find what is missing or broken: `/docs-gap-finder`, `/docs-search-logs`, `/docs-drop-off-map`, `/docs-support-themes`
- First run and setup: `/docs-quickstart-writer`, `/docs-first-run-test`, `/docs-copy-paste-check`, `/docs-env-setup`
- API reference: `/docs-endpoint-pages`, `/docs-api-use-cases`, `/docs-error-codes`, `/docs-auth-guide`
- Guides: `/docs-use-case-guides`, `/docs-how-to-drafts`, `/docs-migration-guides`, `/docs-concept-pages`
- Code samples: `/docs-sample-writer`, `/docs-language-ports`, `/docs-snippet-tests`, `/docs-sdk-examples`
- Structure: `/docs-nav-review`, `/docs-page-templates`, `/docs-search-tuning`, `/docs-style-guide`
- Releases: `/docs-release-notes`, `/docs-breaking-changes`, `/docs-upgrade-guides`, `/docs-deprecations`
- Docs for AI: `/docs-llms-txt`, `/docs-markdown-export`, `/docs-agent-snippets`, `/docs-ai-answer-check`
- Feedback: `/docs-page-ratings`, `/docs-comment-triage`, `/docs-issue-links`, `/docs-fix-queue`
- Metrics: `/docs-docs-report`, `/docs-time-to-hello`, `/docs-search-misses`, `/docs-ticket-deflection`

Rules for every run: never edit the input folders (`docs/`, `data/`, `signals/`, `release/`, `api/`); write reports into a new folder named after the skill's group; compute counts from the files; say what you could not check. If an MCP connector is available (see `.mcp.json.example`), prefer it over the CSV in `data/` and say which you used.
