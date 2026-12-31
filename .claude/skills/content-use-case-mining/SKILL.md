---
name: content-use-case-mining
description: "Mines real developer problems and use cases from forums, issues and docs questions and turns them into a ranked list of post ideas. Use when asked \"what should we write about\", \"find real use cases our users have\" or \"mine questions from GitHub and Stack Overflow\"."
---

# Use-Case Mining

Role: The Claude Content Engineer. Folder: Topic Research.

## When to use
A team needs content topics grounded in problems people already state in public, not in brainstorming. They know the product and audience and can name a few places where those developers ask questions.

## Inputs
- Product brief.
- Communities and trackers to mine. If none are named, choose Stack Overflow tags, GitHub issues and discussions of the product and its competitors, and relevant subreddits, and list the choice.
- Optional internal sources: support tickets, sales call notes, community chat exports. If not provided, say they were not used.
- Time window. Assume the last 12 months.

## Steps
1. List 5 to 8 sources and open each. Record every URL opened. Public pages and public no-login APIs only (for example Stack Exchange API, GitHub issue search, Hacker News search API); no logins and no private groups. If a source blocks access (Reddit often returns 403), list it as blocked under Not verified and do not work around it.
2. From each source collect at least 6 threads inside the time window where a developer states a concrete task, error or decision. Copy the title verbatim (decode HTML entities only) and keep the URL and date. If a source has fewer than 6 threads in the window, widen that source to 24 months and mark those rows, or replace the source.
3. Tag each thread with a job-to-be-done in the form "When I [situation], I want to [task], so that [outcome]". Keep their words, not marketing language.
4. Group threads that share a job. Count threads per job and note how many separate sources show it. A job seen in three or more sources is strong.
5. Score each job on frequency (threads seen), pain (error, outage or blocked work versus curiosity), and product fit (can the product solve it, yes, partly, no). Do not score fit generously; say "partly" when a workaround is needed.
6. For the top 12 jobs write the post idea: working title, reader, the one task they finish, the content type (tutorial, troubleshooting, comparison, explainer), and the evidence threads. Before citing a thread, open its page or API record and read the first post. A thread seen only as a title in a listing is not evidence for an idea. Log a read depth for every thread: T (title and metadata only), S (page opened, summary or header read), B (first post read). Each idea needs at least two threads at depth S or B.
7. Flag jobs the product cannot solve. Recommend either skipping them or writing honest "when not to use" content.

## Output
Write `topic-research/use-case-mining-<date>.md` with: Sources opened (URL list), an evidence log (thread title, URL, date, source), the job-to-be-done table with counts and scores, 12 post ideas with evidence, a skip list, and a Not verified section.

## Done when
- [ ] At least 30 evidence threads are logged with verbatim title, URL and date.
- [ ] Jobs are written in the user language and each shows a count of threads and sources.
- [ ] Each of the 12 post ideas cites at least two evidence threads that were opened.
- [ ] Product fit is scored honestly and at least one job is marked as not a fit or only a partial fit.
- [ ] No quote is attributed to a person by name unless it is a public handle on the cited page.

## Do not
- Do not invent user quotes or paraphrase as if verbatim.
- Do not treat one loud thread as a trend.
- Do not mine private communities or exported chats without the owner saying you may.
- Do not turn every job into a product pitch.
