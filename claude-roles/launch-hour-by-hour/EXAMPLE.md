# Example run: Hour-by-Hour

A recorded run of `/launch-hour-by-hour` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Plan our Product Hunt launch day hour by hour. Three of us, so nobody can be online for 24 hours straight. Include what we do if something breaks.

## The result

# Hour-by-hour run sheet: Lattice 1.0 on Product Hunt (FICTIONAL product, sample run 2026-12-29)

Based on sample data. Lattice does not exist; nothing here was scheduled. Assumptions, all labelled: launch date Tuesday 2027-02-16 is a placeholder (brief says about mid February); team time zone CET (UTC+1 in February) and roles Founder (F), Engineer (E), Growth (G) are assumed because the brief gives none. Show HN is on a different day and not in this sheet.

## Day start rule (with URLs)

- Launch goes live at 12:01 AM Pacific Time on the scheduled date and runs for that full day until midnight Pacific. Source opened: https://help.producthunt.com/en/articles/17734355-3-set-your-goals-and-pick-your-launch-date ("Every launch goes live at 12:01 AM Pacific Time on its scheduled date and runs for that full day, until midnight Pacific"; "Plan your team's shifts around that window"). Same rule on https://help.producthunt.com/en/articles/17734646-8-launch-faq-and-myths and https://help.producthunt.com/en/articles/17834537-4-build-your-product-page.
- Conversion for 2027-02-16 (US Pacific is on standard time, UTC-8, in February; US daylight saving starts in March; CET is UTC+1): start 00:01 PT = 08:01 UTC = 09:01 CET Tue 2027-02-16. End 23:59 PT = 07:59 UTC = 08:59 CET Wed 2027-02-17. This offset arithmetic is a calendar rule I applied, not text from the Product Hunt page; re-check it if the date moves into March.
- Ranking and visibility, from https://help.producthunt.com/en/articles/17734397-6-what-to-do-during-and-after-your-launch: position moves through the day on upvotes, comments, time since launch and other signals; the exact formula is not shared; the launch day dashboard shows position, points and comments; be present and "split the day with your team so someone is always online, including overnight". Rules: https://help.producthunt.com/en/articles/17734384-5-how-to-promote-your-launch-and-what-to-avoid (never ask for upvotes; no copy-paste mass messages; communities where you have never posted are not the place to drop a link).

## Phase summary

1. Before: Mon 2027-02-15 09:00 CET to launch (Tue 09:01 CET). Freeze, product check, website, drafts, metrics sheet, dry run, personal heads-up to supporters, sleep.
2. Early window: Tue 09:01 to 13:00 CET. Go-live, comment, email, supporters, social, Discord; sweeps every 30 minutes.
3. Middle and close: Tue 13:00 CET to Wed 09:01 CET (end of launch day 08:59 CET), then Wednesday morning wrap-up. Shifts below.

Shift plan (assumed team, nobody works more than 12 hours in one stretch, with breaks inside it; each person gets 6 or more hours of sleep and a meal break): F 08:00 to 14:30, rest, 17:00 to 23:00, sleep, 06:30 to 09:00. E 08:00 to 12:00, off and on call for P1 only until 22:00, overnight 22:00 to 03:30, sleep. G 08:00 to 19:30 with the 13:00 meal break and an extra break at 16:30 (F covers), sleep, 03:30 to 06:30.

## Run sheet (Mon 2027-02-15 09:00 CET to Wed 2027-02-17 09:01 CET, 48 hours; launch day itself 24 hours)

| Local (CET, assumed) | UTC | Action | Owner | Asset or message | Check |
|---|---|---|---|---|---|
| Mon 09:00 | Mon 08:00 | Freeze check: listing is scheduled (not draft) for Tue 2027-02-16 in the editor, all 3 makers added with personal accounts, Before-you-launch checklist all green, links tested. | F | listing-copy output | Editor shows scheduled date; checklist shows 'ready'; each maker confirms their account is a co-maker. |
| Mon 10:00 | Mon 09:00 | Product check on a clean machine: install, first run, signup, docs links; GitHub release 1.0 tagged. | E | quickstart, release notes | A fresh install reaches a first successful run; status of site and signup green. |
| Mon 11:00 | Mon 10:00 | Website ready: Product Hunt banner or badge, landing section with one call to action, UTM links. | G | landing page, badge (planned) | Page live; a test click with utm_source=producthunt shows in analytics. |
| Mon 13:00 | Mon 12:00 | Write and save all launch posts as drafts: list email, X thread, LinkedIn post, Discord post, in-app banner. Each asks people to try it and give feedback, never to upvote. | G | email, social posts (BLOCKER: not written) | Five drafts exist; F has read each one. |
| Mon 15:00 | Mon 14:00 | Create the metrics sheet `launch-metrics` with tab ph-snapshots and a UTM report. | G | metrics sheet | Sheet opens for all 3; a dummy row saves. |
| Mon 16:00 | Mon 15:00 | 30 minute dry run of this sheet: each owner reads their first three rows; confirm phone numbers and the escalation table. | F | this run sheet | Each owner states their first rows; phones on the sheet are tested. |
| Mon 17:00 | Mon 16:00 | Personal heads-up to supporters from personal accounts, asking them to try it and say what is unclear: Dana (X), Marcus (email), Ayesha (LinkedIn), Priya (Gophers Slack only if the channel allows launch notes, else a direct message), Tomasz (one email). No vote asks. | F | supporter messages (BLOCKER: not written) | Tracker shows each sent once, by name; nothing sent twice. |
| Mon 21:30 | Mon 20:30 | Everyone offline: sleep. Alarms for 08:00 Tue; only E keeps the pager on for P1 outages. | F | none | F confirms in team chat that alarms are set (one line each). |
| Tue 08:00 | Tue 07:00 | Team online, dashboards open: PH launch day dashboard, analytics, GitHub, status page, inbox. | F | dashboards | Three people reply 'ready' in team chat. |
| Tue 09:01 | Tue 08:01 | GO-LIVE (12:01 AM PT). Open the public listing and click every link. | E | listing, UTM links | Listing is public; website, repo and docs links return 200; the UTM click shows in analytics. |
| Tue 09:10 | Tue 08:10 | Check the maker comment is posted and pinned at the top; if not visible by 09:15, post it manually and email hello@producthunt.com if the listing itself is not visible. | F | maker-comment output | Comment visible first in the thread, under a personal account. |
| Tue 09:15 | Tue 08:15 | Send the launch email to the list. | G | email draft | Send log shows delivered; link carries utm_source=producthunt. |
| Tue 09:30 | Tue 08:30 | Send personal messages to supporters who agreed to look (feedback ask, no votes). | F | supporter messages | Tracker updated; any reply gets an answer within 30 minutes. |
| Tue 09:45 | Tue 08:45 | Post the X thread and LinkedIn post from the founder's personal accounts. | G | social drafts | Both posts live; links work; no vote ask in the text. |
| Tue 09:55 | Tue 08:55 | Post in the Lattice Discord (our own community) with the launch link and a feedback prompt. | G | Discord draft | Post live in the announcements channel. |
| Tue 10:00 | Tue 09:00 | Reply sweep at 10:00 and 10:30; signup and server check at 10:00. | F | reply skeletons | Zero comments older than 30 minutes without a reply; signup flow completes once end to end. |
| Tue 11:01 | Tue 10:01 | Metrics snapshot 1 (hour 2). Reply sweeps at 11:00 and 11:30. | G | launch-metrics sheet | Snapshot row filled with all fields from the Metrics plan. |
| Tue 11:30 | Tue 10:30 | E break; G covers technical replies. Sweep. | E | none | E back at 12:00; open bug list handed to G. |
| Tue 12:30 | Tue 11:30 | F meal break 30 minutes; E on call only for P1; G does sweeps at 12:30 and 13:00. | F | none | F back at 13:00; no unanswered comment above 30 minutes. |
| Tue 13:00 | Tue 12:00 | Reply sweeps at 13:00 and 13:30; signup and server check at 13:00 and 14:00; G meal 13:00 to 13:30 swapped with F. | F | reply skeletons | Same check as 10:00. |
| Tue 14:30 | Tue 13:30 | Handoff F to G: open threads, open bugs, who needs a follow-up. F rests until 17:00. | F | team chat note | Handoff note posted; G confirms. |
| Tue 15:01 | Tue 14:01 | Metrics snapshot 2 (hour 6). G leads sweeps at 15:00, 15:30, 16:00, 16:30; US morning audience wakes up. | G | launch-metrics sheet | Snapshot row filled; unanswered comments zero at each sweep. |
| Tue 15:30 | Tue 14:30 | Second social post: a behind-the-scenes note about shadow run (no vote ask, no ranking claim). | G | social draft (BLOCKER: not written) | Post live with UTM link. |
| Tue 17:00 | Tue 16:00 | F returns; sweeps at 17:00 to 19:30 every 30 minutes; signup check hourly. | F | reply skeletons | Same check as 10:00. |
| Tue 19:30 | Tue 18:30 | Handoff G to F; G sleeps until 03:00. | G | team chat note | Handoff note posted. |
| Tue 20:00 | Tue 19:00 | Community follow-up: short thank-you in the Discord with one real learning from the comments so far. | F | Discord draft | Post live; replies answered. |
| Tue 21:01 | Tue 20:01 | Metrics snapshot 3 (hour 12). | F | launch-metrics sheet | Snapshot row filled. |
| Tue 22:00 | Tue 21:00 | E starts overnight duty; F hands over at 23:00 and sleeps until 06:00. | E | handoff note | E confirms in chat; F offline from 23:00. |
| Tue 23:00 | Tue 22:00 | Overnight sweeps every 30 minutes until 03:30; signup and server check every hour on the hour. | E | reply skeletons | No comment older than 30 minutes; checks logged each hour. |
| Wed 03:30 | Wed 02:30 | Handoff E to G; E sleeps. G does sweeps until 06:30. | G | team chat note | Handoff note posted; open bugs have owners. |
| Wed 06:30 | Wed 05:30 | F returns; sweeps every 30 minutes until the launch day ends at 08:59 CET (23:59 PT). | F | reply skeletons | Same check as 10:00. |
| Wed 09:01 | Wed 08:01 | Metrics snapshot 4 (hour 24). Launch day has ended; stop live updates, keep replying to comments. | G | launch-metrics sheet | Final row filled; screenshot of the final position and comment count saved. |

## Escalation table

| Situation | First action | Decision maker | Time limit |
|---|---|---|---|
| Site or signup is slow or down | E checks hosting and status; if cause not found, replace the signup call to action with the GitHub install link and post a short honest note in the thread | E decides the fix, F decides to swap the call to action | E within 15 minutes; swap at 30 minutes |
| Bug reported in a comment | Confirm or ask for steps, open a GitHub issue, link it, give a time for the next update | E owns triage; F decides to pause social posts if the bug blocks a first run | Reply within 30 minutes; pause decision within 60 minutes |
| Hostile or unfair thread | One calm factual reply that concedes true points, no arguing; report spam via the three dots menu | F | Reply within 30 minutes; no second reply unless there is a new fact |
| Vote or ranking oddity (sudden drop, points not matching upvotes) | Do not comment publicly or accuse anyone; note time and screenshot; email hello@producthunt.com as the Help Center says | F | Email within 60 minutes |
| Listing not visible at go-live | Check scheduled state; email hello@producthunt.com | F | By 09:15 CET |
| An owner is unreachable (asleep, ill, offline) | Call, then message; the other two redistribute rows; if F is unreachable G decides | F, then G | Call after 15 minutes without reply; reassign after 30 |

## Metrics snapshot plan

Record in the sheet `launch-metrics`, tab ph-snapshots, by G (F for the hour 12 checkpoint). Checkpoints counted from go-live: hour 2 (Tue 11:01 CET), hour 6 (15:01), hour 12 (21:01), hour 24 (Wed 09:01). Fields per row: timestamp UTC, Product Hunt position and points as shown on the launch day dashboard, number of comments, visits with utm_source=producthunt, signups, activated users, GitHub stars, docs visits, notes (bugs, mentions). The brief's baseline is not used as a target here; set a goal (for example a number of signups from Product Hunt) before the launch, as the date article suggests.

## Wrap-up list (Wed 2027-02-17)

- 09:30 CET: thank-you posts to supporters and the Discord; thank commenters by name.
- Triage every issue opened during launch; assign owners and dates; reply in the thread when fixed.
- Follow up with people who showed interest, per the during and after launch article.
- Save the final snapshot, comment export and screenshots; hand off to the Launch Report skill.
- Note what to change next time while it is fresh.

## Blocking assets list

- Launch email, X thread, LinkedIn post, Discord post, second social post: not written.
- Supporter messages (feedback ask, no vote ask): not written.
- Gallery images, logo, video: planned in the listing copy, not made.
- Landing page section and Product Hunt badge: not built.
- Real founder names, time zone and phone numbers: not in the brief (assumed above).
- Fixed launch date: placeholder.
