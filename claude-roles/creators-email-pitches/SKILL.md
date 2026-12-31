---
name: creators-email-pitches
description: "Writes a creator email pitch with subject lines, a clear offer and a one-line ask, tailored to each creator's business contact route. Use when someone asks 'write the sponsorship email', 'pitch this YouTuber by email', or 'draft outreach for our shortlist'."
---

# Email Pitches

Role: The Claude Creator Manager. Folder: Outreach.

## When to use
Creators or their managers list a business email or form. The manager needs professional pitches that make it easy to answer yes, no or send rates.

## Inputs
- Shortlist with business contact route and a reference video each.
- Product brief, offer and approved budget range. If budget is missing, ask for it or write 'rates welcome'.
- Timeline: launch date and the posting window you would like.
- Sender name, title and email. Ask if missing.

## Steps
1. Read each creator's About page for submission rules, for example a form with required fields or a note about lead time. Follow those rules exactly and record the URL. If no rules are published, write 'submission rules: none found' and use only the address the creator or their network publishes. Note whether the creator sells a product that competes with yours.
2. Open one recent video, issue or article per creator (state its date) and write a one-sentence specific compliment that proves you watched it, such as what they explained and why it matters for your buyer.
3. Write three subject lines under 50 characters, with no all caps and no fake 'Re:'. If the creator or network publishes a rate card, cite its URL and price instead of guessing, and still ask for the next open slot. Examples of style: 'Sponsoring your Postgres migrations video series?'.
4. Write the body in this order: who we are and that this is a paid sponsorship enquiry, why this creator, what we propose (format, rough dates, usage rights asked), what they get (access to the product, flexibility on script, fair rate), and one question: 'Could you send your rate card and next open slot?'.
5. Keep it under 150 words. Put links in one place only: the product and a one-page brief link if one exists.
6. For agency or manager contacts, add a line asking for audience data (country split, average view duration) before pricing is confirmed.
7. Add the CAN-SPAM or local equivalent basics: real sender, real postal or company details in the signature, and an easy way to say no, such as 'just reply no thanks'. Choose send dates on weekdays that are not a known break for the creator, and say why. Output a tracking row per email for the reply tracker.

## Output
File `outreach/email-pitches-<date>.md`: per creator, three subject lines, the email body, the reference URL, rule notes, and a send table with columns creator, route, date, follow-up date.

## Done when
- [ ] Each email references a specific video or issue with a URL.
- [ ] The first lines make clear that it is a paid sponsorship enquiry from a named company.
- [ ] Emails are under 150 words and have one ask.
- [ ] Submission rules of each creator were read and followed, with the URL recorded.
- [ ] The send table includes follow-up dates.

## Do not
- Do not use fake urgency or invented stats.
- Do not attach large files or ask for unpaid work.
- Do not email addresses scraped from private sources.
