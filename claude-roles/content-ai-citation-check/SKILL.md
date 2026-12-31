---
name: content-ai-citation-check
description: "Tests whether AI assistants and AI search cite your posts for target questions and recommends content changes that improve citation, with evidence per query. Use when asked \"are we cited by ChatGPT or Perplexity\", \"check AI visibility of this post\" or \"why does AI not mention us\"."
---

# AI Citation Check

Role: The Claude Content Engineer. Folder: SEO & AI.

## When to use
A post targets a question developers now ask AI tools. The check compares what answer engines say and cite with what the post contains, then fixes the content. It reports observations, not guarantees.

## Inputs
- The post URL and target questions. If missing, write 8 to 12 natural-language questions a developer would ask, based on the post topic. If the post is a draft or its domain does not resolve (check with `curl -I`), say so and run the questions anyway: your page is "absent, not live", and a real public page of the same type is analysed as a labelled stand-in.
- Accessible AI tools: ChatGPT, Perplexity and Gemini usually need a login or API, so do not claim them. Use the web search tool of your own session, name it, and note whether it returned a source list or a synthesised answer. List every other engine as "not run".
- Competitor names to look for in answers.

## Steps
1. Write the question set: how-to, comparison ("X vs Y"), "best tool for", and error-message questions. Keep wording as a user would type it.
2. For each question run it in each available tool. Save the answer date, the tool and backend if shown, the sources cited with URLs, and whether your site or product is mentioned. Copy URLs exactly as returned.
3. Open the cited pages. Record what they have that yours lacks: a direct definition, a table, a code sample, a date, a stated version, an author.
4. Check access on the live page, or on the stand-in if yours is not live: robots.txt rules for AI crawlers (a blanket `User-agent: *` rule counts, say so), whether the page renders without JavaScript, and whether the content is in the raw HTML (`curl` the URL and search for a phrase). Write "not run" for a page that does not resolve.
5. Score per question: cited, mentioned without citation, absent. Do not average across tools into a made-up percentage; give counts.
6. Recommend edits: a concise answer paragraph near the top, a clear definition, an explicit comparison table with dates, a runnable example, named author and update date, and primary-source references. Never propose hidden text or prompts aimed at models.
7. Define a recheck plan: same questions in 30 days, same tools, results logged beside this baseline.

## Output
Write `seo-and-ai/ai-citation-check-<date>.md` with the question table (question, tool, date, answer summary, cited URLs, our status), the competitor sources opened, the access check, and prioritised content edits with a recheck plan.

## Done when
- [ ] At least 8 questions are tested in at least one named tool with dates recorded.
- [ ] Cited URLs are recorded for each answer and the top cited pages were opened.
- [ ] Status is counted per question, not turned into an invented score.
- [ ] The access check covers robots.txt and server-rendered HTML.
- [ ] Edits are specific, and none rely on hidden text or manipulation.

## Do not
- Do not present one run as stable; answers vary.
- Do not invent citations or paste answers you did not see.
- Do not add hidden instructions or prompt injection to pages.
- Do not use accounts or tools against their terms.
