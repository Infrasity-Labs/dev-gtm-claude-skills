# Example run: Crawl Check

A recorded run of `/ai-search-crawl-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Can ChatGPT and Claude crawl our docs? Check our robots.txt for AI bots and tell me exactly what to change. We want to show up in AI search answers; we have not decided about model training.

## The result

# Crawl check, 2026-12-29

Scope and labels:
- Robots analysis of Lattice uses **sample data (fictional)**: robots-sample.txt. lattice-sample.example cannot be fetched, so no live Lattice check was run.
- Sitemap and page checks (steps 4 and 5) were run on the **stand-in site https://atlasgo.io (not the client)** to exercise the method. They say nothing about Lattice.
- Intent: allow AI search retrieval (user said yes); training undecided, so reported separately.

## 1. robots.txt (full text)

Sample (fictional), full text:
```
User-agent: *
Disallow: /admin/
Disallow: /docs/internal/

User-agent: GPTBot
Disallow: /

User-agent: CCBot
Disallow: /

Sitemap: https://lattice-sample.example/sitemap.xml
```
Stand-in, https://atlasgo.io/robots.txt (opened, HTTP 200, text/plain, full text):
```
User-agent: *
Allow: /
Disallow: /search

Sitemap: https://atlasgo.io/sitemap.xml

# AI/LLM usage terms and docs index: https://atlasgo.io/llms.txt
```
Side finding, https://alembic.sqlalchemy.org/robots.txt (opened): HTTP 200 but the body is the HTML docs page, a soft 404. Verdict: no robots.txt, so no restrictions.

## 2. Bot tokens, from official documentation that was opened

| Operator | Token | Purpose per the opened page | Source |
|---|---|---|---|
| OpenAI | OAI-SearchBot | "used to surface websites in search results in ChatGPT's search features"; opting out means the site is not shown in ChatGPT search answers | https://developers.openai.com/api/docs/bots |
| OpenAI | GPTBot | crawls content "that may be used in training our generative AI foundation models"; disallowing signals content should not be used for training | https://developers.openai.com/api/docs/bots |
| OpenAI | ChatGPT-User | visits pages when a user asks ChatGPT or a Custom GPT a question; "not used for crawling the web in an automatic fashion" | https://developers.openai.com/api/docs/bots |
| Anthropic | ClaudeBot | collects web content that could contribute to model training; restricting it excludes future material from training datasets | https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler (reached via anthropic.com/crawl) |
| Anthropic | Claude-User | supports Claude users: may access sites when a person asks Claude a question | same Anthropic page |
| Anthropic | Claude-SearchBot | improves search result quality; disabling it prevents indexing for search optimization and may reduce visibility | same Anthropic page |
| Perplexity | PerplexityBot | surfaces and links sites in Perplexity search results; "not used to crawl content for AI foundation models" | https://docs.perplexity.ai/docs/resources/perplexity-crawlers |
| Perplexity | Perplexity-User | supports user actions: may visit a page to answer a question | same Perplexity page |
| Google | Google-Extended | a robots.txt token only, with no separate user agent string; crawling uses existing Google user agents. Training purpose: purpose not stated on the opened page (the page links to "Learn more", which was not opened) | https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers |
| Google | Googlebot | purpose not stated in the text extracted from the opened overview page: not verified | https://developers.google.com/crawling/docs/crawlers-fetchers/overview-google-crawlers |
| Common Crawl | CCBot | not checked against official documentation: not verified (listed only because the sample blocks it) |

## 3. Bot-by-bot verdicts (path tested: /docs/quickstart)

Verdicts computed with Python urllib.robotparser on the full text, and cross-checked by reading the rules.

| Token | Lattice sample (fictional) | Stand-in atlasgo.io | Category |
|---|---|---|---|
| GPTBot | BLOCKED (`Disallow: /`) | allowed | training |
| OAI-SearchBot | allowed (falls to `*`) | allowed | search retrieval |
| ChatGPT-User | allowed (falls to `*`) | allowed | user fetch |
| ClaudeBot | allowed | allowed | training |
| Claude-SearchBot | allowed | allowed | search retrieval |
| Claude-User | allowed | allowed | user fetch |
| PerplexityBot | allowed | allowed | search retrieval |
| Perplexity-User | allowed | allowed | user fetch |
| Google-Extended | allowed | allowed | control token (see above) |
| CCBot | BLOCKED | allowed | not verified |

Wildcard group for the sample: `/admin/` and `/docs/internal/` disallowed for everyone, which is fine for retrieval as long as no answer page lives under those paths. Because each named group replaces `*` for that bot, the GPTBot and CCBot groups contain only `Disallow: /`, so they do not inherit the `/admin/` rules (irrelevant, they are blocked everywhere).

Key point: the sample blocks GPTBot (training) but NOT OAI-SearchBot (ChatGPT search). The block therefore does not hide Lattice from ChatGPT search per OpenAI's page, which says each setting is independent. Anthropic's three bots are all allowed by default, since no group names them.

## 4. Sitemap verdict (stand-in https://atlasgo.io/sitemap.xml, opened, HTTP 200)
- 729 `<loc>` entries, all absolute https URLs; all 7 key pages below are listed.
- 0 `lastmod` elements, so freshness cannot be read from it (every entry has `priority` 0.5 and a changefreq). Verdict: valid and complete, no recency signal.
- Lattice's sitemap: not run (sample domain unreachable).

## 5. Page checks (stand-in atlasgo.io; raw HTML fetched with a browser-like user agent)

| Page | Status | Canonical | noindex (meta / X-Robots-Tag) | Visible words in raw HTML | Gated? |
|---|---|---|---|---|---|
| https://atlasgo.io/ | 200 | self | none / none | 4,734 | no |
| https://atlasgo.io/getting-started | 200 | self | none / none | 6,637 | no |
| https://atlasgo.io/atlas-vs-others | 200 | self | none / none | 7,012 | no |
| https://atlasgo.io/docs | 200 | self | none / none | 2,256 | no |
| https://atlasgo.io/blog | 200 | self | none / none | 4,105 | no |
| https://atlasgo.io/versioned/intro | 200 | self | none / none | 4,078 | no |
| https://atlasgo.io/guides | 200 | self | none / none | 2,756 | no |

Canonical tags were unquoted (`<link data-rh=true rel=canonical href=... />`), so a naive quoted-attribute match misses them. Main text is in the server HTML (thousands of words), not JavaScript-only. Fetching with User-Agent GPTBot and ClaudeBot strings returned 200 for /getting-started; that is a user-agent-string test only, not proof for the real bots' IP ranges (not verified).

## 6. Training vs retrieval
Blocking a training token (GPTBot, ClaudeBot, Google-Extended) states a training preference. Blocking a retrieval token (OAI-SearchBot, Claude-SearchBot, PerplexityBot) removes the site from that engine's search answers, per the pages above. User-fetch tokens (ChatGPT-User, Claude-User, Perplexity-User) decide whether a page can be read when a person pastes or asks about it.

## 7. Prioritised fixes for Lattice (sample robots.txt), matched to the intent "retrieval yes, training undecided"
1. Priority 1, no change needed: keep search and user tokens allowed. To make that explicit and safe against later wildcard edits, add:
```
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
Allow: /
Disallow: /admin/
Disallow: /docs/internal/
```
2. Training decision (ask the owner). If training is NOT allowed, keep `GPTBot` blocked and add:
```
User-agent: ClaudeBot
Disallow: /

User-agent: Google-Extended
Disallow: /
```
If training IS allowed, delete the `User-agent: GPTBot` / `Disallow: /` group.
3. CCBot: decision needed; its operator documentation was not opened, so no recommendation on purpose.
4. Make sure no answer page lives under /admin/ or /docs/internal/ (not checked, sample).
5. Do not treat a missing llms.txt as a crawl failure (atlasgo.io has one at https://atlasgo.io/llms.txt, which is optional).

## 8. Retest checklist
- [ ] After deploying, fetch https://<domain>/robots.txt and confirm it is text/plain with the new groups.
- [ ] Re-run the allow/block table with a robots parser for every token above.
- [ ] Check server logs or CDN bot rules for 403/challenge responses to these tokens (a robots.txt allow does not override a firewall block; not run here).
- [ ] Re-fetch 5 key pages: 200, self-canonical, no noindex, text in HTML.
- [ ] Wait for operators' stated refresh delay (Perplexity's page mentions up to 24 hours) and retest after.
