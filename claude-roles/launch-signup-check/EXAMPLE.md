# Example run: Signup Check

A recorded run of `/launch-signup-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Test the signup flow. Will the signup hold up on launch day (Lattice 1.0, 2027-03-10)? Check onboarding before we launch.

## The result

# Signup check: Lattice 1.0 (website/signup-check-2026-12-29.md)

Scope statement: the Lattice signup (https://lattice-sample.example/signup) is fictional and does not respond, so the Lattice path is a walkthrough plan with every step marked "not tested". To give the step log real measurements, one real public signup page, https://auth.atlasgo.cloud/signup (Atlas Cloud), was loaded as a labelled stand-in. It was only loaded; no form was filled or submitted and no account was created. Stand-in numbers say nothing about Lattice. Lattice numbers below are sample data.

## Test path and finish line

1. Arrive from a launch link with a UTM, for example `https://lattice-sample.example/1-0?utm_source=hackernews&utm_medium=launch&utm_campaign=lattice-1-0`.
2. View the launch page.
3. Start signup (`/signup`).
4. Confirm the email.
5. Reach the product (Lattice Cloud dashboard).
6. Install the CLI.
7. First success. Finish line: a migration planned, run in a shadow run and applied on a test database, with a visible lock risk and duration report.

Sizing from sample files: the brief says 310 signups a month; the launch-week CSV shows 545 signups on 2027-03-10 alone (190 + 260 + 35 + 12 + 48), against a baseline of 41 to 44 a day. That is about 12 to 13 times a normal day (sample numbers).

## Step log (URL, seconds, notes, device)

### A. Lattice (sample host), not tested

| Step | Device | URL | Seconds | Notes |
|---|---|---|---|---|
| 1 Arrive with UTM | desktop 1440 px | lattice-sample.example/1-0?utm_... | not tested | host does not resolve |
| 1 Arrive with UTM | phone 390 px | same | not tested | same |
| 2 View launch page | desktop / phone | lattice-sample.example/1-0 | not tested | |
| 3 Start signup | desktop / phone | lattice-sample.example/signup | not tested | no response from host |
| 4 Confirm email | desktop / phone | n/a | not tested | no test inbox supplied |
| 5 Reach product | desktop / phone | n/a | not tested | |
| 6 Install CLI | n/a | n/a | not tested | |
| 7 First success | n/a | n/a | not tested | known number to compare: 25 minutes (brief, user reports, not measured here) |

### B. Stand-in: real public pages, load only (Atlas), measured 2026-12-29

Browser tool: headless WebKit tab, full navigation time to load event, viewport set to 1440 px wide (desktop) and 390 px wide (phone). Times include this sandbox's network path and are noisy; treat as rough.

| Step | Device | URL | Seconds | Notes |
|---|---|---|---|---|
| Arrive from link with UTM and see page | desktop 1440 | https://atlasgo.io/pricing?utm_source=banner&utm_campaign=launch | 12.3 | page title "Pricing Plans, Atlas, Database Schema as Code" (separators simplified); URL kept the UTM after load |
| Open signup page | desktop 1440 | https://auth.atlasgo.cloud/signup | 33.6 | title "Atlas Cloud"; first visit, cold |
| Arrive from link with UTM | phone 390 | https://atlasgo.io/pricing?utm_source=banner&utm_campaign=launch | 8.1 | viewport width read back as 390 |
| Open signup page | phone 390 | https://auth.atlasgo.cloud/signup | 12.2 | |

Transport-only cross-check with `curl` and a desktop then an iPhone user agent (time to complete HTML download, no rendering, no scripts):

| URL | Device UA | HTTP | Seconds (total) | Bytes |
|---|---|---|---|---|
| https://atlasgo.io/pricing?utm_source=banner&utm_campaign=launch | desktop | 200 | 1.44 | 394,058 |
| https://auth.atlasgo.cloud/signup | desktop | 200 | 1.32 | 18,216 |
| https://atlasgo.io/getting-started | desktop | 200 | 0.13 | 578,668 |
| https://atlasgo.io/pricing?utm_source=banner&utm_campaign=launch | iPhone | 200 | 0.16 | 394,058 |
| https://auth.atlasgo.cloud/signup | iPhone | 200 | 0.52 | 18,216 |
| https://atlasgo.io/getting-started | iPhone | 200 | 0.11 | 578,668 |

Observation: the browser load times (8 to 34 seconds) are far above the curl times (0.1 to 1.4 seconds), so the browser figure here mostly measures the sandbox and third-party scripts and is unreliable as an absolute. The method is what carries over to Lattice: measure with a real browser on a normal connection, repeat three times, report the median.

## Technical edge checks

| Check | Result |
|---|---|
| Signup page load time (Lattice) | not tested |
| Bad email and long name errors | not tested (no form submission permitted) |
| UTM survives to the signup record | not tested for Lattice. Stand-in: the UTM stayed in the page URL after load on atlasgo.io; whether it reaches a signup record could not be seen without submitting. |
| Confirmation email arrival, speed, spam folder | not tested (no account created, no test inbox) |
| Password rules, social login, stated rate limits | not tested |

## Trust checks

| Check | Result |
|---|---|
| HTTPS | Stand-in: https://auth.atlasgo.cloud/signup served over HTTP/2 via CloudFront with status 200. Lattice: not tested. |
| Privacy and terms links, data statement | not checked on either (signup page body not read for these); mark to check on Lattice. |
| Credit card demanded too early | Lattice: not tested. Pricing context: the Atlas pricing page showed "Start a Free Trial" linking to the signup page (https://atlasgo.io/pricing). Lattice should avoid a card before the first success. |

## Install result

not tested. Lattice has no real binary or docs. The 25 minute figure is from user reports in the brief and was not measured. Test when the 1.0 build exists: clean container, time from the docs link to the first shadow run, three runs, report the median.

## Findings table

Effort values are guesses.

| Priority | Issue | Fix | Effort (guess) |
|---|---|---|---|
| P0 | Nothing about the Lattice path is verified; the signup URL has no live site yet | Stand up the signup and run this walkthrough on staging at least 2 weeks before 2027-03-10 | 4 h to run |
| P0 | Launch day expects about 12 to 13 times baseline signups (sample) and no load or rate-limit test exists | Get written permission, then run a staging load test at 15x the baseline signup rate; never load-test production without permission | 8 h |
| P1 | 25 minute quickstart (brief) loses activated users: 310 signups led to 42 activated (13.5 percent, sample) | Cut to a copy-paste path with one install command and a sample database; target a measured time, publish only after measuring | 16 h |
| P1 | UTM may be dropped before the signup record | Persist `utm_*` in a first-party cookie and write it to hidden form fields; verify one record per source | 3 h |
| P1 | Confirmation email speed and spam placement unknown | Test with an inbox you control at two providers; set SPF, DKIM and DMARC for the sending domain | 3 h |
| P2 | Mobile layout and form errors untested | Walk the flow at 390 px; fix tap targets and error text | 3 h |
| P2 | Trust links (privacy, terms) unverified | Add footer links and a one-line data statement on the signup page | 1 h |

## Monitoring and fallback

- Daily funnel view during launch week: visits, signups, confirmed, installed, first success, by `utm_source`, compared with the baseline from the CSV (about 41 to 44 signups a day, sample).
- Alert: signup error rate above 2 percent for 5 minutes, or confirmation emails delayed beyond 5 minutes; page to the on-call.
- On call: founder on duty, name to confirm (the brief lists 3 people and no names). Backup: second founder, name to confirm.
- Fallback: if signup or email fails, switch the primary button to "Join the waitlist" (a plain email form) and send the CLI install link directly, since the open source core needs no account. Rollback: revert the launch page to the old home page.
- Not tested: any of the above alerts; they are a plan.

## Sources opened
- https://auth.atlasgo.cloud/signup (loaded only)
- https://atlasgo.io/pricing (loaded only)
- https://atlasgo.io/getting-started (curl timing only)
- lattice-sample.example (fictional, no response)
