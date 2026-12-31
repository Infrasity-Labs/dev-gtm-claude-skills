# Example run: Model Compare

A recorded run of `/ai-search-model-compare` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Why do we show up in Perplexity but not ChatGPT? Compare the models and tell me which engine to focus on.

## The result

# Model compare: ChatGPT vs Perplexity vs Claude for Lattice (FICTIONAL product, based on sample data)

All answers were captured on one day, 2026-12-14, from `answers-log.md` (summaries of answers; no live querying in this run). Written 2026-12-29.

Prompts compared: 4 prompts exist (P1 to P4). Three are captured on at least two engines (P1 on 3 engines; P2 and P3 on ChatGPT and Perplexity). P4 is captured on Claude only and is not compared. Claude P2, P3 and ChatGPT/Perplexity P4 were not run.

## Matrix (brands named in order | sources | outcome)

| Prompt | ChatGPT | Perplexity | Claude |
|---|---|---|---|
| P1 best tool for safe postgres schema migrations | Flyway, Liquibase, Atlas, Alembic | Atlas, Flyway, Lattice (3rd) | Flyway, Liquibase, Atlas |
| P1 sources | flyway-docs.example/postgres; devtoolsweekly.example/best-migration-tools | devtoolsweekly.example/best-migration-tools; lattice-sample.example/docs/shadow-run; reddit.example/r/devops/thread-a1 | none shown (no web access in session) |
| P1 outcome | Absent | Cited and mentioned | Absent |
| P2 flyway vs liquibase vs atlas, 60 engineers | Flyway, Liquibase, Atlas | Flyway, Liquibase, Atlas, Lattice (4th, "an alternative", no link) | not run |
| P2 sources | stackcompare.example/flyway-vs-liquibase | stackcompare.example/flyway-vs-liquibase; reddit.example/r/golang/thread-b7 | n/a |
| P2 outcome | Absent | Mentioned only | not run |
| P3 roll back a failed postgres migration | Flyway, Atlas, Lattice (3rd) | Atlas, Flyway | not run |
| P3 sources | lattice-sample.example/blog/auto-rollback; flyway-docs.example/undo | lattice-sample.example/blog/auto-rollback; atlas-docs.example/rollback | n/a |
| P3 outcome | Cited and mentioned | Cited only | not run |
| P4 what is a shadow database migration test | not run | not run | Atlas, Lattice (2nd); no sources; Mentioned only |

## Web-sourced vs training-data answers

- Web-sourced (sources shown): all 6 ChatGPT and Perplexity answers.
- Training-data answers ("no live web"): Claude P1 (log states no web access in that session) and Claude P4 (no sources shown; the mode was not recorded, so this is inferred from the missing sources, not confirmed).
- The Claude rows say nothing about how Claude behaves with web search on. Re-run Claude with web search on before concluding anything about it.

## Per-engine counts (on the shared prompts P1 to P3 unless noted)

| Engine | Answers | Brand mentioned | Mention rate | Owned-domain cited | Distinct source domains |
|---|---|---|---|---|---|
| ChatGPT | 3 | 1 (P3) | 1/3 = 33.3% | 1 (P3) = 33.3% | 4: flyway-docs.example, devtoolsweekly.example, stackcompare.example, lattice-sample.example |
| Perplexity | 3 | 2 (P1, P2) | 2/3 = 66.7% | 2 (P1, P3) = 66.7% | 5: devtoolsweekly.example, lattice-sample.example, reddit.example, stackcompare.example, atlas-docs.example |
| Claude | 2 (P1, P4) | 1 (P4) | 1/2 = 50.0% | 0 | 0 |

Same-prompt view, P1 only (the single prompt on all three engines): Perplexity names Lattice, ChatGPT and Claude do not. All cells are small n (3 or fewer answers).

## Disagreements (named in one engine, absent in another; prompts on both)

1. **P1: Perplexity names Lattice, ChatGPT and Claude do not.**
   - Cause vs ChatGPT: **supported**. Perplexity's sources include lattice-sample.example/docs/shadow-run and a Reddit thread; ChatGPT's sources do not include any Lattice page. Both engines cite devtoolsweekly.example/best-migration-tools, so the shared listicle alone did not get Lattice named by ChatGPT.
   - Cause vs Claude: **hypothesis**. Claude showed no sources, so the answer likely reflects training-era knowledge, where competitors Flyway, Liquibase and Atlas may have a stronger footprint than a seed-stage tool. Not testable from this log.
2. **P2: Perplexity names Lattice (4th, no link), ChatGPT does not.**
   - Cause: **hypothesis**. Perplexity additionally cited reddit.example/r/golang/thread-b7, which ChatGPT did not, and Lattice may come from that thread. But the Lattice mention carries no link, so the log cannot show where the name came from.
3. **P3: ChatGPT names Lattice (3rd), Perplexity does not name it.**
   - Cause: **supported in part**. Both engines retrieved the same owned page (lattice-sample.example/blog/auto-rollback), so retrieval is not the gap. **Hypothesis** for why Perplexity did not name it: it used the page as supporting evidence but chose Atlas and Flyway as the answer; the page may not state the brand and the benefit in a quotable way. This was not checked against the page.

So Perplexity beats ChatGPT on 2 of 3 shared prompts, and ChatGPT beats Perplexity on 1 of 3.

## Engine behaviour (sourced; pages opened in this run)

- **ChatGPT**: "ChatGPT may search the web automatically when your question would benefit from current information" and "Responses that use web search may include citations." It weighs how closely a page matches the question and how recent it is. To be eligible, the page says to allow `OAI-Searchbot` and OpenAI's published searchbot IPs. Source: https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt
- **Claude**: when a topic benefits from current information Claude "invokes a search tool" to ground its answer, and "Every response includes citations"; with the new Claude experience there is no toggle and it searches when it helps. Source: https://support.claude.com/en/articles/10684626-enable-and-use-web-search . Crawlers documented: `ClaudeBot` (training), `Claude-User` (user-directed retrieval), `Claude-SearchBot` (improves search results); disabling the last two "may reduce your site's visibility". Source: https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- **Perplexity**: "Ask any question, and Perplexity searches the web and responds with citations and links to the original sources"; content is "sourced from the web in real-time". Source: https://www.perplexity.ai/help-center/en/articles/10352155-what-is-perplexity . Also https://www.perplexity.ai/help-center/en/articles/10354975-getting-started-with-perplexity . No Perplexity crawler name appears on the pages opened: **not verified**. The "How does Perplexity work" article returned HTTP 403 and was not read.
- Crawl check against the fictional `robots-sample.txt`: it blocks `GPTBot` and `CCBot` and uses `User-agent: *` for the rest (only /admin/ and /docs/internal/ disallowed). `OAI-Searchbot`, `ClaudeBot`, `Claude-SearchBot` and `Claude-User` are not named, so they fall under `*` and are allowed. The OpenAI page opened does not say what blocking `GPTBot` does, so its effect on ChatGPT search is not verified. The sample shows ChatGPT citing a Lattice page (P3), consistent with that page being reachable.

## Where to act first (ranked)

1. **ChatGPT, lever: third-party mention.** ChatGPT is the engine where Lattice is weakest (1 of 3 answers) and it already cites devtoolsweekly.example (P1) and stackcompare.example (P2). Get Lattice listed accurately on those pages (honest outreach, disclose affiliation). Crawl access is not the blocker according to the sample robots.txt (supported by robots-sample.txt plus the OpenAI page naming OAI-Searchbot); GPTBot is blocked, effect unverified.
2. **Perplexity, lever: new page.** Perplexity cited the Lattice blog in P3 but did not name Lattice. Rework lattice-sample.example/blog/auto-rollback so Lattice and its benefit are stated plainly near the top (hypothesis: this raises naming; test next week). Also keep reddit.example threads accurate, since Perplexity cites them.
3. **Claude, lever: crawl access plus third-party presence, after a re-test.** Claude answers here are training-style (no sources). First re-run P1 to P3 with Claude web search on, then keep `Claude-SearchBot` and `Claude-User` allowed in robots.txt (currently allowed through `*`). Training-era footprint (hypothesis) is only fixable over time through third-party mentions.

## Limits

Single capture per prompt, 3 or fewer answers per cell, answers are summaries, one day only. Claude was not captured with web search on, so Claude vs the other two is not a like-for-like comparison.
