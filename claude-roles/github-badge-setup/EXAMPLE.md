# Example run: Badge Setup

A recorded run of `/github-badge-setup` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our migration tool repo has a messy badge block. Add the right badges to the README, tell me which ones to use and which to drop. Make sure every badge URL actually renders. Subject repo: https://github.com/golang-migrate/migrate

## The result

# Badge setup: golang-migrate/migrate (test subject, real repo)

Date: 2026-12-29. Subject: https://github.com/golang-migrate/migrate (opened, 19,189 stars per the page, language Go). This is an outside review for a skill test, not an official change.

## Repo facts noted (step 1)

| Fact | Value | Source page opened |
|---|---|---|
| CI provider and workflow | GitHub Actions, `.github/workflows/ci.yaml` (workflow name "CI", runs on push and pull_request) | https://raw.githubusercontent.com/golang-migrate/migrate/master/.github/workflows/ci.yaml |
| Latest release tag | v4.20.1 (from the release badge, confirmed page exists) | https://github.com/golang-migrate/migrate/releases |
| Registry listings | Go module docs on pkg.go.dev, Docker image `migrate/migrate` on Docker Hub | https://pkg.go.dev/github.com/golang-migrate/migrate/v4 , https://hub.docker.com/r/migrate/migrate/ |
| Licence file | `LICENSE` starts "The MIT License (MIT)", with an "Original Work" copyright block | https://raw.githubusercontent.com/golang-migrate/migrate/master/LICENSE |
| Existing badge block | 8 badges (CI, GoDoc, Coveralls, packagecloud deb, Docker pulls, Go versions, release, Go Report Card) | https://github.com/golang-migrate/migrate (README) |
| Community link (Discord, Slack) | None found in the README that was read, so no community badge | same README |

## Chosen badges (4 of max 6)

Badge URLs follow the Shields.io path format documented at https://shields.io/badges/git-hub-actions-workflow-status (path `user/repo/workflow`, query `branch`). Each image URL was fetched on 2026-12-29 with curl; "Verified result" is the text the SVG returned (its `aria-label`/`<title>`).

| Purpose | Badge image URL | Link target | Verified result |
|---|---|---|---|
| Build status | https://img.shields.io/github/actions/workflow/status/golang-migrate/migrate/ci.yaml?branch=master | https://github.com/golang-migrate/migrate/actions/workflows/ci.yaml?query=branch%3Amaster (HTTP 200) | HTTP 200 image/svg+xml, "build: passing" |
| Latest version | https://img.shields.io/github/v/release/golang-migrate/migrate | https://github.com/golang-migrate/migrate/releases (HTTP 200) | HTTP 200, "release: v4.20.1" |
| Adoption signal | https://img.shields.io/docker/pulls/migrate/migrate | https://hub.docker.com/r/migrate/migrate/ (HTTP 200) | HTTP 200, "docker pulls: 25M" |
| Docs | https://pkg.go.dev/badge/github.com/golang-migrate/migrate/v4 | https://pkg.go.dev/github.com/golang-migrate/migrate/v4 (HTTP 200) | HTTP 200 image/svg+xml, 90x20 SVG. Its text is drawn as paths, so the label could not be read from the markup; it is a fixed docs label with no number, so a wrong value is not possible. Treated as renders, text not machine-read. |

## Copy-paste Markdown

```markdown
[![Build status](https://img.shields.io/github/actions/workflow/status/golang-migrate/migrate/ci.yaml?branch=master)](https://github.com/golang-migrate/migrate/actions/workflows/ci.yaml?query=branch%3Amaster)
[![Latest release](https://img.shields.io/github/v/release/golang-migrate/migrate)](https://github.com/golang-migrate/migrate/releases)
[![Docker pulls](https://img.shields.io/docker/pulls/migrate/migrate)](https://hub.docker.com/r/migrate/migrate/)
[![Go reference](https://pkg.go.dev/badge/github.com/golang-migrate/migrate/v4)](https://pkg.go.dev/github.com/golang-migrate/migrate/v4)
```

Place it directly under the `# migrate` title, one row.

## Rejected badges (Do not add)

| Badge | Reason | Evidence |
|---|---|---|
| Licence (dynamic) `https://img.shields.io/github/license/golang-migrate/migrate` | Renders "license: not identifiable by github". That is a bad value on a trust signal. GitHub's repo header also shows "License: Other". The LICENSE text is MIT-style but modified. Fix the LICENSE format first, then add the badge. A static "MIT" badge was not used: it would assert a value the dynamic service cannot confirm. | curl result on 2026-12-29; https://github.com/golang-migrate/migrate |
| Coverage (Coveralls) `.../coveralls/github/golang-migrate/migrate/master.svg` | Renders "coverage: 59%". It is real, but a mid-range number is a weak trust signal. Optional, add only if the team wants to show it. The Coveralls page returned HTTP 403 to curl, so the link target was not verified. | curl result |
| Stars `.../github/stars/golang-migrate/migrate` | Renders "19k". Real, but GitHub already shows stars in the header, so it adds nothing. | curl result |
| packagecloud deb (static `badge/deb-packagecloud.io`) | Static badge with no live data. It is decoration. | README badge block |
| Supported Go versions (static `badge/Go-1.26,1.27`) | Static text that goes stale without a person editing it. Prefer a dynamic `github/go-mod/go-version` badge if wanted (not fetched in this run, so not recommended here). | README badge block |
| Go Report Card | Not fetched in this run, so not verified. Left out. | n/a |
| Community (Discord shape `img.shields.io/discord/<id>`) | No community server was found. A test fetch with a fake id returned "chat: invalid server", which shows what a broken community badge looks like. | curl on `https://img.shields.io/discord/000000000000` |

## Maintenance note

- Owner: whoever cuts releases. Version, build and pulls badges are dynamic, so no version pins need hand editing.
- Check for breakage: after each release, open the README on GitHub and look for "invalid", "inaccessible", "no releases" or "not found" in any badge. A monthly check with `curl -s <badge url> | grep -o 'aria-label="[^"]*"'` works too.
- If the workflow file is renamed from `ci.yaml`, update the build badge path and link at the same time.

## Sources

- https://github.com/golang-migrate/migrate
- https://raw.githubusercontent.com/golang-migrate/migrate/master/README.md
- https://raw.githubusercontent.com/golang-migrate/migrate/master/.github/workflows/ci.yaml
- https://raw.githubusercontent.com/golang-migrate/migrate/master/LICENSE
- https://shields.io/badges/git-hub-actions-workflow-status
- https://github.com/golang-migrate/migrate/releases
- https://hub.docker.com/r/migrate/migrate/
- https://pkg.go.dev/github.com/golang-migrate/migrate/v4
