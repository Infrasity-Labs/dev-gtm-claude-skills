# Example run: Signup Funnel

A recorded run of `/cmo-signup-funnel` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Analyse our funnel. Where do we lose people? Give me the monthly numbers and tell me what to do next.

## The result

# Signup funnel report (measurement/signup-funnel-2026-12-29.md)

Based on FICTIONAL sample data: `monthly-funnel.csv`, 6 months, 2026-07 to 2026-12. All figures computed in Python from that file. Counts are "docs visits" (page visits, not unique visitors) throughout; the two are not mixed.

## Data quality notes

Checks run: months in order (yes, 2026-07 to 2026-12 ascending); negative or missing values (none, 30 numeric cells checked); stage counts falling stage to stage every month (yes: visits > signups > activated > paying in all 6 rows, so no error).
Issues listed, nothing repaired:
1. **paying_teams looks like a running total, not new payers in the month** (3, 4, 4, 5, 6, 6; never falls). Assumption flagged. The activation to paid column below is therefore "stock over flow, indicative only".
2. **2026-12 may be incomplete** (report date is 2026-12-29). Its numbers could still rise.
3. **No source column.** `source_notes` is free text (organic only, newsletter sponsorship, conference sponsorship). Counts cannot be split by source.
4. **Stage definitions not supplied.** Assumed: visit = docs page visit; signup = account created; activated = team completed a first successful migration run (per product brief); paying = team on a paid plan.
5. Cross-check against `signup-to-paid-teams.csv` (the 12 sample teams, also fictional): that file shows 6 paid teams who signed up Jul to Oct, paying from 2026-09 (1), 2026-10 (2), 2026-11 (2), 2026-12 (1). The funnel file shows 4, 5, 6, 6 paying teams in Sep to Dec, and 3 in Jul. The two do not reconcile (if 3 teams already paid in July, December would be 9 with the file's 6 new payers). Not repaired. Ask billing which is right.

## Funnel table

Formulas: visit to signup = signups / visits x 100; signup to activation = activated / signups x 100; activation to paid = paying / activated x 100 (stock over flow). Rounded to 1 decimal.

| Month | Visits | Signups | Activated | Paying (total) | Visit to signup | Signup to activation | Activation to paid (indicative) |
|---|---|---|---|---|---|---|---|
| 2026-07 | 4,100 | 205 | 24 | 3 | 5.0% | 11.7% | 12.5% |
| 2026-08 | 4,400 | 240 | 29 | 4 | 5.5% | 12.1% | 13.8% |
| 2026-09 | 4,800 | 260 | 33 | 4 | 5.4% | 12.7% | 12.1% |
| 2026-10 | 5,000 | 290 | 38 | 5 | 5.8% | 13.1% | 13.2% |
| 2026-11 | 5,200 | 310 | 42 | 6 | 6.0% | 13.5% | 14.3% |
| 2026-12 | 5,100 | 300 | 41 | 6 | 5.9% | 13.7% | 14.6% |

Imprecision: the activation to paid rates rest on 3 to 6 paying teams. Approximate 95 percent (Wilson) interval for December: 6 of 41 = 14.6%, interval 6.9% to 28.4%; for July: 3 of 24 = 12.5%, interval 4.3% to 31.0%. The intervals overlap in every month, so the month-to-month differences in that column mean nothing. Signup to activation for December: 41 of 300 = 13.7%, interval 10.2% to 18.0%; July 24 of 205 = 11.7%, interval 8.0% to 16.8% (overlap too, but the rise is steady for 6 months).

## Trend

First to last month (Jul to Dec, a 6-month window; a short one):
- Visits 4,100 to 5,100: +1,000 (+24.4%). Signups 205 to 300: +95 (+46.3%). Activated 24 to 41: +17 (+70.8%). Paying 3 to 6: +3.
- Rates: visit to signup 5.0% to 5.9% (+0.9 pt); signup to activation 11.7% to 13.7% (+2.0 pt).
3 month average against the previous 3 (Oct-Dec vs Jul-Sep): visits 5,100 vs 4,433 (+667); signups 300 vs 235 (+65); activated 40.3 vs 28.7 (+11.7); visit to signup 5.9% vs 5.3%; signup to activation 13.4% vs 12.2%.
Noise reference: monthly activated changes were +5, +4, +5, +4, -1 (range -1 to +5). Activated and signups rose in 4 of 5 months, so there is a **clear upward drift in signups and activated teams**. The last month turned down (visits -100, signups -10, activated -1); one month is within noise, so it is not yet a trend break. The rise in signup to activation (11.7% to 13.7%) is steady but small, and each month sits inside the interval of its neighbours, so call it "slightly up, not proven". Paying teams: no clear trend claim (3 to 6 on tiny counts).

## Biggest leak with arithmetic

Latest month (2026-12): visits lost before signup = 5,100 - 300 = 4,800; signups lost before activation = 300 - 41 = 259 (86.3%); activated not paying = 41 - 6 = 35 (indicative).
- Lowest rate: visit to signup, 5.9%. Largest number lost: also visit to signup, 4,800.
- But "visits" are docs page visits; readers who already use Lattice, or who came for a quick answer, are in that number, so the real ceiling is unknown and there is no unique-visitor count.
- 1 percentage point improvement at each stage, December rates, effect on paying teams (using the indicative 14.6% = 6/41):
  - Visit to signup +1 pt: 5,100 x 0.01 = 51 more signups; x 13.67% = 6.97 more activated; x 14.6% = 1.02 more paying teams. Relative change: 1 / 5.9 = +17%.
  - Signup to activation +1 pt: 300 x 0.01 = 3.0 more activated; x 14.6% = 0.44 more paying. Relative change: 1 / 13.7 = +7%.
  - Activation to paid +1 pt: 41 x 0.01 = 0.41 more paying. Relative change +7%.
- A 1 point move is unequal across stages. Because the stages multiply, **any equal relative gain gives the same paid-team gain** (a 10% relative gain at any stage: signups +30, or activated +4.1, giving +0.6 paying teams). So what matters is which stage is cheapest to improve by 10%.
- Judgement: the funnel's largest raw loss is visit to signup, but the most fixable leak is **signup to activation**: 259 of 300 signups (86.3%) never reach a first run, and this is the stage where the product brief says users report 25 minutes to a first successful run (brief, sample). That link is an observation to test, not a proven cause.

## Source breakdown

Not possible: no source column (see data quality note 3). Counts were not split. Months with a recorded paid event (2026-08 newsletter, 2026-10 conference) are covered in the next section. In the 12-team sample file (fictional), sources are docs 4, newsletter 3, github 2, conference 2, reddit 1; every source is under 30, so "too small to compare". Those 12 teams are 0.9% of the 1,305 signups in Jul to Nov.

## Annotated events

Recorded events only (from source_notes and spend_usd):
- 2026-08: first newsletter sponsorship, 500 USD. Activated +5 (24 to 29), visits +300, signups +35.
- 2026-10: conference sponsorship, 800 USD. Activated +5 (33 to 38), visits +200, signups +30.
- Organic-only months: Sep activated +4, visits +400; Nov activated +4, visits +200; Dec activated -1.
The event months (+5, +5) are only 1 above the organic months (+4, +4). That is within the observed noise, so **no spike is explained and no lift is claimed**. Cause unknown for every other movement.

## Recommendations

1. **Instrument and shorten the first run.** Only 41 of 300 December signups (13.7%) activated, 259 were lost, and +1 pt here adds 3.0 activated teams. Owner: head of product, with the CMO reading it. Next measurement: median time to first run and activation rate for January signups, read on 2027-02-05. Test cutting the 25-minute path before any spend.
2. **Do not buy more sponsorships on this evidence.** Event months added +5 and +5 activated against organic +4 and +4; 1,300 USD of spend (500 + 800) shows no visible lift in 6 months. Owner: CMO. Next measurement: tracked-link signups per sponsorship (UTM plus a "how did you hear" field) at day 30.
3. **Fix the paying-teams definition before reading the paid stage.** The 6 teams give a 14.6% rate with a 6.9% to 28.4% interval, and the funnel file and team file disagree (4, 5, 6, 6 in Sep to Dec versus 1, 3, 5, 6). Owner: founder with billing export. Next measurement: monthly count of new payers (not a running total) starting with the January close.

## Missing instrumentation

- Source of each signup (utm plus self-reported field) so source counts can be compared.
- Unique visitors next to visits; docs readers and prospects separated if possible.
- New payers per month, and churned teams, instead of only a running total.
- Activation timestamp so time to first run can be measured per cohort.
- Event calendar (launches, posts, sponsorships) kept in one sheet.
