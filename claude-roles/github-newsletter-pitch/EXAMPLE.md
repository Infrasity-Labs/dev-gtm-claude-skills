# Example run: Newsletter Pitch

A recorded run of `/github-newsletter-pitch` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lattice 1.0 with shadow run ships in about six weeks. Find developer newsletters we could pitch for backend, platform, Go and Postgres readers, and draft the pitches. I am the maintainer.

## The result

# Newsletter pitches for Lattice (2026-12-29)

Nothing was sent. Sender "Ana M." is a PLACEHOLDER. Lattice, its repo, design partners and star count are FICTIONAL (sample data); the newsletters and their policies are real and were opened on 2026-12-29. Subscriber figures are quoted only where the page states them.

## Newsletter table
| # | Newsletter | Route | Policy as stated, with URL | Format seen |
|---|---|---|---|---|
| 1 | Console (devtools, weekly, Thursdays; "30k+ subscribers" per its home page) | Pitch email | "Submit a tool: Email hello@console.dev with the details and we'll happily take a look." Selection criteria include: developer is the primary user, self-service signup, actively maintained, good docs. Betas: only pre-1.0 or labelled early access/beta/preview; "Any GA or stable releases are not eligible." "We do not do sponsored reviews." https://console.dev/selection-criteria ; https://console.dev/ | 2 to 3 tool reviews with "What we like / What we don't like" plus a short list of betas (issue of 2026-12-17) |
| 2 | Postgres Weekly (Cooperpress, weekly; issue 678 dated 2026-12-16) | Pitch email | Issue footer: "Got a link for us? Reply and tell us. We can't include everything but we'll look at anything you send." Cooperpress lists editorial contact editor@cooperpress.com (https://cooperpress.com/). Cooperpress states "over 450,000 developers" across all its titles, not per newsletter. https://postgresweekly.com/issues/678 | Editor-written blurbs on articles and tools; sponsor and Classifieds slots are labelled |
| 3 | Go Weekly (Cooperpress, weekly; issue 629 dated 2026-12-18) | Pitch email | Same Cooperpress editorial contact editor@cooperpress.com (https://cooperpress.com/). The issue page I opened has no "send us a link" line, so the route is the publisher's editorial address; not verified as Go Weekly specific. https://golangweekly.com/issues/629 | Editor picks of releases, libraries, tools; sponsored items marked "sponsor" |
| 4 | Changelog News (podcast and newsletter) | Open submission (signed-in form) | "Please sign in / up to submit news"; "Submitting your own work is also encouraged." Not wanted: "How-to's and tutorials", "Commercial products/services. Sponsorship is your path", reader-hostile sites. "Do your best to convince us why something is newsworthy. You'll be notified via email if and when your submission gets published." https://changelog.com/news/submit ; sample issue https://changelog.com/news/185/email | Longer written items with "Why it matters" plus a bonus link list |
| 5 | TLDR (daily; TLDR Dev and TLDR DevOps are separate editions) | Paid only (verified route) | The advertise page shows Primary, Secondary and Quick Links placements, 14 newsletters, "TLDR Dev ... 480K subs" and "TLDR DevOps ... 370K subs" (figures as printed there). https://tldr.tech/advertise . I found no organic submission page: https://tldr.tech/submit returned 404, so an organic route is not verified. | Short summaries of stories linked from other sites |
| 6 | Hacker Newsletter | No pitch route | "All links are curated by hand from the popular Hacker News site", "60,000+ tech professionals" (home page). No submission policy; the only way in is a well received HN post. https://hackernewsletter.com/ | Weekly digest of HN items |

## Newsworthiness (what is new, what it replaces, proof)
- New: `lattice plan --shadow` runs a migration against a copy and reports lock risk and estimated duration before anything touches the real database (PR #501 in the sample changelog). Also in 1.0: Postgres advisory lock detection in plan output, a fix for plan hanging on tables over 50M rows, MySQL rollback restoring column defaults.
- What it replaces: guessing at lock behaviour in production, or ad hoc dry runs.
- Proof I actually have (sample): 11 design partners; 1,900 GitHub stars; the "3x faster plan on large tables" number is an internal sample benchmark and is NOT used in pitches.
- Honest limits to state when asked: SQLite is beta; breaking changes in 1.0 (config key renamed, `run` renamed to `apply`, Go 1.22 minimum).
- Eligibility decisions from the policies: (1) Console takes only pre-1.0 or labelled releases ("beta", "preview" or similar should be discoverable on the website, release notes or docs), so pitch the v1.0.0-rc1 label NOW, before GA, and make sure the site or release notes call it a beta or preview; whether an rc counts is Console's call. (2) Changelog News bans commercial products: pitch the Apache-2.0 CLI only and do not mention Lattice Cloud pricing. (3) Changelog also bans tutorials, so no tutorial links. (4) TLDR and Hacker Newsletter get no organic pitch.

## Pitches (word counts measured; each discloses affiliation; no two are the same text)

### 1. Console, email to hello@console.dev
Subject: Beta: Lattice, a migration CLI that rehearses changes on a copy
> Hi, I am a maintainer of Lattice, an open source (Apache-2.0) Go CLI, so I have a stake here. v1.0.0-rc1 is out; GA is planned in about six weeks. `lattice plan --shadow` runs a Postgres or MySQL migration on a copy and reports lock risk and estimated duration before you apply it. It installs with `go install`, no signup. Limits: SQLite is beta and the estimates are estimates. Eleven design partner teams use it. Repo: github.com/lattice-sample/lattice (fictional). Happy to answer questions or give you a build.
>
> Ana M. (placeholder)
Word count: 86.

### 2. Postgres Weekly, reply or email to editor@cooperpress.com
Subject: Link idea: rehearsing Postgres migrations on a shadow copy
> Hi, I maintain Lattice, an open source Go CLI, so please weigh this accordingly. Its new shadow run executes a migration against a copy of your Postgres database and reports lock risk, including advisory lock detection, plus an estimated duration, before you apply anything. It also fixes a plan hang on tables over 50M rows. Release candidate is out, 1.0 follows in about six weeks. Link: github.com/lattice-sample/lattice (fictional). If a short write-up of how shadow run decides lock risk would suit your readers, I can send one.
>
> Ana M. (placeholder)
Word count: 87.

### 3. Go Weekly, email to editor@cooperpress.com
Subject: Go tool: Lattice, single-binary migration runner (1.0 soon)
> Hello, I am one of the maintainers of Lattice, a Go single-binary tool for database migrations, Apache-2.0, so I am biased. 1.0 raises the minimum to Go 1.22 and adds `plan --shadow`, which rehearses a migration on a copy and reports lock risk and duration. Postgres and MySQL are supported; SQLite is in beta. A release candidate is available now. Repo: github.com/lattice-sample/lattice (fictional). I can answer questions about the Go design, for example how the plan step avoids hanging on very large tables.
>
> Ana M. (placeholder)
Word count: 83.

### 4. Changelog News, signed-in form at changelog.com/news/submit (title and description fields; I could not see the form behind sign-in, so the fields are assumed)
Title: Lattice 1.0 adds shadow runs for database migrations
> I maintain Lattice (my own project, open source, Apache-2.0). Version 1.0 can rehearse a Postgres or MySQL migration on a copy and report lock risk and estimated duration before anything touches production, then apply with automatic rollback if checks fail. Why it is newsworthy: it turns migration risk from a surprise into a report, and it ships with breaking changes worth a heads up (config key rename, Go 1.22 minimum). Repo: github.com/lattice-sample/lattice (fictional).
Word count: 73.

### 5. TLDR: no pitch drafted
Paid only (https://tldr.tech/advertise). If the team chooses to buy a Quick Links or Secondary placement, that is an ad and must be labelled as sponsored; copy limits shown on the page are up to 30 words (Quick Links) and up to 50 words (Secondary). No organic route verified.

### 6. Hacker Newsletter: no pitch drafted
No submission route. See the Show HN plan; if the post does well, it can be picked up.

## Calendar (today 2026-12-29; 1.0 GA about 2027-02-09, Tuesday)
| When | Action |
|---|---|
| Week of 2027-01-04 | Maintainer reviews and rewrites each pitch in their own words, confirms facts and the placeholder links. |
| By 2027-01-13 | Send Console pitch (beta eligibility ends at GA). Lead time is not stated by Console; its issues appear Thursdays, so a mid January send could land late January or February. |
| 2027-02-02 (a week before GA) | Send Postgres Weekly and Go Weekly pitches (Cooperpress lead time not stated; its issues appeared on Wednesday and Friday in the two issues opened). |
| 2027-02-09 (GA day) | Submit to Changelog News on the form (lead time not stated; the notice says only that they email "if and when" published). |
| Each send date plus 7 days | One polite follow-up, one line, no new pitch. Then stop. |

## Tracker
| Newsletter | Route | Date sent | Follow-up due | Outcome |
|---|---|---|---|---|
| Console | email hello@console.dev | not sent | send + 7 days | - |
| Postgres Weekly | email editor@cooperpress.com | not sent | send + 7 days | - |
| Go Weekly | email editor@cooperpress.com | not sent | send + 7 days | - |
| Changelog News | signed-in form | not sent | send + 7 days | - |
| TLDR | paid only | not applicable | - | no organic pitch |
| Hacker Newsletter | none | not applicable | - | depends on HN |

## Sources
https://console.dev/ ; https://console.dev/selection-criteria ; https://postgresweekly.com/ ; https://postgresweekly.com/issues/678 ; https://golangweekly.com/ ; https://golangweekly.com/issues/629 ; https://cooperpress.com/ ; https://changelog.com/news/submit ; https://changelog.com/news ; https://changelog.com/news/185/email ; https://tldr.tech/ ; https://tldr.tech/advertise ; https://hackernewsletter.com/
