# Example run: Launch Thread

A recorded run of `/launch-launch-thread` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We launch Lattice 1.0 on Wednesday 2027-03-10. Write the X launch thread and the posts for the day. Founder account, brand reposts. We have no screenshots or recordings yet. Don't make anything up.

## The result

# Launch thread: Lattice 1.0 (shadow run)

Date: 2026-12-29 (sample run). Lattice is a FICTIONAL product (`product-brief.md`); product claims below are based on sample data. Launch day: Wednesday 2027-03-10. Account: founder account, brand account reposts.

## Platform limits and examples reviewed
| What | Value read | Page opened |
|---|---|---|
| Post length | 280 characters; emojis and CJK count 2; every URL counts 23 characters; media counts 0 | https://docs.x.com/fundamentals/counting-characters |
| Hashtags | count as normal characters | same page |
| Media on a post | up to 20 photos, or 1 GIF, or 1 video; images 5 MB; default accounts up to 20 minutes and 512 MB of video; MP4-as-GIF 15 s | https://docs.x.com/x-api/media/introduction.md |
| Video aspect ratio | between 1:3 and 3:1 | https://docs.x.com/x-api/media/quickstart/best-practices.md |
| Long posts for Premium accounts | not verified (the pages above state only the 280 limit); this thread stays under 280 | n/a |
| help.x.com pages | HTTP 403 from the reader, not usable | https://help.x.com/en/using-x/how-to-post (blocked) |

Examples (X thread pages need a login or block automated reads, so these are launch announcements by developer tools in the same category, opened on 2026-12-29):
- https://atlasgo.io/blog/2026/11/17/atlas-v1-4 : opens with a greeting and "excited to announce", then a bulleted list of what is in the release with one command named (`atlas security scan`). Lesson taken: lead with a concrete command or result; avoid the announcement filler.
- https://www.prisma.io/blog/prisma-orm-8 : opens "Today we're releasing Prisma ORM 8", states the effort (14 months), thanks people who filed issues, then shows code for each feature. Lesson taken: a thank-you to contributors and one visual per feature.
- Two real X launch threads: not verified (X unreachable). No claim here relies on them.

## Hook options (X post 1, one media item)
| # | Text | Characters |
|---|---|---|
| A | Every migration review ends with the same question: will this lock the table? Lattice 1.0 runs the migration in a shadow copy first and shows you. | 146 |
| B | An index migration that looks harmless in review can still lock a busy table. Lattice 1.0 shows lock risk and duration before you apply it. | 139 |
| C | Lattice 1.0: your migration runs in a shadow copy first, then you see lock risk and estimated duration before anything touches production. | 138 |

Recommended: A. None starts with "excited" or "announcing". Counts are measured by script (plain characters; no emoji or URL in the hook).

## Thread posts (founder account)
Media is not available yet; every media item is "media needed" with a capture instruction and alt text. File names follow the clip plan in the clip-cuts test.

**1/7 (hook A)** Media: `lattice-launch-clip03-shadowrun-16x9.mp4` (capture: screen recording of the shadow run command executing a migration against a copy of a test database, 25 s; not yet recorded). Alt text: "Terminal recording: a migration runs in a copy of the database and progress lines scroll by."

**2/7 Problem.** "The scene: a pull request adds an index to a big table. The reviewer asks 'will this lock?' Nobody knows. The SQL looks fine, so it ships and you find out in production." (169 chars). Media: `lattice-launch-clip01-lockquestion-16x9.mp4` (capture: PR page with the reviewer comment, 15 s). Alt text: "Screenshot of a pull request comment reading: will this lock?"

**3/7 What is new.** "New in Lattice 1.0: shadow run. The migration executes in a copy of the database, so the answer comes from a run, not a guess." Media: static frame from clip03. Alt text: "Terminal output header reading shadow run with a progress bar."

**4/7 How it works.** "Plan the migration. Shadow-run it. Read lock risk and estimated duration for each step. Then apply, with automatic rollback if checks fail." Media: command image (capture: three commands in one terminal window; command names are not in the brief, so use the real ones from the 1.0 build). Alt text: "Terminal showing the plan, shadow run and apply commands in sequence."

**5/7 Proof.** "We built this with 11 design partners, and the core is open source under Apache-2.0. We have no benchmark to share yet, so we are not quoting one." (sample numbers: 11 partners; no other proof supplied). Media: none.

**6/7 What it does not do.** "Limits: PostgreSQL and MySQL are supported, SQLite is in beta. Shadow run does not make a bad migration good; it tells you what it will do before you apply it." Media: none.

**7/7 Link and call to action.** "Lattice is built by a team of three. Try the shadow run on a staging migration and tell us where it is wrong: https://lattice-sample.example/?utm_source=x&utm_medium=social&utm_campaign=lattice-1-0" Media: none (the link card shows). Founder one-line "why": founder to supply (not in the brief); the post is written by the founder from the founder account, brand account reposts.

Check: each post is under 280 characters by script (see Checks); post 7 counts the URL as 23.

## Day post pack (Wednesday 2027-03-10, Pacific time)
| Time (PT / UTC) | Post | Text |
|---|---|---|
| 08:00 PT / 16:00 UTC | Morning: the thread above | Hook A with clip03. |
| 12:00 PT / 20:00 UTC | Midday behind the scenes | "Behind the scenes of the demo: a deliberately risky migration, a check that fails in the shadow copy, and a run that stops before production. Here is that moment." Media: `lattice-launch-clip05-failcaught-16x9.mp4`. Alt text: "Terminal showing a failed check inside the shadow copy and the run stopping." |
| 15:00 PT / 23:00 UTC | Afternoon thanks and numbers | "Thank you to everyone trying Lattice 1.0 today. So far: [signups] signups, [stars] new GitHub stars. We are answering every question in the thread." Placeholders only: no launch day numbers were supplied. Fill at posting time with real figures from the dashboard. |
| 18:00 PT / 02:00 UTC Mar 11 | Evening recap | "Day one recap: shadow run is live in Lattice 1.0. If you try one thing, run it on a staging migration and send us what it got wrong. [link with utm_source=x]" |
| Anytime after approval | Quote-post of a customer | Not drafted: no customer quote and no permission supplied. Dana Okoye (sample design partner) could be asked for permission; no quote exists. |

## Reply bank (reply to everyone in the first two hours, 08:00-10:00 PT, answering with specifics and a docs link; no auto-reply tools, no engagement pods)
1. "Does it work with MySQL?" -> "Yes, PostgreSQL and MySQL are supported. SQLite is in beta. [docs link]"
2. "Is the shadow copy a copy of production data?" -> not in the brief: do not answer from memory; the founder must state what data the shadow copy holds before launch.
3. "Is it open source?" -> "The core is Apache-2.0. Lattice Cloud (dashboards, approvals, audit log) is paid, 40 USD per seat per month (sample price)."
4. "How is this different from Flyway, Liquibase, Atlas or Alembic?" -> do not compare from memory; link the docs comparison page once it exists; claim only the shadow run behavior.
5. "What happens if a check fails?" -> "In the shadow copy the run stops and nothing touches production. After apply, Lattice rolls back automatically."

## Schedule and tracking links
- Local time: Pacific (UTC-8 on 2027-03-10 if standard time applies; the DST changeover date was not verified, confirm in the scheduler).
- Tracked link: `https://lattice-sample.example/?utm_source=x&utm_medium=social&utm_campaign=lattice-1-0` (fictional domain, so the link could not be tested; test it before scheduling).
- Pin post 1/7 to the profile at 08:00 PT; unpin the next Monday.
- Bluesky and Mastodon copies: same text, `utm_source=bluesky` and `utm_source=mastodon`; not verified against those platforms' limits.

## Checks
- Unverified claims: none used. Product claims come from the sample brief; no competitor claim; "can still lock a busy table" in hook B is a general scenario, not a statistic.
- Hashtags: 0 (limit 2).
- Alt text: written for every image or video above.
- Links: not tested (fictional domain). State this before scheduling.
- Lengths (counted by script, plain characters): hooks A 146, B 139, C 138; posts 2 to 7 are 169, 126, 139, 146, 159 and 133 (post 7 counted with the URL as 23). All under 280. Post 1 is hook A. Day pack posts: midday 162, afternoon 147 (with placeholders), evening 156 (URL as 23). Recount in the scheduler after filling placeholders.
