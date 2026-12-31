# Example run: AMA Plan

A recorded run of `/reddit-ama-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are the Lattice team (FICTIONAL open-source migration safety tool, see `product-brief.md`). Lattice 1.0 ships in about six weeks. Our two maintainers, Priya Raman and Tomas Eklund, would like to do an AMA on r/devops a few weeks after launch. Can you plan it properly? We have never posted on Reddit as a team. Do not post anything, this is only a plan.

## The result

# AMA plan: Lattice maintainers on r/devops (2026-12-29)

Based on sample data for the team (FICTIONAL: Lattice, Priya Raman, Tomas Eklund, Dana Okafor) and on real public Reddit pages read through the Wayback Machine, because direct reddit.com requests were blocked (HTTP 429 and bot challenges). Every Reddit link below is an archived snapshot, not the live page. Nothing here has been posted or sent.

## 1. Hook (does not lead with the product)

Two engineers who build lock-risk analysis for PostgreSQL and MySQL schema changes answer questions about how migrations take production down, what "safe" really means for a NOT NULL on a big table, and where tooling honestly cannot help.

One-line version for the title: "We spend our days making schema changes fail safely on Postgres and MySQL. Ask us what goes wrong."

Test of the hook: it would still interest r/devops readers if the product did not exist. Real r/devops threads show the demand (opened, snapshot dates in section 2b): "Zero downtime or proper database migration in K8s", "Decouple db migrations from application startup", "How to deal with db migrations in rolling updates".

## 2. Research: does r/devops host AMAs, and how

### 2a. Rules (snapshot 2026-07-16)
Source: https://web.archive.org/web/20260716085836/https://old.reddit.com/r/devops/about/rules
- No AMA rule or AMA approval form is listed. The route to approval is therefore not documented: ask the mods by modmail (see the Mod Outreach skill).
- Rule 4 (self promotion): "Self promotion goes in the weekly self promotion thread" and "Any personal affiliation with a product or tool must be fully disclosed at the top of a post or comment." Posts should be self-contained and not funnel traffic to external blogs.
- Rule 5 (low effort): stealth marketing and LLM-written content are removed at mod discretion. Rule 6: surveys and polls need mod approval, so the AMA must not contain a survey.
- Verdict: an AMA is not allowed by default. It needs explicit mod approval. Without it, do not post.

### 2b. Past AMA threads posted in r/devops (all opened as archive snapshots)
| # | Thread | Snapshot | Where the Q and A actually ran | What the snapshot shows |
|---|--------|----------|-------------------------------|-------------------------|
| 1 | AMA with Jon Skarpeteig, January 12th, 2023 (platform engineering) https://web.archive.org/web/2023/https://www.reddit.com/r/devops/comments/102ewop/ama_with_jon_skarpeteig_january_12th_2023_leave/ | Jan 2023, posted under an hour earlier | A Zoom call hosted on a company webinar account, not in comments | 0 comments, 0 points. Post says "the first platform engineering AMA", gives date, time in 4 time zones, a short bio and the topic. |
| 2 | We are hosting an AMA with Paula Kennedy about the future of DevOps and platform engineering https://web.archive.org/web/20230313192404/https://www.reddit.com/r/devops/comments/11qit19/we_are_hosting_an_ama_with_paula_kennedy_about/ | 2023-03-13 | Zoom webinar with a registration link | 0 comments, 2 points at snapshot. Registration-gated, which gives no open Reddit discussion. |
| 3 | Our AMA is LIVE: Hi, we're the Bitwarden Secrets Manager team https://web.archive.org/web/20230914104051/https://www.reddit.com/r/devops/comments/163phkh/our_ama_is_live_hi_were_the_bitwarden_secrets/ | 2023-09-14 | In another subreddit (r/Bitwarden), linked from this post | This r/devops post is a pointer with disclosure of the team. Discussion is elsewhere, so no r/devops comment data. |
| 4 | AMA with me, Tim Hockin (a k8s maintainer, Google), tomorrow at 12:30pm PT https://web.archive.org/web/20230611194143/https://www.reddit.com/r/devops/comments/bx4g46/ama_with_tim_hockin_a_k8s_maintainer_google/ | 2023-06-11 | Moved to r/kubernetes, the post was edited to link it | Strong personal hook (5th anniversary of Kubernetes). The AMA lived in the topic subreddit, not r/devops. |
| 5 | 10 years of DevOps AMA https://web.archive.org/web/20241130154400/https://www.reddit.com/r/devops/comments/1elpoai/10_years_of_devops_ama/ | 2024-11-30 (post dated 2024-08-06) | In the r/devops comments | The only fully native one of the nine. The page data lists 7 comments. Real questions on career moves and the state of DevOps next to joke comments, so off-topic comments are a real risk. |
| 6 | Live AMA with Wiz CTO https://web.archive.org/web/20250128062035/https://www.reddit.com/r/devops/comments/1ibfy7i/live_ama_with_wiz_cto/ | 2025-01-28 | In r/cybersecurity, linked from the post | Pointer post only. |
| 7 | AMA Alert! We're from Devtron Labs, one of India's first open source platform for Kubernetes https://web.archive.org/web/20210812185747/https://www.reddit.com/r/devops/comments/p36c74/ama_alert_were_from_devtron_labs_one_of_indias/ | 2021-08-12 | Not stated in the snapshot | 0 comments at snapshot. Announcement says "going live at 10pm EST" and invites questions on Kubernetes and running a start-up. |
| 8 | Official AMA on AWS EKS (Kubernetes on AWS) https://web.archive.org/web/20230610140503/https://www.reddit.com/r/devops/comments/8oszub/official_ama_on_aws_eks_kubernetes_on_aws/ | 2023-06-10 snapshot, post date not shown | In r/aws, linked from the post | Pointer post only. |
| 9 | AMA with Mitchell Hashimoto, Founder and CTO of HashiCorp on Hashnode https://web.archive.org/web/20230611162909/https://www.reddit.com/r/devops/comments/akzk8h/ama_with_mitchell_hashimoto_founder_and_cto_of/ | 2023-06-11 | Title says it ran on Hashnode, an outside platform | Link post, no body text visible in the snapshot, so nothing more can be said. |

How the nine threads were found: the Wayback CDX index of r/devops thread URLs filtered for "ama" in the title (listing opened 2026-12-29); each thread page was then opened.

### 2c. Lessons for this plan
1. Only 1 of 9 ran as a native comment AMA in r/devops. Most were announcements pointing to Zoom or another subreddit, and several had 0 comments at snapshot. A native thread in r/devops would be unusual, which is another reason to ask the mods first and to offer to run it in their format.
2. The two threads with the strongest hooks (Hockin, Skarpeteig) lead with a person and a topic, not a product. The hook in section 1 follows that.
3. Snapshots taken minutes after posting cannot show what drew questions. Which questions did well in r/devops is **not verified** beyond thread 5. Do not claim otherwise to the mods.

## 3. Roles and format

| Role | Person (FICTIONAL) | Account (own account only) | Covers |
|------|--------------------|----------------------------|--------|
| Answerer | Priya Raman, co-founder and lead maintainer | u/priya_lattice_sample (14 months old, 620 karma, helpful comments in a Postgres subreddit, none about Lattice) | Why safe migrations matter, team, open source licence, pricing, Reddit and community questions |
| Answerer | Tomas Eklund, co-founder and CTO | u/tomas_lattice_sample (3 years, 2,100 karma, Go and Postgres comments, one disclosed Lattice mention) | Lock behaviour, shadow runs, rollback, engine support, performance |
| Producer (not an answerer) | Dana Okafor, developer advocate | Does not comment in the thread. Her account is 2 months old with 80 karma and no history in the sub | Watches the thread, flags unanswered and risky questions in a private doc, keeps time |

- Every reply is typed by the named person from their own account. Nobody answers for someone else, no alt accounts, no staff posing as users.
- Format: a native comment thread in r/devops if the mods agree, because snapshots show the Zoom-and-pointer format produced zero open discussion. If the mods prefer another format, follow theirs.
- Date and time (assumption, no Posting Windows output exists): Thursday 2027-03-04, 15:00 to 19:00 UTC, which is within the team's stated availability, 10:00 to 14:00 in New York and 16:00 to 20:00 in Berlin. The audience timing for r/devops is **not verified**. Change it if the mods suggest a better slot.
- Duration: 4 hours of active answering, then a 48 hour follow-up window.

## 4. Proof (to give the mods)
Before the modmail is sent, the team publishes a dated post on lattice-sample.example/blog (FICTIONAL) that names both Reddit usernames and links the GitHub org. The URL goes into the modmail. If the mods ask for a different proof (a photo with the username and date, a verified social account), do that instead.

## 5. Title and opening post draft

Title: "We build lock-risk analysis for Postgres and MySQL migrations. AMA about schema changes in production."

Body:
> Disclosure first: we are Priya Raman and Tomas Eklund, co-founders and maintainers of Lattice, an open-source (Apache-2.0) migration tool. We also sell a hosted product, Lattice Cloud. This post was approved by the r/devops mods on <date>. Proof that these accounts are ours: <blog URL>.
>
> Priya runs the project and talks to teams about rollouts. Tomas wrote the shadow-run engine that tries a migration on a copy and reports lock risk and estimated duration.
>
> We are here from 15:00 to 19:00 UTC today and will keep answering for 48 hours. Good questions: what actually blocks writes during an ALTER, expand and contract, rollbacks that do not work, why a dry run can still be wrong, how we compare with Flyway, Liquibase, Atlas and Alembic.
>
> Off limits: customer names, dates for features after 1.0, enterprise deal pricing. We will say "we do not know" or "we do not do that" instead of guessing. No surveys, no signup links beyond the repo.

## 6. Schedule (dates assume AMA on 2027-03-04; today is 2026-12-29)
| Date | Step |
|------|------|
| 2027-01-19 | Publish the proof post on the team blog |
| 2027-02-11 (day minus 21) | **Mod approval step starts**: send modmail through the sanctioned route (Mod Outreach skill). Nothing is announced anywhere before approval |
| 2027-02-18 | One polite nudge only if no reply |
| 2027-02-25 | Decision date. No written approval means no AMA: move the date or drop it. Question prep starts (Question Prep skill, one week ahead) |
| 2027-03-02 | 30 minute dry run with a timer |
| 2027-03-04 | Day of: 14:30 UTC producer checks the thread and the doc; 15:00 post goes live (only after approval); 15:00 to 19:00 answer; 19:00 post a closing note saying how long replies will continue |
| 2027-03-04 to 2027-03-06 15:00 UTC | 48 hour follow-up window for late questions |
| 2027-03-09 | Write a short internal recap: questions answered, docs gaps found |

Mod approval is required before any announcement, including on Discord, X or the blog.

## 7. Success measures (no promised numbers)
- Share of real questions that received a direct answer from a named person.
- Quality of the discussion, judged by a human reading the thread, including critical comments we answered well.
- Mod feedback after the event, and whether the mods would allow a repeat.
- Docs and product gaps surfaced, listed with owners (for example, the 25 minute path to a first successful run in the sample).
- Not measured as success: karma, upvotes, signups alone. Attendance is not promised.

## 8. Off limits
Customer names (11 design partners), enterprise pricing, dates for post-1.0 features, any benchmark that we cannot show the method for, any disparagement of competitors.

## 9. Contingency plan
| Risk | Response |
|------|----------|
| Hostile or loaded question | Acknowledge the point first, answer the fact, never argue about motives. Dana flags it, the named person replies. |
| Off-topic or joke flood (seen in the 10 years of DevOps AMA snapshot) | Ignore it, keep answering real questions, do not report people. Ask the mods for help only for rule violations. |
| Mods remove the thread or ask us to stop | Stop at once, thank them, ask what would have worked, do not repost or use another account. |
| Mods do not reply by 2027-02-25 | No AMA. Silence is not consent. |
| Technical outage (laptop, VPN, repo site down) | Backup answerer device ready, post a short "back at HH:MM" comment, extend the window. |
| A question we cannot answer | Say "we do not know" and, if useful, take it to the public issue tracker. |
| Someone asks about a competitor | Compare only from their official docs. Say where they are better. |
| Question about a customer or an unannounced feature | Decline politely, point to the off-limits note. |

## 10. Not run, not verified
- No post, modmail or announcement was made. Account histories are sample data.
- The r/devops rules were read from a 2026-07-16 snapshot and may have changed.
- Which AMA formats work best in r/devops: only one native example found, so no conclusion.
