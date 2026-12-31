# Example run: Standup Digest

A recorded run of `/chief-standup-digest` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Summarise this week of standups. What is the team stuck on and what should I ask?

## The result

# Standup digest, Mon to Thu (dates inferred from weekday labels; the file gives none)

Source: FICTIONAL standup-notes.md plus okrs.csv. I did not open a chat tool or any account; this is only what the file says.

## Headline
Dana was blocked on test database credentials for two days, then got into code review once they arrived on Wednesday. Raj finished the quickstart rewrite on Tuesday but is now stuck on the MySQL example and is waiting on Dana. The MySQL area is the shared risk, because Dana also has a failing MySQL lock estimator test.

## Progress per person (status changes only)
- Dana: diff view went from "blocked" (Mon) to "in review" (Wed) to "review comments" (Thu). New open item: one failing MySQL lock estimator test.
- Raj: quickstart 60% (Mon) to "done" (Tue). Examples repo went from "starting cleanup" (Tue) to "3 of 8 examples fixed" (Wed) to "stuck on MySQL example" (Thu).
- Founder: Northwind call and hiring screens (Mon), investor prep (Tue), pricing page (Wed), Brightline proposal (Thu). No status changes to report: the file lists activities, not outcomes.

## Blockers
| Who | On what | Age | Who can unblock |
|---|---|---|---|
| Dana | test database credentials (Mon, Tue; resolved Wed) | 2 days at resolution | not named in the notes, the person who issues credentials; ask Dana |
| Raj | MySQL example ("asked Dana, no reply yet", Thu) | 2 days open (first flagged Wed as "might need help") | Dana, as Raj names her; she is also busy with the MySQL lock estimator test |

## Stalled work (repeated lines)
- Dana, Mon: "Blocked on test database credentials." Tue: "still waiting on credentials, working on CLI flags meanwhile." No status change across two days.
- Raj, Wed: "Might need help with the MySQL one." Thu: "stuck on MySQL example, asked Dana, no reply yet." The same item with escalating status.

## Status against goals (okrs.csv)
- Ship Lattice 1.0 (0.6 of 1, confidence medium): at risk. Evidence: "MySQL lock estimator failing on one test" (Thu) and the diff view still in review.
- Quickstart under 10 minutes (17 against 10): rewrite reported "done" Tue. The 17 minute figure is dated 2027-01-29 so I cannot say whether it was re-measured; unknown.
- Activated teams per month (55 against 100): no standup line mentions it. No evidence.

## Risks and silences
- No Friday messages exist in the file; no one else is missing from Mon to Thu.
- Dependency: Raj depends on Dana for MySQL, and Dana has her own MySQL failure.
- Scope signals: none observed.

## Questions to ask
1. Dana: is your failing MySQL lock estimator test the same cause as Raj's stuck MySQL example?
2. Dana: when can you answer Raj's question, and should he work on another example meanwhile?
3. Raj: which exact step of the MySQL example fails, so someone else can look?
4. Dana: what is left before the diff view merges?
5. Founder (self): who issues test credentials, and can you prevent a repeat?

## Recognition
Raj: the quickstart rewrite went from 60% to done in one day (Mon to Tue), and he asked for help when blocked on Thursday rather than staying silent.
