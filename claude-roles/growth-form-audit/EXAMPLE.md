# Example run: Form Audit

A recorded run of `/growth-form-audit` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> People abandon our signup page. Audit the form and tell me which fields we can cut. Sales wants company size and role, I'm not sure anyone uses them.

## The result

# Signup form audit: Lattice (output of growth-form-audit)

**NOTE: the product and its signup page are FICTIONAL. All data is based on sample data (signup-flow.md).** Date: 2026-12-29.

## Method and URLs opened
Desk audit from the sample description. **URLs opened: none** (the page is fictional). Observed conversion of this step: 372 submits / 1,240 visitors = 30.0 percent (last 30 days). No field-level analytics exist, so all rankings are judgement. Field usage was **not confirmed with anyone**, so every cut below is **provisional until the field owner answers** (question listed at the end).

## Field table
Scores: friction 1 to 3 (typing effort, sensitivity, dropdown, mobile pain), value 1 to 3 (needed to create the account or route safely). Required status as in the sample.

| Field | Required | Downstream use | Friction | Value | Decision |
|-------|----------|----------------|----------|-------|----------|
| Work email | yes | account identity, verification code, company inference | 1 | 3 | keep |
| Full name | yes | greeting, account record | 2 | 1 | defer (ask after verification) |
| Company name | yes | workspace label, sales context | 2 | 1 | infer from email domain, do not ask |
| Company size (dropdown) | yes | sales routing (use unknown) | 2 | 1 | defer to the moment a team is created |
| Role (dropdown) | yes | segmentation (use unknown) | 2 | 1 | defer to the moment a team is created |
| Password | yes | email-path login | 2 | 3 | keep for the email path only (GitHub path has none) |
| How did you hear about us (required text) | yes | attribution (use unknown) | 3 | 1 | cut; replace later with an optional one-click choice |
| Phone number | no | sales contact (use unknown) | 3 | 1 | cut |

Cut candidates are the ones with friction 3 and value 1 or friction above value (rule of step 3).

## Mechanics checklist
Verdict values: pass, fail, or not verifiable (the page cannot be opened, so only what the description states is judged).
| Item | Verdict | Evidence |
|------|---------|----------|
| Social login first | pass for GitHub (listed first); fail for Google (absent) | sample: Continue with GitHub, Continue with email, no Google or SSO |
| Password requirements shown | not verifiable | not stated in sample |
| Inline validation | not verifiable | not stated |
| Autofill attributes | not verifiable | not stated |
| Tab order | not verifiable | not stated |
| Error messages say how to fix | not verifiable | not stated |
| No CAPTCHA before submit | not verifiable | not stated |
| No forced marketing consent mixed with terms | not verifiable | not stated |

## Trust and expectation signals
- Pricing visibility: missing ("no pricing note", sample). Security note: missing. What happens next (a 6 digit code arrives, valid 10 minutes): not stated on the page per the sample. Privacy link: not verifiable.

## Recommended form
1. Buttons: Continue with GitHub, Continue with Google, Continue with email.
2. Email path fields: work email, password (requirements shown) - 2 fields instead of 8.
3. One line under the button: "Open source core is free. Cloud is 40 USD per seat per month, 3 month pilot 600 USD flat" (prices from the product brief) and a link to the security page; "We send a 6 digit code that works for 10 minutes".
4. Keep terms and privacy links; keep any legally required consent as is.

## Progressive profiling plan
| Field | When to ask |
|-------|-------------|
| Full name | first screen after verification (prefilled from GitHub if available) |
| Company | inferred from email domain, confirm on workspace setup |
| Company size, role | when the user creates a team or invites a teammate |
| How did you hear | optional one-click choice after the first successful run |
| Phone | only if the user books a call or asks for a pilot |

## Test plan
Control: the current form. Variant: the recommended form. Primary metric: submit rate of the signup page (30.0 percent baseline). Guard metric: signup quality, meaning verified signups that activate (42 of 310 = 13.5 percent in Nov); fewer fields can add low-intent signups, so stop if the activation share falls below the baseline range. No lift is predicted; no lift study was quoted.

## Question for the owner
Who uses company size, role and phone, and for what? Decisions marked cut or defer become final only after the answer.
