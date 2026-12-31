# Example run: Homepage Review

A recorded run of `/cmo-homepage-review` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We get about 5,200 docs visits a month and 310 signups, but only 42 activate. Can you review our homepage and tell us why visitors do not sign up? Give me fixes I can ship before the 1.0 launch in six weeks.

## The result

# Homepage review: Lattice (FICTIONAL product), 2026-12-29

Source of this review: pasted copy and screenshot descriptions in `lattice-homepage-copy.md`. The live site `lattice-sample.example` is fictional and was NOT opened. Load time: not measured. Funnel numbers are based on sample data (`monthly-funnel.csv`). Assumed audience (no ICP doc supplied): backend engineers and platform leads at companies with 20 to 300 engineers, from `product-brief.md`.

## First screen capture notes
**Desktop (1440 x 900, from the supplied description)**
- Nav: logo, Product, Solutions, Resources, Pricing, Docs, GitHub (1.9k), Sign in, Get started.
- Headline: "Reimagine database change for the modern engineering organization."
- Sub-headline: "Lattice is the next-generation migration platform that empowers teams to ship schema changes with confidence, speed and control."
- Primary CTA "Get started"; secondary "Book a demo".
- Visual: abstract gradient of nodes. No code, terminal or install command.
- Under the CTAs: 6 greyed logos, "Trusted by innovative teams".

**Mobile (390 x 844, from the supplied description)**
- Logo and hamburger. GitHub star count hidden in the menu.
- Headline wraps to 5 lines; sub-headline hidden.
- One button, "Get started". Logos and "Book a demo" are below the fold. Gradient fills the lower half.

## 5 second test
Using only the first screen:
- What it does: "something about database change". I could not say it runs migrations, or that it is a CLI. NOT ANSWERABLE.
- For whom: "modern engineering organization". No role, database or size. NOT ANSWERABLE.
- What to do next: click "Get started". I cannot tell if that installs, signs up or books a call. PARTLY answerable.
Result: 1 of 3 answered.

## Scorecard with reasons (1 = poor, 5 = excellent)
| Category | Score | Reason |
|---|---|---|
| Clarity of the claim | 1 | Headline and sub-headline use "reimagine", "next-generation", "empowers"; neither says migration, CLI or safety. |
| Specificity | 1 | No database, language or number on the homepage. PostgreSQL, MySQL and SQLite (beta) appear only in docs. |
| Proof | 1 | One anonymous testimonial ("A happy customer, Fintech company"), logos with unknown permission, an unsourced "Up to 10x faster". |
| Time to try | 1 | No install command or demo on the page; the quickstart is a 25 minute guide per the brief. |
| Call to action clarity | 2 | One clear button, but the label "Get started" does not say what happens next. Mobile loses "Book a demo". |
| Technical credibility | 2 | Docs and GitHub (1.9k, sample) are in the nav, which helps. No code or terminal visual; mobile hides the star count. |
| Trust | 2 | Pricing teaser is clear and open source is claimed, but the footer has no security page or status page, and the Apache-2.0 licence is visible only in the README. |
| Mobile | 2 | Five-line headline, hidden sub-headline, empty gradient taking half the screen; the key trust signal (stars) is hidden. |

Total: 12 of 40.

## Peer comparison (URLs opened 2026-12-29)
- Atlas, https://atlasgo.io/ : headline "Agents propose. Atlas plans. You approve." and "The safest way to change a database."; sub-headline "Atlas is Terraform for databases..." names data loss, locks and breaking changes; buttons "Get started" and "Book a demo"; a code and terminal mock-up in the hero; a named customer story quote with name and title ("Ken Koch, Director of Engineering"); nav has Docs, Pricing, Sign in, Sign up. What it makes obvious that we do not: the analogy (Terraform), the specific risk (locks, data loss), and a visible product mock-up.
- Flyway Community, https://www.red-gate.com/products/flyway/community/ : "Database migrations made easy", "Get up and running in 5 minutes", a visible command (`flyway migrate -url=... -user=... -password=...`), "60+ database platforms", "Plain SQL", named quotes with name and role, a live feed of GitHub issues and releases. What it makes obvious that we do not: time to first run, the exact command, breadth of databases and a free download button.
Both name the problem or the command in the first screen. Our first screen names neither.

## Unsupported claims
1. "Up to 10x faster migrations": no source, no footnote, no baseline. Remove or source with a measured, reproducible benchmark.
2. "Trusted by innovative teams" with 6 logos: the 6 design partners have not all agreed to be named (permission unknown). Show only logos with written permission.
3. Testimonial "Lattice changed how we think about migrations", from "A happy customer, Fintech company": no name, role or link, so it cannot be checked. Replace with an approved named quote (see `cmo-case-studies`).
4. "Safe", "Fast", "Scalable" cards: adjectives, no numbers or evidence.
5. "Open source forever": the licence (Apache-2.0) is not shown on the homepage. "Forever" is a promise; reword or point to the licence.
6. "Next-generation", "with confidence, speed and control": not supported by anything on the page.

## Top 5 fixes
| # | Change | Effort | Expected effect (hypothesis, not a promise) |
|---|---|---|---|
| 1 | Replace the headline with what the product does and for whom (see Hero rewrite). | 2 h | More visitors can answer the 5 second test; more clicks to install or docs. |
| 2 | Put a copyable install command and a 6 line terminal output of `lattice plan` (lock risk, duration) in the hero. | 4 h | Shorter time to try; visitors who copy the command are a new measurable group. |
| 3 | Remove the "10x" line and any logo or testimonial without written permission; add one approved named quote when available. | 1 h | Fewer unsupported claims; lowers credibility risk. |
| 4 | Name PostgreSQL and MySQL (SQLite beta) and the language (single Go binary) in the sub-headline. | 1 h | Right-fit visitors self-select; wrong-fit leave early. |
| 5 | Fix mobile: sub-headline visible, headline shortened to 2 or 3 lines, star count and install command on the first screen, remove the gradient. Add Security, Licence and Status links to the footer. | 5 h | Mobile visitors see the same proof as desktop. |

Total about 13 hours. No conversion lift is promised; there is no baseline for homepage visit to install in the sample data.

## Hero rewrite
Headlines (all claims are taken from `product-brief.md`; verify before publishing):
1. "Run database migrations safely. See the lock risk before you apply."
2. "Plan, rehearse in a shadow copy, then apply with automatic rollback."
3. "A single Go binary for safer PostgreSQL and MySQL migrations."

Sub-headline: "Lattice plans each migration, runs it in a shadow copy, shows lock risk and estimated duration, and rolls back automatically if checks fail. Open source (Apache-2.0)."

Primary CTA: a copyable install command in the hero (exact command to be taken from the real install docs, not invented here) with the button label "Copy install command".
Secondary CTA: "Read the 5 minute quickstart" (only after the quickstart is shortened to match; today's is 25 minutes).

## A/B test plan
- Hypothesis: a hero that names the job, the databases and shows the install command increases the share of visitors who copy the install command.
- Primary metric: install command copy rate = unique visitors who click copy / unique homepage visitors. Secondary: click to docs, signup start. Guardrail: bounce rate and signups per visitor must not fall.
- Baseline: not available (homepage visits and copy events are not in the sample data; docs visits of 5,200 per month are a different page). Measure the control for at least 7 days before judging.
- Minimum run: 14 days (two full weekly cycles), and do not stop early on a good day. Compute the required sample from the measured baseline rate before starting; not computed here because the baseline is unknown.
- Split: 50 / 50 by visitor, one change set (the new hero) vs the current one.
- Decision: ship if the primary metric improves and the guardrail does not worsen at the pre-set sample size; otherwise keep control and test headline 2 vs 3.
