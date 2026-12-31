---
name: launch-signup-spike
description: "Analyzes the launch signup spike: where it came from, how long it lasted, how many activated and what decayed, and flags suspicious traffic. Use when the user says \"why did signups spike\", \"break down the launch signups\" or \"did the spike stick\"."
---

# Signup Spike

Role: The Claude Launch Lead. Folder: Recap.

## When to use
Signups jumped during launch and the team wants to know which channel produced real users, what shape the decay took and whether the spike is bot or one-off noise. It zooms in on the curve and quality, where the launch report summarises the week.

## Inputs
- Daily or hourly signup data by source and activation data. If hourly data is missing, work at daily level and say so.
- Signup records with domain or company if available, for quality checks. If missing, skip that check.
- Launch event times: when each channel went live, in a stated time zone. If only dates are in the data, ask once; if still missing, list the date, write "time and time zone not provided", and use quoted durations from notes only as reported.

## Steps
1. Load the data and mark the event timeline: when each channel went live. Plot the daily or hourly counts as a text table with a bar column of hashes, or generate a chart file if a plotting tool is available, and note the peak and the time to peak.
2. Compute the baseline from the pre-launch days and measure the spike: peak day multiple over baseline, total extra signups, and the decay: the first day the count is within 25 percent either side of the baseline average (0.75x to 1.25x), if it is.
3. Attribute extra signups to sources using UTM and referrer data. Where sources are missing or overlapping, say what share is "unattributed" and do not force it into a channel.
4. Compare activation rate per source against the baseline rate. Rank sources by activated users per 100 signups and by total activated users; a large channel with a poor rate is flagged. For each rate compute a 95 percent Wilson interval in code and state when the intervals overlap the baseline rate or the sample is under 30 signups.
5. Run the quality and anomaly checks: duplicate emails, disposable email domains, a burst from one IP range or country, signups with no page views before. Only use data the team already has and respect privacy; list the anomalies and the number of records affected, never names. If only aggregate rows exist, run the aggregate checks (duplicate date and source rows, activated above signups, signups above visits, rate outliers) and list the record-level checks as "not run, no records provided".
6. Check for after-effects: second week trend if present, a newsletter mention or creator post that caused a secondary bump with its URL, and any support or infrastructure impact during the peak.
7. Write the interpretation with three possible explanations for the shape and the evidence for each, and what additional data would distinguish them.

## Output
One file `recap/signup-spike-<date>.md` with: Timeline of events, Spike table and decay, Attribution table with unattributed share, Activation by source, Anomaly checks, After-effects, Interpretations and data needed.

## Done when
- [ ] The timeline lists each channel go-live with its time zone, or states that time and time zone were not provided.
- [ ] Peak multiple, extra signups and the decay measure are computed with arithmetic shown.
- [ ] Attribution shows the unattributed share explicitly.
- [ ] Activation per source is compared with the baseline and small sample caveats are stated.
- [ ] Anomaly checks report counts without personal data.

## Do not
- Do not force unattributed signups into a channel.
- Do not publish personal data from signup records.
- Do not call traffic fake without evidence.
- Do not rank sources on tiny samples without a caveat.
