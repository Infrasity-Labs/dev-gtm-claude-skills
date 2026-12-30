# Example run: Shoutouts

A recorded run of `/github-shoutouts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> v1.0.0-rc1 is going out. Thank the people who contributed since v0.9.3: release credits, a social post, and a plan so we keep recognising people, including non-code work.

## The result

# Shoutouts for Lattice v1.0.0-rc1 (contributors/shoutouts-2026-12-29.md)

Based on sample data. PR pages at github.com/lattice-sample/lattice are fictional: "PR page not opened" applies to every PR link. Profiles were not opened, so only the handles in the change list are used. Nothing here credits work that is not in the change list.

## Contributor table
| Handle | Type | PRs (PR page not opened) | First contribution? | Impact |
|---|---|---|---|---|
| @contrib-ana | code | #498 https://github.com/lattice-sample/lattice/pull/498 | unknown, not stated | New Postgres advisory lock detection in plan output |
| @contrib-ben | code (bug fix) | #510 https://github.com/lattice-sample/lattice/pull/510 | unknown, not stated | Fixes #418: plan hung on tables over 50M rows |
| @contrib-chen | docs | #512 https://github.com/lattice-sample/lattice/pull/512 | YES (sample says first contribution) | Quickstart rewritten, `init` takes `--db` |
| user-birch | issue report | issue #418 https://github.com/lattice-sample/lattice/issues/418 | unknown | Reported the hang that #510 fixes |
| user-gale | issue report | issue #437 | unknown | Reported the MySQL rollback default loss fixed by #507 (a maintainer PR) |
| user-juno | issue report | issue #445 | unknown | Reported the missing Windows asset, fixed by a chore listed in the change list |

Maintainers @maintainer-one (#501 shadow run) and @maintainer-two (#507) are team members. They are listed in release notes as authors but not in the first-timer section. Review and triage work is not in the data, so nobody is credited for it.

## Ranking (impact first)
1. @contrib-ben: fixed a hang users reported (#418), 80M row Postgres case.
2. @contrib-chen: rewrote the quickstart, which sample issue #430 says takes 25 minutes to first run (do not claim #512 fixed #430: the change list does not say so). First-time contributor: highlight.
3. @contrib-ana: lock detection feature.
4. Reporters user-birch, user-gale, user-juno: reports that led to listed fixes.

## Shoutouts (one sentence each, with link)
- @contrib-ben: Fixed `lattice plan` hanging on tables over 50M rows, so large Postgres users can finish a plan. PR #510 https://github.com/lattice-sample/lattice/pull/510 (PR page not opened).
- @contrib-chen: Rewrote the quickstart and added the `--db` flag to `init`, making the first run easier for every new user. PR #512 https://github.com/lattice-sample/lattice/pull/512 (first contribution; PR page not opened).
- @contrib-ana: Added Postgres advisory lock detection to plan output, so users see lock risk before they apply. PR #498 https://github.com/lattice-sample/lattice/pull/498 (PR page not opened).
- user-birch: Reported the large-table hang with concrete details (Postgres 15, 80M rows), which led to the fix in #510. Issue #418 https://github.com/lattice-sample/lattice/issues/418.
- user-gale: Reported that MySQL rollback lost a column default, fixed in #507. Issue #437 https://github.com/lattice-sample/lattice/issues/437.
- user-juno: Reported the missing Windows amd64 asset in v0.9.3; the asset is restored (see the chore in the change list). Issue #445 https://github.com/lattice-sample/lattice/issues/445.
Reporters are credited only after consent (see Consent notes). Until then they are thanked in the issue thread, not in public posts.

## Release credit block (paste under "Contributors" in the release notes)
```markdown
### Thank you
Lattice v1.0.0-rc1 includes work from our community:
- @contrib-chen made their first contribution: rewrote the quickstart and added `init --db` (#512). Welcome!
- @contrib-ben fixed `plan` hanging on tables over 50M rows (#510).
- @contrib-ana added Postgres advisory lock detection to plan output (#498).
Thanks also to everyone who reported the issues behind these fixes (#418, #437, #445).
```
## Social post (short, no tags of people without consent)
```
Lattice 1.0.0-rc1 is out. Big thanks to three community contributors: a rewritten quickstart (a first PR!), a fix for plan hangs on 50M+ row tables, and Postgres lock detection. Names and PRs in the release notes. Want to help next? Pick a "good first issue". [release link]
```
(Link left as a placeholder because the release does not exist. Handles go in only after the maintainers' naming preference is confirmed; default is handles only.)

## Thank-you comment for the first-time PR (#512, @contrib-chen)
```markdown
Thank you @contrib-chen, and welcome to Lattice! Your first PR rewrites the quickstart and adds `init --db`, which makes the first run easier for everyone. We have credited you in the release notes. If you would like to take another task, we keep a list of `good first issue` items, and you are welcome to ask questions here.
```
No comment is drafted for #498 and #510 because first-time status is unknown; if the check shows either is a first PR, reuse this text with the right details.

## All-contributors plan
Docs opened:
- https://allcontributors.org/en/app/ : the bot is a GitHub App; a maintainer comments `@all-contributors please add @janedoe for doc` on an issue or PR, the bot opens a PR updating the config and table, and nothing changes on the default branch until that PR is merged.
- https://allcontributors.org/en/configuration/ : settings live in `.all-contributorsrc` at the repo root; the table is written between `ALL-CONTRIBUTORS-LIST:START/END` markers in `README.md` (default); the bot creates the config and markers on its first PR.
- https://allcontributors.org/en/project/specification/emoji-key/ : types are keywords like `doc`, `example`, `bug`, `review`, `question`, `ideas`, `tutorial`, `test`, `translation`; the bot understands aliases and ignores capitalization.
Plan:
1. Install the All Contributors GitHub App on the repo (a maintainer with admin rights; not executed).
2. Who adds entries: the maintainer who merges the PR runs the comment `@all-contributors please add @handle for <types>` within a week of merge (proposed). Contributors may be asked to self-nominate in a comment.
3. Types used for Lattice: `code`, `doc` (chen), `example`, `bug` (reporters), `review`, `question`, `ideas`, `tutorial`, `test`, `userTesting`. Non-code work counts.
4. Apply to the people above only after consent (below).
5. Add the README markers and badge as described on the configuration page.

## Consent notes
- Ask before using a real name, employer or photo. Default is the GitHub handle only. Reporters and contributors can say "do not mention me" and it is honored.
- Do not research or publish private details; only public handle and displayed name.
- No swag, gifts or rewards are offered in any text above, because none were approved by the team.
- Maintainers must agree before anyone is named as a mentor.
