# Example run: Newsletter Pitch

A recorded run of `/content-newsletter-pitch` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We have a blog post, "How to run a zero-downtime Postgres migration", at https://lattice-sample.example/blog/postgres-zero-downtime-migrations (fictional URL, does not resolve). Pitch it to developer newsletters that might run it. Draft pitches only, I will send them myself. Sender: Parv, a maker of Lattice. Today is 2026-12-29.

## The result

# Newsletter pitch plan for "How to run a zero-downtime Postgres migration"

Based on sample data: the post (draft-post.md), the product brief and the analytics export are FICTIONAL and Lattice does not exist. Newsletter facts below come from pages opened on 2026-12-29 (URLs listed). Nothing was sent. Pitches are drafts for a human to send.

## 1. Pre-send check (step 1)

The post must be fixed before any pitch goes out. Claims in draft-post.md that I would not send to an editor:

| Line in post | Problem |
|---|---|
| "Postgres 14 is the newest version, so this guide targets it." | Stale. Postgres Weekly #678 (Dec 16, 2026) says Postgres 19 was released in November 2026 (https://postgresweekly.com/issues/678?layout=bare). |
| "The `--safe` flag is on by default" next to a command that passes `--safe` | Self-contradictory. |
| "Lattice is the fastest migration tool available." | Unsupported superlative, no benchmark. |
| "Updated: never", docs link `/docs/old-cli` | Looks abandoned; link target is named old-cli. |
| Install with `go get lattice` | Not verifiable here (fictional product); check it is still the install command. |

Recommendation: refresh the post first. The pitches below do not repeat any of these claims; they only use what the post teaches (plain CREATE INDEX blocks writes, CREATE INDEX CONCURRENTLY avoids that, three-command init, plan, apply flow).

## 2. Research table

| Newsletter | URL opened | Audience and cadence | Submission rule (as stated on opened page) | Fit evidence | Verdict |
|---|---|---|---|---|---|
| Postgres Weekly | https://postgresweekly.com/ , issues #676, #677, #678 | Postgres users; weekly (Cooperpress, since March 2013, 678 issues) | Issue footer: "Got a link for us? Reply and tell us. We can't include everything but we'll look at anything you send." Cooperpress form: https://cooperpress.com/submit ("we make no guarantee of inclusion") | #676 (Dec 2) ran incident.io "Taking a Query from 34% of Database CPU Time to 0.3%", a new-index story; #677 ran "Plan, Don't Guess: Build a Postgres Connection Strategy" | PITCH (after post refresh) |
| Golang Weekly | https://golangweekly.com/ , issues #627, #628, #629 | Go developers; weekly (Cooperpress, since Jan 2015) | The issues I opened (#627 to #629) show no submit line in the body. The Cooperpress form https://cooperpress.com/submit says it sends links to the editorial team but does not name titles, so Golang Weekly coverage is not verified | #627 (Dec 4) ran Datadog's Go-powered Postgres proxy in Code and Tools; #628 ran a Go-service outage postmortem | PITCH as tool plus tutorial |
| SRE Weekly | https://sreweekly.com/ (issues #547, #548, #549 read on the home page), https://sreweekly.com/about-sre-weekly-2/ | Reliability engineers; weekly | About page: reply to the newsletter or email the editor "at my first name at this domain" (address not given, do not guess). "I do not accept embargoed/pre-release content." Also: "I'd prefer to receive link submissions written by humans, not agents." | #548 (Dec 20) ran Gremlin's how-to on connection draining; #546 (Dec 6) ran incident.io's database index story | PITCH, human must write and send |
| Console (console.dev) | https://console.dev/ , https://console.dev/selection-criteria , archive https://console.dev/newsletter | Developers, free weekly devtools newsletter, Thursdays, "30k+ subscribers" | Selection page: "Email hello@console.dev with the details and we'll happily take a look." Betas must be pre-1.0 or labelled beta. "We do not do sponsored reviews." | Dec 17 issue has a "Betas and previews" list (go-linux, Pico, others). Only the Dec 17 issue was opened in full; Dec 10 and Dec 3 only as titles in the archive listing | PITCH the tool (pre-1.0), not the post alone |
| TLDR (DevOps edition) | https://tldr.tech/ , https://tldr.tech/advertise | Daily, millions of readers | Advertise page sells Primary, Secondary and Quick Links placements. No free submission route found on the pages opened | n/a | SPONSORED ONLY, no pitch |
| Hacker Newsletter | https://hackernewsletter.com/ | Weekly | Page says links are "curated by hand from the popular Hacker News site". No submission route found | n/a | SKIP (the route is a Hacker News post, outside this skill) |
| DB Weekly | https://dbweekly.com/ | Archive only | Page: "This newsletter is no longer published" | n/a | SKIP, defunct |
| Changelog News | https://changelog.com/news , https://changelog.com/news/archive | Podcast plus newsletter | No submission route found on pages opened. Latest issue shown is #185, Apr 29, 2026 | n/a | SKIP, no issue in 8 months and no route found |
| DevOps'ish | https://devopsish.com/ | Weekly news roundup by Chris Short | No submission route found on the home page. Items are news roundups | n/a | SKIP, not verified |
| DevOps Weekly | https://www.devopsweekly.com/ | n/a | Page is only a signup form | n/a | SKIP, no information |

## 3. Pitches (body words counted without links and sign-off line breaks)

### Postgres Weekly (106 words)
Submit via reply to an issue or https://cooperpress.com/submit.

Subject: Postgres Weekly link idea: shipping an index without blocking writes

> Hi Peter,
>
> I read your December 2 issue and liked the incident.io item on taking one query from 34% of database CPU time to 0.3% with a new index. Our post covers the step that comes next: shipping an index to a busy table without blocking writes. It explains why a plain CREATE INDEX blocks writes, uses CREATE INDEX CONCURRENTLY instead, and shows a three-command init, plan and apply flow. A reader can copy the commands into a staging database and try them. Link: https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=postgres-weekly&utm_medium=newsletter&utm_campaign=postgres-zero-downtime-migrations
>
> Disclosure: I work on Lattice, the open-source migration tool the post uses. I can send a two-line summary if that helps.

### Golang Weekly (94 words)
Submit via https://cooperpress.com/submit.

Subject: Go CLI plus tutorial: planning a Postgres migration before applying it

> Hi Peter and Glenn,
>
> Your December 4 issue featured Datadog's Go-powered Postgres proxy, so I think your readers like Go tooling around Postgres. Lattice is a Go single binary that plans a database migration before applying it. Our tutorial shows the init, plan and apply flow on Postgres and explains why CREATE INDEX CONCURRENTLY avoids blocking writes. It fits the Code and Tools section as a tool with a worked example. Link: https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=golang-weekly&utm_medium=newsletter&utm_campaign=postgres-zero-downtime-migrations
>
> Disclosure: I work on Lattice. It is Apache-2.0 licensed. I can write the one-paragraph blurb in your house style if useful.

### SRE Weekly (102 words)
Human must send: the About page says agent-written submissions are left unread. Use the newsletter reply address, not a guessed address. The sender should rewrite this in their own words.

Subject: Availability how-to: adding a Postgres index without blocking writes

> Hello,
>
> Your December 20 issue (#548) included Gremlin's how-to on keeping load balancers from dropping in-flight requests. Our post is another small availability how-to: adding an index to a live Postgres table without blocking writes. It contrasts a plain CREATE INDEX, which blocks writes, with CREATE INDEX CONCURRENTLY, and walks through a three-command plan and apply flow. The reader leaves with a checklist-style procedure for a safer schema change. Link: https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=sre-weekly&utm_medium=newsletter&utm_campaign=postgres-zero-downtime-migrations
>
> Disclosure: I work on Lattice, the open-source tool used in the post, so the post has a vendor angle. I am happy to answer questions about the lock behavior it describes.

### Console (103 words)
Send to hello@console.dev (stated on the selection page). This pitches the tool, because Console reviews tools and betas, not posts.

Subject: Lattice (pre-1.0): a CLI that plans database migrations before applying them

> Hello Console team,
>
> Your December 17 issue ended with a Betas and previews list that included go-linux, a developer tool in an early release. Lattice is a pre-1.0 command line tool that runs database migrations safely: it plans a change, then applies it, on PostgreSQL and MySQL. Your selection criteria ask for a developer-first tool with a CLI and good docs, and Lattice is open source (Apache-2.0). We plan 1.0 in about six weeks, so the beta window is short. Our tutorial shows the flow end to end: https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=console-dev&utm_medium=newsletter&utm_campaign=postgres-zero-downtime-migrations
>
> Disclosure: I work on Lattice. Happy to answer any questions about installs or limits.

## 4. Follow-up (one only, one week after sending, then stop)

Subject: Re: <original subject>

Hi, one short follow-up with something you can paste if useful: "A plain CREATE INDEX blocks writes on a busy Postgres table. The post shows CREATE INDEX CONCURRENTLY instead, and a three-command init, plan and apply flow with Lattice." If it is not a fit, no reply needed and I will not write again. I work on Lattice.

## 5. Tracking sheet

| Newsletter | Date sent | Link used | Outcome |
|---|---|---|---|
| Postgres Weekly | (not sent) | https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=postgres-weekly&utm_medium=newsletter&utm_campaign=postgres-zero-downtime-migrations | pending |
| Golang Weekly | (not sent) | https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=golang-weekly&utm_medium=newsletter&utm_campaign=postgres-zero-downtime-migrations | pending |
| SRE Weekly | (not sent) | https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=sre-weekly&utm_medium=newsletter&utm_campaign=postgres-zero-downtime-migrations | pending |
| Console | (not sent) | https://lattice-sample.example/blog/postgres-zero-downtime-migrations?utm_source=console-dev&utm_medium=newsletter&utm_campaign=postgres-zero-downtime-migrations | pending |

## 6. Limits of this run

- Cooperpress's form page says nothing about which titles it covers; I did not verify that Golang Weekly accepts submissions through it.
- Open rates, subscriber counts other than those printed on the pages above, and editor email addresses were not verified and are not used.
- The sample post URL does not resolve, so "live post" was assumed from the brief.
