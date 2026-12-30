# Example run: Deprecations

A recorded run of `/docs-deprecations` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Deprecate `lattice dry-run`. Write the notice, the timeline, the warning text, and tell me which docs pages to change. We have no deprecation policy page.

## The result

# Deprecation of `lattice dry-run` (FICTIONAL product, sample facts)

## 1. Deprecation record
| Field | Value |
|-------|-------|
| What | the `lattice dry-run` command |
| Deprecated since | 1.0.0-rc1 (the commit #502 is in the list for 0.9.2 to 1.0.0-rc1; the version that first prints a warning is an open decision, see section 8) |
| Removal version | 1.2 (from #502) |
| Replacement | `lattice plan` |
| Reason | to confirm with the maintainer (the commit does not say why) |
| Who is affected | anyone calling `lattice dry-run` in scripts, CI or runbooks. No usage data was provided, so the size of the audience is unknown |

## 2. Timeline (all dates proposed, owner must approve)
| Phase | Release | Date | What happens |
|-------|---------|------|--------------|
| Announcement | 1.0.0 | proposed: release date of 1.0.0 (not set) | notes, docs banner, this page |
| Warning | 1.0.x and 1.1 | proposed: from the 1.0.0 release date | the command still works and prints a warning |
| Removal | 1.2 | proposed: not earlier than 90 days after the announcement (the 90 is a proposal for the owner to accept or change) | the command is removed |

No calendar dates were chosen. If 1.1 ships less than the approved notice period before 1.2, the removal moves to the following release.

## 3. Replacement guide
| Old | New |
|-----|-----|
| `lattice dry-run` | `lattice plan` |

Before:
```bash
lattice dry-run
```
After:
```bash
lattice plan
```
Behavioural differences: not in the source (to confirm). Specifically unknown: whether `plan` and `dry-run` accept the same flags, produce the same output and use the same exit codes. Test them side by side before you publish "the same result".

## 4. Warning texts
CLI (printed on stderr whenever `lattice dry-run` runs):
```text
warning: "lattice dry-run" is deprecated and will be removed in 1.2. Use "lattice plan" instead. More: https://lattice-sample.example/docs/deprecations#dry-run
```
(The URL is fictional; use the real docs address.)

Docs banner (top of any page that mentions the command):
```markdown
> **Deprecated:** `lattice dry-run` is deprecated and will be removed in 1.2. Use [`lattice plan`](/docs/reference/cli#plan). See [Deprecations](/docs/deprecations#dry-run).
```
HTTP APIs: this item is a CLI command, so no API header applies. If an API endpoint is deprecated later, the Deprecation header (https://www.rfc-editor.org/rfc/rfc9745.html) carries the deprecation date and the Sunset header (https://www.rfc-editor.org/rfc/rfc8594.html) carries the date the endpoint is expected to stop responding. Per RFC 9745, the Sunset date must not be earlier than the Deprecation date, and a `Link` header with `rel="deprecation"` points to the docs. Both RFCs say the headers are hints and do not change behaviour.

## 5. Docs pages that mention the item
Search method: case-insensitive search for "dry run" and "dry-run" across every file in the-claude-docs-lead/ and product-brief.md, including quickstart-current.md, sample-pages.md (pages A to E) and the three mdx pages.
Found: one file, the commit list (#502). No docs page text in the sample files mentions it. Consistent with this, the search export has "dry run" with 61 searches and 61 zero results, so no indexed page matches the phrase.

| Page | Status | Edit |
|------|--------|------|
| commit list / changelog entry (#502) | found | keep; add "deprecated since" and the replacement to the release notes |
| /docs/deprecations | does not exist | create from section 1 to 3 and section 7 |
| /docs/reference/cli | unsearched, to verify (page not in sample files) | if `dry-run` is documented, add the banner and a link to `plan`; if not, document it as deprecated so the 61 zero-result searches land somewhere |
| /docs/changelog | unsearched, to verify | add the deprecation entry |
| /docs/faq | unsearched, to verify | add "Where did dry-run go?" |
| /docs/tips | unsearched, to verify | replace any `dry-run` usage with `plan` |
| the repo README and CI examples | unsearched, to verify | grep the repo for `dry-run` |

Search config: add the synonym "dry run" to "plan" (one-way) so people searching the old name find the replacement.

## 6. Announcement (changelog, email or community post)
> **Deprecation: `lattice dry-run`.** Starting with Lattice 1.0, `lattice dry-run` is deprecated. It will be removed in 1.2. Use `lattice plan` instead. Action required: search your scripts and CI for `dry-run` and replace it with `plan`. The command keeps working until 1.2 and prints a warning. Proposed dates: to be confirmed by the maintainers. Details: https://lattice-sample.example/docs/deprecations (fictional URL).

## 7. Deprecation policy page (draft, all values proposed)
- A feature is deprecated in a minor release, which is the semver rule for deprecating public API (https://semver.org/, rule 7).
- Every deprecation names the replacement, the removal version and the reason.
- Phases: announcement (notes, docs banner), warning (runtime message), removal (a later release).
- Proposed minimum notice: 90 days and at least one minor release between announcement and removal (proposal, owner decides).
- Exceptions (security, legal) may shorten the notice and must say so in the notice.
- Where to look: this page, the changelog and the runtime warning.

## 8. Open decisions
1. Reason for the deprecation.
2. The first version that prints the warning, and the calendar dates.
3. Whether `plan` is a drop-in replacement (flags, output, exit codes).
4. The notice period (90 days proposed).
5. Real usage numbers, if telemetry exists.
