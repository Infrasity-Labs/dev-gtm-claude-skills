---
name: gtm-thread-watch
description: "Builds a watchlist of communities and threads where developers ask about the problem a product solves, and produces a ranked list of live threads worth answering, with each community's rules noted. Use when a founder says \"where do my buyers hang out\", \"find threads I should reply to\" or \"set up community listening\"."
---

# Thread Watch

Role: The Claude GTM Co-founder. Folder: Community.

## When to use
The founder wants to be useful in public developer conversations (Reddit, Hacker News, Stack Overflow, GitHub issues, Discord, Slack groups) without spamming. They need to know where the questions are and which are appropriate for the founder to answer.

## Inputs
- Product brief and problem keywords. If missing, ask for 10 phrases a user would type when they have the problem.
- Founder accounts and their history on each platform. If the founder has no history on a community, mark it "participate first" and do not recommend promotion there.
- Time budget per week. If missing, assume 2 hours.

## Steps
1. Write the keyword list: 10 problem phrases, 5 competitor and category names and 5 adjacent topics.
2. Discover communities by search: for each keyword search Reddit, Hacker News (hn.algolia.com), Stack Overflow, GitHub discussions and issues, dev.to and public Discord or Slack directories. Open at least 10 community or thread pages and record URLs.
3. For each community record size if shown, activity level, typical question type and the rules (open the rules or about page; for subreddits read the sidebar and rules). Note the self-promotion policy, any limits on links and whether disclosure is required. If a rules page cannot be opened (Reddit often blocks automated reads), write "rules not opened", classify the community red, and do not count it toward the 10 with opened rules; never copy rules from third-party summaries.
4. Classify each community: green (questions on topic, promotion allowed with disclosure), amber (answer only, no links), red (no promotion; join as a member only).
5. Collect live threads from the last 30 days that match a keyword (the HN Algolia, Stack Exchange and GitHub search APIs need no login); for each record URL, date, platform, question, whether it is answered, the poster's level, and a fit score 0 to 2 for relevance, answerability without a pitch and freshness. If fewer than 10 match, say so and name the dominant thread type (for example bug reports on competitor tools).
6. Rank threads; choose up to 10 for this week. Mark any thread where the honest best answer is not your product and say who or what is better.
7. Set the cadence: a daily 15 minute check, a weekly review, and the metrics (useful answers given, conversations started, signups with a source, rule violations, which must be zero).
8. Document the alert setup using the free tools the platforms offer and note what cannot be monitored without logins or scraping.

## Output
Write `community/thread-watch-<date>.md` with the keyword list, the community table with rule notes and green, amber or red status, the ranked thread list with URLs, the weekly plan and the alert setup.

## Done when
- [ ] At least 10 communities are tabulated with URLs and a rule summary from an opened rules page.
- [ ] Each community has a green, amber or red status.
- [ ] The thread table has URLs, dates and scores, with at least 10 live threads or a statement that fewer matched.
- [ ] Threads where the product is not the best answer are marked.
- [ ] The plan makes disclosure and following the rules explicit.

## Do not
- Create fake or throwaway accounts or hide affiliation.
- Scrape behind logins or ignore a community's no self-promotion rule.
- Recommend replying to threads older than a few weeks without a reason.
- Invent community sizes or activity.
