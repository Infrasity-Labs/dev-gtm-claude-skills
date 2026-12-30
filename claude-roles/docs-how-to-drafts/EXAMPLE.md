# Example run: How-to Drafts

A recorded run of `/docs-how-to-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Turn these two support answers into docs pages: tickets 4 and 8 in data/support-tickets.csv, with the engineer answers in release/engineer-answers.md. Existing pages are in docs/, release facts in release/commits.md.

## The result

# How-to drafts, 2026-12-30

Lattice and all data here are made up (sample project). Sources: tickets 4 and 8 in `data/support-tickets.csv`, `release/engineer-answers.md`, `release/commits.md`. Two sources, two separate pages. The private customer name and email in the ticket 8 answer are left out on purpose.

---

## Draft 1 (ticket 4)

**Recommended location:** `docs/change-migration-timeout.md` (new page, URL `/docs/change-migration-timeout`), linked from `/docs/run` and from the `apply.timeout` row in `/docs/reference/config`.

---
title: Change the migration timeout
description: Raise the 30-second default so long migrations do not time out during lattice apply.
keywords: migration timed out, apply timeout, lattice.yaml, timeout 30s, CI timeout
related: /docs/run, /docs/reference/config, /docs/rollback
---

# Change the migration timeout

Use this when `lattice apply` stops with a timeout after 30 seconds. The default timeout is 30 seconds.

### Prerequisites
- [ ] Lattice 1.0.0-rc1 or later (the setting is honoured for every statement from rc1, #509). See limits below.
- [ ] Write access to `lattice.yaml` in your project (in CI, to the file in the repository).

### Steps
1. Open `lattice.yaml`.
2. Add or edit the `apply.timeout` setting with a duration, for example `10m`:

       apply:
         timeout: 10m

   Expected result: the file is saved with the new value. [Author: confirm the nested YAML layout; the source only says "apply.timeout", and the config reference lists the key as `apply.timeout`.]
3. Run `lattice apply` again.
   Expected result: statements that run longer than 30 seconds are no longer cut off; the run ends at the new limit at most.

### Verify
Run the migration that failed before. It completes without a timeout message. [Author: confirm a command to print the effective timeout, if one exists; none is in the sources.]

### Troubleshooting
- **"Migration timed out after 30s" still appears:** check which version you run with `lattice version`. Before 1.0.0-rc1, the setting was not applied to long statements (#509). Upgrade, then retry. [Author: the engineer was "not sure" about the pre-rc1 behaviour; the commit only says it is now honoured for every statement.]
- **Still times out at your new value:** set a larger value or split the migration.
- **In CI:** make sure the pipeline uses the repository's `lattice.yaml`, not a copy without the setting.

### Limits
- Default stays 30s.
- Version-specific: behaviour differs before 1.0.0-rc1.

### Related
[Run](/docs/run), [Config reference](/docs/reference/config), [Rollback](/docs/rollback)

**Duplicate check:** searched `docs/` for "timeout", "timed out". Only hit: `docs/reference/config.md` line 14, `apply.timeout | How long to wait` (no unit, default or example). No how-to exists. Recommendation: new page, and also expand that config row (default 30s, duration format such as `10m`) and link to the new page.

---

## Draft 2 (ticket 8)

**Recommended location:** `docs/install-with-docker.md` (new page, URL `/docs/install-with-docker`), linked from `/docs/install`.

---
title: Run Lattice with Docker
description: Use the official Lattice container image to run migrations without installing the binary.
keywords: docker, docker image, container, ghcr.io, install lattice docker, arm64
related: /docs/install, /docs/run, /docs/reference/config
---

# Run Lattice with Docker

Use this when you want to run Lattice from a container instead of downloading the binary. An official image exists: `ghcr.io/lattice-demo/lattice` (added in #515).

### Prerequisites
- [ ] Docker installed and able to pull from `ghcr.io`.
- [ ] A project folder with a `migrations/` directory (see [Init](/docs/init)).
- [ ] A database reachable from the container, and its `DATABASE_URL`.

### Steps
1. Pull the image:

       docker pull ghcr.io/lattice-demo/lattice

   Expected result: Docker reports the image downloaded. [Author: confirm the tag, e.g. `latest` or a version.]
2. Run it with your migrations folder mounted. Placeholder command, **author must confirm** the in-container path and entrypoint:

       docker run --rm -v "$PWD/migrations:/migrations" -e DATABASE_URL ghcr.io/lattice-demo/lattice version

   The engineer said only "mount your migrations dir"; the mount target path, entrypoint and working directory are not in the sources.
3. Replace `version` with the command you need, such as `apply`.

### Verify
Run `version` in the container. It prints a version, same as `lattice version` in [Install](/docs/install).

### Troubleshooting
- Image will not pull or start on an ARM machine (Apple silicon, ARM servers): an arm64 tag may not exist yet. [Open question; the engineer was "not sure if that is done".] Do not document arm64 support until confirmed.
- Migrations not found: check the mount path.
- Cannot reach the database: `localhost` inside a container is not your host. Use a host address reachable from the container. [Author: confirm advice.]

### Limits
Install page currently says "download binary only" and lists macOS (Intel), Linux x86_64, Windows. Update it with the Docker option once confirmed.

### Related
[Install](/docs/install), [Run](/docs/run), [Config reference](/docs/reference/config)

**Duplicate check:** searched `docs/`, `README.md` for "docker", "ghcr", "container". None found. `docs/install.md` says to download the binary and does not mention Docker, which is what the user hit. Recommendation: new page plus a one-line link from Install.

---

## Open questions for the author
1. Timeout: exact YAML shape, accepted duration units, and a way to see the effective value?
2. Timeout: what exactly was wrong before rc1 ("ignored for long statements I think")? Only #509 is confirmed; the pre-rc1 claim is unverified and written only as a version note.
3. Docker: image tags available, mount path, entrypoint, how config and `DATABASE_URL` are passed.
4. Docker: is an arm64 tag published? Unconfirmed.
5. Docker: is the image listed in the supported platforms, and is Windows/macOS Intel covered?
6. `docs/reference/env.md` still says `LATTICE_DB`, which was removed in favour of `DATABASE_URL` (#507); outside this task, but affects Docker examples.
7. Is 1.0.0-rc1 released as the version these pages should name?

## Not verified
No command from either draft was run against a real image or Lattice build.
