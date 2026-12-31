# Example run: Launch Page

A recorded run of `/launch-launch-page` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We launch Lattice 1.0 on 2027-03-10 with the new shadow run feature. Build the launch page: what should the page people land on say? Every channel (Product Hunt, Hacker News, X, LinkedIn, email, creators) will link to it. The goal is that a visitor runs the quickstart.

## The result

# Launch page: Lattice 1.0 (website/launch-page-2026-12-29.md)

Based on sample data for Lattice (fictional). Competitor notes come from real pages opened on 2026-12-29. Launch date 2027-03-10 is taken from the launch-week CSV; the brief's "six weeks" does not match it and needs the owner to confirm.

## Current page notes (URLs)

- Our home page and pricing page (lattice-sample.example): not verified. The host is fictional and did not resolve (a fetch returned no response), so the current hero and primary button are unknown. The brief says there is a docs site and a blog with 14 posts; nothing else is known about the home page.
- Atlas home, https://atlasgo.io/ : headline "The safest way to change a database." Primary button "Get started" (links to /getting-started), secondary "Book a demo". A banner links to a v1.4 release post. The visible hero has no install command in the first block I read. The raw HTML of /getting-started was 578,668 bytes and of /pricing 394,058 bytes in a curl fetch (weight is a note, not a verdict on load time).
- Redgate Flyway Community, https://www.red-gate.com/products/flyway/community/ : headline "Redgate Flyway Community: Database migrations made easy". A section "Get up and running in 5 minutes" shows a single command line block and a link to a command line quickstart. It also pushes a path to Flyway Enterprise.
- Redgate Flyway overview, https://www.red-gate.com/products/flyway/ : headline "Move fast. Govern at scale." with a "Get in touch" button (enterprise sales tone, no install command).
- Lesson used below: the two competitors differ; one shows a command on the page, one asks for contact. Lattice wants a developer to run the quickstart, so the command goes on the first screen.

## Hero copy and visual spec

- Headline (9 words): **Run your database migration in a shadow copy first.**
- Subhead (21 words): Lattice plans a migration, tests it on a shadow copy, shows lock risk and duration, then applies it with automatic rollback.
- Primary button (goal: run the quickstart): **Run the quickstart** (links to the quickstart docs; event `cta_quickstart_hero`).
- Secondary button: **Read the docs** (event `cta_docs_hero`). The GitHub repo link sits as a text link in the nav, not a second button.
- Install line, first screen, in a code block under the buttons:

```
<confirm from docs: install>
```

- Visual spec: a 45 to 60 second screen recording (asset needed) of one terminal session: plan, shadow run, lock risk and duration table, apply, then a forced check failure and the automatic rollback. Capture instruction: 1280x720, terminal font 18 px, no cuts, real output only. Fallback if no video: a static command output screenshot of the shadow run result (asset needed).

## Section list with full copy

1. **The problem.** Migrations that look fine in review lock tables in production. Teams find out when the deploy is already running. Today most tools tell you after the fact.
2. **The demo.** (video asset needed) Caption: "A migration, planned, shadow-run, applied, and rolled back when a check fails." Below it a code block:

```
<confirm from docs: init>
<confirm from docs: write migration>
<confirm from docs: run>
```

3. **How it works in three steps.**
   - Plan: Lattice reads your migration and builds a plan.
   - Shadow run: it runs the plan in a shadow copy and reports lock risk and estimated duration.
   - Apply: it applies the migration and rolls back automatically if checks fail.
4. **Proof (supplied numbers only).** 1,900 GitHub stars. 11 design partners. Open source core under Apache-2.0. (Sample numbers; confirm the star count on the day. No quote is used because no quote has been cleared for public use. Asset needed: a design partner quote, with written permission, from Dana Okoye or Marcus Lind.)
5. **Who it is for.** Backend engineers and platform leads at teams of 20 to 300 engineers who run PostgreSQL or MySQL and want to see the risk before they apply a change.
6. **What is shipping and what is beta.** Shipping in 1.0: plan, shadow run, lock risk and duration report, automatic rollback, PostgreSQL, MySQL. Beta: SQLite. (Do not move SQLite to shipping unless the owner confirms.)
7. **Pricing summary.** The core is free and open source (Apache-2.0). Lattice Cloud adds hosted dashboards, approvals and an audit log at 40 USD per seat per month. A 3 month pilot is a flat 600 USD. Link: "See pricing" to the pricing page (path to confirm).
8. **FAQ (five).**
   - Is Lattice free? The core is open source under Apache-2.0. Lattice Cloud is paid.
   - Which databases? PostgreSQL and MySQL. SQLite is in beta.
   - What does the shadow run do? It runs your migration in a copy, so you see lock risk and duration before the real apply.
   - What if a check fails during apply? Lattice rolls back automatically.
   - How long does the first run take? Not claimed on the page. Users reported 25 minutes today (sample), which is the number this launch should cut; publish a new time only after it is measured.
9. **Final call to action.** Heading "Run your first shadow run." Button: **Run the quickstart** (same action as the hero, event `cta_quickstart_footer`).

## Technical spec

- Slug: `/1-0` (alternative `/launch`; owner decides).
- Title tag (53 characters): Lattice 1.0: Safe Database Migrations with Shadow Run
- Meta description (140 characters): Lattice 1.0 plans a migration, runs it in a shadow copy, shows lock risk and duration, then applies it with automatic rollback. Open source.
- Open Graph image: 1200x630 PNG, headline text plus a shadow run output crop (asset needed). Same file for `og:image` and `twitter:image`.
- Mobile layout: single column, buttons full width, code block scrolls horizontally, no hover-only content.
- Performance target: load under 3 seconds on a mid-range phone on 4G. Real test on the existing site: not run (site not reachable). Test the built page with a lab tool before launch and record the number.
- Analytics events: `page_view` (with utm fields), `cta_quickstart_hero`, `cta_docs_hero`, `cta_quickstart_footer`, `copy_install_command`, `video_play`, `faq_expand`, `nav_github_click`, `pricing_link_click`.
- UTM handling: read `utm_source`, `utm_medium`, `utm_campaign` on load, store in a first-party cookie for 30 days, append to the quickstart link and the signup form hidden fields.

## UTM plan

| Source | URL |
|---|---|
| Product Hunt | https://lattice-sample.example/1-0?utm_source=producthunt&utm_medium=launch&utm_campaign=lattice-1-0 |
| Hacker News | https://lattice-sample.example/1-0?utm_source=hackernews&utm_medium=launch&utm_campaign=lattice-1-0 |
| X | https://lattice-sample.example/1-0?utm_source=x&utm_medium=social&utm_campaign=lattice-1-0 |
| LinkedIn | https://lattice-sample.example/1-0?utm_source=linkedin&utm_medium=social&utm_campaign=lattice-1-0 |
| Email | https://lattice-sample.example/1-0?utm_source=email&utm_medium=email&utm_campaign=lattice-1-0 |
| Creators | https://lattice-sample.example/1-0?utm_source=creators&utm_medium=referral&utm_campaign=lattice-1-0 |

(Host is the fictional sample host.) No per-source greeting lines were requested, so none are written and no "welcome from X" claims are made.

## Pre-launch checklist

- [ ] Every link and button works on desktop and phone.
- [ ] Quickstart link opens the current docs and the commands match the docs.
- [ ] Analytics events fire for each button (check in the analytics debugger).
- [ ] UTM values survive from the landing page to the signup record.
- [ ] Mobile review at 390 px wide.
- [ ] Copy proofed; star count and design partner count re-checked on launch morning.
- [ ] Rollback: the old home page stays one config switch away, and the launch page can be unpublished without losing the URL.
- [ ] Open items: install and quickstart commands, demo video, design partner quote with permission, OG image, pricing page path, launch date confirmation.

## Sources opened
- https://atlasgo.io/
- https://www.red-gate.com/products/flyway/community/
- https://www.red-gate.com/products/flyway/
- https://lattice-sample.example (fictional, no response)
