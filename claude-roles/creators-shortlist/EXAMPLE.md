# Example run: Shortlist

A recorded run of `/creators-shortlist` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Cut the creator list down to who we approach first for the Lattice 1.0 pilot. We have 6,000 USD and 4 paid slots.

## The result

# Shortlist for the Lattice 1.0 pilot (date 2026-12-29)

All creators below are FICTIONAL sample creators (invented, no real URLs). Numbers are based on sample data (fictional). Lattice is a FICTIONAL product. Launch of Lattice 1.0 is six weeks out: 2027-02-09. Pilot: cap 6,000 USD, 4 paid slots. Goal: trials.

## Decision summary
Approach five creators in this order; fund the first four now (midpoint total 5,700 USD, inside the 6,000 cap; high-end total 6,900 USD would exceed it, so negotiate toward the lower half of each range). The fifth is the funded fallback. Ten sample creators were considered: 2 dropped for unresolved red flags, 3 held back in reserve (by the mix rule or cost), 5 ranked.

## Normalised table (median views, step 1)
Median of the last 10 posts (newsletters: subscribers x self-reported open rate; podcast: median of downloads, self-reported). Topic share and fit score are not verified for every creator because no vetting skill output was supplied; a stated topic-fit weight is used instead (1.0 migration or schema content, 0.7 same stack or role, 0.4 career or general backend, 0.2 other).

| Creator | Platform | Reach | Median basis | Weight | Cost range USD | Midpoint |
|---|---|---|---|---|---|---|
| @pipelinepete | YouTube | 82,000 | sorted 7,8,8,9,9,10,11,12,14,31 -> (9+10)/2 = 9.5k (peak 31k ignored) | 0.7 | 2,500 to 4,000 | 3,250 |
| @shipwithsana | YouTube | 240,000 | sorted 11,12,13,14,15,16,17,18,22,90 -> (15+16)/2 = 15.5k (peak 90k ignored) | 0.4 | 9,000 to 14,000 | 11,500 |
| @gophercode | YouTube | 31,000 | sorted 2,2,3,3,3,4,4,4,5,6 -> (3+4)/2 = 3.5k | 0.7 | 600 to 1,000 | 800 |
| @dbweekly_dev | Newsletter | 18,000 subs | 18,000 x 0.44 = 7,920 opens (open rate self-reported) | 0.7 | 1,200 to 1,800 | 1,500 |
| @bytesizedbackend | TikTok/Shorts | 410,000 | sorted 1,2,2,2,3,3,4,5,40,250 -> (3+3)/2 = 3k (peak 250k ignored) | 0.2 | 4,000 to 6,000 | 5,000 |
| @sqlsundays | YouTube | 56,000 | sorted 5,5,6,6,6,7,7,7,8,9 -> (6+7)/2 = 6.5k | 1.0 | 1,800 to 2,800 | 2,300 |
| @oncallnotes | Newsletter | 9,500 subs | 9,500 x 0.52 = 4,940 opens (self-reported) | 0.7 | 700 to 1,100 | 900 |
| @platformhour | Podcast | not verified | sorted 11,12,12,13,14,14,15,15,16,22 -> (14+14)/2 = 14k downloads (self-reported) | 0.7 | 2,000 to 3,000 | 2,500 |
| @gotoolbelt | YouTube | 47,000 | sorted 4,4,5,5,5,5,6,6,7,12 -> (5+5)/2 = 5k | 0.7 | 1,200 to 1,800 | 1,500 |
| @migratemaria | LinkedIn/X | 120,000 | impressions not shared: not verified | 0.2 | 2,000 to 3,500 | 2,750 |

## Dropped (step 2)
- @bytesizedbackend: unresolved serious red flag (two view spikes unexplained, 250k and 40k against a 3k median) and views not from the target audience; also 8,333 USD per 1,000 qualified views.
- @migratemaria: unresolved serious red flag (two earlier sponsors ended deals over undisclosed paid posts); views not verified.

## Mix rule (step 3, change it if you disagree)
At most one creator above 150k reach, at least one small specialist (under 50k reach), at most two per platform. Applied: no shortlisted creator is above 150k; small specialists are @gophercode, @oncallnotes and @sqlsundays; platforms are YouTube 2 (@gophercode, @sqlsundays), newsletter 2, podcast 1. The platform limit moved @gotoolbelt and @pipelinepete, who ranked after the top two YouTube names, to the reserve list.

## Ranked table (step 4: cost midpoint / (median x weight / 1,000))
| Rank | Creator | Arithmetic | USD per 1,000 qualified views | In cap? (midpoint cumulative) |
|---|---|---|---|---|
| 1 | @platformhour | 2,500 / (14 x 0.7) = 2,500 / 9.8 | 255.1 | yes, 2,500 |
| 2 | @oncallnotes | 900 / (4.94 x 0.7) = 900 / 3.458 | 260.3 | yes, 3,400 |
| 3 | @dbweekly_dev | 1,500 / (7.92 x 0.7) = 1,500 / 5.544 | 270.6 | yes, 4,900 |
| 4 | @gophercode | 800 / (3.5 x 0.7) = 800 / 2.45 | 326.5 | yes, 5,700 |
| 5 | @sqlsundays | 2,300 / (6.5 x 1.0) = 2,300 / 6.5 | 353.8 | no, would reach 8,000: fallback |

Not shortlisted but computed: @gotoolbelt 1,500 / (5 x 0.7) = 428.6; @pipelinepete 3,250 / (9.5 x 0.7) = 488.7; @shipwithsana 11,500 / (15.5 x 0.4) = 1,854.8. Ties: none within 1 USD, so topic fit was not needed as the tie breaker.

## Shortlist detail (steps 5 and 6)
Timing assumes outreach on 2027-01-04 and signed deals by 2027-01-11; publish date = signing plus lead time; launch is 2027-02-09.

| Rank | Creator | Reason (no URL, fictional sample) | Main risk | Format | Cost range | Publish by | Next action (owner, date) |
|---|---|---|---|---|---|---|---|
| 1 | @platformhour | Platform engineering interviews reach the head-of-platform buyer; median 14k downloads | Downloads are self-reported; 4 week lead time ends 2027-02-08, one day before launch | read ad | 2,000 to 3,000 | 2027-02-08 (tight) | Creator manager emails booking@platformhour.example for a slot and download proof, 2027-01-04 |
| 2 | @oncallnotes | SRE and platform readers, 52 percent self-reported open rate on 9,500 subs | Open rate self-reported; small list | newsletter slot | 700 to 1,100 | 2027-01-25 | Creator manager emails hello@oncallnotes.example, 2027-01-04 |
| 3 | @dbweekly_dev | Database news for backend engineers, past sponsors are two database vendors | Open rate self-reported only | newsletter slot | 1,200 to 1,800 | 2027-02-01 | Creator manager emails ads@dbweekly.example for proof of open rate, 2027-01-04 |
| 4 | @gophercode | Go CLI audience, no visible sponsors so the slot is not crowded | Small reach (3.5k median) | integration in a project video | 600 to 1,000 | 2027-01-25 | Creator manager sends a DM on X with a Lattice demo, 2027-01-04 |
| 5 | @sqlsundays | Schema change series on MySQL and Postgres, closest topic (weight 1.0) | Sponsored a competing migration tool in the last 90 days; exclusivity not discussed | dedicated video | 1,800 to 2,800 | 2027-02-01 | Creator manager uses the channel business form to ask about exclusivity, 2027-01-04 |

Totals: slots 1 to 4 midpoint 5,700 USD (2,500 + 900 + 1,500 + 800), high end 6,900 USD (3,000 + 1,100 + 1,800 + 1,000), cap 6,000 USD.

## Reserve list (step 7)
1. @gotoolbelt (428.6 USD per 1,000; 2 week lead; held back by the two-YouTube limit). Trigger: @gophercode or @sqlsundays declines or misses 2027-01-18.
2. @pipelinepete (488.7; held back by the two-YouTube limit and a median 9.5k against a 31k peak). Trigger: both YouTube picks decline.
3. @shipwithsana (1,854.8; cost 9,000 to 14,000 exceeds the whole cap; 5 week lead; 3 sponsors in the last 3 videos). Trigger: only if the founder raises the cap above 14,000 USD.

## Open questions for the founder
1. Is going above 6,000 USD acceptable if the high-end quotes land (6,900 USD)?
2. Do you accept @platformhour publishing on 2027-02-08, one day before launch, or want it dropped for @sqlsundays?
3. May we ask @sqlsundays for exclusivity against competing migration tools?
4. Should topic-fit weights change (all 0.7 weights are a stated assumption, not measured)?

Not verified: topic share and fit score per creator (no vetting skill output supplied), @migratemaria impressions, @platformhour subscribers, all open rates and download numbers beyond self-report.
