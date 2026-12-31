# Example run: Launch Email

A recorded run of `/gtm-launch-email` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the launch email set for Lattice 1.0. We have a newsletter, a list of signups and six paying teams. Launch is Tuesday 2027-02-09.

## The result

# Launch email set: Lattice 1.0 (FICTIONAL product, draft date 2026-12-29)

All names, numbers and links are from the fictional sample files. Send dates: teaser 2027-02-02, announcement 2027-02-09 (Tuesday), follow-ups 2027-02-12 and 2027-02-16.

## 1. The one thing

Reader action: try shadow run on one of their own migrations. Benefit in the user's words: "I can see how long a migration will lock my tables before I run it on production."

The command is not in the source material. Wherever the exact command belongs below, it appears as `<command: confirm with the team>`; the founder fills it from the docs. The steps from the brief are: install, init, write a migration, run.

## 2. Teaser (2027-02-02, to design partners and customers; 78 words)

Subject: Early access: shadow run in Lattice 1.0

Hi [first name],

Next Tuesday we ship Lattice 1.0. The headline is shadow run: Lattice runs your migration in a shadow copy first and shows lock risk and estimated duration before it applies anything.

You are getting it early because you use Lattice. Would you try it on one real migration this week and tell me what the report got wrong or missed? Early access: https://github.com/lattice-sample/lattice (FICTIONAL link).

Reply to this email, it comes to me.

[Founder name]

## 3. Main announcement (2027-02-09, to the full list)

Subject options (each under 50 characters, counts in brackets):
1. Run a migration in a shadow copy first (38)
2. Lattice 1.0: see lock risk before you apply (43)
3. Your next migration, tested on a copy (37)
4. Shadow run is live in Lattice 1.0 (33)
5. Try a shadow run on your own schema (35)

Preview text: See the lock risk and the estimated duration before the migration touches your database.

Body:

Have you ever put off a database migration because you could not tell how long it would lock a table?

Lattice 1.0 adds shadow run. Before it applies a migration, Lattice runs it in a shadow copy of your database.

It then shows you the lock risk and an estimated duration. The estimate comes from the copy, so treat it as a guide, not a guarantee.

If you apply the migration and a check fails, Lattice rolls it back automatically.

Try it on one migration:
1. Install Lattice (single Go binary): `<command: confirm with the team>`
2. Run `lattice init` in your project and write or open a migration.
3. Run the shadow run and read the report: `<command: confirm with the team>`

Who it is for: backend engineers and platform leads working with PostgreSQL or MySQL. SQLite support is in beta. Oracle is not supported.

[Button] Try shadow run: https://github.com/lattice-sample/lattice (FICTIONAL link)

[Founder name]
Founder, Lattice

P.S. I read every reply. If shadow run missed something you would have wanted to see, tell me. That is the most useful thing you can send us this week.

[Footer: sender postal address, unsubscribe link, "you are receiving this because you signed up for Lattice"]

## 4. Variants

### 4a. Customers (6 paying teams, 2027-02-09)

Subject: Upgrading to Lattice 1.0: what you need to know (47)

Hi [first name],

Lattice 1.0 is out today. You are a paying team, so here is the practical part first.

Upgrade: replace the binary with 1.0 and run your next migration as usual. Breaking changes: [CONFIRM WITH ENGINEERING; none are listed in the source material, do not claim "none" until checked]. Shadow run is new and optional.

Try it on one migration and tell me what you find: `<command: confirm with the team>`.

Help: reply to this email and it reaches me; you do not need to open a ticket. Your Lattice Cloud audit log and approvals work as before [confirm].

Handle two accounts by hand instead of a template: Northwind Freight (a security note is pending, per the sample) and Kite Mobility (usage has dropped). Write each a personal message.

### 4b. Signed up but not activated (7 of 15 in the lead export, 2027-02-09)

Subject: A first migration in a few minutes (32)

Hi [first name],

You signed up for Lattice but have not run a migration yet. Fair enough: the first run has been slower than it should be.

Here is the shortest route: install, run `lattice init`, and point shadow run at a throwaway database before you touch anything real. That way nothing you care about is at risk. Command: `<command: confirm with the team>`.

If you get stuck, reply with the error. I will answer. (Claim to add only once true: the first run now takes N minutes. Today the sample says 25 minutes, so do not promise less until the quickstart is retested.)

[Founder name]

## 5. Follow-ups

### Follow-up 1 (2027-02-12, day 3, to people who did not open)

Subject: The one-line version of Lattice 1.0 (31)

Hi [first name], short version: Lattice now tests your migration on a copy before it applies it, and tells you the lock risk. If that sounds useful, here is the link: https://github.com/lattice-sample/lattice (FICTIONAL). No customer quotes are used here because none have been approved yet; add one only with written permission.

### Follow-up 2 (2027-02-16, day 7, to everyone who has not unsubscribed)

Subject: What people asked about shadow run this week (42)

Hi [first name], a short note on what came back this week: [FILL IN real questions and real replies from the week; do not invent any]. The question I would still like answered by more of you: which migration do you avoid running in production? Hit reply and tell me.

## 6. Sending rules (source opened)

Source: FTC CAN-SPAM compliance guide, https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business (opened 2026-12-29; page last modified 2025-07-22 per its metadata). From it:
- Do not use false or misleading header information; From, To and Reply-To must be accurate.
- Do not use deceptive subject lines; they must reflect the content.
- Identify the message as an ad, where it is one.
- Include a valid physical postal address.
- Include a clear way to opt out, and honour opt-outs within 10 business days; the opt-out must work for at least 30 days after sending.
Not verified: GDPR and UK rules for recipients in Europe, because the lead export has no country data. Before sending, check the countries on the list and read the relevant rules page, or limit the send to people whose region you know.
Our own rules: send from a named person ("[Founder name]") with plain text or minimal HTML; use the email tool's built-in unsubscribe and address footer (sender tool not named in the input, so check yours supports both); only email people who opted in, never a purchased list; if the list has been quiet, send the announcement to the most engaged third first; never use "Re:" in a subject; no fake urgency.

## 7. Measurement sheet

| Metric | Source | Note |
|---|---|---|
| Delivered | email tool | |
| Opens | email tool | Distorted by mail privacy features; use as a rough signal only |
| Clicks | email tool | Use link tags only if the tool allows without altering the target link |
| Replies | inbox | Reply to every one within a day; log themes |
| Installs | GitHub and docs analytics | |
| Signups, activated | product database | Activated = ran a real migration |

Replies: tag each as bug, question, feature request, praise, unsubscribe. Bugs become issues the same day; questions feed the FAQ.
