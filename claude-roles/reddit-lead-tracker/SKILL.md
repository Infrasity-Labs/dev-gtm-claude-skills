---
name: reddit-lead-tracker
description: "Produces a lead tracking sheet and summary that ties Reddit activity to signups, trials and conversations using UTM links, self-reported source and consent. Use when someone says \"which leads came from Reddit\", \"set up lead tracking for Reddit\" or \"count the leads Reddit sent\"."
---

# Lead Tracker

Role: The Claude Reddit Marketer. Folder: Reporting.

## When to use
The team posts on Reddit and cannot say whether it produced users. The tracker connects each interaction to outcomes honestly, with a clear data trail, so the effort can be judged on real counts.

## Inputs
- The activity log with permalinks, dates and clicks (which has campaign tags, signups, activated, paying and self-reported columns). If missing, ask for the list of posts and replies.
- Signup and CRM export with source fields, or analytics numbers for the campaign tags. If missing, ask where signups are recorded; if nothing, the first output is a tracking setup.
- Product brief for the funnel stages (: visit, signup, activated, paying).

## Steps
1. Define the funnel stages from the brief and what counts at each: link click, docs visit, signup, activation (a first successful run), paying team. Write the definition of each in one line.
2. Set up the tracking convention: every link the team posts uses UTM parameters (for example `utm_source=reddit&utm_medium=community&utm_campaign=<subreddit>-<post-id>`), never shortened with a disguised URL. Check that the subreddit rules allow a tracked link by opening the rules page; if they do not, use the bare link and rely on other signals. If the rules cannot be opened, write "not verified" and use any removal notes in the log as evidence. After a removal for self-promotion, flag later tracked links in that subreddit as a risk.
3. Add a self-reported source field to the signup form ("How did you hear about us?") with Reddit as an option and a free-text field. Note that it is optional, and tell the user to check the wording against their privacy policy (you are not giving legal advice). Do not match individuals to their Reddit accounts unless they volunteer it.
4. Build the sheet: one row per post or reply with date, subreddit, URL, UTM campaign, clicks, signups, activated, paying, self-reported mentions, and notes. Fill it only from real data; leave blanks as "not tracked" and never as 0. Items without a link have no UTM data: mark them "not tracked".
5. Reconcile: compare UTM signups with self-reported Reddit signups and explain the gap only with hypotheses, labelled as such (optional field, people who search the name after reading a thread, late form launch), and name the data that would settle it (for example how many signups answered the field). Report both numbers and do not merge or estimate dark traffic.
6. Compute simple ratios only on actual counts: clicks to signups, signups to activated, signups per post type. Show the denominators, and flag when the sample is under 30.
7. Write the lead notes: which interactions produced real conversations (a DM or a reply from a team that wants a pilot), with consent for follow-up; log them in the CRM with the source "Reddit" and the thread URL. If the input shows no such conversation, write "none logged" and do not invent one.
8. Summarise: top posts by signups, the types that perform, and the questions the data cannot answer.

## Output
`reporting/lead-tracker-<date>.md` containing the funnel definitions, the UTM convention, the sheet table, reconciliation notes, ratios with denominators, and a summary with limits.

## Done when
- [ ] Funnel stages are defined and every sheet row has a campaign tag or "not tracked".
- [ ] UTM and self-reported figures are shown separately with the gap explained.
- [ ] Ratios show their denominators and flag small samples.
- [ ] Lead follow-up respects consent and the subreddit's rules on links.
- [ ] Missing data is marked, never estimated.

## Do not
- Invent attribution or fill gaps with guesses.
- Track or unmask individual Reddit users without their agreement.
- Use cloaked links or redirects that hide the destination.
- DM people who have not asked to be contacted.
