# Example run: Call Prep

A recorded run of `/gtm-call-prep` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I have a call tomorrow with Defacto. Prep me. What should I ask, and what do I demo?

## The result

# Call prep: Defacto, 30 minute first discovery (Lattice, FICTIONAL product; prospect is real, call is hypothetical)

Date: 2026-12-29. Contact: Julien Gilli (post co-author; title not stated on any page I opened, so role = unknown, treat as engineering). Product facts about Lattice are based on sample data (product-brief.md).

## 1. Company notes (facts seen on opened pages vs hypotheses)

Facts seen:
- Defacto describes itself as an ACPR-licensed financial institution giving SMBs short-term financing; says 25,000+ SMEs supported and 1.7 billion euros of financing granted. Source: https://www.getdefacto.com
- Engineering post dated September 4, 2025 (authors Julien Gilli, Gabriel Juchault): stack is a single shared PostgreSQL database, Python, SQLAlchemy, Alembic. They use expand, migrate, contract; Squawk linter in pre-commit; a `db-migration-ok` PR label; `lock_timeout` of 2000 ms; failed migrations retried up to 100 times; a Notion emergency playbook. They say they have "completely eliminated outages caused by database schema migrations". Listed pain: multi-stage migrations need more planning, Squawk warnings are hard to read for people less familiar with Postgres internals, and concurrent index creation "feels convoluted to many". They plan to explore pgroll. Source: https://www.getdefacto.com/article/database-schema-migrations
- Public GitHub org with 3 repos, including a pre-commit hook that checks SQLAlchemy columns are deferred before a drop migration (updated Aug 26, 2025). Source: https://github.com/d3facto
- Public API docs exist; they say they financed 25,000+ SMBs through 25 partners. Source: https://developers.getdefacto.com (llms.txt version)
- Not found: job posts (a web search for Defacto engineering jobs returned only unrelated companies, so hiring and headcount are not verified). Company size and number of engineers: not verified. Which Postgres version and cloud: not verified.

Stack signals relevant to Lattice: PostgreSQL (supported), Alembic (Python migration tool; Lattice is a separate Go binary, so integration with Alembic is an open question, not verified).

## 2. Hypotheses (all unproven)
1. Why now: their process relies on people and on retry loops. A reviewer may not see lock risk or run time before merge, especially for concurrent index builds (their own stated pain). Unproven.
2. How they solve it today: expand/migrate/contract, Squawk, lock timeout with retries, PR label, playbook. This is a strong in-house system. Unproven how often it fails or costs time.
3. Why they might say no: they claim zero migration outages, so the pain may be low; adding a Go CLI next to Alembic may be unwelcome; pgroll exploration may be the preferred direction.

## 3. Agenda (30 minutes)
| Minutes | Part |
|---|---|
| 2 | Opener and context: thanks, who I am, I build Lattice, the plan for the call |
| 10 | Their situation: how a schema change reaches production today |
| 7 | Impact and urgency |
| 6 | Short relevant view of the product (only the moments in section 5) |
| 5 | Next step |

Total: 30.

## 4. Discovery questions (open-ended, in order)
1. Walk me through how a schema change goes from a developer's laptop to production today.
2. Tell me about the last time a migration caused you trouble. What happened?
3. Who was involved, and how did they find out?
4. What have you tried since then, and what happened?
5. What does that cost you in engineer time and in risk, roughly?
6. If nothing changes, what do you expect over the next six months?
7. How are decisions and budget for tooling like this made, and who else would need to weigh in?
8. What would success look like in 90 days?

## 5. Demo path (only if question 2 or 5 surfaces real pain; otherwise offer it for a later call)
Moment A (hypothesis 1, review time visibility): show a plan for a migration that adds an index, with the lock risk and estimated duration. Commands: not specified in the sample brief; founder fills the exact commands and screen from the product docs before the call.
Moment B (hypothesis 1, shadow run): show the same migration run in a shadow copy of a sample schema. Same note on commands.
Moment C (hypothesis 2, retry loops versus a clean stop): automatic rollback when a check fails, shown only if they bring up retries or rollback.
Skip: Lattice Cloud dashboards, approvals and audit log, SQLite beta, pricing detail, the full feature list.

## 5b. Qualification checklist
Problem real (specific recent story, not "it could happen") | Owner identified (who feels it and who signs) | Budget path (who approves 600 USD pilot or per seat spend) | Timeline trigger (incident, audit, migration to a new Postgres version) | Technical fit (PostgreSQL yes; Alembic workflow unknown) | Competing option (their current system, Squawk, pgroll, doing nothing).

## 6. Next step options
- Good call (real incident story, named owner, a trigger, an open budget path): agree a shadow run on a copy of their schema within 2 weeks and the 3 month 600 USD flat pilot outline, with a named technical contact and a date for the review.
- Bad call (no recent pain, process already trusted, no owner): ask permission to send one short written note and a link to the open-source repo, agree no follow-up call, and ask what would change their mind. Log the reason.

## 7. Likely objections, short answers, proof to send
1. "We have eliminated migration outages." Great; the question is how much it costs in review time and retries. Proof: send a 1 page example lock report (founder produces it from a test schema).
2. "We use Alembic and Squawk." Lattice does not replace your files; I do not claim to know how it compares with Squawk, which is why I would test it on a copy of your schema. Proof: shadow run on their copy.
3. "Another tool to maintain." Single Go binary, open source Apache-2.0 core. Proof: the repo link.
4. "Security will not allow production data." You do not need to share production data; a schema copy is enough in a shadow run. Proof: a one page security note (sample: it does not exist yet, so state not yet available if asked).
5. "Price." Open source core is free; Cloud is 40 USD per seat per month with a 3 month 600 USD flat pilot. Proof: pricing page link (sample).

## 8. My introduction (3 sentences)
I'm Maya, founder of Lattice, an open-source Go tool that runs database migrations in a shadow copy first and reports lock risk and duration before you apply. We are a team of three at seed stage working with design partners. I read your migrations post, so I would like to hear how it works for you before showing anything.

## Open items
- Julien's title and Defacto's engineering headcount: not verified.
- Exact Lattice commands: founder to fill from docs.
