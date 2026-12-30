# Example run: Changelog Posts

A recorded run of `/github-changelog-posts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the blog changelog post for the Lattice v1.0.0-rc1 release candidate. We want people who do not use us yet to understand why the shadow run matters, and existing users to know what breaks.

## The result

# Changelog post draft: Lattice v1.0.0-rc1 (based on sample data, FICTIONAL product)

File name per skill: `releases/changelog-post-v1.0.0-rc1-2026-12-29.md`

## Metadata

```yaml
title: "Lattice shadow run: see lock risk before you migrate"        # 52 characters (limit: under 60)
description: "Lattice v1.0.0-rc1 adds a shadow run that reports lock risk and estimated duration before a migration touches your database. Upgrade notes inside."  # 146 characters (limit: under 155)
slug: lattice-v1-0-0-rc1-shadow-run
tags: [release, migrations, postgresql, mysql, shadow-run]
repo: https://github.com/lattice-sample/lattice   # fictional, not opened
release: https://github.com/lattice-sample/lattice/releases/tag/v1.0.0-rc1   # fictional, not opened
internal_links: none provided
house_format: none given, plain Markdown used
cta_assumption: try the shadow run on a staging copy and send feedback (no CTA was supplied)
word_count_post_body: 651   # measured with wc -w on the post below (limit: 600 to 900)
```

## Post

# See the lock risk of a database migration before you apply it

*Lattice v1.0.0-rc1 is a release candidate, not the final 1.0. Try it on staging and tell us what you find.*

A migration can look harmless in review and still hold a lock for too long in production. A pull request shows the SQL. It does not show how long a table will be blocked, or whether another process already holds an advisory lock on it.

Lattice is an open source command line tool that runs database migrations safely. It supports PostgreSQL and MySQL, and SQLite is in beta. The 1.0 release candidate adds the feature aimed at exactly that problem: the shadow run.

## What a shadow run does

A shadow run plans your migration, runs it against a copy of the database, and reports two things before anything real changes: the lock risk and the estimated duration.

That gives a reviewer something concrete to look at. Instead of asking whether this index build is safe on a busy table, the team reads a report and decides.

You start it with one flag on the command you already use to plan a migration:

```bash
lattice plan --shadow
```

The change list for this release states what the report covers: lock risk and estimated duration. It does not show sample output, so we are not going to invent one here. Run the command on a staging copy of your data and compare the report with what you expect.

## Two smaller changes that make plans more useful

The plan output now detects PostgreSQL advisory locks. If something in your system uses advisory locks to coordinate work, the plan can now show it.

We also fixed a hang. Running `lattice plan` on tables with more than 50 million rows used to stall. It now completes. This was reported as issue 418 and fixed in pull request 510 by @contrib-ben.

## Rollback now restores column defaults on MySQL

Lattice applies a migration and rolls it back automatically if its checks fail. On MySQL, that rollback now restores column defaults. This fixes issue 437 and was done in pull request 507 by @maintainer-two. If you run MySQL, a rolled back migration now brings back those defaults.

## Other changes

- The quickstart is rewritten, and `lattice init` takes a `--db` flag. This came from @contrib-chen, who made their first contribution to the project.
- The Windows amd64 binary is back in the release pipeline (issue 445).

## Upgrading from v0.9.3

Because 1.0 is a major version, three things need your attention. Read this section before you install the candidate on anything you care about.

**1. The config key `db_url` is now `database.url`.** The old key is removed.

Before:

```yaml
db_url: postgres://localhost:5432/app
```

After:

```yaml
database:
  url: postgres://localhost:5432/app
```

**2. The minimum Go version is 1.22.** Go 1.20 is no longer supported. Check your version with `go version` before you install.

**3. `lattice run` is renamed to `lattice apply`.** The old name still works, but it prints a warning, and it will keep working until 1.2. Change your scripts and CI steps now so the warning does not turn into a failure later.

Before:

```bash
lattice run
```

After:

```bash
lattice apply
```

To install the release candidate:

```bash
go install github.com/lattice-sample/lattice@v1.0.0-rc1
```

Keep v0.9.3 available somewhere you can return to while you test the candidate, and back up your config file before you edit it.

## Thank you

This release has code from @maintainer-one (shadow run), @contrib-ana (advisory lock detection), @contrib-ben (the large table fix), @maintainer-two (MySQL rollback) and @contrib-chen (the quickstart rewrite). Thank you all.

## Try it and tell us what you see

Pick a migration you were nervous about, run `lattice plan --shadow` on a staging copy, and open an issue with what the report got right and what it missed. The release is at github.com/lattice-sample/lattice/releases (fictional, not opened).

## Fact check table

| Statement in the post | Source in input |
| --- | --- |
| Lattice is an open source CLI that runs database migrations safely; PostgreSQL and MySQL supported, SQLite in beta | product-brief.md, "Language" and first paragraph |
| Shadow run plans the migration, runs it on a copy, reports lock risk and estimated duration | change list "feat: shadow run" (PR #501) and brief "What it does" |
| Command is `lattice plan --shadow` | change list "feat: shadow run" |
| Plan output detects PostgreSQL advisory locks | change list, PR #498 by @contrib-ana |
| `plan` no longer hangs on tables over 50M rows; issue 418; PR 510 by @contrib-ben | change list "fix: plan no longer hangs" |
| MySQL rollback restores column defaults; issue 437; PR 507 by @maintainer-two | change list "fix: MySQL rollback" |
| Lattice applies and rolls back automatically if checks fail | product-brief.md "What it does" |
| Quickstart rewritten, `init` takes `--db`, @contrib-chen first contribution | change list, PR #512 |
| Windows amd64 binary restored, issue 445 | change list "chore" |
| `db_url` renamed `database.url`, old key removed | change list "breaking" |
| Minimum Go is 1.22; Go 1.20 unsupported | change list "breaking" |
| `lattice run` renamed `lattice apply`, run works with a warning until 1.2 | change list "deprecated" |
| Install command `go install github.com/lattice-sample/lattice@v1.0.0-rc1` | form copied from sample-snippets.md snippet 1; tag from the request |
| @maintainer-one wrote the shadow run | change list PR #501 |
| 1.0 is a major version, so there are breaking changes | change list "breaking" items; the version label itself comes from the request |

## Not executed / not verified / left out

- Not executed: `lattice plan --shadow`, `go install ...@v1.0.0-rc1`. Lattice is fictional and cannot be installed.
- Not verified: feature docs, PR pages, release page and compare view (repo does not exist). The post uses no output sample for that reason.
- Left out: "plan on large tables is about 3x faster". The change list calls it an internal sample benchmark and gives no method.
- Left out: SQLite details beyond "beta"; any claim about how long the lock or hang lasted.
- Upgrade guide link: none exists in the input, so the post links none and does not promise one. Ask the maintainers whether to link the upgrade guide once it exists.
