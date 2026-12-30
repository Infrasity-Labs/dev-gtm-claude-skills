# Example run: Content Reach

A recorded run of `/devrel-content-reach` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Which of our posts and videos actually worked in November? Tell me what to keep, fix or retire.

## The result

# Content reach report: November 2026 (sample run, based on FICTIONAL sample data)

Source: the four content rows in devrel-metrics.csv. Invented numbers. Funnel: signup, activated, paying team.

## Inventory and data sources
| piece | published | format | metric source | page |
|---|---|---|---|---|
| Post: Safer Postgres migrations | 2026-11-04 | blog | CSV row (visits, signups, activated, paying); attribution method not stated | URL not supplied, page not opened |
| Tutorial: Lattice with GitHub Actions | 2026-11-12 | docs | same | page not opened |
| Post: Migration lock explainer | 2026-11-19 | blog | same | page not opened |
| Video: 5 minute shadow run demo | 2026-11-24 | youtube (150 USD) | same | page not opened |

Not tracked: time on page or scroll, search impressions and clicks, and per-piece utm. The Lattice site is fictional, so no page could be opened and all page-level comments below are hypotheses. Persona per piece is not stated.

## Age normalisation
Visits are assumed to be cumulative from publish date to 2026-11-30 (not stated in the data). Per-week visits = visits / (days live / 7): Safer 1400 / (26/7) = 377; GitHub Actions 980 / (18/7) = 381; Lock explainer 2100 / (11/7) = 1,336; Video 600 / (6/7) = 700. A first-30-days basis is not possible because every piece is under 30 days old.

## Metrics table
| piece | visits | visits per week | signups | signup rate | activated | activation rate | paying |
|---|---|---|---|---|---|---|---|
| Safer Postgres migrations | 1,400 | 377 | 52 | 52/1400 = 3.7% | 9 | 9/52 = 17.3% | 1 |
| GitHub Actions tutorial | 980 | 381 | 61 | 61/980 = 6.2% | 14 | 14/61 = 23.0% | 2 |
| Lock explainer | 2,100 | 1,336 | 40 | 40/2100 = 1.9% | 4 | 4/40 = 10.0% | 0 |
| Shadow run video | 600 | 700 | 33 | 33/600 = 5.5% | 8 | 8/33 = 24.2% | 1 |
| Median of the group | | 540.5 | | 4.6% | | 20.2% | |

No piece is under 100 visits, so none is excluded as low-sample.

## Classification
Rule: reaches = visits per week at or above the median (540.5); converts = signup rate at or above 4.6% and activation at or above 20.2%.
| piece | reaches | converts | class | call |
|---|---|---|---|---|
| Shadow run video | yes | yes | reaches and converts | keep and promote |
| Lock explainer | yes | no | reaches, does not convert | fix the bridge to the quickstart |
| GitHub Actions tutorial | no | yes | converts, low reach | redistribute |
| Safer Postgres migrations | no | no (3.7% and 17.3%, both just under the median) | neither by the rule | merge: fold into the lock explainer; keep the URL with a redirect. It still brought 1 paying team, so do not delete without review |

## Top and bottom pieces (overlap because there are only 4 pieces; ranked by activated users)
Top 3: GitHub Actions tutorial (14), Safer Postgres (9), Shadow run video (8). Bottom 3: Lock explainer (4), Shadow run video (8), Safer Postgres (9). One fix each (all unverified, pages not opened):
- GitHub Actions tutorial: put the workflow file link in the blog posts and Discord #help; the tutorial converts best but reaches 381 visits per week.
- Safer Postgres migrations: add a quickstart link with a utm at the end; 17.3% activation suggests visitors do not reach a working first run.
- Shadow run video: add the video to the docs shadow run page; it converts at 24.2% but has only 600 visits in 6 days.
- Lock explainer: add a closing section that links to the quickstart with a utm; 2,100 visits and 1.9% signups point to a weak call to action.

## Patterns
- Hands-on formats (tutorial, video) convert better than explainer posts: 23.0% and 24.2% activation against 17.3% and 10.0%. This is a hypothesis: only 2 against 2 pieces.
- Explainers reach more per week (1,336) than tutorials (381). Hypothesis: fewer than 3 pieces.
No trend is claimed.

## Action list
| action | owner |
|---|---|
| Add quickstart link with utm to all posts (rule for next quarter) | DevRel |
| Fix lock explainer call to action | content owner |
| Redistribute GitHub Actions tutorial in Discord and social | DevRel |
| Merge Safer Postgres into the lock explainer | content owner |
| Start tracking time on page, search impressions and per-piece utm | marketing ops |

Views are not success without activation: reach is read together with the activation column.
