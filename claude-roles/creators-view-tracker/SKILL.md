---
name: creators-view-tracker
description: "Maintains a tracker that records views and engagement for every live creator placement at fixed ages (day 1, 7, 14, 30, 90) and compares them to the creator's median. Use when someone says 'track views on the sponsored videos', 'how is the video doing', or 'update the campaign dashboard'."
---

# View Tracker

Role: The Claude Creator Manager. Folder: Tracking.

## When to use
Videos, shorts or newsletters are live. The manager needs a repeatable log of public views and creator-shared metrics to judge performance fairly against baseline.

## Inputs
- List of live placements with URLs and publish dates. Required.
- Baseline median views per creator from the View Checker. If that output is missing, compute the median of the creator's last 10 to 15 public uploads of the same format (a YouTube channel's public feed at `https://www.youtube.com/feeds/videos.xml?channel_id=<id>` lists recent view counts) and say how many videos were used. If neither is possible, write 'baseline not available' and skip the ratio.
- Creator-shared metrics (impressions, average view duration, newsletter opens) as screenshots or text.

## Steps
1. Build the table: creator, format, URL, publish date, baseline median, and columns for views at day 1, 7, 14, 30 and 90.
2. Open each URL and record the public view count, likes and comment count with the date observed; write 'not observed' for anything the page does not show. Compute the age in days. Put the number in the nearest checkpoint column only when the age is within 2 days of it; otherwise log it as an off-checkpoint observation (count, date, age) and leave the columns empty.
3. Calculate the ratio to baseline at each checkpoint, as views divided by median. Below 0.7 is under-performing, 0.7 to 1.3 on par, above 1.3 above par, as guidance.
4. Add creator-supplied metrics in a separate labelled block, noting that they are self-reported.
5. Skim the top 20 comments for questions or objections and log themes with counts, such as install trouble, pricing, competitor comparisons.
6. Link the tracker to the signup credit file: note the clicks and signups from the tracking skills so the viewer can trace results.
7. Write a short narrative: who is above, on or below par and the likely reason, for example title search match or release timing. Set the next check date.

## Output
File `tracking/view-tracker-<date>.md`: tracker table, baseline ratios, creator-supplied metrics, comment themes, narrative, next check dates.

## Done when
- [ ] Each placement has a URL, publish date and baseline median, or the text 'baseline not available' with the reason.
- [ ] Observed counts include the observation date and age.
- [ ] Ratios to baseline are computed with the thresholds noted as guidance.
- [ ] Self-reported metrics are labelled.
- [ ] The next check date is set for every placement.

## Do not
- Do not backfill counts you did not observe.
- Do not compare shorts to long videos.
- Do not use bot services to boost views.
