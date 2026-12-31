---
name: launch-hour-by-hour
description: "Produces the launch day run sheet for Product Hunt: a timed plan from the night before through the next morning with owners, posts, checks and escalation. Use when the user says \"plan launch day\", \"run of show for Product Hunt\" or \"what do we do at each hour\"."
---

# Hour-by-Hour

Role: The Claude Launch Lead. Folder: Product Hunt.

## When to use
The listing is scheduled and the team wants no improvisation on the day. A run sheet gives every person a time, a task and a message ready to paste. It covers one day, a single time zone, and is printed or pinned in the team chat.

## Inputs
- Launch date, time zone and team with availability. If the team time zone or roles are missing, ask once; if you cannot, state an assumed zone and assumed roles at the top, label them "assumed", and keep every row's owner a role. If the launch date is only approximate, pick a weekday and say it is a placeholder. If the launch time is not set, read the Product Hunt page about when a day begins and cite it.
- Assets: listing, maker comment, social posts, community messages. If some do not exist, list them as blockers.
- Channels in the plan beyond Product Hunt (Show HN, social, email).

## Steps
1. Open the Product Hunt Help Center article "Set your goals and pick your launch date" (help.producthunt.com) and, for how ranking works, "What to do during and after your launch". Record the URLs, the start and end of the launch day in Pacific Time, and the same instants in the team time zone and UTC, with the daylight saving offset that applies on that date.
2. Define the three phases: before (launch minus 24 to launch), the early window (first 4 hours), the middle and the close (the remainder of the day and the next morning).
3. Write the run sheet as a table with one row per time slot, 30 to 60 minutes each in the early window and 2 hours later: time local and UTC, action, owner, asset or message to use, and the check (the thing to see to confirm done).
4. Include fixed items: go-live check of the listing and links, maker comment posted, email to the list, personal messages to supporters (see Ask Messages), social posts, community posts only in places allowing them, reply sweeps every 30 minutes, signup and server checks every hour, rest and meal slots so the maker does not burn out.
5. Define an escalation table: what to do if the site is slow, a bug is reported, a hostile thread emerges, a vote or ranking oddity appears, or an owner is unreachable, each with a decision maker and a time limit.
6. Plan a metrics snapshot at hours 2, 6, 12 and 24: visits by UTM, signups, comments, GitHub stars; where to record them and who.
7. End with a wrap-up: thank-you posts, issues triage, and a hand-off to the Launch Report.

## Output
One file `product-hunt/hour-by-hour-<date>.md` with: Day start rule with URL, Phase summary, Run sheet table, Escalation table, Metrics snapshot plan, Wrap-up list, Blocking assets list.

## Done when
- [ ] The run sheet covers at least 24 hours with local time and UTC.
- [ ] Every row has an owner and a check.
- [ ] The escalation table covers at least five failure situations with a decision maker.
- [ ] Metrics snapshots at four checkpoints are defined with a recording place.
- [ ] The day start rule is cited from an opened page or marked not verified.

## Do not
- Do not ask supporters to vote in ways the rules forbid.
- Do not schedule one person for 24 hours with no break.
- Do not leave rows without an owner.
- Do not copy the day start from memory.
