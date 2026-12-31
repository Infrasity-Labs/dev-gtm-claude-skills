---
name: reddit-keyword-alerts
description: "Produces a keyword and query set for monitoring Reddit threads about the problem, competitors and brand, with setup steps for free alert tools and a noise test. Use when someone says \"set up Reddit alerts\", \"monitor keywords on Reddit\" or \"get notified when someone asks about migrations\"."
---

# Keyword Alerts

Role: The Claude Reddit Marketer. Folder: Thread Watch.

## When to use
The team has a subreddit list and wants to catch relevant questions within hours without reading Reddit all day. They need the exact queries and how to wire them up, not a tool pitch.

## Inputs
- Product brief and competitor names.
- Target subreddits (from the Subreddit Finder). If missing, use site-wide queries and say so.
- The tool the team already uses for alerts (email, RSS reader, Slack). If missing, assume RSS plus email and state it.

## Steps
1. Build four keyword groups: problem phrases in the buyer's words, comparison and alternative phrases ("flyway alternative"), competitor and category names, and brand names with common misspellings.
2. For each group write queries in Reddit search syntax (quotes, the `subreddit:<name>` prefix; `OR` can break the prefix, so test it) and the equivalent for a web search `site:reddit.com` form (some search tools block that domain; say so). Open `https://www.reddit.com/search/?q=<query>&t=month&sort=relevance` in a logged-out browser tab, pausing several seconds between pages, and record the URL and how many results loaded.
3. Test noise: read the first 20 results per query (or all that load, and state the number read). Count relevant versus irrelevant from the titles and say so. Rewrite any query where fewer than 4 in 10 are relevant, by narrowing to subreddits first (names that are also common words, such as Atlas or Flyway, are mostly noise without it) or adding exclusions such as `-job`. Measure the rewrite and drop it if it still fails. Brand queries with no true mentions are kept only as alarms, with the note "zero hits expected, no noise".
4. Document the free alert routes you verified: Reddit search RSS (a search URL with `.rss` appended), subreddit new feed RSS (`/r/<sub>/new/.rss`), and any other tool the user uses. Open each and record its URL and outcome. Only call a route working if it returned posts; if it returns an error or an empty "Not Found" feed, write "not working from this environment, test in your own browser" and give the opened search-page URL as the manual fallback. Mention the daily rate limits as "not verified" if you did not read them.
5. Assign each query a priority: P1 (direct buying question, check same day), P2 (comparison, within 24 hours), P3 (general discussion, weekly).
6. Write a maintenance rule: review the query list monthly, drop queries with under 2 relevant hits, and add new vocabulary from threads.
7. State what the alerts must not be used for: no automation that posts replies, no bots.

## Output
`thread-watch/keyword-alerts-<date>.md` with a query table (group, query, scope, priority, relevant out of results read, feed URL), the setup steps per tool, the noise test results, and the maintenance rule. Sources list included.

## Done when
- [ ] At least 20 queries cover the four groups, each with a priority.
- [ ] Every query shows a measured relevance count from the pages opened.
- [ ] Each feed or alert route was opened and its URL and outcome recorded (a route that returned nothing is labelled not working).
- [ ] The document includes a prohibition of automated posting.
- [ ] Queries below 4 in 10 relevance are rewritten or dropped.

## Do not
- Recommend tools you did not check or invent their limits or pricing.
- Build any bot that replies, votes or posts automatically.
- Scrape behind logins or bypass API terms.
- Monitor private subreddits or private messages.
