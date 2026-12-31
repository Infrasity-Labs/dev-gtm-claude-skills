# Example run: Interview Guide

A recorded run of `/devrel-interview-guide` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I run DevRel for Lattice, a small open-source migration tool. Quickstart takes 25 minutes and we do not know why people drop off. Plan user interviews so I can talk to developers. I have a Discord, GitHub issues, 11 design partners and a signup list.

## The result

# Interview guide: why developers do not reach a first Lattice run

Based on sample data (Lattice is fictional). Date: 2026-12-29. This guide designs research only; no participants, quotes or findings are included.

## Research question and hypotheses

Research question: Why do developers who sign up for Lattice not reach a first successful migration run, and where do they lose time getting to first value?

| # | Hypothesis (we could be wrong) | Basis |
|---|---|---|
| H1 | The config step is the main drop-off (the quickstart fails when `lattice.yaml` is not where the tool looks). | From evidence: product brief says the quickstart takes 25 minutes; the brief does not name the step, so the step itself is a guess. Labelled: partly evidence, partly guess. |
| H2 | Developers cannot tell whether Lattice replaces their current tool (Flyway, Liquibase, Atlas, Alembic) or sits beside it, so they stall at "evaluate". | From guess. |
| H3 | Team size matters: individual engineers install open source freely, but rollout stops when a platform lead wants approvals and an audit trail. | From guess (consistent with the brief's buyer description, not tested). |
| H4 | Developers do not trust "lock risk" and "shadow run" output until they have seen it on a table of realistic size. | From guess. |

## Segments

| Segment | Include | Exclude |
|---|---|---|
| A. Tried and stalled | Signed up or ran `lattice init` in the last 90 days; did not reach a successful first run (check signup list and Discord #help); backend or platform engineer who has run a production schema change. | Lattice employees, contractors, investors, close friends, and people who already completed a run. |
| B. Evaluating alternatives | Runs migrations with Flyway, Liquibase, Atlas or Alembic in the last 3 months; has not tried Lattice or only read the docs; 20 to 300 engineer company. | Employees or consultants of the competing tools, and anyone who would be interviewed only to hear about Lattice features. |

Target: at least 3 people per segment (6 to 8 total). Global exclusion rule: no employees or close friends, so nobody is polite to us for the wrong reason.

## Recruiting messages

Email (plain text, 87 words):

> Hi, I'm [your name] from the Lattice team (an open-source database migration tool). We are doing 30 minute research calls with backend and platform engineers about how you run schema changes today. No sales pitch, and you do not need to use Lattice. As thanks you get a gift card or a donation to a charity of your choice (amount set by us before sending). If you are open to it, reply with two times that work. You can stop at any time, and quotes are anonymised.

Discord or GitHub DM (53 words):

> Hi! I work at Lattice (open-source migration tool). I'm running 30 minute research chats on how engineers handle schema changes, not a demo or a sales call. There is a thank-you (gift card or donation, your pick). Interested? I can share times here. I only message after checking this server's rules allow it.

Before sending: read each community's rules on direct messages and research outreach, post a public call in the channel if DMs are not allowed, and never message anyone who has not engaged with the project in public. Incentive amount: DECISION FOR THE USER (not set here).

## Screener (5 questions)

1. Which tool do you use today to change your database schema? (Flyway, Liquibase, Atlas, Alembic, ORM built-in, raw SQL, other.) Disqualify: "none, I never change schemas".
2. When did you last run a schema change against a production database? Disqualify: never, or more than 12 months ago.
3. How many engineers are at your company? Disqualify: only 1 to 4 for Segment B (not our target buyer); fine for Segment A if they stalled during a real evaluation.
4. Which database and stack? (PostgreSQL, MySQL, SQLite, other.) Disqualify: none supported at all (for example only MongoDB).
5. Can you do a 30 minute video call in the next two weeks? Disqualify: no.

## Interview script (30 minutes, timed)

| Time | Block | Questions and probes |
|---|---|---|
| 0:00 to 0:03 | Intro and consent | Say who you are and that you work at Lattice. Read the consent line below. Ask permission to record. |
| 0:03 to 0:13 | Context and last-time stories | Q1. "Tell me about the last time you ran a schema change in production." Probe: "What happened right before you ran it?" Q2. "Walk me through the last time a migration surprised you." Probe: "How did you find out?" Q3. "Tell me about the last time you tried a new developer tool for this." Probe: "What made you stop or keep going?" |
| 0:13 to 0:23 | Workflow walk-through | Q4. "Show me, or describe step by step, how a migration goes from a pull request to production on your team." Probe: "Who looked at it, and what did they look at?" Q5. "Tell me about the last time you had to undo a migration." Probe: "What did you do first?" |
| 0:23 to 0:28 | Product-specific probes | Segment A: Q6. "Take me through what you did the last time you tried to install Lattice." Probe: "Where did you look when it did not work?" Segment B: Q6. "Tell me about the last time you compared two migration tools." Probe: "What did you check first, and what did you read?" |
| 0:28 to 0:30 | Wrap and referrals | "Who else did this work with you last time that I should talk to?" and "What did I not ask that I should have?" Confirm the incentive process. |

Every main question asks about a specific past event. Follow-up probes are the lines marked "Probe".

## Do not ask

- Leading questions ("Don't you think lock risk is confusing?").
- Feature wish questions ("What features would you like?").
- Hypotheticals and opinions ("Would you use a tool that...?").
- Pitching or correcting the participant.

| Bad question | Why it is bad | Better question |
|---|---|---|
| "Would you pay for approvals and an audit log?" | Hypothetical, leads to a polite yes. | "Tell me about the last time someone asked for proof of who changed a schema." |
| "Was the quickstart too slow?" | Leading, answers yes or no. | "Walk me through the first 15 minutes after you installed it." |
| "Do you like shadow copies of production?" | Opinion about a feature. | "Tell me about the last time you tested a migration before production. What did you test it on?" |

## Note template and consent

Template per interview: participant code (A1, A2, B1...), segment, date, verbatim quotes (in quotation marks), observed behaviour (what they did, not what they said they would do), workaround used, surprise, follow-up.

Consent line to read aloud: "I work at Lattice. With your permission I will record this call for my notes only. I will not share the recording, and any quote I use will be anonymised and not linked to your name or company. You can skip any question and stop at any time, and I will delete the recording if you ask."

## Synthesis plan

- Within 24 hours of each interview, fill the template and store it under the participant code only (no names in shared files).
- After 5 interviews, tag notes by theme (setup, comprehension, trust, team process) with the same stage names the pain map skill uses, then hand the notes to the pain map skill.
- Revisit H1 to H4 after interview 5: mark each as supported, contradicted or untested, and add new hypotheses.
