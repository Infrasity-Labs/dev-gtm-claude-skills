# Example run: Welcome Email

A recorded run of `/growth-welcome-email` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our welcome email is 'Welcome to Lattice, check the docs'. Write a better one for developers. It should come from me, the founder.

## The result

# Welcome email: Lattice (output of growth-welcome-email)

**NOTE: Lattice is FICTIONAL. Numbers come from sample data. The install command and the troubleshooting link are placeholders in angle brackets because the sample files give no command syntax.** Date: 2026-12-29.

## Goal and trigger
- One goal: the new user reaches a first successful shadow run. Confirming event: `shadow_run_ok`.
- Baseline: 83 first successful runs from 310 verified signups in Nov (26.8 percent), 25 minute median among those who succeed (sample). Current email: plain text "Welcome to Lattice, check the docs" with one link, sent immediately. Nothing else is measured about it.
- Trigger: send right after the email is verified (not at form submit), delay 0 to 5 minutes. Suppress if the user already has a `shadow_run_ok`.

## Subject lines (all under 50 characters, no emojis, no caps)
| # | Angle | Subject | Characters | Note |
|---|-------|---------|-----------|------|
| 1 | Outcome | Your first safe migration, today | 32 | recommended A/B pair |
| 2 | Plain | Welcome to Lattice: one step | 28 | |
| 3 | Question | What are you migrating, {first_name}? | 37 | |
| 4 | Short command | Run your first shadow run | 25 | A/B pair |
| 5 | Personal | From the founder: start here | 28 | |

Recommended: 1. A/B pair: 1 (outcome) versus 4 (short command), because they differ in angle only and share the same body. Subject 3 needs the `first_name` fallback "What are you migrating?".

## Email body (plain text, 92 words rendered with the example values below, 94 with the raw tokens)
```
Hi {first_name|there},

You signed up to run {database_type|database} migrations safely. One step gets you to a result. Install the CLI:

{install_command|<install command from docs>}

Then run a migration of yours, or the sample one if it ships with the CLI, on a shadow copy. You will see the lock risk and the estimated duration before anything touches your real database.

If the install stops, this page covers the most common failure: {troubleshooting_link|<link to the install troubleshooting doc>}

Hit reply and tell me what you are migrating. I read these.

{sender_first_name|The Lattice team}
Founder, Lattice
```
Example render: first_name = Alex, database_type = PostgreSQL, sender = Sam (placeholder, the sender name was not given). Footer for the HTML and plain version: "You get this once because you created a Lattice account. Manage email preferences: <link>. Lattice, <postal address>." Whether this email counts as transactional or marketing mail needs a legal check that was not done here; the footer is included to be safe.

HTML note: HTML is not required. Use a plain text-style HTML with no images, one command in a code block, links short, no tracking pixel needed for the goal metric.
Reply line: "I read these" is only true if the founder confirms a monitored inbox. This was assumed and must be confirmed before sending; if not confirmed, replace the line with "Questions? Reply and the team will see it" only when that is true, or remove it.
Single call to action: the install command. The one link is the troubleshooting fallback, not a second CTA.

## Tokens and fallbacks
| Token | Source | Fallback |
|-------|--------|----------|
| first_name | signup form full name | "there" (subject: drop the name) |
| database_type | workspace setup (PostgreSQL or MySQL) | "database" |
| install_command | the install method for the user OS if known | the docs link to the install page |
| troubleshooting_link | install troubleshooting doc | docs home |
| sender_first_name | the sender account | "The Lattice team" |

## Suppression rules
Do not send before verification; skip if `shadow_run_ok` exists; skip if the address bounced or the user unsubscribed; send once only.

## Success metrics and test plan
- Click rate on the install command or troubleshooting link (CTA clicks).
- First successful run within 24 hours of the send, for recipients versus a holdout. At about 310 verified signups a month a 20 percent holdout is about 62 people, so only a large effect would show; treat results as directional and run two months.
- Reply count and unsubscribe rate as guards. No targets are set: the data gives no basis for one.
