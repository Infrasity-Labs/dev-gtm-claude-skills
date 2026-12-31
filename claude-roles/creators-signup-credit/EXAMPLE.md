# Example run: Signup Credit

A recorded run of `/creators-signup-credit` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The November creator campaign is over. Which creator drove signups? Attribute them and tell me how many came from the videos.

## The result

# Signup credit report (FICTIONAL sample data, campaign 2026-11-01 to 2026-11-30)

All numbers come from `campaign-results.md` and `product-brief.md`. They are invented for practice and say nothing about a real product.

## 1. Data cleaning log
Input is aggregate counts per creator, not a row-level export. Duplicates removed: not possible, aggregate input. Internal test accounts removed: not possible, aggregate input. Signups outside the window removed: not possible, aggregate input. Counts were taken as already cleaned by the source; this is an assumption.

## 2. Credit rule
Order: promo code, then UTM, then self-reported source, then unattributed. The first applicable rule wins and each signup is credited once. No self-reported source field exists in this data, so that step credits nobody.
The sample does not say whether the 6 LATTICEPETE code signups are also counted in the 38 UTM signups for @pipelinepete. Both bounds are shown. The headline uses the lower credited total (counts overlap), as the skill requires.

| Case | @pipelinepete credited | Total credited | Unattributed | All window signups |
|---|---|---|---|---|
| A (headline): code count is inside UTM count | 38 | 73 | 190 | 263 |
| B: code and UTM counts are separate | 44 | 79 | 190 | 269 |

## 3. Per-creator table (headline case A; case B in brackets for Pete)
| Creator | Credited signups | Share of window signups | Activated | Paid |
|---|---|---|---|---|
| @pipelinepete | 38 (B: 44) | 14.4% (B: 16.4%) | 9 | 1 |
| @dbweekly_dev | 31 | 11.8% (B: 11.5%) | 5 | 0 |
| @gophercode | 4 | 1.5% | 1 | 0 |
| Credited total | 73 (B: 79) | 27.8% (B: 29.4%) | 15 | 1 |
| Unattributed | 190 | 72.2% (B: 70.6%) | not recorded | not recorded |

Check: 38 + 31 + 4 + 190 = 263 (case A); 44 + 31 + 4 + 190 = 269 (case B). Totals add up.
Activation and paid status per creator are as given; the sample does not split them between UTM and code signups, and gives none for the unattributed 190.

## 4. Baseline lift (indicative only)
Baseline available: the brief's sample month of 310 signups. Assumption, labelled: this is a typical pre-campaign month. The brief does not say which period it covers, so it may not be comparable.
Window total is 263 (A) or 269 (B), which is 47 or 41 below 310. There is no visible lift above baseline. Caveat: this does not show the creators did nothing. Organic signups in the window (190) are lower than the baseline month, which could be noise, seasonality or a different baseline period. No causal claim is made.

## 5. Mismatches
UTM from one creator with a code from another: cannot be checked with aggregate counts. Count: not recorded.

## 6. Costs (fees from the deal table)
| Creator | Fee USD | Per credited signup | Per activation |
|---|---|---|---|
| @pipelinepete | 2,400 | 63.16 (A) or 54.55 (B) | 266.67 |
| @dbweekly_dev | 900 | 29.03 | 180.00 |
| @gophercode | 600 | 150.00 | 600.00 |
| All three | 3,900 | 53.42 (A) or 49.37 (B) | 260.00 |

Cost per paid team: 3,900 for 1 paid team (@pipelinepete). One paid team is too small to judge anything. Deeper cost analysis belongs to the CPM math skill.

## 7. Limits and re-run
Dark social, people who watched and searched the product name later, and delayed visits cannot be traced here. Tutorial videos such as the @pipelinepete dedicated video often earn credit weeks later, so 30 day numbers understate them. The unattributed 190 are not assigned to any creator. Re-run this report on 2027-01-29 (60 days after the window end) with a row-level export that includes the self-reported source and the code/UTM overlap.
