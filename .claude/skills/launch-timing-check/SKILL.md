---
name: launch-timing-check
description: "Checks when to post on Hacker News by reading recent front page and new page patterns and the guidelines, then recommends a posting window and a go or hold call. Use when the user says \"when should we post on HN\", \"is today a good day for Show HN\" or \"timing check\"."
---

# Timing Check

Role: The Claude Launch Lead. Folder: Hacker News.

## When to use
The Show HN is ready and the date is near. Timing on Hacker News is noisy, so the skill uses real, recent observations and says plainly where there is no evidence. It is run on the day before and again an hour before posting.

## Inputs
- The Show HN draft and the planned launch date and time zone. If only a week is known, evaluate each weekday in it as a candidate. If nothing is known, ask for the date.
- Other launch channels and their times, so they do not collide. If none, assume Product Hunt on the same day.
- The team availability for the next six hours after posting.

## Steps
1. Open the Hacker News front page, the new page and the Show page (news.ycombinator.com/show and /shownew). Record the URLs and the time you looked, in UTC and local time. Note how many Show HN items are on the front page now and what ranks.
2. Search the web for published analyses of Hacker News posting time and weekday, and open at least two. Record URLs, the date of each, the sample, and whether they agree. If they disagree or only show correlation, say that the evidence is weak and not causal.
3. Check the calendar for each candidate day: major tech events, big vendor announcements, holidays in the US and Europe, with URLs that you opened. Say "not verified" for any country or vendor you did not check. On the day itself, also check whether a major competitor or related tool is trending on the front page that morning; when the date is more than a week away, say that this can only be checked later.
4. Look at 10 recent Show HN posts for tools like yours and record post time, day and outcome if visible. Do not draw conclusions from fewer than 10, and say so.
5. Recommend a window with a reason and a risk, and a fallback time. Never recommend a timing trick that relies on asking others to vote or posting from several accounts.
6. Write the go or hold checklist: the install command works on a clean machine now, the demo link is up, the site handles load, the maker is free for six hours, the draft was checked against the rules, and no conflicting launch is set. Mark each item met, not met or not run, with evidence. When you cannot run an item, write "not run" and never mark it met.
7. Add a re-check line for one hour before posting: look at the front page again, and decide go or hold. If this run is more than a week before launch, say that the front page observation is a snapshot and not a forecast, and schedule the day-before and hour-before re-runs.

## Output
One file `hacker-news/timing-check-<date>.md` with: Observations (what was seen, when, URL), Evidence from analyses (URLs, dates, strength), Calendar conflicts, Recent comparable posts table, Recommendation with window, fallback and risks, Go or hold checklist, One-hour re-check.

## Done when
- [ ] Observations of the front page, new and Show pages are timestamped and have URLs.
- [ ] At least two outside analyses were opened, or the lack of them is stated, and evidence strength is labelled.
- [ ] A comparable-posts table has at least 10 rows or says fewer were found.
- [ ] The recommendation has a window, a fallback and a reason.
- [ ] The go or hold checklist has at least six items.

## Do not
- Do not claim a best hour without cited evidence.
- Do not suggest vote swaps, multiple accounts or reposting to game ranking.
- Do not skip the observation timestamp.
- Do not present a small sample as a trend.
