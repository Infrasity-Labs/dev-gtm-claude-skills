# Example run: Onboarding Audit

A recorded run of `/growth-onboarding-audit` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Audit our onboarding. Users say it takes 25 minutes to get a first successful run and I think we lose most people before they ever see value. Review the quickstart and tell me what to fix first.

## The result

# Onboarding audit: Lattice (output of growth-onboarding-audit)

**NOTE: inputs are FICTIONAL sample files. All counts are based on sample data.** Date: 2026-12-29.

## Scope and method
**Desk audit.** The product and docs (lattice-sample.example) are fictional and cannot be opened, so the path was reconstructed from signup-flow.md and product-brief.md. **URLs opened: none.** Drop-off is the sample's 30 day analytics (1,240 visitors to the signup page). Activation assumed as in the sample: a migration run against a shadow copy within 7 days of signup (42 of 310 verified signups = 13.5 percent).

Target (shortest path to first value): land on signup, sign in with GitHub, get a ready workspace, copy one install command, run a provided sample migration against a shadow copy. Minimum about 6 actions: click GitHub, authorise, copy install command, paste and run, run the sample migration, read the result. No typing of personal data.

## Step table (current path)

Time source: the only measured time is the median signup to first successful run, 25 minutes, and it covers only users who succeeded (not those who failed). The per-step split below is **estimated** and sums to that 25 minutes.

| # | Step | Actions (fields, clicks, commands, decisions) | Time | Time source | Friction | Drop-off (measured) |
|---|------|------|------|------|------|------|
| 1 | Signup page | 8 fields (work email, name, company, size dropdown, role dropdown, password, "how did you hear" required text, phone optional) + 2 button choices = about 10 actions, 3 decisions | 3 min | estimated | required free text, no Google or SSO, no pricing or security note | 1,240 to 372 submit (30.0 percent); 868 lost |
| 2 | Email verification | open mailbox, copy 6 digit code, paste: 3 actions, context switch to email | 2 min | estimated | 10 minute code expiry, waiting for the email | 372 to 310 (83.3 percent); 62 lost |
| 3 | Workspace setup | 2 inputs (name, database type) | 1 min | estimated | ends on a blank dashboard "No projects yet" with no next step | 310 to 244 (78.7 percent); 66 lost |
| 4 | Install CLI | choose 1 of 3 methods (brew, curl, go install), select text by hand (no copy buttons), run: 3 actions, 1 decision, context switch to terminal | 5 min | estimated | no default, no copy button | 244 to 171 reported install (70.1 percent); 73 lost |
| 5 | First run | run init, write a migration by hand from the docs, run: at least 3 commands plus authoring | 14 min | estimated | hand-written migration, prerequisite knowledge assumed, errors without a recovery path (`shadow_run_failed` 57 versus `shadow_run_ok` 83 in events.csv) | 171 to 83 first success (48.5 percent); 88 lost |
| | **Total to first value** | | **25 min** | measured median, successes only | | 83 of 1,240 = 6.7 percent from signup page to first run |

Later: first run (83) to activated (42), 41 lost; funnel-monthly Nov.

## Ranked friction
Basis: users lost (measured) divided by fix effort (1 low, 2 medium, 3 high; **judgement**).
| Rank | Friction | Lost | Effort | Score |
|------|----------|------|--------|-------|
| 1 | Signup form length and required free text | 868 | 1 | 868 (caveat: visitors include people with no intent, so treat as an upper bound) |
| 2 | Install: three methods, no copy buttons | 73 | 1 | 73 |
| 3 | Blank dashboard after workspace setup | 66 | 1 | 66 |
| 4 | First run needs a hand-written migration | 88 | 2 | 44 |
| 5 | Verification code, 10 minute expiry | 62 | 2 | 31 |

## Top 5 fixes (hypotheses, no promised numbers)
1. **Cut the signup form**: remove "How did you hear about us" (required) and phone, move company size and role after signup, add Continue with Google. Verify: signup page submit rate; guard: activation rate of signups (13.5 percent today).
2. **One detected install default with a copy button**: show a single command chosen by OS, other methods behind a link. The sample A/B "quickstart-copy-button" shows 205 of 610 (33.6 percent) control versus 231 of 598 (38.6 percent) variant, evidence the change helps (significance not tested here). Verify: signup to installed rate (55.2 percent in Nov).
3. **Replace "No projects yet" with the next step**: headline, one command to copy, a link to the quickstart. Verify: workspace setup to install within 24 hours.
4. **Ship a sample migration that runs unchanged** with the init output, so the first shadow run needs no authoring. Verify: median time to first successful run (25 min today) and installed to first run (48.5 percent).
5. **Longer code expiry or a magic link for email signups**: hypothesis only; verify: verification rate (83.3 percent).

## Target path
Signup (GitHub, 2 clicks) to workspace ready to a copy button install to sample migration to first shadow run, within the first sitting.

## Metrics to verify
1. Median time to first successful run (successes and failures reported separately). 2. Step completion rates for all five steps. 3. 7 day activation (13.5 percent baseline).
