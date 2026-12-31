# Example run: Changelog Writer

A recorded run of `/cmo-changelog-writer` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the changelog and release notes for the new release. Summarise what changed, flag anything that could break, and give me a short announcement.

## The result

# Changelog: Atlas v1.4.0 (2026-11-17)

Stand-in note: Lattice 1.0 is FICTIONAL with no repo, so this entry is written for the real Atlas v1.4.0 release from the public log v1.3.0...v1.4.0 (19 commits, https://github.com/ariga/atlas/compare/v1.3.0...v1.4.0). It is a test of the method, not an official Atlas changelog. PR links are https://github.com/ariga/atlas/pull/<id>.

## Headline
Atlas 1.4 adds agent skills and SDK support for drift checks

## Summary
- Agent skills for Claude Code, Codex and others now ship in the repo, with a Claude Code marketplace entry (#3809).
- The Go SDK (`atlasexec`) can run `security scan` and `migrate drift` and returns change summaries (#3785, #3800, #3805).
- MariaDB users no longer get a syntax error when a CHECK constraint changes (#3825).

## Added
- You can run `atlas security scan` from the Go SDK and read its result (#3785). Vulnerabilities of the database engine come back decoded and described (#3826).
- You can run `atlas migrate drift` from the Go SDK, including for several targets with errors reported per target (#3800, #3801).
- Plan output carries a change summary (#3805) and so do linted files (#3808). The summary report has a `ReportError` field (#3804).
- `schema clean` in the Go SDK accepts include and exclude filters (#3831).
- Atlas agent skills and a Claude Code marketplace entry install from the repo (#3809). Skill updates and ownership review (#3810), and skills for PostgreSQL, MySQL and other drivers (#3812, #3815, #3827).

## Changed
- The Go SDK security-scan level breakdown now counts every reported record, so a breakdown adds up to its total (#3787). Code that relied on skipped records will see different counts.

## Fixed
- MariaDB: changing the expression of a named CHECK now plans `DROP CONSTRAINT` instead of `DROP CHECK`, which MariaDB rejected with a syntax error. MySQL keeps `DROP CHECK` (#3825, issue #3824).

## Security
- Dependency bump of grpc for a CVE (#3793).
- Go bumped to 1.26.10 for CVE-2026-111943, as named in the commit title (#3820). Both fixes shipped in this release.

## Internal
- README additions: skills and contributing notes (#3816, #3830).

## Breaking changes and upgrade notes
Breaking changes confirmed in the log: none. Two items need attention:
1. Update the CLI. With the install script: `curl -sSf https://atlasgo.sh | sh`. With Homebrew: `brew install ariga/tap/atlas`. With Docker: `docker pull arigaio/atlas` (commands from the release page).
2. If you download binaries directly (CI, Dockerfiles, scripts), replace `release.ariga.io` with `atlasbinaries.com`. Paths stay the same. The blog says old URLs redirect starting December 2026 (source: https://atlasgo.io/blog/2026/11/17/atlas-v1-4, not in the commit log).
3. Make the download command follow redirects (`curl -L`) and allow `atlasbinaries.com` on any proxy or firewall (same blog page).
4. Go SDK users of security scan: compare level counts after upgrading (#3787).
Rollback: install the previous tag, v1.3.0. The exact pinned-download command is not verified. The release page shows versioned file names such as `atlas-windows-amd64-v1.4.0.exe`, so a v1.3.0 file name probably follows the same pattern ([INFERENCE]).

## Contributors
Thanks to chinhnguyenh, luantranminh, a8m and giautm (commit authors in the range; a8m also co-authored #3800).

## Announcement draft (about 120 words)
Atlas v1.4.0 is out. The release adds Atlas agent skills for Claude Code, Codex and Copilot, plus a Claude Code marketplace entry, so an agent can edit your desired schema while Atlas plans and checks the migration. The Go SDK can now run security scans and migration drift checks and returns change summaries for plans and linted files. MariaDB users get a fix for modified CHECK constraints, and two dependency bumps address published CVEs. One thing to check: if you download binaries directly, change release.ariga.io to atlasbinaries.com. Upgrade with curl -sSf https://atlasgo.sh | sh. The README now also covers the skills and how to contribute, and four contributors shipped this range. Full list: https://github.com/ariga/atlas/compare/v1.3.0...v1.4.0
Disclosure line to add when posting: "I work on this project" (only true for a team member; the test author is not on the Atlas team, so no such post was made).

## Unverified
- PR descriptions: #3809 and #3831 were opened and say "No description provided". #3825 has a description. For the other 16 PRs the description was not opened, so they are classified from titles and commit messages only.
- The release notes (https://github.com/ariga/atlas/releases/tag/v1.4.0) list a profiler for the testing framework, drift checks as a CLI feature, schema repositories in your own storage and database driver improvements. None of these appear in the 19 public commits, so they are not listed above as changes. The commits show SDK wrappers only, not the CLI feature itself.
- Whether #3787 breaks any caller was not verified (code diff not read).
- The rollback command is not verified.
