---
name: gtm-newsletter
description: "Sets up and writes a founder newsletter for a developer product: positioning, format, a first issue and a four-issue backlog, using real content from the product and the ecosystem. Use when a founder says \"start a newsletter\", \"write this month's update\" or \"what should go in our dev newsletter\"."
---

# Newsletter

Role: The Claude GTM Co-founder. Folder: Content.

## When to use
The founder has signups and customers but no owned channel to reach them. A short regular newsletter keeps the product in mind, drives usage and gives a place for launches, if it offers value beyond announcements.

## Inputs
- Audience description and list size. If missing, assume users and signups who opted in. Product signups are not newsletter subscribers unless opt-in is stated; flag that as an open question. If the postal address is missing, leave a visible placeholder and never invent one.
- Source material: release notes, blog, user questions, community threads. If missing, ask for the last month's changes.
- Sending tool and cadence preference. If missing, recommend monthly and say why.

## Steps
1. Define the promise in one sentence: who it is for, what they get each issue, and how long it takes to read (under 5 minutes).
2. Choose a fixed format of 4 blocks: a feature or tip with a command, one thing we learned from a customer or an incident, one curated link from the ecosystem with a line of opinion (open each page and cite), and one ask or a ship note. Add a reply prompt so readers answer.
3. Write the first issue in full at 400 to 700 words with a plain subject line (five options) and preview text; the founder signs it personally.
4. Create a backlog of 4 more issues with a subject, a main block and the source for each.
5. Write the welcome email for new subscribers: what to expect, the one best resource and a question to answer.
6. Define list hygiene and rules: only opted-in recipients, a visible unsubscribe, a physical address if required (open and cite the relevant rules page for the regions in question; if a page is blocked, write "not verified", cite only pages you opened and name the region left unchecked), and prune inactive subscribers after 6 months.
7. Define the metrics: subscribers, replies, clicks to docs, signups attributed to links, unsubscribe rate; set the review at issue 4 and say what would change the format.
8. Write the growth tactics that stay honest: an invitation in the docs and product, a link in the footer, a post in your community, never buying lists.

## Output
Write `content/newsletter-<date>.md` with the promise, format, issue 1, the 4 issue backlog, welcome email, hygiene rules with the URL of the sources, metrics and growth tactics.

## Done when
- [ ] The promise and a fixed 4 block format are written.
- [ ] Issue 1 is 400 to 700 words with 5 subject options and a reply prompt.
- [ ] The backlog has 4 issues each with a source.
- [ ] Curated links were opened and cited with URLs.
- [ ] Hygiene rules include opt-in, unsubscribe and address requirements with a source.

## Do not
- Email people who did not opt in.
- Fill issues with press-release text.
- Invent subscriber numbers or customer stories.
- Curate links without opening them.
