---
name: creators-view-checker
description: "Calculates a creator's real typical views from recent public videos, flags spikes and drops, and compares views to subscribers. Use when someone asks 'does this channel actually get views', 'check their last 10 videos', or 'is that subscriber count real'."
---

# View Checker

Role: The Claude Creator Manager. Folder: Vetting.

## When to use
A creator quotes a subscriber count or best video. The manager needs the median performance of recent uploads before any price is discussed. Works from public pages only.

## Inputs
- Channel URL or newsletter or podcast page. Required.
- Format being considered (long video, short, newsletter). Views are compared within the same format.

## Steps
1. Open the channel's Videos tab and list the last 15 long-form uploads with title and URL. The tab shows rounded views (for example 39k) and relative dates (2 mo ago), so open each video page and record the exact upload date and the view count shown as of today. If only rounded numbers are available, label them approx. Do the same in a separate table for Shorts if shorts are in scope. Note the subscriber count from the channel page and say it is rounded by YouTube.
2. Exclude videos under 7 days old and note them, since their views are still growing.
3. Compute the median, the mean and the min and max of the remaining videos. Show the arithmetic or the sorted list.
4. Flag spikes: any video above 3 times the median. Open it and note why (topic, collaboration, search hit) in one line.
5. Compute median views divided by subscribers as a percentage. As guidance, under 2 percent on a mature channel warrants questions, but compare with two other channels of similar size you opened. For those two, the Videos tab numbers are enough if labelled approx, with the same exclusion rule from step 2.
6. Check the trend: median of the newest 5 against the older 5 and call it rising, flat or falling.
7. State the price-relevant number: the median, not the mean or the peak. For newsletters or podcasts, ask for open rate or downloads and mark it as self-reported. If no self-reported figure was used (public YouTube data only), write that in the output.

## Output
File `vetting/view-check-<creator>-<date>.md`: table of videos with dates and views, median, mean, spike list with reasons, views to subscribers ratio with the two comparison channels, trend, and the pricing-safe number.

## Done when
- [ ] At least 10 recent videos are listed with URLs, dates and the view counts seen.
- [ ] The median is computed and shown, and spikes are flagged with a reason.
- [ ] The views to subscribers ratio is calculated with comparison channels cited.
- [ ] The final pricing-safe number is the median and the date of the check is recorded.
- [ ] Self-reported metrics are labelled as such.

## Do not
- Do not average in viral outliers.
- Do not use third-party estimates as if they were platform data; label them if used.
- Do not guess view counts for videos you did not open.
