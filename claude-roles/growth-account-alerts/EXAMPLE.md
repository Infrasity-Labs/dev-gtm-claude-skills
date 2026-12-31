# Example run: Account Alerts

A recorded run of `/growth-account-alerts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Set up alerts so I (founder, doing all the sales) hear about free accounts that look ready to buy, in Slack. Keep it quiet: I can only handle a few a day.

## The result

# Account alerts for Lattice (based on FICTIONAL sample data), date 2026-12-29

No outside sources used. Triggers are hypotheses derived from the usage fields in `accounts-usage.csv` (fictional); no PQL model file was available. Channel: Slack webhook, email fallback. Owner: the founder (one person, same-day response).

## Trigger table
Eligibility for every trigger: company domain (not a free mail domain), plan is free (not paid, not pilot), no open deal in the CRM, account in the ICP range of 20 to 300 employees unless noted. Dedupe: one alert per account per trigger per 14 days.

| id | Event | Threshold | Window | Eligibility extras | Dedupe |
|---|---|---|---|---|---|
| T1 Hot score | Account PQL score crosses 60 (model in `product-led-sales/pql-scoring-*.md`; not present, so use the model from the pql-scoring test: score 60 or more) | score >= 60, was below 60 yesterday | daily check | the base eligibility | 14 days per account |
| T2 Team spread | Distinct active users from the same domain reach 3 or more | users >= 3, previously < 3 | rolling 30 days | base eligibility | 14 days |
| T3 Approvals tried | First use of the approvals trial | approvals trial = yes for the first time | event based | base eligibility | once per account |
| T4 Security or SSO interest | Security page views 2 or more, or any SSO page view | 2+ security or 1+ SSO views | rolling 7 days | base eligibility, but the 300 employee cap is lifted because large companies ask security questions | 14 days |
| T5 Usage doubling | Shadow runs this week at least 2x last week | shadow runs >= 2x and last week >= 10 | week over week | base eligibility | 14 days |
| T6 Failed run on production database | Failed shadow run on a production database | needs an environment property on `shadow_run_failed` | event based | NOT BUILDABLE today: the sample event `shadow_run_failed` has db_type and error_code only; add an env property first | n/a |
| T7 Limit or invoice event | Plan limit reached | no plan limits are defined in the brief | n/a | NOT DEFINED: skip until limits exist | n/a |

T5 needs weekly data that the 30 day snapshot does not hold; it is specified but cannot be tested on the sample.

## Alert texts (Slack, 5 lines or fewer, no personal data)
T1 hot score:
```
HOT ACCOUNT: Northwind Freight (score 90, 240 employees)
88 shadow runs, 41 migrations applied, 14 users in 30 days
Tried approvals; viewed pricing 6x, security 4x, SSO 3x
Next: reach out to the account owner today, offer help, do not pitch
Account view: <link to account page>
```
T2 team spread:
```
TEAM SPREAD: Harbor Health has 6 active users in 30 days (rule: crossed 3)
4 invites sent, 33 shadow runs, 12 migrations applied
Why it matters: a team is adopting it, a lead may be involved
Next: ask the power user who owns migrations
Account view: <link>
```
T3 approvals tried:
```
APPROVALS TRIAL: Northwind Freight used the approvals trial
Facts: approvals trial = yes, 14 users, 3 teams, 88 shadow runs
Why it matters: approvals and audit log are Cloud (paid) features
Next: offer a walkthrough of Cloud approvals
Account view: <link>
```
T4 security or SSO interest:
```
SECURITY INTEREST: Harbor Health viewed security 9x and SSO 5x
33 shadow runs, 12 applied, plan free
Why it matters: usually a compliance check before purchase; SSO is on the custom plan
Next: send the security summary and offer a call with the founder
Account view: <link>
```
(In the sample, Quill and Tilework also used approvals but already pay or pilot, so T3 does not fire for them. The snapshot has no first-use dates and no prior-week values, so the "first time" and "was below" conditions are checked by the production query, not by this sample.)

## Routing
- Owner: founder for all accounts at this size; if a second seller joins, route by region then size. Fallback owner: the growth lead, who confirms with the founder.
- Quiet hours: none between 09:00 and 18:00 local; outside those, T2 and T5 go into the next morning digest, T1, T3 and T4 still post but silently.
- Daily digest option for T2 and T5 at 09:00.
- Daily cap: 5 alerts per day; extra alerts roll into the digest.

## Noise controls
- Cap of 5 per day, dedupe of 14 days.
- Bad fit reaction: an emoji reaction in Slack or a button suppresses that account for 90 days and records a reason.
- Weekly review of alert precision: of the alerts sent, how many led to a conversation.

## Response playbook
- First reply within the same business day (stated capacity).
- Opener: "Hi, I am [name] from the Lattice team. I noticed your team has been running shadow runs on Lattice. I am not here to pitch; if anything is slow or unclear I can help." Disclose that you are from the vendor, refer to their use of the tool only at the aggregate level, help first.
- Only contact the account owner or the user who signed up, using the address they gave at signup, with the privacy policy basis confirmed. A human decides to send; nothing is sent automatically.
- Log the outcome in the CRM (talked, no reply, bad fit) and close the alert.

## Engineering spec and test cases
- Query: daily at 08:30 UTC from the accounts table: for each company-domain free account compute fields used in T1 to T5; compare to the previous day; emit a payload {account, trigger, facts, score, link}.
- Schedule: daily, plus event-triggered for T3.
- Payload: account name, counts, no emails or user names.
Test cases on the sample (30 day snapshot, treated as the current day):
| Account | Plan | Expected alert |
|---|---|---|
| Northwind Freight | free | T1 (score 90), T3, T4 |
| Harbor Health | free | T1 (score 80), T4; T3 no (approvals trial = no) |
| Quill Analytics | pilot | none (not free) |
| Tilework | paid | none (not free) |
| Brightloop | free | none (score 15, 4 users) |
| Okra Labs | free | none |
| Mapleford | free | none |
| gmail.com cluster | free personal | none (personal-email users are never alerted as sales leads) |

With the cap of 5, this gives at most 5 alerts (T1 and T3 and T4 for Northwind, T1 and T4 for Harbor), exactly the daily cap; after dedupe T3 and T4 for Northwind may be merged into one alert listing multiple triggers.

## Review metrics
Precision (alerts that led to a conversation / alerts sent), conversion to pilot within 60 days, median time to first response, number of bad fit suppressions with reasons, alerts per week.
