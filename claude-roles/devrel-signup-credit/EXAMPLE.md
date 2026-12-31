# Example run: Signup Credit

A recorded run of `/devrel-signup-credit` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Which DevRel work actually drives signups? And set up utm tracking so next month we can answer properly.

## The result

# Signup credit: November 2026 (sample run, based on FICTIONAL sample data)

Source: devrel-metrics.csv and product-brief.md (invented numbers). Signup form fields, self-reported answers and sales notes on how teams found the product were not supplied, so those views are marked not available rather than estimated.

## Channel definitions
DevRel owned: content (blog, tutorial, video), events, community (Discord), social (X and LinkedIn). Other marketing: none in the data. Organic search and direct: a baseline row exists but is all zeros. Unknown: signups whose path is not stated.

## Attribution rules
1. First touch (utm or referrer at signup): main view, but the data states utm only for social (notes: utm=social).
2. Self-reported "how did you hear": main view in principle; not captured in the data, so not available.
3. Last touch: not available (no per-signup data, only monthly row totals).

## Results by rule
| channel | signups | activated | paying | path stated? |
|---|---|---|---|---|
| Social | 69 | 9 | 1 | yes, utm=social (first touch, high confidence) |
| Content (4 pieces) | 186 | 35 | 4 | channel labelled, method not stated |
| Events (2) | 37 | 8 | 1 | channel labelled, method not stated |
| Community | 18 | 4 | 0 | channel labelled, method not stated |
| Organic search and direct | 0 | 0 | 0 | row exists, all zeros |
| Total | 310 | 56 | 6 | |

Reconciliation: signups 310 and paying 6 equal the brief totals. Activated is 56 in the rows against 42 in the brief, a gap of 14 unresolved; I report the rows and flag the gap.
Untraceable share (path not stated): content 186 + events 37 + community 18 = 241 of 310 signups = 77.7%. The formal unknown channel shows 0, but an organic baseline of zero is not credible, so the true unknown share cannot be measured from this file.

## Credited versus influenced (never added together)
- DevRel credited, tracked path (utm=social): 69 signups, 9 activated, 1 paying team. Confidence: high for the tracked path, but note that the visit-to-signup rate for social is 69/270 = 25.6%, far above other rows, so this needs a check.
- Row-labelled DevRel channels with method not stated: 241 signups, 47 activated, 5 paying teams. Confidence: low until the method is confirmed. I do not count them as credited.
- DevRel influenced (self-reported or account notes): not available. No self-reported field or sales notes were supplied.

## Confidence notes
Dark social, a talk that leads to a later search, and docs visits without cookies will all land in organic or unknown and under-count DevRel. Events are the likeliest case: the PgDay room had 120 attendees and 45 conversations, but the signups cannot be tied to them without an event link. The unknown share is not assigned to DevRel.

## Tracking fixes
| item | convention | owner | date (proposal) |
|---|---|---|---|
| utm_source | channel family: blog, docs, youtube, x, linkedin, discord, event-<slug> | DevRel | 2027-01-08 |
| utm_medium | content, social, community, event, email | DevRel | 2027-01-08 |
| utm_campaign | <yyyy-mm>-<short-topic>, for example 2027-01-gha-tutorial | DevRel | 2027-01-08 |
| Signup question "How did you hear about us" (required) | options: search, blog or docs, talk or event, video, GitHub, Discord or Slack, X or LinkedIn, friend or colleague, other (free text) | engineering | 2027-01-15 |
| Landing page per event | lattice event slug with its own utm and a short code on slides | DevRel | before the next event |
| Short code per champion | code field on signup, with their disclosed link | DevRel | 2027-02-01 |
| Onboarding question to every new paying team | "Where did you first hear of us and who recommended it?" recorded on the account | founder or sales | 2027-01-15 |

Consent: if a cookie or analytics script is used for first touch, show a consent notice and respect opt-out; use only the fields above, no invasive tracking.

## Management summary
- Credited to DevRel with a tracked path: 69 signups, 9 activated, 1 paying team (social, utm).
- 241 of 310 signups (77.7%) have a channel label but no stated method; they are shown separately, not credited.
- Influenced counts: not available, because no self-reported data exists yet.
- Limits: the file has no organic baseline, no self-reported source, and activated differs from the brief (56 vs 42). Sample data, not real.
- Next: ship the utm convention and the required signup question, three tracking changes with owners above.
