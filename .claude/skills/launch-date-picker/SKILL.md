---
name: launch-date-picker
description: "Recommends a launch date and a backup date by checking holidays, competing launches, conferences, release cycles and the team calendar. Use when the user asks \"when should we launch\", \"is this a good week\" or \"pick a launch day\"."
---

# Date Picker

Role: The Claude Launch Lead. Folder: Launch Plan.

## When to use
The team can ship in a rough window and needs a defensible day. A bad date (a big vendor conference, a public holiday, a week with the founder travelling) costs more reach than any copy fix gains. The output is a ranked shortlist with reasons.

## Inputs
- Earliest and latest feasible dates, and the date assets will be frozen. Ask one question if missing: "What is the earliest day the product and docs will be stable?"
- Team availability: travel, vacations, time zones, who can be online 16 hours on launch day. If missing, assume the whole team is available and say so.
- Target channels (Product Hunt, Show HN, press). If missing, assume Product Hunt plus Show HN plus social.
- Known embargo or customer commitments, if any.

## Steps
1. Build a candidate list: every Tuesday, Wednesday and Thursday in the feasible window. These mid-week days are the default for developer launches, but treat that as a hypothesis and check it in step 5.
2. Open web pages for the weeks around each candidate and record the URL of each: major developer conferences and vendor events (for example KubeCon, AWS re:Invent, Google I/O, Apple WWDC, GitHub Universe, Microsoft Build, depending on your audience; read the organizer page, not a news recap), public holidays in the US, UK and India, and the Hacker News front page for the days before. If a page is blocked (Product Hunt web pages often return 403 to automated readers), use its Help Center instead, or write "not verified" for that item.
3. Search for competitor and adjacent-product launches or major release announcements in the window (competitor blogs, changelogs, their X accounts, Product Hunt upcoming pages). Record URLs and mark each conflict as direct (same category) or noise.
4. Check the team calendar given by the user for travel, vacations and release freezes, and check that the launch is not on the same day as a payroll, quarter-end or on-call rotation change the user mentioned.
5. Look for evidence on timing, such as published analyses of Hacker News or Product Hunt traffic by weekday, and the platform's own scheduling guidance (for Product Hunt, its Help Center launch guide: when a launch day starts, how far ahead you can schedule). Cite only pages you opened and state when the evidence is weak, anecdotal or says weekday does not matter.
6. Score each remaining candidate on four items from 0 to 2: audience availability, competing noise, team readiness, evidence for the weekday. Total the scores and rank. On ties, prefer a date that is not the first or last day of the week, so a failure can be fixed before the weekend, then prefer the earlier date.
7. Pick a first choice and a backup at least one week later. State which time zone the launch day starts in (convert it to UTC and the team's zone), and write the trigger that makes you switch as an observable condition tied to the freeze date (for example "release candidate fails the clean-machine quickstart at the freeze date").

## Output
One file `launch-plan/date-picker-<date>.md` with: Recommendation (primary and backup date), a scoring table of at least five candidates with the four scores, a Conflicts list with a URL per item, Assumptions, and the switch-to-backup trigger.

## Done when
- [ ] A primary date and a backup date are named with the weekday.
- [ ] At least five candidate dates are scored with the four criteria visible.
- [ ] Every conflict or holiday claim has a URL that was opened during the run, or is labelled "not verified".
- [ ] The switch-to-backup trigger is written as an observable condition.

## Do not
- Do not assert event dates from memory; verify on the organizer page.
- Do not claim a weekday is statistically best without a cited source.
- Do not ignore time zones: say which zone the launch day starts in.
- Do not pick a date inside the asset freeze window.
