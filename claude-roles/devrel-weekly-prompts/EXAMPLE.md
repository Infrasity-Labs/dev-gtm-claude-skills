# Example run: Weekly Prompts

A recorded run of `/devrel-weekly-prompts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our Discord is quiet apart from support questions. I can post once or twice a week for the next six weeks before 1.0. Give me prompts that bring out real developer stories, not 'good morning' posts.

## The result

# Weekly prompts: six weeks to Lattice 1.0 (based on sample data, all fictional)

Date: 2026-12-29. Weeks start Monday 2027-01-04; 1.0 is assumed about 2027-02-09 (six weeks away). Evidence: community-export.md (DC).

## Activity review

| What happened in the sample week | Evidence |
|---|---|
| Got a reply (1 of 9 questions): a help question with the exact command and error text | DC Mon 09:40 kai_dev, answered Mon 10:05 by ruth_ops |
| Did not get a visible reply: one-line questions without detail ("how do I install"), questions about SQLite readiness, lock risk, JSON export, rollback and GitHub Actions, a new-member introduction, an easy off-topic poll about terminal fonts | DC Fri 10:02, Wed 17:01, Thu 09:15, Thu 13:10, Tue 11:03, Mon 09:12, Fri 10:30 |
| Members who respond: one, ruth_ops, in the visible data; sam_b closes loops on his own questions | DC |
| Caveat: thread replies, for example under dana_k's showcase post (Wed 16:45), may be missing from the export | DC |

The data supports 1 best-performing message type (a concrete question with command and error text) and 3 failed types (bare one-line questions, introductions with no hook, easy off-topic polls). Even an easy poll got no visible reply, so the community is small (38 weekly active members in the sample metrics) and needs staff to start and answer threads. Nothing more is claimed.

## Formats chosen (5)

War story, poll, small challenge, show-and-tell with a template, and "ask me about" with a named engineer. These fit developers because each asks about something they did, not an opinion.

## 6-week calendar

| Week | Theme (prompt) | Format | Cadence |
|---|---|---|---|
| W1 (Mon 2027-01-04) | Worst migration you ever ran | War story | Primary Tue; follow-up Thu: a reply with a thanks and highlight of one story |
| W2 (Mon 2027-01-11) | Which tool do you use for migrations today? | Poll | Primary Tue; follow-up Thu: post a result teaser |
| W3 (Mon 2027-01-18) | Shrink your slowest migration | Small challenge | Primary Tue; follow-up Thu: highlight one idea |
| W4 (Mon 2027-01-25) | Your migration workflow in CI | Show-and-tell with a template | Primary Tue; follow-up Thu: post the staff example |
| W5 (Mon 2027-02-01) | Ask [engineer name] about the shadow run | Ask me about | Primary Tue; follow-up Thu: engineer answers on Thu |
| W6 (Mon 2027-02-08) | What should the next version fix first? | Poll plus story | Primary Tue; follow-up Thu: launch-week thank-you |

Launch alignment: weeks 1 to 3 gather stories and tool context, week 4 feeds the CI tutorial, week 5 handles shadow run questions before release, week 6 is launch week.

## Ready-to-post copy

### W1: Worst migration you ever ran (War story)

Post (staff, posted as 'I work at Lattice'): What is the worst schema change you ever ran, and what did you learn? Two or three lines is plenty.

Hypothetical example, staff to replace with a real one: 'A change that looked like one line waited behind a long transaction, and everything queued behind it until we cancelled it.'

Deadline: Fri 2027-01-08. What we will do with the answers: We will turn the best stories (with permission) into a blog post and a talk section.

### W2: Which tool do you use for migrations today? (Poll)

Post (staff, posted as 'I work at Lattice'): Quick poll: which tool changes your schema today? Flyway / Liquibase / Atlas / Alembic / ORM built-in / plain SQL files / other. Add a comment if you picked other or mixed.

Staff example comment: 'We ship plain SQL files in pull requests today; I work at Lattice, so I am biased about the answer.' (Replace with the real staff setup.)

Deadline: Fri 2027-01-15. What we will do with the answers: We will publish the totals here and use them to decide which comparison pages to write first.

### W3: Shrink your slowest migration (Small challenge)

Post (staff, posted as 'I work at Lattice'): Take your slowest or scariest migration and describe one step that would make it safer (split it, add a timeout, rehearse it). Share the idea, not your schema.

Hypothetical example, staff to replace: 'I would split a NOT NULL change into add column, backfill, then validate, so the lock stays short.'

Deadline: Fri 2027-01-22. What we will do with the answers: We will collect the ideas into a checklist post and credit contributors who agree.

### W4: Your migration workflow in CI (Show-and-tell with a template)

Post (staff, posted as 'I work at Lattice'): Show how migrations run in your CI today, using this template: tool, trigger (pull request or merge), what is checked, what you wish it checked. Redact names.

Staff example using the template, from the real GitHub Actions tutorial setup once verified; until then label as hypothetical.

Deadline: Fri 2027-01-29. What we will do with the answers: We will use the answers to update the GitHub Actions tutorial and sample workflow.

### W5: Ask [engineer name] about the shadow run (Ask me about)

Post (staff, posted as 'I work at Lattice'): [Engineer name], who works on Lattice, will answer questions about the shadow run in this thread on Thursday. Post your question now; include table size and disk if relevant.

Staff example question: 'How much free disk does a shadow run need?' with a real answer from the engineer.

Deadline: Thu 2027-02-04 (answers). What we will do with the answers: Unanswered questions go to the FAQ and the docs gap list.

### W6: What should the next version fix first? (Poll plus story)

Post (staff, posted as 'I work at Lattice'): Launch week. Vote for the biggest remaining gap: plan as JSON / rollback after success / Windows support / more docs examples / other. Tell us why in a comment.

Staff example comment explaining one vote, written by the engineer; no promises about delivery dates.

Deadline: Fri 2027-02-12. What we will do with the answers: We will post the results and the answers we can give; we will not promise dates for anything in the poll.

No prizes are offered, so no prize cost or rules are needed. If a prize is added later, write its cost and rules down first.

## Response plan

- Owner: the DevRel lead replies within 4 hours on weekdays (08:00 to 18:00 local); the on-call engineer is the backup for the technical thread in week 5.
- Thank every responder by name, and highlight one good answer per prompt in the follow-up post (with permission).
- Do not promote the product in these threads unless someone asks; when staff mention Lattice they say they work at Lattice.
- Staff replies are posted from the staff member's own named account. No seeded or invented replies and no extra accounts.

## Tracker and drop rule

| Prompt | Date | Replies | Unique responders | Produced a content or product idea? |
|---|---|---|---|---|
| W1 war story | 2027-01-05 | | | |
| W2 poll | 2027-01-12 | | | |
| W3 challenge | 2027-01-19 | | | |
| W4 show-and-tell | 2027-01-26 | | | |
| W5 ask me about | 2027-02-02 | | | |
| W6 poll plus story | 2027-02-09 | | | |

Review dates: 2027-01-25 (after week 3) and 2027-02-15. Drop rule: a prompt type that gets fewer than 3 replies twice is dropped and replaced from the reserve list. Counts are filled in from Discord; none exist yet and none are estimated here.

## Reserve prompts (5) and anti-patterns (3)

Reserve:
1. "What error message did you Google most this month?"
2. "Which migration review comment saved you from a bad deploy?"
3. "Share one rule your team has for running schema changes on a Friday."
4. "What is the biggest table you have had to change, and how did you do it? Size band is enough."
5. "What would make our docs faster to use? Name the page."

Anti-patterns to avoid:
1. "Good morning, how is everyone?" posts that need no thought to answer.
2. Polls with no follow-up on what was decided.
3. Giveaways or "react to enter" posts with no developer topic.
