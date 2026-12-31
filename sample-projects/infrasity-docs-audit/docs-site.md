# Docs site setup (observed from the public site, 2026-12-31)

- URL: https://app.infrasity.com/docs (public, no sign-in).
- Format: each page is also served as Markdown (append .md to the URL, or send Accept: text/markdown). The files in docs/ are those Markdown versions, saved with the page URL in front matter.
- Machine-readable: /docs/llms.txt, /docs/llms-full.txt, /docs/sitemap.xml, /docs/.well-known/mcp/server-card.json, /docs/.well-known/agent-card.json, /docs/.well-known/agent-skills/index.json.
- Components in the Markdown: PathCards, BentoGrid, FeatureGrid, NextStep and similar JSX tags.
- Search provider, analytics and feedback widget: not known.
- Repo: not provided. Changelog: docs/changelog.md. Docs changes: docs/documentation-updates.md.
