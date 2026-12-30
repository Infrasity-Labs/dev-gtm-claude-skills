# Example run: Fit Score

A recorded run of `/creators-fit-score` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are launching Lattice 1.0 in six weeks. Score these two creators against our brief and tell me who fits better. Use the default weights. Date: 2026-12-29.

## The result

# Fit score: two stand-in creators for Lattice (date 2026-12-29)

Lattice is the fictional product in product-brief.md. Creators are real public stand-ins used only to test the method. Based on public pages opened during this run; visuals were not watched, only descriptions and auto-captions were read.

## Rubric and weights (defaults, not changed after seeing results)
| Criterion | Weight |
|---|---|
| Topic match | 30 |
| Audience match | 25 |
| Credibility and technical depth | 20 |
| Sponsor integration quality | 15 |
| Reliability (cadence, replies) | 10 |
| **Total** | **100** |

Bands: 0 absent, 3 adequate, 5 excellent. Formula: score = sum over criteria of (weight x band / 5).

## Scorecard: Hussein Nasser (https://www.youtube.com/@hnasr)
Target-topic videos read (description and captions): https://www.youtube.com/watch?v=gO4J5Bkd1Oc (Postgres half as fast in Linux 7.0, 2026-06-17) and https://www.youtube.com/watch?v=q9jixKv4h2I (Postgres pages, heaps, tuples, 2026-08-13).

| Criterion | Band | Points | Evidence |
|---|---|---|---|
| Topic match (30) | 4 | 24 | Postgres internals and backend engineering, the same domain as Lattice. Neither video covers schema migrations or tooling (q9j is table, page and tuple basics; gO4 is a kernel regression). https://www.youtube.com/watch?v=q9jixKv4h2I |
| Audience match (25) | 4 | 20 | Comments on https://www.youtube.com/watch?v=MCbMko4IXKw show working and early-career backend engineers (for example a commenter who started a backend career three years ago, another asking about IPv6 behaviour). Skews to learners, fewer buyers. |
| Credibility and depth (20) | 5 | 20 | gO4 walks the root cause of a reported 50 percent Postgres regression step by step (preemption, spinlocks, page faults) and names workarounds and limits, including admitting uncertainty ("I might got some of the details wrong"). https://www.youtube.com/watch?v=gO4J5Bkd1Oc |
| Sponsor integration (15) | 0 | 0 | No sponsored segment found: no sponsor wording or paid-promotion label in the 15 recent descriptions (only a Canva affiliate link in six older ones), captions of three videos read in full (q9j, gO4, -T39cM3LPk0) show only plugs for his own book and courses (https://www.youtube.com/watch?v=gO4J5Bkd1Oc, https://www.youtube.com/watch?v=q9jixKv4h2I, https://www.youtube.com/watch?v=-T39cM3LPk0). Per the skill, a criterion with nothing to score is 0 and stated. |
| Reliability (10) | 2 | 4 | 15 long-form uploads in the last 12 months, with gaps above 30 days of 86 (2026-01-19 to 2026-04-15), 52 (2026-04-15 to 2026-06-06), 34 and 42 days, and 68 days since the newest (2026-10-22). Reply behaviour not checked. See https://www.youtube.com/@hnasr/videos |

Weighted score: (30x4 + 25x4 + 20x5 + 15x0 + 10x2) / 5 = (120 + 100 + 100 + 0 + 20) / 5 = **68 / 100**.
Sponsored segments opened: none exist in the sampled window, so none opened (file states this as the skill allows).
Biggest weakness: no sponsor track record, so integration quality is unknown. Mitigation: start with a paid pilot of one short mid-roll read with a script he approves, and ask for a sample of his own-product plug style as the proxy.
Reference only (does not change the score): if sponsor integration had been scored a neutral 3 instead of 0, the total would be 77.

## Scorecard: Dreams of Code (https://www.youtube.com/@dreamsofcode)
Target-topic videos read (description and captions): https://www.youtube.com/watch?v=kT7IqQWcMtg (distributed audio pipeline on AWS with Postgres, 2026-06-10) and https://www.youtube.com/watch?v=HfRQjix9tU4 (Rust web framework with Postgres, 2026-09-27).

| Criterion | Band | Points | Evidence |
|---|---|---|---|
| Topic match (30) | 3 | 18 | Postgres, deployment and a Go CLI course appear, but recent videos lean to Rust, VPS and AI tooling. kT7I mentions running SQL migrations with SQLx, the closest overlap with Lattice. https://www.youtube.com/watch?v=kT7IqQWcMtg |
| Audience match (25) | 4 | 20 | Developers and self-hosters: comments on https://www.youtube.com/watch?v=zCzQ88aXV4g discuss NixOS, Podman, Talos and Dokploy deployments. |
| Credibility and depth (20) | 4 | 16 | kT7I works through measured trade-offs (image 1.4 GB to 503 MB, cold start about 30 seconds, about 30 USD per month for always-on capacity) rather than hype. It is first-person experience on his own product, less deep on database internals than the other creator. https://www.youtube.com/watch?v=kT7IqQWcMtg |
| Sponsor integration (15) | 4 | 12 | See the two segments below (https://www.youtube.com/watch?v=kT7IqQWcMtg and https://www.youtube.com/watch?v=HfRQjix9tU4). Clear disclosure, product shown in use; band 4 not 5 because visuals were not watched. |
| Reliability (10) | 3 | 6 | 15 uploads in 12 months; gaps above 30 days: 45, 42, 37 and 35 days; 56 days since the newest (2026-11-03). Reply behaviour not checked. https://www.youtube.com/@dreamsofcode/videos |

Weighted score: (30x3 + 25x4 + 20x4 + 15x4 + 10x3) / 5 = (90 + 100 + 80 + 60 + 30) / 5 = **72 / 100**.

Sponsored segments opened (2):
1. https://www.youtube.com/watch?v=kT7IqQWcMtg, Neon. Description opens with the sponsor link and the line "This video is sponsored by Neon." Spoken disclosure early ("Neon is the sponsor of today's video") and again at the end. He ties the product to a real workflow: database branching to test schema migrations, data anonymization, point-in-time restore.
2. https://www.youtube.com/watch?v=HfRQjix9tU4, Neon. Description: "A part of this video was sponsored by Neon." Spoken: "my Postgres provider and the sponsor of today's video". He describes using the Neon CLI to branch the data and says it adds the connection URL to his .env, with a closing thank-you. On-screen proof not watched.
Biggest weakness: topic only partly on migrations, and a sponsor-heavy feed (14 of 15 recent long-form videos mention a sponsor per the sponsor-history test, which is separate). Mitigation: brief him with a migration problem story (shadow run, lock risk) like his Neon segment, and negotiate a cooling-off or exclusivity window.

## Comparison table (sorted by score)
| Rank | Creator | Topic | Audience | Credibility | Sponsor | Reliability | Total |
|---|---|---|---|---|---|---|---|
| 1 | Dreams of Code | 18 | 20 | 16 | 12 | 6 | **72** |
| 2 | Hussein Nasser | 24 | 20 | 20 | 0 | 4 | **68** |

Tie rule: the gap is 4 points, within 5, so this is a **tie**.

## Recommendation
Treat them as tied. Hussein Nasser is stronger on topic and depth but unproven on sponsorships, so test him with a small pilot. Dreams of Code is a lower-risk integration with a proven sponsor format, but his topic overlap is weaker and he already runs near-constant sponsors. If one slot only: choose on the risk you can better manage, that is, an unproven integration (Hussein) or a crowded feed (Dreams of Code). Subscriber counts were not used in any score. Scores are judgement bands on public evidence, not measurements.

## URLs opened
https://www.youtube.com/@hnasr, https://www.youtube.com/@hnasr/videos, https://www.youtube.com/watch?v=gO4J5Bkd1Oc, https://www.youtube.com/watch?v=q9jixKv4h2I, https://www.youtube.com/watch?v=-T39cM3LPk0, https://www.youtube.com/watch?v=MCbMko4IXKw, https://www.youtube.com/@dreamsofcode, https://www.youtube.com/@dreamsofcode/videos, https://www.youtube.com/watch?v=kT7IqQWcMtg, https://www.youtube.com/watch?v=HfRQjix9tU4, https://www.youtube.com/watch?v=zCzQ88aXV4g
