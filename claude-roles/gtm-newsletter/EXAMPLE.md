# Example run: Newsletter

A recorded run of `/gtm-newsletter` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have 310 signups and six paying teams but no way to reach people except one-off emails. Set up a monthly developer newsletter, write issue 1 and plan the next four. I do not want it to be a press release. Check the email rules so we do not get in trouble.

## The result

# Lattice newsletter plan (2026-12-29)

Lattice is a FICTIONAL product (from `product-brief.md`). Customer details are FICTIONAL sample data. Outside links were opened during this run.

## 1. Promise

"Lock Notes" is a monthly email for backend engineers and platform leads who run PostgreSQL or MySQL migrations. Each issue gives one tested command or tip, one lesson from a real incident, one link from the ecosystem with an opinion, and one ask or ship note from Lattice. It takes under 5 minutes to read. Cadence: monthly, because a 3 person team can keep that going and the sample shows only 310 signups a month, so a weekly list would run out of real material.

## 2. Fixed format (4 blocks every issue)

1. The command: one feature or tip with a command that was run.
2. What we learned: one thing from a customer or incident (anonymised unless approved).
3. One good link: one page from the ecosystem, opened, with one line of opinion.
4. One ask or ship note, then a reply prompt ("hit reply and tell us X; I read every answer").

## 3. Issue 1 (full)

Subject options (plain, no tricks):
1. The one setting that keeps a fast migration from taking your app down
2. Lock Notes 1: why ALTER TABLE waits, and what to do about it
3. A forgotten transaction, a one line migration, a blocked table
4. How to make your Postgres migrations give up politely
5. Lock Notes 1: lock_timeout, an 11 minute lock, and one question

Preview text: A command you can run today, a lesson from a bad night, and one question for you.

---
Hi, this is Maya, founder of Lattice. Lock Notes is a short monthly email about running database migrations without waking anyone up. If it is not useful, the unsubscribe link is at the bottom and I will not take it personally.

**1. The command**

A migration that takes a few milliseconds can still block your app, if an old transaction is holding the table. Your ALTER TABLE waits for it, and every new query waits behind your ALTER TABLE. The fix is to make the migration give up quickly and try again:

```
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -c "SET lock_timeout = '200ms'; ALTER TABLE orders ADD COLUMN note text;"
```

If you see "canceling statement due to lock timeout", nothing was changed. Wait a few seconds and run it again. We ran this on PostgreSQL 14.19 on a laptop with an open transaction on a 100,000 row table: it failed fast six times and applied on the seventh try, and plain queries on the table stayed between 50 and 105 ms. One machine, one run. Your numbers will differ. Pick a wait well below your own request timeout.

**2. What we learned**

A platform lead at a logistics company (sample, not named: we do not have approval) told us about an index build that held a lock for eleven minutes and degraded checkout. The reviewer had read the SQL and could not see the risk. The lesson we took: a lock problem is invisible in a diff. You only see it when the migration is run against something that looks like production. That is the reason we built shadow runs.

**3. One good link**

Coroot's SRE Lab wrote up an outage they caused on purpose: an idle report transaction plus a quick ALTER TABLE took their test app down for 50 seconds. https://coroot.com/sre-lab/postgres-alter-table-lock. My opinion: their table is the useful part. In their lab a 2 second lock_timeout still cost about 13 down seconds, and a 200 ms one cost none. Their app timed out after 2 seconds, so your right number depends on your app, not on theirs. It is a long read (they say 24 minutes), so start with the tables.

**4. One ask**

Lattice 1.0 is about six weeks away, with a new "shadow run" feature that runs your migration on a copy and shows lock risk. Users have told us the quickstart takes about 25 minutes to a first successful run (sample number), which is too slow. If you have tried it, what was the slowest step?

Reply to this email and tell me. I read every answer.

Maya
Lattice, [postal address to be added by the founder before sending]
Unsubscribe: [link provided by the sending tool]
---
Word count of the issue body (from "Hi" to "Maya"): about 440 words.

## 4. Backlog (4 more issues)

| # | Subject | Main block | Source |
|---|---|---|---|
| 2 | Building indexes without blocking writes | Command: `CREATE INDEX CONCURRENTLY` must run outside a transaction block, with a `PGOPTIONS` way to still set lock_timeout. Link: Atlas lock guide. | Local run on PostgreSQL 14.19 (index built, valid; refusal inside a transaction string observed); https://atlasgo.io/guides/postgres/table-locks (opened) |
| 3 | What PostgreSQL 19 changes for table maintenance | Link and opinion on the REPACK CONCURRENTLY item in the release notes; tip: how it relates to migration lock windows (state what was not tested). | https://www.postgresql.org/docs/current/release-19.html (opened; release date 2026-11-19 on the page) |
| 4 | Our quickstart took 25 minutes. Here is the teardown | Ship note: timed teardown of the docs quickstart, with the steps that cost the most time. Needs real timing from a fresh run before sending. | `product-brief.md` (25 minute sample claim); a fresh run to be done by the founder |
| 5 | Lattice 1.0 and shadow run | Ship note: what shadow run does, what it cannot do (the fictional customer said they cannot share production data, so say plainly that it runs on a copy of the schema), pricing is unchanged (open source core, Cloud 40 USD per seat per month per the brief). | `product-brief.md`; pilot feedback to collect through replies to issue 1 |

## 5. Welcome email

Subject: Welcome to Lock Notes

Hi, I am Maya, founder of Lattice. You signed up for Lock Notes, a monthly email about safe database migrations. You will get one email a month, about 5 minutes to read, with a command, a lesson, a link and one question. The best thing to read first is our short guide to keeping a migration from blocking your app (link to the docs page, to be created). One question: what is the scariest migration you ran this year? Reply and tell me; I read every answer. You can unsubscribe at any time with the link below.

## 6. List hygiene and rules

- Opt-in: only send Lock Notes to people who chose it (a separate checkbox at product signup, not pre-ticked, or a form on the docs site). The 310 monthly signups in the sample are product signups and are not automatically newsletter subscribers; it is not stated whether they agreed to email, so treat that as unknown until the sign-up form is checked. The ICO guidance page for UK rules could not be opened (HTTP 403, Cloudflare), so the UK PECR rules are not verified from the primary page. A secondary page I did open (https://gdprlocal.com/gdpr-newsletter-compliance/) says UK consent means active opt-in with no pre-ticked boxes, with a soft opt-in exception for existing customers. Treat that as a pointer, and have a lawyer check the regions you send to.
- US rules (primary source opened): FTC CAN-SPAM guide, https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business (opened). It says: accurate From, To and Reply-To; non-deceptive subject lines; identify the message as an ad; include a valid physical postal address (street address, registered PO box or private mailbox registered with a commercial mail receiving agency); a clear opt-out; honor opt-outs within 10 business days; the opt-out must work for at least 30 days after sending; penalties up to 53,088 USD per violating email. It also says the law makes no exception for business to business email.
- Address: the founder has not given one. Add the postal address before the first send. I did not invent one.
- Unsubscribe: visible link in every email, one click, honored on the day the sending tool processes it and never later than 10 business days.
- Prune: remove subscribers who have not opened or clicked in 6 months, after one "still want this?" email.
- Never buy or scrape lists. Never add customers, signups or sales contacts to the list without their opt-in.

## 7. Metrics and review

Track per issue: subscribers, replies, clicks to docs, signups attributed to tagged links, unsubscribe rate. Review once issue 4 has been sent. Change the format if: replies are zero for three issues in a row (make the ask more specific), or unsubscribes spike after a ship-note-heavy issue (cut block 4 to one line). No benchmark numbers are claimed here because none were verified.

## 8. Honest growth tactics

An invitation in the docs footer and in the product after first successful run; a link in the founder's email signature; a post in our own community channel; the welcome email's link to the best resource; a sign-up checkbox that is off by default. Do not buy lists. Do not add people from the sales lead export.
