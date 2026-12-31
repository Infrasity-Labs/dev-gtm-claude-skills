# Example run: Winback Emails

A recorded run of `/growth-winback-emails` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write winback emails for people who signed up and went quiet, plus churned teams. I don't have a CRM export of dormant accounts. We are releasing Lattice 1.0 with a new shadow run feature in about six weeks. No discounts have been approved.

## The result

# Winback plan: Lattice (output of growth-winback-emails)

**NOTE: Lattice and all counts are FICTIONAL sample files. There is no dormant list: segment sizes are upper bounds derived from monthly funnel counts, and reasons are unknown. Lattice 1.0 is not released, so no email may claim its features today.** Date: 2026-12-29.

## Segments and counts
Dormant = signed up at least 30 days ago and no CLI activity in the last 30 days (activity data not provided, so counts below are upper bounds from the Jul to Oct cohorts, which are at least 30 days old).
| Segment | Count (upper bound) | Source and arithmetic | Reason hypothesis |
|---------|---------------------|------------------------|-------------------|
| A1 Never reached a first successful run | 732 | signups 214 + 238 + 266 + 291 = 1,009; first successful runs 58 + 66 + 74 + 79 = 277; 1,009 - 277 | setup friction (25 minute median among those who got through) |
| A2 First run, never activated | 140 | 277 - activated 29 + 33 + 36 + 39 = 137 | did not see the apply step or did not need it |
| B Activated, then stopped | not measured | needs last-activity per account | unknown |
| C Cloud trial, did not buy | not measured | 26 Cloud trials Jul to Oct (5 + 7 + 6 + 8) but paid_teams is a stock, so conversions are unknown | unknown (price, features, timing) |
| D Paid, then cancelled | not measured | no churn or cancellation data | unknown |

## Hook per segment
- **A1 and A2:** a true hook exists only when 1.0 ships (the new shadow run feature). Until the changelog exists the hook is "not available". The only thing that can go out now is the survey. After release, the 3 email sequence below applies.
- **B, C, D: skip winback for now.** No segment size, no known reason and no relevant change. Send only the survey to a defined sample once the lists exist. No pricing hook: no discount or changed terms are approved, so none is offered.

## Survey email (send now, also email 1 for any paid cancellation or lost pilot)
Subject (26 characters): One question about Lattice; preview (37): What stopped you? One line is enough.; body (82 words rendered)
```
Hi {first_name|there},

You signed up for Lattice a while ago and did not get to a first migration. I would like to know what stopped you.

Just reply with a line. "The install failed", "no time", "found another tool" or "not what I needed" are all useful.

I read every reply and the answers decide what we fix in the quickstart. If you would rather not hear from us, use the link below and we will not email you again.

{sender_first_name|The Lattice team}
{unsubscribe_link|<unsubscribe link>}
```
**Logging rule:** every reply is logged in the CRM as `winback_reason` (one of: install or setup, no time, another tool, not needed, other, plus the verbatim line), with the date; if there is no CRM, a shared sheet with those columns. Review monthly.

## Sequence for A1 and A2 (send only after 1.0 ships and the release notes exist)
**Day 0** - subject (18 chars): Lattice 1.0 is out; preview (35 chars): A new shadow run, and what changed.; body (79 words rendered)
```
Hi {first_name|there},

Lattice 1.0 is released. It includes the new shadow run feature, and the release notes are here: {release_notes_link|<link to the 1.0 release notes>}

You signed up earlier and did not reach a first migration. Our own numbers say setup was the slow part: the median time to a first successful run was 25 minutes, and that counts only the people who got there. If that is what stopped you, check the release notes for setup changes and try again:

{install_command|<install command from docs>}

{sender_first_name|The Lattice team}
{unsubscribe_link|<unsubscribe link>}
```

**Day 7** - subject (23 chars): What a shadow run shows; preview (42 chars): A real output, no setup needed to read it.; body (66 words rendered)
```
Hi {first_name|there},

Here is what a shadow run prints when it works: the lock risk of your migration, the estimated duration, and a pass or fail result, all on a copy of your database.

{sample_output|<paste a real shadow run output from the product; do not invent one>}

You do not need to apply anything: a shadow run never changes your real database. If you want to see this on your own migration, the command is:

{shadow_run_command|<shadow run command from docs>}

{sender_first_name|The Lattice team}
{unsubscribe_link|<unsubscribe link>}
```

**Day 21** - subject (22 chars): Last note from Lattice; preview (38 chars): No more emails about this after today.; body (73 words rendered)
```
Hi {first_name|there},

This is my last note about coming back to Lattice. If a first shadow run is still something you want, the quickstart is here: {quickstart_link|<quickstart link>}

If not, no problem. You will not get more emails about this from us, and you can also unsubscribe from everything below.

If you tell me in one line why Lattice was not a fit, I will read it and it will help us.

{sender_first_name|The Lattice team}
{unsubscribe_link|<unsubscribe link>}
```

Each email has one call to action (day 0: the release notes link; day 7: the shadow run command; day 21: the quickstart link). Placeholders in angle brackets must be filled from the real release notes, docs and a real output; no sample output is invented.

## High-value variant
For dormant accounts at companies with 100 or more employees or with prior usage above 20 shadow runs: a short personal note sent by the founder, only if the founder actually sends it.
"Hi <first name>, I am <founder name> from Lattice. You tried Lattice on <date> and ran <n> shadow runs. We have just shipped 1.0 with the new shadow run feature: <release notes link>. If something stopped you earlier I would like to hear it. A reply goes straight to me."
The sample files contain no dormant accounts at this size to apply it to (Northwind, Harbor and Quill are active in the last 30 days).

## Exclusions and cool-down
Exclude: anyone who unsubscribed or asked not to be contacted; open support issues; a confirmed switch to a competitor; current customers and active pilots; accounts that became active again; anyone who received a winback email in the last 90 days (cool-down). Stop the sequence at the first reply, click through to activity or unsubscribe.
Consent for non-transactional mail to old signups needs a legal check (not done here); every email carries an unsubscribe link.

## Metrics
- Reactivation: a first successful shadow run (A1) or an applied migration (A2) within 14 days of the email. This is an action, not an open.
- Reply rate, unsubscribe rate, complaint rate, and revenue recovered (none expected in this pass: no paid segment sized).
- Open rate is directional only.
- Holdout: 20 percent of each segment gets no email; with segment sizes unknown, the holdout is feasible only after counts exist.
