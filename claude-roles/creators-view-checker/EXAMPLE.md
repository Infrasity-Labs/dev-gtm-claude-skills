# Example run: View Checker

A recorded run of `/creators-view-checker` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> A creator in our shortlist quotes a big subscriber count. Before we talk price, check what the channel really gets: look at the last 15 long-form videos, compute the median, flag spikes, compare views to subscribers, and tell me the number I can safely price on. Date of check: 2026-12-29.

## The result

# View check: Hussein Nasser (@hnasr), long-form video

Date of check: 2026-12-29. Source: public YouTube pages opened during this run. Stand-in creator for a method test (not a Lattice candidate; Lattice sample creators are fictional). No self-reported metrics were used: every number below is public platform data shown on the pages listed.

Channel page: https://www.youtube.com/@hnasr (shows 529K subscribers, rounded by YouTube; about 1K videos).
Videos tab: https://www.youtube.com/@hnasr/videos

## 1. Last 15 long-form uploads (exact dates and views as seen on each video page, 2026-12-29)

No upload was under 7 days old, so none was excluded (newest is 2026-10-22).

| # | Date | Views | Title | URL |
|---|---|---|---|---|
| 1 | 2026-10-22 | 39,588 | VPN is just NAT | https://www.youtube.com/watch?v=MCbMko4IXKw |
| 2 | 2026-10-15 | 84,081 | AI will not replace elite engineers | https://www.youtube.com/watch?v=rnJrc1QOFME |
| 3 | 2026-09-03 | 50,109 | LLMs are worthless without this (Linux devmem) | https://www.youtube.com/watch?v=en6Vx7En9HU |
| 4 | 2026-08-13 | 259,128 | you won't forget how postgres works after this | https://www.youtube.com/watch?v=q9jixKv4h2I |
| 5 | 2026-07-10 | 16,936 | How a query optimization gave birth to Infinite scroll | https://www.youtube.com/watch?v=Tzt89dHF79Y |
| 6 | 2026-06-17 | 46,214 | Postgres is half as fast in Linux 7.0, and we always knew why | https://www.youtube.com/watch?v=gO4J5Bkd1Oc |
| 7 | 2026-06-06 | 82,209 | don't let AI rob you | https://www.youtube.com/watch?v=-T39cM3LPk0 |
| 8 | 2026-04-15 | 13,624 | My New Book: Root Cause, Two Decades of Backend Engineering | https://www.youtube.com/watch?v=Jx_4kfrQsiA |
| 9 | 2026-01-19 | 18,835 | Socket Management in Backend System Design | https://www.youtube.com/watch?v=x9iHwoAbwiA |
| 10 | 2026-01-12 | 3,501 | The genius of Linux Page Tables | https://www.youtube.com/watch?v=yg3gaQSNfQs |
| 11 | 2026-01-05 | 2,309 | Translation Lookaside buffer | https://www.youtube.com/watch?v=bP9yCSdMFXs |
| 12 | 2025-12-29 | 3,101 | All Kernel Page Faults Explained | https://www.youtube.com/watch?v=FnMwGC2XHVM |
| 13 | 2025-12-25 | 36,625 | Why nobody watches YouTube tutorials anymore | https://www.youtube.com/watch?v=xZ4mrm6PuII |
| 14 | 2025-12-22 | 4,766 | The Cost of Switching to Kernel Mode | https://www.youtube.com/watch?v=KFcyF66IeuE |
| 15 | 2025-12-18 | 15,660 | Why It took Postgres years to do async | https://www.youtube.com/watch?v=DFTSYgKczhY |

Shorts: not in scope, not checked.

## 2. Median, mean, min, max
Sorted views: 2,309; 3,101; 3,501; 4,766; 13,624; 15,660; 16,936; **18,835**; 36,625; 39,588; 46,214; 50,109; 82,209; 84,081; 259,128.
- Median (8th of 15): **18,835**
- Mean: 676,686 / 15 = 45,112 (2.4 times the median, pulled up by three videos)
- Min 2,309; max 259,128 (13.8 times the median)

## 3. Spikes (above 3 times the median = above 56,505)
| Video | Views | Multiple of median | Likely reason (from title and description I opened; cause is inferred, not confirmed by the creator) |
|---|---|---|---|
| #4 you won't forget how postgres works after this | 259,128 | 13.8x | Postgres internals explainer, described as "Whiteboard lesson ... Part 1", a new whiteboard format. Evergreen search topic. |
| #2 AI will not replace elite engineers | 84,081 | 4.5x | Long conversation with a guest (Rashed Hasan) on databases, ORMs and AI. Collaboration plus AI-topic reach. |
| #7 don't let AI rob you | 82,209 | 4.4x | Opinion video on AI and engineering craft, a broad topic, not database specific. |

Note for Lattice: the biggest spike is a database topic, but two of the three spikes are AI opinion videos, so AI framing travels further than pure kernel or database internals on this channel.

## 4. Views to subscribers
- Hussein Nasser: 18,835 / 529,000 = **3.56 percent** (subscribers rounded by YouTube).
- Comparison A, ByteMonk (https://www.youtube.com/@ByteMonk, 410K subscribers, https://www.youtube.com/@ByteMonk/videos): 14 uploads at least 7 days old (two newer ones excluded, only 16 were captured from the tab), views approx, median about 38.5K, ratio about **9.4 percent** (approx).
- Comparison B, ArjanCodes (https://www.youtube.com/@ArjanCodes, 348K subscribers, https://www.youtube.com/@ArjanCodes/videos): 14 uploads at least 7 days old (two newer ones excluded), median about 61.5K, ratio about **17.7 percent** (approx).
- Reading: 3.56 percent is above the 2 percent guidance line in the skill but about a third of what the two comparison channels show. The channel has about 1K videos and a large lifetime subscriber base, so a lower ratio is plausible. It is a question to ask the creator for analytics, not evidence of fake subscribers. No subscriber authenticity claim is made here.

## 5. Trend
Newest 5 median (#1 to #5): 50,109. Older 5 median (#11 to #15): 4,766. Direction: **rising** by a wide margin. Caveat: the older five are a kernel and memory deep-dive series with small audiences, so the jump partly reflects topic mix.

## 6. Pricing-safe number
**18,835 views per long-form video (median of the last 15, checked 2026-12-29).** Do not price on the mean (45,112) or the peak (259,128). The newest-five median (50,109) is upside to mention in negotiation, not the basis.

## 7. Self-reported metrics
None used. All numbers are public YouTube page data (rounded for subscribers; exact for views at time of reading; views drift upward by a few units between page loads).
