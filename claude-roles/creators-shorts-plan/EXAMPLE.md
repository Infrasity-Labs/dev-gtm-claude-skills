# Example run: Shorts Plan

A recorded run of `/creators-shorts-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We want to use a short-form creator for Lattice. Make me a sponsored shorts plan: three shorts over three weeks ahead of the Lattice 1.0 launch (about 2027-02-09), budget 1,800 USD for the three, platform YouTube Shorts first with TikTok and Reels reposts. Use the creator's real numbers, not their best video.

## The result

# Shorts plan: Fireship shorts (stand-in for fictional @bytesizedbackend), 2026-12-29

Stand-in notice: Fireship is a real YouTube channel used only as a stand-in for the fictional short-form creator @bytesizedbackend, because its shorts playlist exposes 15 shorts with public views. It was read, not contacted, and it does not sponsor Lattice. Lattice is a FICTIONAL product (sample data). The demo is "not run": the Lattice CLI does not exist.

## 1. Sources opened
- https://www.youtube.com/@Fireship/shorts : did not render without JavaScript (shell page only). No data taken from it.
- https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHsBjURrPoezykLs9EqgamOA : public RSS of the channel's shorts playlist. Returned exactly 15 shorts with views and publish dates. Newest short in the feed is dated 2024-09-21, so this is "the last 15 the feed shows", not necessarily the channel's current latest (feed freshness not verified; no newer short seen).
- https://www.youtube.com/shorts/aXcuz6fn8_w and https://www.youtube.com/shorts/oRBvLbdMKM0 : opened for description and transcript.
Count observed: 15 shorts (the skill asks for up to 20 and a minimum of 15; 15 is the most the feed exposes).

## 2. Median analysis (views as read from the feed on 2026-12-29)

| Date | Weekday | Views | Title |
|---|---|---|---|
| 2024-09-21 | Sat | 1,790,796 | 5 life-changing Linux tips |
| 2024-09-09 | Mon | 495,034 | This rubber duck can debug your code |
| 2024-08-14 | Wed | 1,577,338 | Big O explained with a deck of cards |
| 2024-08-02 | Fri | 1,431,278 | this is just sad... CrowdStrike attacks a clown website |
| 2024-02-25 | Sun | 1,791,961 | Let's play... Does your code suck? JavaScript Variables Edition |
| 2024-02-13 | Tue | 3,068,373 | how god programmed birds probably |
| 2024-01-24 | Wed | 1,971,831 | real HTML programmers debug in 3D |
| 2023-12-20 | Wed | 5,241,717 | the untold history of web development |
| 2023-09-05 | Tue | 1,561,591 | my browser, my paste |
| 2023-05-26 | Fri | 1,548,031 | Yo mama so FAT32... |
| 2023-05-09 | Tue | 1,527,127 | A Day in the Life of a Proompt Engineer |
| 2023-04-13 | Thu | 3,069,938 | Uh oh... AI-search engine for developers has emerged |
| 2023-04-06 | Thu | 613,539 | Meet SAM... Meta's latest AI model |
| 2023-03-10 | Fri | 655,462 | the PATH var of righteousness |
| 2023-02-10 | Fri | 2,601,033 | how big is a yottabyte? |

- n = 15. Median = 1,577,338 (8th of 15 sorted values). Mean = 1,929,670. Min 495,034, max 5,241,717.
- Share above 3x the median (4,732,014): 1 of 15 (6.7 percent), the single outlier "the untold history of web development" at 5,241,717 (3.3x). Three shorts sit below half the median (495,034; 613,539; 655,462), i.e. 20 percent.
- Rule for the plan: estimate every piece from the median, not the 5.2M outlier. For this stand-in, one short in five lands under half the median, so a first-short miss is normal and the stop rule below uses that.
- Posting habit: 12 of 15 went up Tuesday to Friday (Tue 3, Wed 3, Thu 2, Fri 4; Sat, Sun, Mon one each).
- Transfer to the fictional creator: the sample lists only 10 videos for @bytesizedbackend (40k, 2k, 3k, 1k, 250k, 4k, 2k, 3k, 2k, 5k). Median 3,000; above 3x median (9,000): 2 of 10 (40k and 250k). This is fewer than 15, so low confidence. Plan each piece at about 3,000 views, not 250,000. A sample ratio (@gophercode 60s integration: 70 clicks on 4,100 views, about 1.7 percent) gives roughly 50 clicks per short, so 3 shorts bring roughly 150 clicks and 1,800 USD is about 12 USD per click at that ratio; compare that with the sample newsletter slot (about 3.46 USD per click) and flag the price as high unless the creator's click rate is better. Sample-based estimate only.

## 3. The creator's own sponsored shorts
Opened two: aXcuz6fn8_w (5.2M views; description is one line plus hashtags, no sponsor label) and oRBvLbdMKM0 (495K, below half the median; description lists "My Editor Settings", no sponsor label). Result: no sponsored shorts identified in the two opened, so disclosure clarity and sponsored-vs-median could not be assessed. Ask the creator for any past paid shorts with analytics.

## 4. Five angles (each under 45 seconds, one pain, one visible result)
1. Error screenshot: a lock timeout error on a deploy; result on screen is the lock-risk report that would have predicted it.
2. Before and after: hand-checking a migration for 25 minutes vs reading one shadow-run report.
3. One command: a single plan command, visible result is lock risk plus estimated duration.
4. Myth vs fact: "you need downtime to alter a big table" vs "you need a plan"; result is the report plus automatic rollback.
5. Mini story: the Friday deploy that queued every write behind one lock; result is the shadow run catching it first.

## 5. Three scripts (spoken words only; on-screen text and CTA marked)
Chosen: angle 3, angle 4, angle 5. Command names are assumptions to confirm with the team demo; no output values are shown because the product was not run.

Script 1, one command (98 words)
- 0 to 3s hook, on-screen: "Will this migration lock prod?"
- Spoken: "One command can tell you if your migration will lock production. You wrote the migration. Tests pass. But will it block your orders table at peak traffic? Usually you find out in prod. Instead, run the Lattice plan command. It rehearses the change in a shadow copy of your database, then prints the lock risk and the estimated duration. If the risk is high, you rewrite the migration before anyone feels it. And if a check fails during the real apply, Lattice rolls back by itself. It is open source. Link in the pinned comment. Sponsored by Lattice."
- On-screen text: "Sponsored by Lattice" for the whole short; CTA card: "Link in pinned comment".

Script 2, myth vs fact (99 words)
- 0 to 3s hook, on-screen: "MYTH: big tables need downtime"
- Spoken: "Myth: you need downtime to change a big Postgres table. Fact: you need a plan. Most outages come from one thing, a lock that waits behind a long query and blocks every write after it. Lattice shows that lock risk before you run anything. It runs your migration in a shadow copy first and reports how long it will take. Then it applies the change with automatic rollback if the checks fail. So the safe path is also the fast path. Open source, single binary, Postgres and MySQL. Link in the pinned comment. This video is sponsored by Lattice."
- On-screen: "MYTH / FACT" split, then "Sponsored by Lattice".

Script 3, mini story (96 words). The anecdote must be replaced by a true one from the creator; it cannot be claimed as theirs unless it is.
- 0 to 3s hook, on-screen: screenshot of a lock timeout error.
- Spoken: "This error ended my Friday deploy. The migration looked fine in staging. In production it waited on a lock, and every write queued behind it. Checkout timed out until a slow query finished. Here is what I do now. I run the migration in a shadow copy first with Lattice. It shows the lock risk and how long the change will take, before I touch production. If a check fails on the real run, it rolls back for me. No more Friday surprises. Lattice is open source. Link in the pinned comment. Paid partnership with Lattice."
- On-screen: "Paid partnership with Lattice".

All three are within 80 to 110 words, each carries one message (lock risk before prod), and the sponsor is disclosed in the script, on screen, and by the platform label.

## 6. Cadence calendar (3 shorts over 3 weeks, ahead of Lattice 1.0 launch on about 2027-02-09)
| Short | Post date | Day | Review |
|---|---|---|---|
| 1 (script 1, one command) | 2027-01-20 | Wed | 7-day read on 2027-01-27 before short 2 goes live |
| 2 (script 2, myth vs fact) | 2027-01-27 | Wed | 7-day read on 2027-02-03 |
| 3 (script 3, mini story) | 2027-02-03 | Wed | 7-day read on 2027-02-10, one day after launch |

Wednesday is one of the stand-in's most common posting days (3 of 15) and sits inside the Tuesday to Friday window used by 12 of 15; confirm with the real creator. Learnings from short 1 (hook, completion, comments) go into short 2 and 3 edits. Scripts are submitted to the creator for edits 7 days before each post date.

## 7. Platform rules (per platform)
Setting names below are from general knowledge of the platforms and were not re-verified in this run; confirm in the creator's app before posting.
- YouTube Shorts: turn on the "includes paid promotion" disclosure in upload settings; on-screen "Sponsored by Lattice"; product name "Lattice" in the title or description; tracked link in the pinned comment and description: https://lattice-sample.example/s?utm_source=youtube&utm_medium=shorts&utm_campaign=lattice-1-0&utm_content=short-1 (FICTIONAL domain; swap -1/-2/-3 per short); code LATTICESHORT.
- TikTok: enable the branded content / commercial content disclosure toggle; caption starts with "#ad Lattice"; link in bio or pinned comment with utm_source=tiktok and the same code.
- Instagram Reels: use the "Paid partnership" label with the brand tagged; caption includes "Lattice"; link in bio with utm_source=instagram.
- Never hide or shrink the label to look native.

## 8. Measures and stop rule
- Views at 7 and 30 days vs the creator's median (fictional creator: 3,000; stand-in: 1,577,338).
- Completion rate and swipe-away rate: ask the creator to share YouTube Analytics screenshots (not visible publicly).
- Link clicks per UTM content tag, signups, activated teams (compare with sample `campaign-results.md` rates).
- Stop rule: if short 1 has fewer than half the median views at 7 days (fictional creator: under 1,500; stand-in: under 788,669), pause shorts 2 and 3, review the hook and angle with the creator, and re-plan or release the rest of the budget. In the stand-in's data about 20 percent of shorts fall below half the median, so one weak short alone should trigger a review, not a cancellation.
