# Example run: Maker Comment

A recorded run of `/launch-maker-comment` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write our Product Hunt maker first comment and how we reply to comments on launch day. The listing is ready.

## The result

# Maker comment and reply kit: Lattice 1.0 (FICTIONAL product, sample run 2026-12-29)

Based on sample data: `product-brief.md` and `launch-supporters.md`. Lattice does not exist. Competitors are deliberately not described here (no competitor page was opened for this skill); competitor replies use slots.

## Voice note (assumed, no samples were supplied)

- Sentences: short, 12 to 18 words, plain first person ("we built", "we do not support yet").
- Humor: none forced; dry at most. Engineers reading a migration tool want calm.
- Words to use: migration, lock, rollback, shadow copy, "honest limit".
- Words to avoid: revolutionary, game-changing, seamless, "please upvote", "support us".

## Main first comment (866 characters; limit read on the Help Center: 5,000, so it fits; kept under 1,200 on purpose)

> Hi, we are the makers of Lattice, a small team of three building an open-source migration tool in Go.
>
> Why we built it (draft from brief, founder to confirm): design partners kept telling us the scary part of a migration is not writing it, it is not knowing what it will do to a live table. One of them asked us for a way to rehearse the change first.
>
> Lattice 1.0 adds shadow run. It plans your migration, runs it on a shadow copy, shows lock risk and estimated duration, and applies it with automatic rollback if checks fail. It is built for backend and platform teams on PostgreSQL and MySQL.
>
> Honest limits: SQLite support is still beta, and getting to a first successful run takes about 25 minutes today. We are working on that.
>
> Question for you: what is the migration you are most afraid to run, and what would you want a shadow run to tell you before you do?

Check against the voice note: short sentences, no hype words, no vote ask, team disclosed in line one. Contains who (makers, team of three), why (labelled draft from brief), what is new (shadow run), who it is for (backend and platform teams), honest limits (SQLite beta, 25 minute first run), a specific question.

## Variant A: technical emphasis (527 characters)

> Hi, we are the makers of Lattice, an open-source Go CLI for database migrations (Apache-2.0, single binary).
>
> New in 1.0: shadow run. Lattice plans the migration, runs it on a shadow copy, reports lock risk and estimated duration, then applies with automatic rollback if checks fail. PostgreSQL and MySQL are supported; SQLite is beta.
>
> Limit to know about: a first successful run takes about 25 minutes today, and we are cutting that.
>
> What check would you want a shadow run to make before you trust a migration on production?

## Variant B: story-led (487 characters)

> Hi, we are the makers of Lattice, three of us, open source. (Story draft from brief, founder to confirm.)
>
> The request we heard most from design partners was simple: let me rehearse a migration before I run it on a live database. Shadow run in Lattice 1.0 is our answer. It runs the change on a shadow copy and tells you lock risk and estimated duration first.
>
> It is not finished: SQLite is beta and setup still takes about 25 minutes.
>
> What is the migration you are most afraid to run?

## Reply skeletons for eight situations

Rule for all: change the first sentence every time so no two replies read the same, and answer before you mention the product.

1. Praise: "Thanks, [name]. [One specific thing they mentioned, repeated back]. If you try it on [their database], tell us what the shadow run report said about [lock risk or duration]."
2. Feature request: "Good ask, [name]. Today Lattice [what exists]. [Not yet / planned / not planned], because [one honest reason]. Is your case [A] or [B]? That decides how we would build it." Then log an issue: [link].
3. Bug report: "Thanks for catching that, [name]. I could / could not reproduce it on [version, OS]. Tracking it here: [issue link]. Owner: [name]. Next update in [time]." (See triage rule.)
4. Comparison question: "Fair question, [name]. [Tool they named] is good at [fact you verified from its docs]. Lattice differs in [one concrete difference you can show]. If your case is [X], [their tool] may fit better." Verify every claim about the other tool from its own docs first.
5. Pricing question: "The open source core is free (Apache-2.0). Lattice Cloud (dashboards, approvals, audit log) is [price from the brief] per seat per month, with a [pilot terms]. What are you trying to cover, [name]? That tells me which one applies." No discounts promised that the team has not approved.
6. Skeptical comment: "That is a reasonable doubt, [name]. [Concede the true part]. Here is what we can show: [demo link or the docs section]. If it does not hold for your setup I would rather hear it."
7. Question you cannot answer yet: "I do not know yet, [name]. I will find out from [owner] and reply in this thread by [time]." Then reply by the time promised.
8. Competitor mention (someone else names another tool or a rival launch today): "Thanks for the mention, [name]. [Tool] is a real option for [verified use]. We built Lattice for [use]. Happy to compare on your case." No disparaging, no ranking talk.

## Reply rules

- Response time target: reply within 30 minutes during the launch window; sweep the comment list every 30 minutes (see Hour-by-Hour).
- Affiliation: every reply from a team member says who they are the first time ("I work on Lattice") and mentions the product only when it answers the question. Only personal accounts post; company or brand accounts cannot (Help Center FAQ).
- Thank by name, answer the question before any pitch, link to docs instead of repeating them.
- Never ask for upvotes, never argue about votes or ranking, never reply to a downvoter or accuse anyone of manipulation; report spam through the three dots menu, and email hello@producthunt.com for ranking questions (per the Help Center).
- No identical replies; no copy-paste text to many people.
- Do not self-promote beyond what the question needs: the Community Guidelines say self-promoting comments are removed.

## Bug triage rule

Owner: the maker on bug duty for the hour (named in the run sheet). Within 30 minutes: confirm or ask for reproduction steps; open a GitHub issue and link it in the reply; give a time for the next update (for example "next update by 15:00 CET"); if it blocks first use, escalate to the decision maker in the escalation table. Close the loop in the thread when fixed.

## Rules pages opened

- Community Guidelines: https://help.producthunt.com/en/articles/3615694-community-guidelines
- Promotion rules: https://help.producthunt.com/en/articles/17734384-5-how-to-promote-your-launch-and-what-to-avoid
- Maker comment guidance and limit (5,000 characters, pinned, "ask for feedback, never for upvotes"): https://help.producthunt.com/en/articles/17834537-4-build-your-product-page
- During-launch guidance (answer every comment, split the day, report spam): https://help.producthunt.com/en/articles/17734397-6-what-to-do-during-and-after-your-launch

What the comments must avoid: asking for upvotes or incentivizing them, mass or copy-paste messages, self-promoting replies, bought or fake engagement, extra accounts, company accounts.
