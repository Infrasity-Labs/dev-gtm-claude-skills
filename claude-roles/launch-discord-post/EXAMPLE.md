# Example run: Discord Post

A recorded run of `/launch-discord-post` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Announce Lattice 1.0 in our Discord, and plan posts for the other developer communities we are in. Launch is 2027-03-10. I am Sam, the founder.

## The result

# Lattice 1.0 Discord and community post plan (community/discord-post-2026-12-29.md)

Product facts and member numbers are sample data (FICTIONAL). Launch: 2027-03-10. External community pages were opened on 2026-12-29. Links are placeholders. Nothing was posted.

## Owned announcement
### Short post for #announcements (counted by script, placeholder line included)
**Lattice 1.0 is out.**

The new shadow run feature runs your migration in a copy of the database first and shows lock risk and estimated duration before anything touches production.

Try it with the quickstart: <docs link> (repo: <repo link>).

Questions? Ask in #help; we are watching the thread today. Found a bug or a rough edge? Say so in the feedback thread below.

Thanks to {names of contributors who agreed to be named; none confirmed yet, so leave this line out unless they agree} for making this release better.

Note: the sample gives no real install command, so the post links the quickstart instead of inventing one. If Sam has a one-line command, add it in a code block.

### Longer thread reply (details and how to try)
**What changed in 1.0**
- Shadow run: Lattice plans the migration, runs it in a shadow copy, reports lock risk and estimated duration, and applies it with automatic rollback if checks fail.
- Databases: PostgreSQL and MySQL are supported. SQLite is in beta, so expect rough edges.
- Honest limit: the quickstart currently takes about 25 minutes to a first successful run (sample figure). We know that is too long and want to hear where you got stuck.

**How to try it**
1. Install the release from <repo link>.
2. Follow the quickstart at <docs link>.
3. Run a shadow run against a staging copy first, never production.

**Where to talk**: #help for questions, the feedback thread for opinions, GitHub issues for bugs.

### Invitation to the active members (direct, for the 22 who posted in the last 30 days)
Hi all, you are the people who actually use Lattice, so your opinion matters more than a launch-day cheer. Would you try 1.0 and tell us one thing that annoyed you? Criticism is more useful than praise. Reply in the feedback thread or DM me. No obligation at all. - Sam

## Thread prompts (pre-seeded in #general on 2027-03-09 and 2027-03-10)
1. "What migration worries you most before a production deploy?"
2. "What would make you trust a dry run enough to rely on it?"
3. "Which database or tool should Lattice work with next, and why?"
Feedback thread title: "1.0 feedback: what worked and what did not". Watchers: Sam from launch time T0 to T0+3h, Jo from T0+3h to T0+6h. Each reply within 30 minutes; bugs are moved to GitHub issues the same day. @everyone is allowed by the server rules but has never been used, so use a normal announcement post and no mass ping.

## External community table
| Community | URL | Rule evidence | Team is active member? | Decision |
|---|---|---|---|---|
| Go Forum (Discourse) | https://forum.golangbridge.org/guidelines | Opened. Requires the Go Code of Conduct, civility, "Don't cross-post the same thing in multiple topics", "Don't start a topic in the wrong category", "Don't post spam". No rule bans project announcements. | Yes (Jo, scenario input) | Post, once, in the right category, after Jo has contributed replies first |
| Gophers Slack | https://github.com/gobridge/about-us (README says GoBridge stewards it; Slack invite page https://invite.slack.gobridge.org returned HTTP 403, so channel rules were not seen) | Opened README only. Community Code of Conduct is at gobridge.org/CodeOfConduct (not opened). A third-party blog says a #showandtell channel exists; not verified and not official. | Yes (Sam, scenario input) | Do not post. Rules for announcements are not verified. Sam reads the channel descriptions inside the workspace and asks an admin first, as a member, then decides. |
| PostgreSQL community (pgsql-announce list) | https://www.postgresql.org/list/pgsql-announce/ | Opened. Page describes it as "Announcement list pertaining to PostgreSQL and various third party software" but shows no posting rules. | No | Do not post. The team is not an active member and posting rules were not seen. |

## External drafts
Only one community qualifies, so there is one external draft (the "differ from each other" requirement is not testable here).

### Go Forum, category: the one the forum offers for projects (check on the day), by Jo
Title: Lattice 1.0: an Apache-2.0 Go CLI for running migrations in a shadow copy first
Body:
Disclosure: I work on Lattice, an open-source migration tool written in Go, and I am posting this about our 1.0 release. It plans a PostgreSQL or MySQL migration, runs it in a shadow copy to report lock risk and timing, then applies it with rollback if checks fail. SQLite is in beta. Repo: <repo link>. I would welcome criticism, especially of the CLI output and of how the shadow copy is created. What do you do today to check a migration before production?

## Schedule with owners
| When | What | Owner |
|---|---|---|
| 2027-03-09 | Seed the three prompts in #general | Jo |
| 2027-03-10 T0 | Post short announcement in #announcements, long reply, feedback thread, DM invitation to the 22 active members | Sam |
| T0 to T0+3h | Watch #help, #general and the feedback thread | Sam |
| T0+3h to T0+6h | Watch the same | Jo |
| 2027-03-11 | Post once on the Go Forum | Jo (answers replies for six hours) |
| 2027-03-12 | Thank people who gave feedback; summarise what changes in 1.0.1 | Sam |

## Moderation prep
- Spam: delete, ban repeat offenders, note the account.
- Bug reports: acknowledge in under 30 minutes, ask for version and database, open a GitHub issue, link it in the thread.
- Pile-on or heated criticism: answer the facts once, no arguing, thank them for the detail, take the rest to the issue.
- Invite tracking: Discord invite links were not verified to carry a source parameter. Use a redirect on the project's own site, for example `<site>/discord?src=goforum`, one per source (not verified, to be built), and count joins by source weekly.
