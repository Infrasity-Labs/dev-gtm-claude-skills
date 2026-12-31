# Example run: Newsletter Ads

A recorded run of `/creators-newsletter-ads` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We want to buy a newsletter ad to announce Lattice 1.0 in about six weeks. Our budget for this slot is 1,300 USD. Look at the newsletter, tell me which slot to buy, what it costs per thousand opens, write me two versions of the copy and give me the booking and tracking checklist.

## The result

# Newsletter ad plan: Postgres Weekly (stand-in for fictional @dbweekly_dev), 2026-12-29

Stand-in notice: Postgres Weekly (Cooperpress) is a real newsletter used only as a stand-in for the fictional @dbweekly_dev. It was read, not contacted. No slot was requested or bought. Lattice is a FICTIONAL product (sample data), so the landing page and link below do not exist.

## 1. Issue review (four latest issues opened)

| Issue | Date | URL | Primary sponsor item | Classifieds |
|---|---|---|---|---|
| 678 | 2026-12-16 | https://postgresweekly.com/issues/678 | Tiger Data, "Together with" strip at top, then one block with headline link plus 2 sentence body and "Tiger Data (creators of TimescaleDB) sponsor" tag | 2 (Corabase, Foxit) |
| 677 | 2026-12-09 | https://postgresweekly.com/issues/677 | Tiger Data, same format, headline "Enterprise-Grade Postgres. Scale Further. Operate Reliably" | 2 (Corabase, Foxit) |
| 676 | 2026-12-02 | https://postgresweekly.com/issues/676 | Tiger Data, headline "Your Partitioning Is Just a Cron Job With Extra Steps" | 2 (an exobench.ai query check, Foxit) |
| 675 | 2026-11-25 | https://postgresweekly.com/issues/675 | Tiger Data, headline "Stop Scanning Rows You Don't Need" | 1 (Rebase) |

Observed patterns (all from the pages above):
- Primary slot: sits right under the editor's intro and first item, is introduced by "Together with <logo>" at the top, has a linked image, a linked headline written like an editorial item, 2 to 3 sentences of body, and a trailing line "<Company> sponsor". It is labelled. Tiger Data held it in all four issues, so it is likely a repeat or multi-issue buyer (inference from four issues only; not verified beyond that).
- Classifieds: a section headed "Classifieds", items separated by rules, one emoji at the start, one link, a single sentence or two. Both direct-brand copy ("gives your Postgres a backend and an admin panel") and curiosity copy ("Postgres 19 makes NOT IN 10,000x faster, or 2,000x slower... Check your query") appear. Links carry the sponsor's own utm parameters (utm_source=postgresweekly seen on Corabase, Rebase and exobench links).
- Tone: plain, technical, specific numbers, no hype adjectives, first-person editor voice ("I say 'official' because...") in editorial items only. Sponsor items use the same sentence style as editorial items but are marked.
- All adverts are labelled by position and tag, so labelling passes for this newsletter.

## 2. Metrics request and what the media kit gave
Source: Cooperpress media kit Q1 2027 (https://cooperpress.com/files/cooperpress-media-kit-q1-2027.pdf). These are publisher-reported, not independently checked. Ask for email platform screenshots.
- Postgres Weekly: 18,522 subscribers (as of Nov 2026), 45 percent net open rate (Oct 2026), 60 percent opened at least one of the last five issues (all self-reported).
- Rate card, per issue, valid to end of March 2027: Primary 1,280 USD; Classifieds 250 USD; Sponsored links not offered for Postgres Weekly.
- Primary unit: linked headline up to 60 characters, image up to 266x200 px, summary 100 to 250 characters, company name, masthead logo. Classified: up to 140 characters, one link, optional emoji at start. Specs page: cooperpress.com/specs (not opened).
- Material deadline: the Friday before publication. Cancellations: the kit says "at least one week's notice" on pages 7 and 8 and "five days notice" on page 18. These conflict; ask which applies. Unconfirmed bookings may be released after five days of silence.
- Reports: post-quarter sponsorship report with tracking statistics, on request earlier.
- NOT in the kit: click rate per slot, audience job mix for Postgres Weekly alone (the kit gives a mix for all titles: 50 percent developers, 26 percent engineers/architects, etc.), a recent slot result. Marked "not provided". To request: per-slot click rate for the last 8 issues, unique clicks vs total clicks, and one anonymised recent sponsor result.
- Contacts listed in the kit: kristina@cooperpress.com (sales), olly@cooperpress.com (reports), team@cooperpress.com. Not contacted.

## 3. Cost calculation (estimates)
Opens per issue = 18,522 x 45 percent = about 8,335 (self-reported inputs).

| Slot | Price (self-reported rate card) | Cost per 1,000 opens |
|---|---|---|
| Primary | 1,280 USD | 153.57 USD |
| Classified | 250 USD | 29.99 USD |

Expected clicks. The kit gives no click rate, so these are ASSUMED click rates of opens (labelled assumption, not data):

| Assumed click rate of opens | Clicks | Primary cost per click | Classified cost per click |
|---|---|---|---|
| 1 percent | 83 | 15.36 USD | 3.00 USD |
| 2 percent | 167 | 7.68 USD | 1.50 USD |
| 3 percent | 250 | 5.12 USD | 1.00 USD |

A classified likely gets a lower click rate than the primary item; use the assumption range only to size the ask, then replace it with the publisher's real numbers. Sample comparison: the fictional dbweekly_dev slot in `campaign-results.md` made 260 clicks on 18,000 sent for 900 USD, about 3.46 USD per click (sample data, not a forecast).

## 4. Slot recommendation
Primary, on Wednesday 2027-02-10. Reason: this is a launch announcement (Lattice 1.0 with the new shadow run, about 2027-02-09), the budget of 1,300 USD covers the 1,280 USD primary, and only the primary has room for a 100 to 250 character explanation of a new feature. Material is due Friday 2027-02-05. Fallback if the Feb 10 slot is taken: Feb 17, or a 250 USD classified on Feb 10 and Feb 17 (500 USD) as a cheaper test; the media kit says it keeps a waiting list and takes reservations in advance, so request now. Issue 678 says the newsletter returns on 2027-01-06 after the holiday break, so a Feb 10 Wednesday issue is consistent with its weekly cadence (the weekday was computed, the exact Feb dates are not confirmed by the publisher).

## 5. Copy (primary unit: headline up to 60 characters and 8 words; summary 100 to 250 characters; one link)

Variant A, angle "lock risk" (tests whether fear of production locks drives clicks):
- Headline (42 characters, 7 words): See Your Migration's Lock Risk Before Prod
- Summary (196 characters): Lattice 1.0 runs your Postgres migration in a shadow copy first, then reports lock risk and estimated duration. If checks fail on apply, it rolls back automatically. Open source, single Go binary.
- Tag line: Lattice sponsor

Variant B, angle "shadow run feature" (tests whether the new-release feature name drives clicks):
- Headline (45 characters, 7 words): Rehearse Postgres Migrations in a Shadow Copy
- Summary (185 characters): New in Lattice 1.0: shadow run. Plan a schema change, rehearse it on a copy of your data, and apply with automatic rollback only if checks pass. Apache-2.0 CLI for PostgreSQL and MySQL.
- Tag line: Lattice sponsor

Facts used (all from the fictional Lattice brief): shadow copy, lock risk, estimated duration, automatic rollback, Go single binary, Apache-2.0, PostgreSQL and MySQL. If A/B is not possible within one issue, run A on Feb 10 and B on a second issue and compare, noting the audience differs week to week. No claims about competitors are made.

## 6. Booking checklist
- Written confirmation of: date (Wed 2027-02-10), unit type (primary), price (1,280 USD), copy deadline (Fri 2027-02-05), sponsor tag wording ("sponsor"), cancellation window (resolve one week vs five days), and make-good if the send slips (re-run next issue at no charge, to be agreed in writing).
- Publisher's preview proof before send (the kit promises a visual confirmation).
- No control over the subject line is claimed or needed; ask that the subject is the editor's normal subject and not altered for the sponsor. No deceptive subject text.
- Invoice terms and what happens if the editor rejects the copy.

## 7. Tracking plan
- Unique link per slot and variant: https://lattice-sample.example/pgweekly?utm_source=postgresweekly&utm_medium=newsletter&utm_campaign=lattice-1-0&utm_content=primary-A-2027-02-10 (the domain is FICTIONAL; use the real landing page in a real campaign).
- A dedicated landing page section for Postgres Weekly readers (no promo code needed for newsletter, but keep UTM).
- Ask Cooperpress for opens and clicks after 3 days (2027-02-13) and 14 days (2027-02-24), plus the quarter-end sponsorship report.
- Our side: signups and activation by utm_content in the analytics tool at day 3, 14 and 30; Lattice product analytics are "not run" here.
- Reply plan: if readers reply to the publisher or email the team, answer within one working day, state that Lattice is the sponsor, and log the questions.
