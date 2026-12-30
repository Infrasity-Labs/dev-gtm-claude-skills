# Example run: Email Pitches

A recorded run of `/creators-email-pitches` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the sponsorship emails for Postgres Weekly / Golang Weekly and for Radim Marek of boringSQL. Lattice 1.0 ships in six weeks. We have not set a budget, so use whatever rate card is public and otherwise ask.

## The result

# Email pitches, 2026-12-29

SAMPLE RUN. Lattice, Maya Okafor, the company address and the offer are FICTIONAL (product brief sample). The recipients are REAL stand-ins used only to show the skill. Nothing was sent. All facts about them come from pages we opened; URLs are listed with each pitch.

Today is 2026-12-29. Budget: not given by the user, so the Cooperpress pitch cites the published rate card and the Radim pitch says "rate card". Timeline: the brief says 1.0 ships in six weeks, read as about 2027-02-09 from today (assumption, to confirm with the user). Posting window wanted: the week of 2027-02-08. Sender: Maya Okafor, Head of Growth, Lattice (fictional), maya@lattice-sample.example (fictional).

## 1. Cooperpress (Postgres Weekly and Golang Weekly), one email

- Route: business email. https://cooperpress.com/specs/ says "Please send your material or any questions to kristina@cooperpress.com". The media kit https://cooperpress.com/mediakit (a PDF, opened) also lists team@cooperpress.com. I use kristina@ because the specs page names it for questions.
- Submission rules read (https://cooperpress.com/specs/ and https://cooperpress.com/advertise/): material must be received the Friday before publication; they keep a waiting list and take reservations each quarter in advance, "so reaching out early is a good idea"; changes need a week's notice; avoid exclamation marks, ALL CAPS and spam words such as "urgent" and "free". The pitch follows these: no exclamation marks, caps or those words, and it asks for a slot rather than sending material.
- Rate card (media kit, "valid until the end of March 2027", per issue, USD): Postgres Weekly Primary $1280, Classifieds $250; Golang Weekly Primary $1120, Sponsored $620, Classifieds $200. Postgres Weekly has no Sponsored unit.
- Reference items opened: Postgres Weekly issue 678, 2026-12-16, https://postgresweekly.com/issues/678 (top 10 non-Postgres-19 articles of 2026, including "UUIDv4 vs UUIDv7: What a Random Primary Key Costs" at #7); Golang Weekly issue 629, 2026-12-18, https://golangweekly.com/issues/629 (Top 10 Go Tools and Launches of 2026). Both issues say the next issue is on January 6 (Postgres Weekly) and January 8 (Golang Weekly), so the newsletters are on a break until then.
- Competing product check: Cooperpress sells ads, no competing product. Both issues carry sponsors (Tiger Data), so sponsorship is normal for them.
- Audience data line (step 6): not added. Cooperpress is a publisher, not an agency, and the media kit already states 18,522 Postgres Weekly and 39,488 Golang Weekly subscribers (November 2026).
- Why one email: both newsletters share one sales contact, so two emails to the same person would look like a mass send.

Subject lines (all under 50 characters, no caps, no fake Re:):
1. Sponsoring Postgres Weekly in February? (38)
2. Primary slot enquiry: migration tooling (39)
3. Paid sponsorship enquiry from Lattice (37)

Body (140 words):

> Hello Kristina,
> 
> I am Maya Okafor, Head of Growth at Lattice, writing with a paid sponsorship enquiry for Postgres Weekly and Golang Weekly. Lattice is an open source Go tool that tests Postgres and MySQL migrations in a shadow copy and reports lock risk before applying them.
> 
> Why you: issue 678 (16 December) ranked the year's most-clicked links, and practical operations pieces like UUIDv4 vs UUIDv7 made the top ten. Golang Weekly 629 (18 December) did the same for Go tools. Our buyers read both.
> 
> We propose one Primary slot in each, around our 1.0 release in early February 2027, linking to lattice-sample.example. Your Q1 media kit lists $1,280 and $1,120. Could you confirm those rates and your next open Primary slot in each?
> 
> Maya Okafor, Lattice Labs, 1 Example Street, London (fictional). Not for you? Just reply no thanks.

Link in one place only: lattice-sample.example (fictional). No one-page brief exists in the sample files, so none is linked. Requested usage rights: none beyond the newsletter placement.

## 2. Radim Marek (boringSQL)

- Route: email. https://boringsql.com/about/ says "drop me an email at radim@boringsql.com". No DM handle was found.
- Submission rules: none found. No sponsorship or advertising page was found on https://boringsql.com/about/, https://boringsql.com/newsletter/ (at most one email per month) or https://boringsql.com/posts/. Per the skill, the pitch uses only the published address.
- Reference opened: "What REPACK (CONCURRENTLY) costs while it runs", dated 2026-09-28, https://boringsql.com/posts/repack-concurrently-costs/. The pitch quotes two facts from it: writers were fully stopped for 7 s at the end in the 3,000 updates/s test, and with lock_timeout the run is discarded. Newest post, for freshness only: https://boringsql.com/posts/postgres-2027/ (2026-12-23).
- COMPETITOR FLAG: https://boringsql.com/products/dryrun/ shows he sells dryrun, an open source tool for "migration safety" checks (lock type, safety rating, safer rewrite). That overlaps with Lattice. Recommendation: the user decides before sending; a sponsorship may be refused or look odd. Not stated in the email body because it would add a second ask.
- Audience data line: not added, he is an individual creator, not an agency.

Subject lines:
1. Sponsoring your Postgres migration writing? (43)
2. Paid sponsorship enquiry, Lattice (33)
3. Lock risk and your REPACK post (30)

Body (133 words):

> Hello Radim,
> 
> I am Maya Okafor, Head of Growth at Lattice, writing with a paid sponsorship enquiry. Lattice is an open source Go tool that tests Postgres and MySQL migrations in a shadow copy and reports lock risk before applying them.
> 
> Your REPACK (CONCURRENTLY) post measured the part most guides skip: writers fully stopped for 7 seconds at the swap, and a lock_timeout throws the whole run away. Lock risk is exactly what our users care about.
> 
> We would sponsor a clearly labelled mention in your newsletter or a post on migration lock risk, with your editorial control. We would also like to reshare it on our channels. Could you send your rate card and next open slot?
> 
> Maya Okafor, Lattice Labs, 1 Example Street, London (fictional). Just reply no thanks if not.

Link in one place: none in the body; the signature name suffices for a first contact. Add lattice-sample.example (fictional) if the user wants.

## Send table (for the reply tracker)

| Creator | Route | Send date | Follow-up date | Reference URL | Rules URL |
|---|---|---|---|---|---|
| Cooperpress (Postgres Weekly + Golang Weekly) | email kristina@cooperpress.com | 2026-12-30 (Wed) | 2027-01-07 | https://postgresweekly.com/issues/678 , https://golangweekly.com/issues/629 | https://cooperpress.com/specs/ |
| Radim Marek | email radim@boringsql.com | 2026-12-30 (Wed) | 2027-01-07 | https://boringsql.com/posts/repack-concurrently-costs/ | https://boringsql.com/about/ |

Dates: sends are weekdays, 2026-12-30 is the working day between the holidays; both stand-ins have holiday gaps (Postgres Weekly back January 6, Golang Weekly January 8), so replies before that are unlikely. Follow-up is 5 working days after send, treating 2027-01-01 as a holiday (12-31, 01-04, 01-05, 01-06, 01-07). Hard-hold option: the user may prefer to send on 2027-01-04 to avoid the break; say so before sending.
