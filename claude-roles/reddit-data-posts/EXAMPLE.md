# Example run: Data Posts

A recorded run of `/reddit-data-posts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We want to share our onboarding numbers with developers, openly and checkable. Here is the funnel from last month. Write the post for r/devops.

## The result

# Data post: onboarding funnel, for r/devops (2026-12-29)

Data and product are FICTIONAL (product-brief.md and funnel-method.md). The post below is a draft for review; nothing is published. AI-assisted drafting must be disclosed in r/devops (rule 3).

## 1. Data audit
- Source: product analytics export, product database, event log and billing (per the team's method notes).
- Date range: 2026-11-01 to 2026-11-30 (UTC), one month.
- Sample sizes: 5,200 docs visit sessions, 310 signups (after removing 9 internal and test accounts), 42 activated, 6 paying teams.
- Collection method: counts from the sources above; "activated" is defined as a first-successful-migration event within the month.
- Missing: time to first success per user (not measured); retention; any competitor data; whether the 6 paying teams signed up in November (some may have signed up earlier).
- Privacy: only counts; no names, emails or companies. Nothing to remove.
- Round 1 of the request had only the four headline numbers, so the method was requested before writing; the post uses the method notes as supplied.

## 2. Headline finding (one sentence)
Of 310 accounts created in November, 42 (13.5 percent) recorded a first successful migration in the same month.
Check: I recomputed the rates from the raw counts: 310 / 5,200 = 5.96 percent visits to signups; 42 / 310 = 13.55 percent signups to activated; 6 / 42 = 14.29 percent activated to paying; 6 / 310 = 1.94 percent signups to paying. The 13.5 percent is stable only for a month-long window, since activation counts only events inside the same month, so later activations of November signups are missing (this makes 13.5 percent a lower bound for the cohort).

## 3. Rival explanations and what the data cannot show
- The definition of "activated" is ours; a stricter or looser event gives a different rate.
- Docs visits count sessions, not people, so 5.96 percent is a session ratio.
- Only 6 paying teams: a tiny base, and the 14.29 percent could move to 0 or 30 percent with a change of 1 to 2 teams.
- Some paying teams may have signed up before November, so 6 / 42 mixes cohorts.
- The data cannot say why someone did not activate. The "25 minutes" first-run time is what users reported, not a measurement (method notes), so it is not in the table.

## 4. Post text (draft)
**Title:** Of 310 signups to an open-source migration CLI, 42 ran a first successful migration within the month. Here is what we measured and what we can't claim.

Disclosure: I work on Lattice, the open-source (Apache-2.0) database migration CLI these numbers come from; the company funded the work and no third party was involved. I used an AI assistant to help draft this text and checked every number myself.

Here are our numbers for one month, with the method, so you can check or criticise them.

**Method.** Period 2026-11-01 to 2026-11-30 (UTC). Docs visits: distinct sessions from our analytics export, default bot filter. Signups: accounts created in the month from our database, 9 internal and test accounts removed. Activated: a signup from the month with a "first successful migration" event in the same month, from our event log. Paying: teams with an active paid invoice in the month. Only counts were used; no personal or customer data.

**Results.**
| Step | Count | Rate from previous step |
|---|---|---|
| Docs visit sessions | 5,200 | - |
| Signups | 310 | 5.96% |
| Activated (first successful migration, same month) | 42 | 13.55% |
| Paying teams | 6 | 14.29% of activated |

**Limitations.** "Activated" is our own definition. Visits are sessions, not people. Six paying teams is a very small base, and some may have signed up before November. Activation counts only events in the same month, so 13.5% is a lower bound for the cohort. We did not measure time to first success: users have told us it takes around 25 minutes, but that is anecdote, not data. We made no comparison with other tools, so this says nothing about whether 13.5% is good.

**Context, from another vendor's own page.** Atlas describes its tool as one that "plans and tests every change and flags data loss, locks, and breaking changes" (https://atlasgo.io/ , page opened 2026-12-29), so lock-risk flagging is not unique to us; I am not comparing onboarding numbers with Atlas because I have none for it.

**How to reproduce.** Count distinct docs sessions, accounts created in the window minus test accounts, accounts with a first-success event in the window, and teams with a paid invoice. If you run a similar tool, I would like to know how you define activation. Please challenge the method.

(No external link is included because r/devops rule 5 asks for self-contained posts that do not link to external blogs; the reproduction steps are inline.)

## 5. Disclosure line
"Disclosure: I work on Lattice, the open-source (Apache-2.0) database migration CLI these numbers come from; the company funded the work and no third party was involved." Placed at the top, as r/devops rule 5 requires.

## 6. Competitor fact-check
Only one competitor claim is made. Verified on https://atlasgo.io/ (opened 2026-12-29): "Atlas plans and tests every change and flags data loss, locks, and breaking changes." The page also says "Declarative or versioned, your choice." No setting or benchmark of any competitor tool is used, so there is nothing to misconfigure.

## 7. Objection answers
1. "Activated is a vanity metric." Fair; we define it as one concrete event and publish the definition, and we show the denominator.
2. "Six customers means nothing." Agreed, which is why the paying rate carries a warning and no conclusion is drawn.
3. "Are the visits bots?" The analytics tool's default bot filter was applied; we do not claim it is perfect.
4. "Compare with Flyway, Liquibase or Atlas." We have no comparable data and will not guess; if others share their definition we will compare like with like.
5. "Is this a disguised ad?" The disclosure is first; the post has no link and no product pitch; the product is named once as the source of the data. If the mods think it is promotion we will remove it.
Before posting: confirm with the r/devops mods that a descriptive post with company data fits rules 5 and 7.

## Sources
product-brief.md and funnel-method.md (FICTIONAL), https://atlasgo.io/ , https://www.reddit.com/r/devops/ (rules read 2026-12-29).
