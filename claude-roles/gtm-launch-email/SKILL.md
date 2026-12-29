---
name: gtm-launch-email
description: "Writes the launch email set for a developer product release: an announcement to the list, a customer and design partner note, a teaser and two follow-ups, with subject line options and sending rules. Use when a founder says \"write the launch email\", \"announce 1.0 to our users\" or \"email our list about the release\"."
---

# Launch Email

Role: The Claude GTM Co-founder. Folder: Launch.

## When to use
A release is about to ship and the founder has a mailing list, signups and customers. They need messages that explain the change in plain words, make one clear ask and respect the list.

## Inputs
- Release notes and the headline feature (with the shadow run feature). If missing, ask for 3 bullets of what changed.
- The segments available: customers, active users, signed up but inactive, newsletter. If missing, assume two: customers and everyone else.
- The single call to action: try the new feature, upgrade, book a call. If missing, choose try the feature with a copy-paste command. Use only commands, links and steps present in the inputs; if the exact command is not given, write it as `<command: confirm with the team>` and say so.

## Steps
1. Define the one thing the email must make the reader do and the one sentence that explains the change as a benefit, in the words of the user.
2. Write the teaser (one week before) to design partners and customers: what is coming, what feedback is wanted, and an early access link; under 100 words.
3. Write the main announcement for the list: subject options (5, under 50 characters, plain), a preview text, an opening line about the problem, what changed in 3 short paragraphs, a real command or screenshot description, who it is for, a single button or link, and a postscript with a personal note from the founder.
4. Write a variant for customers that mentions upgrade steps, breaking changes and how to get help, and a variant for inactive signups that starts from the quickest way to a first successful run.
5. Write follow-up 1 (day 3) for non-openers with a new subject and one customer or proof point only if approved, and follow-up 2 (day 7) as a short note on what people built or asked, with the feedback ask.
6. Write the sending rules: send from a named person, plain text or minimal HTML, include the physical address and an unsubscribe link as required by law (check the sender tool and the rules of the recipient regions; record the URL of the rules page opened), warm the volume if the list has been quiet, and never email people who did not opt in.
7. Define success numbers to log: delivered, opens (note that privacy features distort them), clicks, replies, installs, signups, and what to do with replies.

## Output
Write `launch/launch-email-<date>.md` with the teaser, the main email, the two variants, two follow-ups, subject options, sending rules with sources and the measurement sheet.

## Done when
- [ ] The main email has 5 subject options each under 50 characters and one call to action.
- [ ] Variants exist for customers and for inactive signups.
- [ ] Two follow-ups with different angles are included.
- [ ] The email contains a real command, link or concrete step from the input.
- [ ] Sending rules cite an opened page for unsubscribe and sender requirements.

## Do not
- Use fake urgency, fake "re:" subjects or misleading headers.
- Email people who did not opt in or buy a list.
- Invent customer quotes or stats.
- Bury the call to action under feature lists.
