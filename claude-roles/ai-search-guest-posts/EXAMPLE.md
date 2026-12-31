# Example run: Guest Posts

A recorded run of `/ai-search-guest-posts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We want third-party articles that AI engines might cite. Where can we publish educational pieces about database migrations, and can you draft three pitches? We know a lot about how schema changes take locks. No link schemes, and everything disclosed.

## The result

# Guest post plan: Lattice (FICTIONAL product, based on sample data)

Date: 2026-12-29. Outlet facts are quoted or paraphrased from pages opened on this date. Nothing was sent to any outlet. Author name, bio and prior writing are "to fill". Team expertise is an assumption (lock behaviour in schema changes, automatic rollback) that the user must confirm.

## 1. Outlet table (8 write-for-us or contributor pages opened, plus 2 supporting pages)

Whether each outlet's pages are cited by AI engines is "not verified" for all of them: no citation data was available in this run (only sample answers, whose cited domains are fictional).

| Outlet | URL | Audience | Process URL | Policy (from the page) | Fit |
|---|---|---|---|---|---|
| InfoQ | https://www.infoq.com/write-for-infoq/ | senior engineers, architects, tech leads | https://www.infoq.com/guidelines/ (section "Submitting Proposals": the article submission form, or editors@infoq.com for status) | "Marketing free - our readers expect InfoQ content to be educational, accurate, technical, and without hidden marketing agendas." Original content only; must disclose any generative AI use. Payment for authors: not verified (the page promises editorial support and copyright ownership). | High: production lessons and migrations |
| freeCodeCamp | https://www.freecodecamp.org/news/developer-news-style-guide/ | learners and developers | same page: write the draft on Hashnode, press "submit", email the draft link to editorial@freecodecamp.org | "[Note that we don't accept guest posts or link placements.]" "It is perfectly fine to have a one-sentence call-to-action for your product at the end of your tutorial." "We don't want anyone to get the impression that we do 'paid placement' (we don't)". No AI-written text. If a company pays you, "please disclose this to the editorial team". | Medium-high for a tutorial, not a guest post |
| LWN.net | https://lwn.net/op/AuthorGuide.lwn | free-software developers and users | same page: contact authors@lwn.net with a pitch (topic and news hook, coverage, why you) | Pays "$400 for well-done articles from new authors"; "not looking for 'how to' articles"; "We do not publish text from large language models." Link and product-mention policy: not stated in the part I read (not verified). | Medium: needs a news hook |
| Smashing Magazine | https://www.smashingmagazine.com/write-for-us/ | web designers and developers | same page: contact form with audience, takeaways, "Why are you the best person", and a 200-300 word outline | Pays a honorarium. "We do not publish articles which are an obvious attempt at content marketing." Sponsored post options exist (labelled sponsored; not recommended here). Page last updated 4 January 2021. | Low: web audience, not databases |
| DigitalOcean Community | https://www.digitalocean.com/community/pages/write-for-digitalocean | developers following tutorials | same page (Write for DOnations) | Page states "Paused until 2025"; pays $400 per tutorial. The page is stale or the programme is closed: status not verified, so do not pitch. | Not now |
| Baeldung | https://www.baeldung.com/contribution-guidelines | Java developers | same page: contact form or email | Page begins "Contributions are not currently open." Java focused. | Closed, skip |
| Planet PostgreSQL | https://planet.postgresql.org/add.html | PostgreSQL community | same page: community account, add your blog, moderator approval | Syndicates your own blog; it is not guest writing. Policy page https://planet.postgresql.org/policy.html returned 404: "policy not found". | Useful later, for the team's own blog |
| DEV Community | https://dev.to/p/editor_guide | general developers | self-publish after creating an account (editor guide); no editorial submission | Front matter includes "ai_disclosure_level (not_disclosed, no_ai, some_ai, fully_autonomous)". No editorial gatekeeping seen. | Own-account post, not a guest post |
| Supporting: Postgres Weekly and Go Weekly | https://postgresweekly.com/ ; https://golangweekly.com/ | newsletters | no submission page found: not verified | "hand-picked" only | Link targets for finished articles, not outlets |
| Supporting: Hashnode | https://hashnode.com/ | developer blogs | account based | Blog platform, no write-for-us offer | Needed only as freeCodeCamp's draft tool |

Failed or blocked (not counted): DZone, SitePoint, The New Stack contributions, Planet MySQL (403); CSS-Tricks, LogRocket, Percona, SQLShack, Vertabelo, Stack Overflow Blog contact, Hackernoon help, Simple Talk, SQLServerCentral, Red Hat, Opensource.com, O'Reilly authors, CNCF submit page (404). Pay-to-publish sites were not found among the opened pages; Smashing's sponsored option is labelled "sponsored" and rejected for this plan.

## 2. Chosen outlets

1. InfoQ: best audience fit (practitioner lessons), explicit "marketing free" rule suits a vendor-neutral piece.
2. freeCodeCamp: very large learner audience per its own page; tutorial format fits; no guest posts or link placements, so this is a contributor tutorial.
3. LWN.net: respected free-software audience; only worth sending when a genuine news hook exists.

## 3. Article proposals

Evidence tags: [CONFIRM] means a fact the author must verify before writing; sources I opened: PostgreSQL docs https://www.postgresql.org/docs/current/explicit-locking.html and https://www.postgresql.org/docs/current/sql-altertable.html.

### A. InfoQ: "Why a one-line schema change can stall a Postgres fleet: lock queues in production migrations"
- Thesis: Most migration outages are not caused by heavy DDL but by one lock request waiting behind a long transaction and then blocking every query queued behind it. Teams can limit the damage by treating lock acquisition as a risk to measure before they run a change. The article presents a repeatable checklist and a postmortem pattern, not a product.
- Product mention rule: InfoQ requires content "without hidden marketing agendas". No Lattice mention in the body. The author bio discloses the affiliation: "maintainer of Lattice, an open-source migration tool". No pricing, no Lattice 1.0 launch.
- Outline (7 points):
  1. A composite incident narrative from the author's real experience [CONFIRM: use only real incidents; otherwise cut this and open with the mechanism].
  2. Postgres lock modes: ACCESS EXCLUSIVE "Conflicts with locks of all modes" (explicit-locking page).
  3. Which ALTER TABLE forms need it: "An ACCESS EXCLUSIVE lock is acquired unless explicitly noted", and "ADD FOREIGN KEY requires only a SHARE ROW EXCLUSIVE lock" (altertable page).
  4. The queue effect: why the waiting request blocks later queries [CONFIRM against PostgreSQL docs and a reproducible test; not verified in this run].
  5. Mitigations: lock timeouts, retries, expand/contract changes, NOT VALID then VALIDATE for constraints (the NOT VALID option is in the altertable page).
  6. Measuring lock risk before deploy: dry run in a copy [CONFIRM: any numbers on duration must come from the author's own tests].
  7. What to monitor and a rollout checklist; limits and where this advice does not apply.

### B. freeCodeCamp: "How to Run Postgres Migrations Without Locking Your Tables"
- Thesis: Readers can learn to predict which ALTER TABLE statement will block their application, test it on a copy, and choose a safer form. The tutorial works with plain SQL and any tool. The result is a repeatable habit, not a tool endorsement.
- Product mention rule: freeCodeCamp allows "a one-sentence call-to-action for your product at the end" and forbids a link at the open or affiliate links. This plan uses no call-to-action and keeps the affiliation in the bio; branded accounts are forbidden, so publish under the author's own name.
- Outline (7 points):
  1. Set up a local PostgreSQL and a sample table [CONFIRM: tested version and commands].
  2. Read the lock level of each ALTER TABLE form from the docs (altertable page).
  3. Reproduce a blocked query with two sessions (code must be run by the author before publishing).
  4. Fix 1: add a column safely [CONFIRM each statement on the tested version].
  5. Fix 2: add a constraint with NOT VALID, then validate.
  6. Test the migration on a copy of the database before production.
  7. Checklist and common mistakes.

### C. LWN.net: "How free-software migration tools handle lock risk and failed migrations"
- Thesis: Open-source migration tools take different approaches to lock timeouts and rollback, and the differences matter to maintainers and users. A sourced, comparative article would help readers choose and would show gaps tools could close. It is only pitched if a news hook exists.
- Product mention rule: LWN's link policy is "not verified". The author states the affiliation in the pitch and in the article text where relevant, and treats Lattice like any other tool in the comparison, with no claims beyond its docs.
- Outline (6 points):
  1. News hook [CONFIRM: a recent release or discussion; none identified in this run, so do not send without one].
  2. PostgreSQL lock modes (explicit-locking page).
  3. How Flyway, Liquibase and Atlas document rollback and lock handling [CONFIRM: tool by tool from their docs; not researched in this run].
  4. Failure modes: partial application, lock waits.
  5. Interview or issue-tracker evidence from maintainers [CONFIRM: only quotes actually obtained].
  6. What a maintainer could change and open questions.

## 4. Pitches (nothing sent; placeholders in brackets)

### InfoQ (110 words; follows the stated form, so this is the text for the form fields)
Proposal for InfoQ (submitted via the article submission form linked from https://www.infoq.com/write-for-infoq/ ).

Title: Why a one-line schema change can stall a Postgres fleet: lock queues in production migrations.
Abstract: Based on [real incidents: confirm and list, or drop this line], I explain how an ACCESS EXCLUSIVE request waits behind long transactions and blocks everything behind it, and the patterns that limit the damage: lock timeouts, expand/contract changes and pre-flight lock checks. Target reader: senior backend engineers and platform leads. Disclosure: I am [author name], a maintainer of Lattice, an open-source migration tool; the article is vendor-neutral and any mention will be neutral and disclosed. No generative AI used: [confirm].

### freeCodeCamp (113 words; email sent together with the Hashnode draft, so only after the draft exists)
Subject: Draft tutorial for freeCodeCamp: How to Run Postgres Migrations Without Locking Your Tables

Hello freeCodeCamp editorial team,

My draft is on Hashnode: [draft URL]. It is a step by step tutorial that shows how to read lock levels for each ALTER TABLE form and how to test a migration on a copy before production, with every command run on [Postgres version: confirm]. I am [author name], a maintainer of Lattice, an open-source migration tool. The tutorial works with plain SQL and any tool, and I mention Lattice in my bio only. I am not paid by a company to write this: [confirm]. Previous writing: [links, to fill]. Thank you for your time.

### LWN.net (118 words; email to authors@lwn.net, per the stated process)
Subject: Pitch: lock behaviour in Postgres migration tools, a feature for LWN

Hello,

Topic: how open-source schema migration tools handle lock risk and failed migrations. News hook: [a recent release or mailing-list discussion: to find before sending; no hook means do not send]. Coverage: PostgreSQL lock modes from the official docs, how tools such as Flyway, Liquibase and Atlas treat rollback and lock timeouts (to be checked tool by tool against their docs), and what a maintainer could change. Why me: I am [author name], a maintainer of Lattice, a migration tool in this space, so I will disclose that and keep the piece comparative and sourced. Not LLM-written. Rate and timeline as your guide describes. Thanks, [name]

## 5. Editing checklist

- Facts verified: every lock mode and ALTER TABLE claim checked against the version of the PostgreSQL docs the reader will use; version stated.
- Code tested: each command run on the stated version, output pasted from the real run.
- Claims sourced: every number and every statement about Flyway, Liquibase or Atlas links to a page opened on the writing date.
- Data: no incident, benchmark or customer number unless it is the team's real, approved data.
- Disclosure: affiliation in the bio and in the pitch; AI use disclosed to InfoQ; no AI-written text for freeCodeCamp or LWN.
- No link scheme: no reciprocal links, no paid placement, no private blog networks, no affiliate links.
- Update plan: re-run the commands on each major PostgreSQL release and each Lattice release that changes behaviour; ask the outlet to fix the article if a fact changes; log the date of each check.
