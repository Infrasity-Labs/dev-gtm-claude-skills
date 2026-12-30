# Example run: Date Picker

A recorded run of `/launch-date-picker` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lattice 1.0 should launch in about six weeks. When should we launch, and what is the backup date? We want Show HN and Product Hunt plus social.

## The result

# Lattice 1.0 launch date pick (launch-plan/date-picker-2026-12-29.md)

Lattice is a fictional product; the team facts are based on sample data. Every event, holiday and platform claim below comes from a page opened during this run (URLs in the Conflicts list) or is marked "not verified".

## Recommendation
- Primary: Wednesday 2027-02-17.
- Backup: Wednesday 2027-02-24 (one week later).
- Asset freeze for the primary: Wednesday 2027-02-10 (L-7). Product Hunt allows scheduling "from tomorrow up to 30 days ahead", so the earliest day to schedule the 2027-02-17 listing is 2027-01-18 (see source 9).
- Launch day start: Product Hunt launches go live at 12:01 AM Pacific. In February the Pacific zone is standard time (PST, UTC-8; the March daylight-saving date was not verified, but it falls after both dates), so the day starts at 08:01 UTC on 2027-02-17, which is 13:31 IST and 08:01 GMT. Show HN has no fixed start; plan the post for the US morning (see evidence below, which is weak).

## Scoring table (0 to 2 per item, based on sample team facts plus the pages below)
Window: every Tuesday, Wednesday and Thursday from 2027-02-09 to 2027-02-25 (nine candidates).

| Date | Audience availability | Competing noise | Team readiness | Evidence for weekday | Total |
|---|---|---|---|---|---|
| Tue 2027-02-09 | 2 | 2 | 0 | 1 | 5 |
| Wed 2027-02-10 | 2 | 2 | 1 | 1 | 6 |
| Thu 2027-02-11 | 2 | 2 | 1 | 1 | 6 |
| Tue 2027-02-16 | 1 | 2 | 2 | 1 | 6 |
| Wed 2027-02-17 | 2 | 2 | 2 | 1 | 7 |
| Thu 2027-02-18 | 2 | 2 | 2 | 1 | 7 |
| Tue 2027-02-23 | 2 | 2 | 2 | 1 | 7 |
| Wed 2027-02-24 | 2 | 2 | 2 | 1 | 7 |
| Thu 2027-02-25 | 2 | 2 | 2 | 1 | 7 |

Why these scores:
- Team readiness: 2027-02-09 has no slack (freeze would be 2027-02-02) and the quickstart still takes 25 minutes today (sample), so 0. The next week gets 1, and the week of 2027-02-15 onward gets 2 because the freeze lands after more build time. This is a judgement, not a measurement.
- Audience availability on 2027-02-16 is 1: it is the Tuesday after the US Presidents' Day long weekend (2027-02-15), when many US readers are catching up. A judgement, not verified by any traffic data.
- Competing noise is 2 everywhere: no direct competitor announcement dated in the window was found (see Conflicts). The absence of a listing on a changelog page is weak evidence; competitors can announce without notice.
- Evidence for weekday is 1 for all nine: the pages found say weekday barely matters (below), so no day earns a 2.
- Ties at 7: five dates tie (Wed 2027-02-17, Thu 2027-02-18, Tue 2027-02-23, Wed 2027-02-24, Thu 2027-02-25). None is the first or last day of the working week, so the tie-break is the earlier date: Wed 2027-02-17. A Wednesday also leaves two working days to fix a failure before the weekend. The backup is the Wednesday one week later.

## Conflicts and evidence (URLs opened during this run)
1. US holiday, Monday 2027-02-15 President's Day (federal holiday) and Monday 2027-01-18 Martin Luther King Jr. Day: https://www.officeholidays.com/countries/usa/2027 . Effect: 2027-02-16 downgraded; the primary is two days clear of it. Direct.
2. UK bank holidays in the window: none between 2027-01-02 and 2027-03-01 on the page; first after that is St. David's Day (not a public holiday) 2027-03-01 and Good Friday 2027-03-26: https://www.officeholidays.com/countries/united-kingdom/2027 . No conflict.
3. India public holiday: Republic Day, Tuesday 2027-01-26 (before the window). In the window only regional holidays, for example Vasant Panchami on Thursday 2027-02-11 (Bihar, Haryana, Odisha, Rajasthan, West Bengal): https://www.officeholidays.com/countries/india/2027 . Effect: 2027-02-11 stays at 2 because only some states are off, but it is a small mark against Thursday 11th. Noise.
4. FOSDEM 2027, 30 and 31 January 2027, Brussels: https://fosdem.org/2027/ . Nine days before the earliest candidate; no conflict with any candidate. Noise.
5. KubeCon + CloudNativeCon Europe, 15 to 18 March 2027, Barcelona: https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/ . After the window. A later launch would collide with it, which argues against delaying past the backup. Noise.
6. SCaLE 24x, 1 to 4 April 2027, Pasadena: https://www.socallinuxexpo.org/scale/24x . After the window. Noise. (Not used: the `scale/23x` page shows March 2026, an old event.)
7. Competitor release pages, latest items seen: Atlas blog (Atlas v1.4 on 2026-11-17, a Prisma 8 migrations post on 2026-12-23, nothing dated in Feb 2027): https://atlasgo.io/blog ; Flyway release notes (Flyway 13.15.0 on 2026-12-16, nothing scheduled shown): https://documentation.red-gate.com/fd/release-notes-for-flyway-engine-179732572.html ; Liquibase docs home (Liquibase Secure 6.0): https://docs.liquibase.com/home.html . No direct conflict found in the window. Liquibase and Alembic X accounts, Product Hunt upcoming pages and competitor X accounts: not verified (not opened; Product Hunt web pages returned HTTP 403 to the reader).
8. Hacker News front page for the days before (snapshot of 2026-12-27, not of a candidate day, so it only shows the format): https://news.ycombinator.com/front . Not useful for picking a day; no claim made from it.
9. Product Hunt scheduling rules: "Every launch goes live at 12:01 AM Pacific Time on its scheduled date", "schedule a launch from tomorrow up to 30 days ahead", and "There's no magic weekday that guarantees a top spot", "Weekdays usually bring more traffic and more competition": https://help.producthunt.com/en/articles/17734355-3-set-your-goals-and-pick-your-launch-date . The main site (https://www.producthunt.com/) returned HTTP 403, so Product Hunt's own front page and upcoming list: not verified.
10. Hacker News weekday data, both anecdotal and in conflict with each other:
   - 4,336 Show HN posts, 2026-05-01 to 2026-11-06: median 8 to 9 points every day, share reaching 50 points from 12.2% (Wednesday) to 17.8% (Sunday); the author says "no meaningful best day": https://www.nicheloom.com/blog/show-hn-statistics-2026-points-weekday-title
   - 216,816 posts: "The best hour is 15:00 to 16:00 UTC, and the best day is Sunday", by average replies (Sunday 12.01, Tuesday 9.67), with the warning "choose a day when you'll be at your desk": https://syften.com/blog/best-time-to-post-on-hacker-news/
   Conclusion: no source supports mid-week as statistically best. Mid-week is kept as a team-availability and failure-recovery choice, not a traffic claim.
11. HN Show HN rule that matters for the date: upgrades like "Foo 1.3.1 is out" generally are not substantive enough, "a major overhaul is probably ok", and the thing must be easy to try: https://news.ycombinator.com/showhn.html . This does not change the date, but the brief must frame shadow run as the new product capability.

## Assumptions
- Whole team available on every candidate; no travel or vacation given (stated assumption).
- Team time zone not given; the 16-hour launch day is planned from 08:01 UTC and needs a handover between at least two people (a 3-person team).
- Latest feasible date 2027-02-25 is an assumption.
- Candidate scores for readiness and audience are judgements; only the holiday, event and platform facts are sourced.

## Switch-to-backup trigger
Move from Wednesday 2027-02-17 to Wednesday 2027-02-24 if, at the freeze on 2027-02-10, either (a) the 1.0 release candidate fails the quickstart from a clean machine, or (b) any open bug blocks the shadow run command on PostgreSQL or MySQL. Both are checkable by running the quickstart and the issue tracker filter that day. A direct competitor announcing a shadow-run-style feature before 2027-02-17 is a second trigger, to be reviewed by the launch lead, not automatic.
