---
name: gtm-outbound-drafts
description: "Drafts a short, personalised outbound sequence (first email, two follow-ups and a LinkedIn or community note) per target account for a developer product, each grounded in a public signal. Use when a founder says \"write cold emails\", \"help me book calls\" or \"draft outreach to these companies\"."
---

# Outbound Drafts

Role: The Claude GTM Co-founder. Folder: Founder Sales.

## When to use
The founder has a target account list and no SDR. They need honest, specific, short messages they can send themselves in a week and a way to learn from replies.

## Inputs
- Target accounts with a public signal and a contact role (for example gtm-account-list output). If missing, ask for 5 accounts and one reason each.
- Offer: the one-liner and the call to action (a 20 minute call, a shadow run on their repo, a pilot). If missing, use the product brief and assume a 20 minute call.
- Founder identity details: name, role, the public repo. If missing, write "the founder" and say so.
- Compliance context: the recipient region. If unknown, assume messages are business related, individually written, identify the sender and include an opt out line.

## Steps
1. For each account re-open the signal URL and confirm the observation is still true. If not, drop it. Record URLs. If the signal post is older than 18 months, cite only the article and its date, never the company's current state, and flag the account as weak. If you cannot confirm a contact's name or role from a page you opened, write "not verified" and address the role.
2. Write email 1 in 90 words or fewer (count it including the opt out line, excluding subject and signature): one line of specific observation, one line of problem you think they have (phrased as a question or hypothesis, not a fact), one line of what the product does in the category plain words, a single low-friction ask. State who you are and that you build the product.
3. Write follow-up 1 (day 3 to 4) that adds one new piece of value, such as a relevant guide, a short result or a question, and follow-up 2 (day 8 to 10) that is a short break-up note offering to stop.
4. Write a LinkedIn or community variant of 50 words or fewer for accounts where the person is active publicly, using the channel norms, and disclosing affiliation. If you cannot see public activity without a login, skip the variant and say so.
5. Write 3 subject line options per account, plain and lower case, under 6 words, no tricks like fake replies.
6. Add the opt out line, and a sending guide: send 20 to 30 per day from the founder's own domain address, check bounce rates, stop the sequence when someone replies.
7. Add a reply handling guide with 5 likely replies (not now, who are you, send info, wrong person, we use X) and a draft answer each. For "we use X" make no claim about X that you did not read on a page you opened.
8. Define the metrics to track: sent, replies, positive replies, booked, and what change to make if positive reply rate is under about 5 percent.

## Output
Write `founder-sales/outbound-drafts-<date>.md` with, per account, the email sequence and variants with subject options, then the sending guide, reply handling table and metrics sheet.

## Done when
- [ ] Every message cites a signal confirmed during the run (URL listed).
- [ ] Email 1 is 90 words or fewer and contains one ask and a sender identification.
- [ ] Each account has 3 touches plus subject line options.
- [ ] The reply handling table covers at least 5 replies.
- [ ] Opt out wording and a stop on reply rule are included.

## Do not
- Fake familiarity, fake replies or false urgency.
- Invent mutual connections, metrics or customers.
- Guess email addresses or buy scraped lists.
- Send identical text to every account with a name swap.
