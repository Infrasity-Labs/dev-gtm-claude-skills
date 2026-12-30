# Example run: Fit Scoring

A recorded run of `/gtm-fit-scoring` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I'm Maya, founder of Lattice. I have 15 signups in this export and about six calls' worth of time this week. Which ones should I call? Give me a score I can explain and re-run by hand, and tell me if it actually works against what happened.

## The result

# Fit scoring: Lattice signups (would be saved as `icp/fit-scoring-2026-12-29.md`)

Based on sample data (FICTIONAL): lead-export.md, product-brief.md, the gtm-buyer-profile output. No outside-world facts are used.

## Data read
Columns present: company, engineers, database, signup date, activated (ran a real migration), teammates invited, read pricing, outcome. Absent and not invented: who the champion is, industry, whether a platform owner exists, incident history, and any contact. All 15 companies are fictional, so a public "does a platform team exist" lookup was not run and cannot be run.

## Rubric (rerun by hand: score = sum of weight x points / 2)
| Criterion | Type | Weight | 2 points | 1 point | 0 points |
|---|---|---|---|---|---|
| Engineers | fit | 25 | 50 to 249 | 20 to 49 | under 20, or 250 and above |
| Database | fit | 25 | PostgreSQL | MySQL | Oracle, SQLite (beta) or other |
| Public platform or infra owner visible (5 minute lookup) | fit | 10 | named platform or infra role or team found | unknown (neutral, flagged) | looked and found none |
| Activated (ran a real migration) | intent | 20 | yes | not used | no |
| Teammates invited | intent | 12 | 3 or more | 1 or 2 | none |
| Read pricing | intent | 8 | yes | not used | no |

Weights sum to 100: fit 60, intent 40. Where the ICP evidence comes from: size band and database rules come from the buyer profile (Northwind 140, Lumen 75, Birchfield 85, all PostgreSQL; disqualifiers: under 20 engineers, Oracle, 250 and above). MySQL scores 1, not 2, because MySQL is a hunch in the profile (Pinecrest only). The invite rule mirrors the profile's 3 and 4 invited at Northwind and Lumen versus 2 at Birchfield and Kite (small sample).
Unknown values: the "Public lookup" criterion is unknown for all 15 rows because the companies are fictional; every row gets the neutral 1 point (5 of 10), so it moves no ranking. All other values were present in the export, so no other unknowns.
Ties are broken by intent points, then company name.

## Scored table, sorted descending
| Rank | Company | Outcome in export | Eng (25) | DB (25) | Public lookup (10) | Activated (20) | Invited (12) | Pricing (8) | Score | Bucket | Reason |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Lumen Robotics | open | 2 pts = 25 | 2 pts = 25 | 1 pt = 5 (unknown, flagged) | 2 pts = 20 | 2 pts = 12 | 2 pts = 8 | 95 | Call this week | 75 engineers (in band); PostgreSQL (supported); activated; 4 invited; read pricing |
| 2 | Northwind Freight | won (pilot) | 2 pts = 25 | 2 pts = 25 | 1 pt = 5 (unknown, flagged) | 2 pts = 20 | 2 pts = 12 | 2 pts = 8 | 95 | Call this week | 140 engineers (in band); PostgreSQL (supported); activated; 3 invited; read pricing |
| 3 | Quill Analytics | stalled | 2 pts = 25 | 2 pts = 25 | 1 pt = 5 (unknown, flagged) | 2 pts = 20 | 2 pts = 12 | 2 pts = 8 | 95 | Call this week | 210 engineers (in band); PostgreSQL (supported); activated; 5 invited; read pricing |
| 4 | Birchfield Health | won (pilot) | 2 pts = 25 | 2 pts = 25 | 1 pt = 5 (unknown, flagged) | 2 pts = 20 | 1 pts = 6 | 2 pts = 8 | 89 | Call this week | 85 engineers (in band); PostgreSQL (supported); activated; 2 invited; read pricing |
| 5 | Kite Mobility | open | 1 pts = 12.5 | 2 pts = 25 | 1 pt = 5 (unknown, flagged) | 2 pts = 20 | 1 pts = 6 | 2 pts = 8 | 76.5 | Call this week | 38 engineers (small, 20 to 49); PostgreSQL (supported); activated; 2 invited; read pricing |
| 6 | Marlin Pay | open | 2 pts = 25 | 2 pts = 25 | 1 pt = 5 (unknown, flagged) | 0 pts = 0 | 1 pts = 6 | 2 pts = 8 | 69 | Call this week | 60 engineers (in band); PostgreSQL (supported); not activated; 1 invited; read pricing |
| 7 | Pinecrest EdTech | open | 1 pts = 12.5 | 1 pts = 12.5 | 1 pt = 5 (unknown, flagged) | 2 pts = 20 | 1 pts = 6 | 0 pts = 0 | 56 | Nurture | 22 engineers (small, 20 to 49); MySQL (hunch tier); activated; 1 invited; no pricing view |
| 8 | Fernhill Retail | open | 0 pts = 0 | 1 pts = 12.5 | 1 pt = 5 (unknown, flagged) | 2 pts = 20 | 1 pts = 6 | 0 pts = 0 | 43.5 | Nurture | 300 engineers (250 or more); MySQL (hunch tier); activated; 1 invited; no pricing view |
| 9 | Harbor Insurance | open | 0 pts = 0 | 2 pts = 25 | 1 pt = 5 (unknown, flagged) | 0 pts = 0 | 0 pts = 0 | 0 pts = 0 | 30 | Nurture | 250 engineers (250 or more); PostgreSQL (supported); not activated; 0 invited; no pricing view |
| 10 | Zenith Telecom | open | 0 pts = 0 | 2 pts = 25 | 1 pt = 5 (unknown, flagged) | 0 pts = 0 | 0 pts = 0 | 0 pts = 0 | 30 | Nurture | 900 engineers (250 or more); PostgreSQL (supported); not activated; 0 invited; no pricing view |
| 11 | Oakridge Logistics | lost (unsupported database) | 1 pts = 12.5 | 0 pts = 0 | 1 pt = 5 (unknown, flagged) | 0 pts = 0 | 0 pts = 0 | 2 pts = 8 | 25.5 | Ignore | 45 engineers (small, 20 to 49); Oracle (not supported or beta); not activated; 0 invited; read pricing |
| 12 | Solo Dev Studio | lost (no budget) | 0 pts = 0 | 0 pts = 0 | 1 pt = 5 (unknown, flagged) | 2 pts = 20 | 0 pts = 0 | 0 pts = 0 | 25 | Ignore | 1 engineers (under 20); SQLite (not supported or beta); activated; 0 invited; no pricing view |
| 13 | Copperline Bank | open | 0 pts = 0 | 0 pts = 0 | 1 pt = 5 (unknown, flagged) | 0 pts = 0 | 1 pts = 6 | 2 pts = 8 | 19 | Ignore | 400 engineers (250 or more); Oracle (not supported or beta); not activated; 1 invited; read pricing |
| 14 | Ash Valley Co-op | lost (too small) | 0 pts = 0 | 1 pts = 12.5 | 1 pt = 5 (unknown, flagged) | 0 pts = 0 | 0 pts = 0 | 0 pts = 0 | 17.5 | Ignore | 9 engineers (under 20); MySQL (hunch tier); not activated; 0 invited; no pricing view |
| 15 | Tallow Games | lost (too small) | 0 pts = 0 | 1 pts = 12.5 | 1 pt = 5 (unknown, flagged) | 0 pts = 0 | 0 pts = 0 | 0 pts = 0 | 17.5 | Ignore | 12 engineers (under 20); MySQL (hunch tier); not activated; 0 invited; no pricing view |

## Calibration (outcomes from the export; stated with numbers)
- Won (2): Northwind Freight 95, Birchfield Health 89. Average 92.0.
- Lost (4): Oakridge Logistics 25.5, Solo Dev Studio 25, Ash Valley Co-op 17.5, Tallow Games 17.5. Average 21.4.
- Won beat lost by 70.6 points on average and the lowest won row (89) is above the highest lost row (25.5). A second weight set (fit 50, intent 50: engineers 20, database 20, lookup 10, activated 25, invited 15, pricing 10) gives averages of 91.25 and 21.25, so the split does not depend on the exact weights. No weight change was made.
- Stalled (1): Quill Analytics scores 95, tied for first, yet it stalled. The model misses this case; the export gives no stall reason, so nothing is changed for one lead.
- Why this is weak evidence: the check is partly circular. Three of the four losses were recorded as "too small" (Tallow, Ash Valley) or "unsupported database" (Oakridge), which are the same facts as two criteria; Solo's "no budget" also tracks size. The sample is 2 won, 4 lost, 1 stalled, 8 open with unknown outcome. Status: partially calibrated, not validated. The 8 open rows are a prediction, not a test.
- Data conflict: customer-list.md shows Lumen Robotics, Kite Mobility and Pinecrest EdTech as paying teams (contract starts before their export signup dates) while the export says "open". Rows are bucketed from the export outcome; if the customer list is right, those three are retention calls, not new leads.

## Buckets and cutoffs
Capacity assumption: about 6 calls this week (from the request). Cutoffs: Call this week: score 65 or more. Nurture with an email: 30 to 64. Ignore: under 30, and every lost outcome regardless of score.
- Call this week (6): Lumen Robotics 95, Northwind Freight 95, Quill Analytics 95, Birchfield Health 89, Kite Mobility 76.5, Marlin Pay 69.
- Nurture (4): Pinecrest EdTech 56, Fernhill Retail 43.5, Harbor Insurance 30, Zenith Telecom 30.
- Ignore (5): Oakridge Logistics (lost), Solo Dev Studio (lost), Ash Valley Co-op (lost), Tallow Games (lost), Copperline Bank 19 (Oracle, 400 engineers, not activated).
Total 15 rows.

## Top 10 (rows not lost, by score)
| # | Company | Score | Reason | First action |
|---|---|---|---|---|
| 1 | Lumen Robotics | 95 | 75 engineers, PostgreSQL, activated, 4 invited, read pricing (customer-list: engaged, asked about SSO) | Answer the SSO question in writing and ask what happened before they signed up |
| 2 | Northwind Freight | 95 | 140 engineers, PostgreSQL, activated, 3 invited; pilot won | Send the one page security note on Friday as promised (call transcript) |
| 3 | Quill Analytics | 95 | 210 engineers, PostgreSQL, activated, 5 invited, read pricing, but stalled | Book a 20 minute call to learn the stall reason; the export does not record it |
| 4 | Birchfield Health | 89 | 85 engineers, PostgreSQL, activated, 2 invited; pilot won (customer-list: quiet, champion changed teams, no exec contact) | Find the new champion and ask for an executive contact |
| 5 | Kite Mobility | 76.5 | 38 engineers, PostgreSQL, activated, 2 invited, read pricing (customer-list: at risk since a reorganisation) | Call the champion and ask who owns migrations after the reorganisation |
| 6 | Marlin Pay | 69 | 60 engineers, PostgreSQL, read pricing, but not activated and 1 invited | Offer a guided first run to reach an activated state |
| 7 | Pinecrest EdTech | 56 | 22 engineers, MySQL, activated, 1 invited, no pricing view (customer-list: pilot goal not measured) | Write down the pilot goal and how it will be measured |
| 8 | Fernhill Retail | 43.5 | 300 engineers (outside band), MySQL, activated, 1 invited | Email asking who owns schema changes; no call yet |
| 9 | Harbor Insurance | 30 | 250 engineers (scores 0 because the rubric starts the exclusion at 250), PostgreSQL, no activation, no pricing view | Email the quickstart and a shadow run offer |
| 10 | Zenith Telecom | 30 | 900 engineers (outside band), PostgreSQL, no activation | Email once; do not spend a call unless a platform lead replies |

## Sources
Samples only (FICTIONAL): lead-export.md, customer-list.md, product-brief.md; gtm-buyer-profile output. No web pages were opened because no claim about the outside world is made.
