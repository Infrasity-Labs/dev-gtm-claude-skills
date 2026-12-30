# Example run: Survey Builder

A recorded run of `/devrel-survey-builder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We ran a few interviews about migrations. Build a short survey for our Discord, GitHub and docs so I can see how widespread these problems are before we plan the 1.0 launch.

## The result

# Survey: where developers lose time with schema migrations (Lattice 1.0 run-up)

Based on sample data (Lattice and its numbers are fictional). Date: 2026-12-29. Survey tool assumed: Google Forms (not specified). No response data exists yet; nothing below is a result.

## Decision and key numbers

Decision this survey informs: which 2 or 3 fixes and content pieces get the team's limited hours before Lattice 1.0 ships in about six weeks.

| Key number | What it changes |
|---|---|
| K1. Share of respondents who say reaching a first working run was hard (4 or 5 on the difficulty scale), by segment | Whether the quickstart rewrite goes first. |
| K2. Share who cannot say how Lattice relates to their current tool | Whether a "works with Flyway and Alembic" page goes first. |
| K3. Top 2 obstacles by votes | Order of docs, content and product fixes. |
| K4. Share whose team needs an approval step or audit trail, by company size | Whether Cloud approvals is the 1.0 story for bigger teams. |
| K5. Share who find it hard to estimate migration duration or to undo an applied migration | Whether shadow run and rollback docs lead the launch. |

## Questions (about 5 minutes, estimated: 9 closed questions at about 20 seconds plus 2 optional open questions at about 60 seconds; time it with 3 test responders before sending)

Segment questions
1. (Segments) What best describes your role? Backend engineer / Platform or DevOps engineer / Engineering lead / Other (please say). Key number: all, as the cut variable.
2. (Segments) Which database do you change most often? PostgreSQL / MySQL / SQLite / Other. Key number: all.
3. (Segments) How many engineers work at your company? 1 to 4 / 5 to 19 / 20 to 99 / 100 to 300 / More than 300. Key number: K4.

Behaviour and pain
4. In the last 3 months, how many times did you run a schema change against a production database? 0 / 1 to 2 / 3 to 10 / More than 10. Key number: K5 (task frequency; filters out people who do not do the task).
5. In the last 3 months, how easy or hard was it to know how long a production migration would run before you ran it? Scale: 1 Very easy, 2 Easy, 3 Neither easy nor hard, 4 Hard, 5 Very hard, plus "Did not run one". Key number: K5.
6. In the last 3 months, how easy or hard was it to undo a migration that had already been applied? Same 1 to 5 anchors, plus "Did not need to". Key number: K5.
7. The last time you tried to get a migration tool to a first working run, how easy or hard was it? Same 1 to 5 anchors, plus "Have not tried Lattice or another tool recently". Key number: K1.
8. Pick up to 2 things that cost you the most time in the last 3 months: Estimating how long or how risky a migration is / Undoing or recovering from a bad migration / Getting a tool installed and configured / Getting approvals or an audit trail for changes / Fitting migrations into CI / Knowing whether a tool replaces or works with the one I use / Other (please say). Key number: K3.
9. Which statement is closest to your understanding of Lattice? It replaces my current migration tool / It works alongside my current tool / I am not sure / I do not know Lattice. Key number: K2.
10. Does your team need an approval step or an audit trail for production schema changes? Required today / Would be nice to have / Not needed / Not sure. Key number: K4.

Optional open text
11. Tell us about the last time a migration cost you time. What happened? Key number: K3 (themes).
12. Anything else you want the Lattice team to know? Key number: K3 (themes).

Every question maps to a named key number above; none was kept for curiosity.

## Wording fixes

| First draft | Problem | Final wording |
|---|---|---|
| "Is the Lattice quickstart too slow and confusing?" | Leading, double-barrelled. | Question 7, a neutral 1 to 5 difficulty scale. |
| "How satisfied are you with rollback?" | Vague, no time frame, "satisfied" invites politeness. | Question 6 with a time frame and ease anchors. |
| "Do you need approvals and audit logs?" | Double-barrelled (two features). | Question 10 asks about "an approval step or an audit trail" as one need and offers "Not sure". |
| "What are your pain points with IaC schema tooling?" | Jargon the audience may not use. | Question 8 uses plain phrases such as "getting a tool installed and configured". |

## Consent and disclosure header (shown above question 1)

"This survey is run by the Lattice team (we make the open-source Lattice migration tool). It takes about 5 minutes. We use your answers only to decide what to fix and write about before Lattice 1.0, and we may share totals, never individual answers. The survey is anonymous. At the end you can optionally leave an email if you are open to a 30 minute follow-up interview; the email is stored in a separate sheet and is not linked to your answers. You can stop at any time."

Personal data collected: none by default; email is optional and separate.

## Distribution plan with copy

Reachable size (sample): Discord about 38 weekly active members; docs about 5,200 visits per month; GitHub 1,900 stars. Response rate: unknown, so no forecast is made.

| Channel | Send | Reminder |
|---|---|---|
| Discord #general (after checking server rules allow surveys; Lattice staff own the server) | Tue 2027-01-05 | Tue 2027-01-12 |
| GitHub Discussions in the Lattice repo | Tue 2027-01-05 | Tue 2027-01-12 |
| In-docs banner on the quickstart page | live 2027-01-05 to 2027-01-19 | none |
| Newsletter | not available (none stated in the brief); skip rather than assume one | none |

Discord post: "Hi all, I work at Lattice (the company behind the tool). We are planning the 1.0 release and want to know where schema migrations cost you time. It is 12 questions, about 5 minutes, anonymous: [link]. We will post the totals here in two weeks. Mods, please remove this if it breaks a channel rule."

GitHub Discussions post: "Disclosure: I work on Lattice. We are running a 5 minute anonymous survey on migration pain to decide what goes into 1.0. Link: [link]. Results will be posted in this thread. Feel free to tell us what is missing from the questions."

Docs banner: "Help shape Lattice 1.0: a 5 minute anonymous survey from the Lattice team. [Take the survey]"

Before posting anywhere else (for example a third-party forum or subreddit), read its rules on surveys and self-promotion and skip it if surveys are banned. Disclose the company in every post.

## Sample guidance

- Directional reads need about 30 or more responses per segment (for example 30 platform engineers). Below that, report answers as anecdotes with counts, not percentages.
- Sample math: Discord has about 38 weekly active members, so even full participation there would not reach 30 in one segment. Expect to combine channels and extend the window, and say so in the results.
- Self-selected respondents are people already engaged with Lattice; do not present the results as a market statistic.

## Analysis sheet layout

- Tab "Responses": one row per response, one column per question (Q1 to Q12), plus timestamp.
- Tab "Pivots": K1 = percent of Q7 answers of 4 or 5, by Q1 and by Q3; K2 = Q9 counts; K3 = Q8 counts of each option (multi-select, counted per option) and rank; K4 = Q10 by Q3; K5 = percent of Q5 and Q6 answers of 4 or 5, excluding "Did not run one" and "Did not need to".
- Open text (Q11, Q12): two people read 10 answers, agree on 4 to 6 theme tags (for example setup, rollback, approvals, comprehension), tag every answer, count tags, and keep one verbatim quote per theme (anonymised).
- Minimum-sample warning cell on the Pivots tab: shows "anecdote only" for any segment with fewer than 30 responses.
