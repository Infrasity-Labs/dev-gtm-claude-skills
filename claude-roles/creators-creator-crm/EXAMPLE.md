# Example run: Creator CRM

A recorded run of `/creators-creator-crm` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have five creators in play and the info is in email and DMs. Set up one creator CRM we can import into a sheet.

## The result

# Creator CRM, as of 2026-12-28 (FICTIONAL sample data)

All creators, numbers and contacts come from the invented sample files. "not recorded" means the sample files do not say; nothing was guessed.

## 1. Schema (tables are keyed by handle)
- Contact: creator, handle, URLs, platform, niche, business contact and route, manager or agency, preferred channel, timezone, stage, owner, last touch.
- Deal: deal date, format, fee, usage rights, exclusivity end, deliverable status, payment status, contract location.
- Results: median views, deal views at 30 days, credited signups, cost per credited signup, quality of work (1 to 5) and reason.
- Relationship: how they like to work, topics they love, topics they refuse, next touch date. No birthdays or other personal data unless the creator published them.

## 2. Loaded table A: contact
| Handle | Platform | Niche | Business contact route | Manager or agency | Preferred channel | Timezone | Stage | Owner | Last touch |
|---|---|---|---|---|---|---|---|---|---|
| @pipelinepete | YouTube, 82,000 subs | Postgres and backend tutorials | email pete@pipelinepete.example | not recorded | email | not recorded | Interested, rate card requested | not recorded | 2026-12-06 (his reply) |
| @shipwithsana | YouTube, 240,000 subs | Platform engineering career and tooling | business form on channel | not recorded | form | not recorded | Contacted, no reply | not recorded | 2026-12-01 (form sent) |
| @gophercode | YouTube, 31,000 subs | Go projects and CLI tools | DMs open on X | not recorded | X DM | not recorded | Soft no, revisit in spring | not recorded | 2026-12-07 (his reply) |
| @dbweekly_dev | Newsletter, 18,000 subscribers | Database news for backend engineers | email ads@dbweekly.example | not recorded | email | not recorded | Slot offered, copy requested | not recorded | 2026-12-11 (his reply) |
| @bytesizedbackend | TikTok and Shorts, 410,000 | Quick backend tips, memes | manager email in bio (address not recorded) | a manager exists (name not recorded) | email to manager | not recorded | Auto-reply, out of office until 2026-12-15 | not recorded | 2026-12-08 (auto-reply) |

## 3. Loaded table B: deal
| Handle | Deal date | Format | Fee USD | Usage rights | Exclusivity end | Deliverable status | Payment status | Contract location |
|---|---|---|---|---|---|---|---|---|
| @pipelinepete | posted 2026-11-08 | dedicated video | 2,400 | not recorded | not recorded | delivered | not recorded | not recorded |
| @shipwithsana | none | none | none | n/a | n/a | n/a | n/a | n/a |
| @gophercode | posted 2026-11-20 | integration 60s | 600 | not recorded | not recorded | delivered | not recorded | not recorded |
| @dbweekly_dev | posted 2026-11-14 | newsletter slot | 900 (January slot also quoted at 900) | not recorded | not recorded | delivered; January slot copy requested by 2026-12-20, status not recorded | not recorded | not recorded |
| @bytesizedbackend | none | none | none | n/a | n/a | n/a | n/a | n/a |

## 4. Loaded table C: results (campaign 2026-11-01 to 2026-11-30)
| Handle | Median views | Deal views at 30 days | Credited signups (headline case) | Cost per credited signup USD | Quality of work 1-5 | Reason |
|---|---|---|---|---|---|---|
| @pipelinepete | 9,500 (sample last 10) | 13,500 | 38 UTM (6 more via code if counts are separate) | 63.16 | not recorded | not recorded |
| @shipwithsana | 15,500 (sample last 10) | none | none | n/a | n/a | n/a |
| @gophercode | 3,500 (sample last 10) | 4,100 | 4 | 150.00 | not recorded | not recorded |
| @dbweekly_dev | n/a (open rate 44 percent, self-reported) | 18,000 sent | 31 | 29.03 | not recorded | not recorded |
| @bytesizedbackend | 3,000 (sample last 10; one 250k outlier) | none | none | n/a | n/a | n/a |

## 5. Loaded table D: relationship
| Handle | Likes working this way | Topics loved | Topics refused | Past sponsors (public) | Next touch date | Notes |
|---|---|---|---|---|---|---|
| @pipelinepete | not recorded | not recorded | not recorded | a hosted database, a monitoring tool | 2026-12-30 (send our terms; he is waiting for rates) | Rate card requested |
| @shipwithsana | not recorded | not recorded | not recorded | cloud IDE, CI vendor, an AI coding tool | 2027-01-05 (second contact attempt through another route, form gave no confirmation) | 0 follow-ups sent |
| @gophercode | not recorded | not recorded | not recorded: stated, "Not sponsoring CLI tools this quarter" | none visible | 2027-03-20 (assumed meaning of 'spring') | Soft no |
| @dbweekly_dev | not recorded | not recorded | not recorded | two database vendors | 2026-12-29 (check whether January copy was sent after the 2026-12-20 request) | Slot, 900 USD |
| @bytesizedbackend | not recorded | not recorded | not recorded | energy drinks, a bootcamp | 2026-12-29 (out of office ended 2026-12-15) | Reach: 410,000 but median 3,000 |

## 6. Four saved views
1. Active deals: @dbweekly_dev (January slot, awaiting copy and confirmation); @pipelinepete (rate card requested, no signed deal).
2. Renewals due in 30 days (to 2027-01-27): @pipelinepete (reply 2026-12-06), @dbweekly_dev (January slot).
3. Parked creators with revisit dates: @gophercode 2027-03-20; @shipwithsana 2027-01-05 (no reply yet); @bytesizedbackend 2026-12-29 follow-up after the manager's absence.
4. Top five by results (cost per credited signup, only three have results): 1. @dbweekly_dev 29.03; 2. @pipelinepete 63.16; 3. @gophercode 150.00. @shipwithsana and @bytesizedbackend have no campaign results.

## 7. Data-gap tasks
- Fill owner, timezone and preferred working style for every creator (ask creators or the team).
- Record contract location, usage rights and exclusivity end for the three deals.
- Record payment status for each fee.
- Confirm whether @dbweekly_dev received January copy by 2026-12-20.
- Record quality of work (1 to 5) with a factual reason for each delivered deal.
- Get the manager's name and a published business address for @bytesizedbackend.
- Confirm whether the code and UTM signup counts overlap for @pipelinepete.

## 8. Hygiene rules
Update the row within 48 hours of any contact. Review weekly on Monday. Flag any creator idle for over 60 days. Keep notes factual, as if the creator may ask to see what is stored. Store only business contact details the creator published for business; no private phone numbers or birthdays.
