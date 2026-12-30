# Example run: How-to Drafts

A recorded run of `/docs-how-to-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Turn these two support answers into docs pages.

## The result

# How-to drafts: Lattice (guides/how-to-drafts-2026-12-29.md)

Based on sample data (FICTIONAL). Two source items: ticket 4 and ticket 8 with their engineer answers. Customer identifiers in the answer text were removed and are not reproduced. Nothing here was run; the product does not exist.

---

# Draft 1: from ticket 4

**Recommended location:** `/docs/how-to/change-the-apply-timeout`, plus one new row in `/docs/reference/config`.
**Front matter**
```yaml
title: Change the apply timeout
description: Set how long lattice apply may run before it times out.
keywords: [timeout, apply timeout, migration timed out, apply.timeout]
related: [/docs/reference/config, /docs/rollback, /docs/ci/github-actions]
```
**Title:** Change the apply timeout (users search "timeout", 31 searches, 5 clicks; ticket 4 reads "Migration timed out after 30s, where do I change the timeout?").

**Description:** Raise or lower the time `lattice apply` waits for a migration to finish.

**Prerequisites**
- [ ] Lattice 1.0.0-rc1 or later (the default changed there; see Limits).
- [ ] You can edit `lattice.yaml` in your project.

**Steps**
1. Open `lattice.yaml`. Expected: the file is in the folder where you ran `lattice init` (location not verified).
2. Set the timeout under `apply`:
```yaml
apply:
  timeout: 10m
```
Expected: the file saves with the new value. The value `10m` is an example from the engineer ("something like 10m"); the accepted duration format and the exact nesting are not confirmed.
3. Run `lattice apply`. Expected: a migration that runs longer than 30 seconds but less than 10 minutes now finishes instead of timing out.

**Verify**
Run a migration that takes longer than your old limit. It should finish. How to print the effective timeout: not known (open question).

**Troubleshooting**
- "Migration timed out after 30s" (the message from ticket 4): you are on a version whose limit is 30 seconds. Upgrade to 1.0.0-rc1 or later, where the default is 5 minutes (commit #509). Whether 0.9.x lets you change it is not confirmed (the engineer: "hardcoded I think? not sure").

**Why or limits:** the default was raised from 30 seconds to 5 minutes in 1.0.0-rc1 and became configurable as `apply.timeout` (commit #509).

**Related:** `/docs/reference/config`, `/docs/rollback`, CI guide (to be written).

---

# Draft 2: from ticket 8

**Recommended location:** `/docs/install#docker` (new section) or `/docs/how-to/run-lattice-with-docker`.
**Front matter**
```yaml
title: Run Lattice with the Docker image
description: Use the official Lattice container image instead of installing the binary.
keywords: [docker image, docker, container, ghcr.io, install]
related: [/docs/install, /docs/ci/github-actions]
```
**Title:** Run Lattice with the Docker image (ticket 8 reads "Is there a docker image? Docs say download binary only."; 73 searches for "docker image", 73 with zero results).

**Description:** Pull the official image and run Lattice against your migrations folder.

**Prerequisites**
- [ ] Docker installed and running.
- [ ] A `migrations/` folder in your project.
- [ ] A database the container can reach (how to pass the connection string: open question).

**Steps**
1. Pull the image.
```bash
docker pull ghcr.io/lattice-sample/lattice
```
Expected: the image downloads. The registry path is from the engineer and commit #515.
2. Mount your migrations folder and run a Lattice command. The engineer said "mount your migrations dir"; the path inside the container is not given:
```bash
docker run --rm -v "$PWD/migrations":<MIGRATIONS_PATH_IN_CONTAINER> ghcr.io/lattice-sample/lattice <COMMAND>
```
Expected: the command output appears. Placeholders `<MIGRATIONS_PATH_IN_CONTAINER>` and `<COMMAND>` must be filled by the author.

**Verify**
Not known: which command prints the version in the container (open question).

**Troubleshooting**
- The container fails on an Apple silicon Mac: whether an arm64 image exists is not confirmed (engineer: "not sure if that is done"). Ticket 11 reports a wrong-binary problem with the binary download on Apple silicon.

**Why or limits:** the image is official as of commit #515.

**Related:** `/docs/install`, CI guide (to be written).

---

## Duplicate check
- Draft 1: `/docs/reference/config` exists; feedback on 2026-11-13 says "timeout not documented", so it has no answer. Recommendation: new how-to page plus a row in the config reference; no redirect. No existing page about the timeout found in the sample files' page list.
- Draft 2: `/docs/install` exists with binary-only instructions (ticket 8). No Docker page in the page list. Recommendation: add a Docker section to `/docs/install` and, if it grows, split it into its own page.
- Searches were run over the analytics page list, search export and ticket text only.

## Open questions for the author
1. Draft 1: What is the exact YAML nesting and duration format for `apply.timeout`? Can 0.9.x change it? How do I print the effective value?
2. Draft 2: What is the mount path in the container, how is the connection string passed, which command verifies the install, and is there an arm64 image or tag?
3. Draft 2: Which version introduced the image beyond "official since #515"?
4. The engineer said CI users hit the timeout "a lot": is that claim true? It is not used in the drafts.
