---
name: launch-pitch-emails
description: "Writes personalised pitch emails to journalists and newsletter writers, each based on their recent work, with subject lines and follow-up. Use when the user says \"write the pitch emails\", \"email these journalists\" or \"draft outreach to newsletter writers\"."
---

# Pitch Emails

Role: The Claude Launch Lead. Folder: Press & Creators.

## When to use
A press list exists and the user needs the actual emails. Journalists get hundreds of mailings, so each pitch should be short, specific to their work and give them a reason to write it now. The skill writes one email per person, not a mail merge.

## Inputs
- The press list (see Press List) with evidence URLs. If missing, ask for at least five names and a link to a recent piece by each.
- The news, proof and assets: demo link, data, quote, availability for an interview. If no embargo plan exists, pitch for a launch-day publication.
- Spokesperson name, title and availability. If missing, use a bracketed placeholder such as `[Founder name]` and list it as an open item; never invent a person.
- Missing proof or assets (demo link, benchmark, quote): write `[to be supplied]` in the email, list it under open items, and do not claim a result you were not given.

## Steps
1. Re-open the most recent relevant piece from each target and read it. Note the angle they took, a specific detail and one thing the piece did not cover; check that last point by searching the page text for your product's key terms and say what you searched. If the link no longer works, mark the contact "not verified" and skip. If the public route is a form or a suggestion doc, not an email, write the short text to paste there instead of an email.
2. Define the hook for the pitch in one sentence: why this is news for their audience, not for you. Choose among a new capability with a demonstrable result, a data point you can share, an unusual open-source story or a counterpoint to something they wrote. If there is no real hook for a person, do not pitch them.
3. Write each email in 120 words or fewer: subject line under 60 characters with the hook in it, one opening sentence referring to their specific piece, the news in one sentence, the proof (demo, data, access) with a link, why it fits their audience, the offer (briefing, early access, an interview) and a one-line sign-off with the sender role.
4. Write three subject options per email in the tracker, and avoid "exclusive" unless one is actually offered, and avoid all caps, brackets of hype and fake "Re:" prefixes.
5. Write the follow-up of 50 words or fewer, to send once after 4 to 5 days with one new piece of value, then stop; the follow-up names the new value (a clip, a sample report, a date), and if that asset is not supplied, mark it `[to be supplied]`. Write a thank-you note for coverage and a gracious reply to a decline.
6. Add a fact sheet attachment list: product one-pager, logo, screenshots, link to the demo video, contact, and the quote the founder is approved to give.
7. Check each message against disclosure and honesty: no inflated claims, any customer named has agreed, any number is from the user.

## Output
One file `press-and-creators/pitch-emails-<date>.md` with: Hook per target, Emails (to, subject options, body), Follow-up, Decline and thank-you replies, Attachments list, Send plan with dates, counted from the launch date in the user's inputs (if inputs disagree, use the launch date from the date file and say so), plus Open items (missing names, assets, permissions).

## Done when
- [ ] Each email is 120 words or fewer and refers to a specific recent piece by the recipient.
- [ ] Every email states one hook that is news for the recipient audience.
- [ ] Three subject options exist per email and none uses unearned exclusivity.
- [ ] A single follow-up is drafted and the plan allows at most one.
- [ ] Every claim is traceable to the user inputs and any named customer is flagged for permission.

## Do not
- Do not send the same email to everyone with the name changed.
- Do not use false exclusivity or fake urgency.
- Do not invent a quote, number or customer.
- Do not email people who have asked not to be pitched.
