---
name: launch-banner-copy
description: "Writes site banner, announcement bar, README badge, email footer and in-app message copy for the launch, with placement and timing. Use when the user says \"banner copy for the launch\", \"announcement bar text\" or \"what should the site say on launch day\"."
---

# Banner Copy

Role: The Claude Launch Lead. Folder: Website.

## When to use
The launch needs small, high-visibility messages in many places on the owned properties. They are short, have a single link each and change over the week: pre-launch, launch day and after. The skill writes them with character budgets and a removal date.

## Inputs
- The news and the launch page URL (see Launch Page). If the URL is missing, use a labelled placeholder path and flag it as a blocker.
- The places that exist: site banner, docs banner, README, GitHub repo description and social preview, CLI update notice, email footer, Discord topic. If unknown, assume all and mark ones to confirm.
- Launch window dates and time zone.

## Steps
1. List every owned surface the audience sees: website top bar, docs banner, README top, repo About text, CLI output on version check, newsletter footer, signature lines, Discord topic and pinned message, support auto reply. Mark which can be edited by the team and who owns each.
2. Set a character budget per surface from its real limit (the GitHub About description limit, the email width) by reading the relevant help page or checking the field; record the URL and the limit. If no limit is published on a page you opened, set a working budget and label it "working budget, not verified".
3. Write copy in three phases per surface: teaser (a week before, with a date and a reason to come back), live (launch day with the link to the page and one action), follow-up (the week after, with the outcome or what to try next). Each is under its budget and contains one link with UTM such as `utm_source=banner&utm_campaign=launch`.
4. Write two variants of the live copy for A/B testing a headline in the banner, and say how to measure it with the click rate from the analytics tool; do not claim a winner before the data.
5. Write the CLI notice with care: one line, can be silenced, no tracking without consent, and conforming to the project telemetry policy. If no policy is supplied, state the rule you assume (for example "the notice makes no network call of its own") and flag it for the owner to confirm. Write the README block with a badge and a one-line install.
6. Write the removal schedule: a date and owner to take each banner down or replace it, so the site is not stale, and a checklist for dismissal behavior and mobile display.
7. Run the accessibility check: contrast, link text that makes sense alone, no auto-moving carousel, a dismiss control that works from the keyboard.

## Output
One file `website/banner-copy-<date>.md` with: Surfaces table (surface, owner, limit with source, editable), Copy by phase (teaser, live, follow-up) with UTM links, A/B variants, CLI and README text, Removal schedule, Accessibility checklist.

## Done when
- [ ] Every surface has an owner and a character budget, with its source or "to be checked".
- [ ] Each surface has teaser, live and follow-up copy within budget and one UTM link.
- [ ] Two live variants and a measurement method are given.
- [ ] A removal schedule with dates and owners exists.
- [ ] The CLI notice is silenceable and consistent with a stated telemetry rule.

## Do not
- Do not write banners that cannot be dismissed on mobile.
- Do not add tracking to the CLI without consent.
- Do not invent countdowns or user counts.
- Do not leave stale banners with no removal date.
