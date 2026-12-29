---
name: github-newsletter-pitch
description: "Researches developer newsletters and drafts personalised pitch emails for a repo or release, following each submission policy. Use for \"pitch newsletters\", \"get featured in a dev newsletter\" or \"submit to TLDR, Changelog or similar\"."
---

# Newsletter Pitch

Role: The Claude GitHub Marketer. Folder: Distribution.

## When to use
Newsletters reach many developers, and some have open submission routes. Pitches work when they fit the audience and are brief and honest. The skill finds the right ones and writes a pitch for each.

## Inputs
- Repo URL and what is newsworthy.
- Sender name, role and affiliation. Ask; always disclose. Tests use a labelled placeholder.
- Target audience (backend, platform, Go, data).
- Release stage and date, since some newsletters only take pre-release or only stable projects.

## Steps
1. Search for newsletters aimed at the audience and open each site. Record URL, frequency, and the submission or contact policy exactly as the site states it. If no public policy is found, write "no public policy found" and do not pitch it.
2. Open one or two recent issues of each and note the format (links, blurbs, reviews), length, and what kinds of repos appear. Note sponsored slots so you can tell them from editorial.
3. Shortlist 6 and mark each Open submission, Pitch email, Paid only, or No pitch route (for example pure curators of another site). Never present paid placement as organic.
4. Check eligibility rules in the policy (for example pre-1.0 only, no tutorials, no commercial products, self-service signup) and decide what to pitch. For open source tools with a paid cloud, pitch only the open source part where the policy bans commercial products.
5. Write the newsworthiness statement: what is new, what it replaces, and a proof you actually have (demo link, benchmark, design partner count from the brief).
6. Draft a different pitch for each Open submission or Pitch email newsletter, under 120 words: why it fits this newsletter, one sentence on what it is, the link, one proof, affiliation disclosure, offer to answer questions. Follow the form fields if it is a form (if the form is behind a login, say the fields were not seen). Count words. For Paid only and No pitch route entries write "no pitch drafted" and why.
7. Build a calendar from the release date and any stated lead time (write "lead time not stated" otherwise) with one polite follow-up after 7 days, and a tracker table (newsletter, route, date sent, follow-up, outcome). Nothing is sent by this skill.

## Output
Write `distribution/newsletter-pitch-<date>.md`: Newsletter table with policy and URL, Newsworthiness, Pitch per newsletter, Calendar, Tracker, Sources.

## Done when
- [ ] Each shortlisted newsletter has a policy and a URL.
- [ ] Each drafted pitch is under 120 words (counted) and discloses affiliation.
- [ ] Paid-only options are labelled as paid.
- [ ] A calendar and a tracker exist.
- [ ] Each pitch respects the eligibility rules found in that newsletter's policy.

## Do not
- Do not mass-send the same pitch.
- Do not fabricate subscriber numbers; quote only figures shown on a page you opened, with its URL.
- Do not email editors at personal addresses found outside the stated policy.
- Do not pitch a newsletter whose policy you could not find.
