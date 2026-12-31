# Example run: Banner Copy

A recorded run of `/launch-banner-copy` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the banner copy for the Lattice 1.0 launch: announcement bar text, README badge, email footer, in-app/CLI message. What should the site say on launch day?

## The result

# Banner copy: Lattice 1.0 (website/banner-copy-2026-12-29.md)

Based on sample data for Lattice (fictional). Launch date 2027-03-10 is from the launch-week CSV; the brief's "six weeks" does not match it, so the owner must confirm. Time zone was not supplied: UTC is assumed (flag). BLOCKER: the launch page URL was not supplied, so every link uses the labelled placeholder `https://lattice-sample.example/1-0` (fictional host). Replace it once the Launch Page skill output is built. All owner names are unknown in the sample files, so owners are roles marked "name to confirm". Character limits: only one real source was opened (below); every other budget is a working budget, not verified, and must be checked in the real field before publishing.

## Surfaces table

All surfaces were assumed to exist and are marked "(confirm)" where editability is unknown.

| Surface | Owner | Budget (chars) | Budget source | Editable |
|---|---|---|---|---|
| Website top bar | Founder (name to confirm) | 100 | working budget, not verified; link is the anchor on the text, URL not counted | yes (confirm) |
| Docs banner | Docs owner (name to confirm) | 100 | working budget, not verified; link is the anchor on the text, URL not counted | yes (confirm) |
| README top (line above badge row) | Maintainer (name to confirm) | 120 | working budget, not verified; link is the anchor on the text, URL not counted | yes |
| GitHub repo About text | Maintainer (name to confirm) | 350 | working budget, not verified (the GitHub help pages opened did not state it); URL counted in the budget | yes, repo admin |
| CLI version-check notice | Core engineer (name to confirm) | 200 | working budget, not verified; URL counted in the budget | needs a code change and release |
| Email footer | Whoever runs the newsletter tool (name to confirm) | 200 | working budget, not verified; URL counted in the budget | yes in the email tool (confirm) |
| Discord topic and pinned message | Community owner (name to confirm) | 250 | working budget, not verified; URL counted in the budget | yes, needs manage-channel rights |
| In-app message (Lattice Cloud dashboard) | Product owner (name to confirm) | 120 | working budget, not verified; link is the anchor on the text, URL not counted | needs a code change (confirm) |
| Support auto reply | Support owner (name to confirm) | 200 | working budget, not verified; URL counted in the budget | confirm it exists |

## Copy by phase (teaser 2027-03-03, live 2027-03-10, follow-up 2027-03-11 to 2027-03-17)

### Website top bar

| Phase | Date | Copy | Chars / budget |
|---|---|---|---|
| teaser | 2027-03-03 (7 days before) | Lattice 1.0 ships March 10 with shadow run. See what is coming. -> https://lattice-sample.example/1-0?utm_source=banner&utm_medium=banner&utm_campaign=launch&utm_content=teaser | 63 / 100 |
| live | 2027-03-10 (launch day) | Lattice 1.0 is out: run every migration in a shadow copy first. Try it now. -> https://lattice-sample.example/1-0?utm_source=banner&utm_medium=banner&utm_campaign=launch&utm_content=live | 75 / 100 |
| followup | 2027-03-11 to 2027-03-17 | Lattice 1.0 is out. Run the quickstart and try a shadow run on your schema. -> https://lattice-sample.example/1-0?utm_source=banner&utm_medium=banner&utm_campaign=launch&utm_content=followup | 75 / 100 |

### Docs banner

| Phase | Date | Copy | Chars / budget |
|---|---|---|---|
| teaser | 2027-03-03 (7 days before) | Lattice 1.0 lands March 10. Read what shadow run does before it ships. -> https://lattice-sample.example/1-0?utm_source=docs&utm_medium=banner&utm_campaign=launch&utm_content=teaser | 70 / 100 |
| live | 2027-03-10 (launch day) | Lattice 1.0 is live. Start with the quickstart and a first shadow run. -> https://lattice-sample.example/1-0?utm_source=docs&utm_medium=banner&utm_campaign=launch&utm_content=live | 70 / 100 |
| followup | 2027-03-11 to 2027-03-17 | New to 1.0? Follow the quickstart and run your first shadow run. -> https://lattice-sample.example/1-0?utm_source=docs&utm_medium=banner&utm_campaign=launch&utm_content=followup | 64 / 100 |

### README top (line above badge row)

| Phase | Date | Copy | Chars / budget |
|---|---|---|---|
| teaser | 2027-03-03 (7 days before) | Lattice 1.0 with shadow run is coming on March 10. Details on the launch page. -> https://lattice-sample.example/1-0?utm_source=readme&utm_medium=banner&utm_campaign=launch&utm_content=teaser | 78 / 120 |
| live | 2027-03-10 (launch day) | Lattice 1.0 is out. Plan, shadow run, apply, roll back. Read the launch page. -> https://lattice-sample.example/1-0?utm_source=readme&utm_medium=banner&utm_campaign=launch&utm_content=live | 77 / 120 |
| followup | 2027-03-11 to 2027-03-17 | Lattice 1.0 is out. Try a shadow run on your schema, start with the quickstart. -> https://lattice-sample.example/1-0?utm_source=readme&utm_medium=banner&utm_campaign=launch&utm_content=followup | 79 / 120 |

### GitHub repo About text

| Phase | Date | Copy | Chars / budget |
|---|---|---|---|
| teaser | 2027-03-03 (7 days before) | Safe database migrations with shadow run. 1.0 on March 10: https://lattice-sample.example/1-0?utm_source=github&utm_medium=banner&utm_campaign=launch&utm_content=teaser | 169 / 350 |
| live | 2027-03-10 (launch day) | Safe database migrations for PostgreSQL and MySQL. 1.0 is out: https://lattice-sample.example/1-0?utm_source=github&utm_medium=banner&utm_campaign=launch&utm_content=live | 171 / 350 |
| followup | 2027-03-11 to 2027-03-17 | Safe database migrations with shadow run and automatic rollback. Start here: https://lattice-sample.example/1-0?utm_source=github&utm_medium=banner&utm_campaign=launch&utm_content=followup | 189 / 350 |

### CLI version-check notice

| Phase | Date | Copy | Chars / budget |
|---|---|---|---|
| teaser | 2027-03-03 (7 days before) | Lattice 1.0 arrives March 10 with shadow run. Details: https://lattice-sample.example/1-0?utm_source=cli&utm_medium=banner&utm_campaign=launch&utm_content=teaser (silence: LATTICE_NOTICES=off) | 193 / 200 |
| live | 2027-03-10 (launch day) | Lattice 1.0 is out with shadow run. Upgrade notes: https://lattice-sample.example/1-0?utm_source=cli&utm_medium=banner&utm_campaign=launch&utm_content=live (silence: LATTICE_NOTICES=off) | 187 / 200 |
| followup | 2027-03-11 to 2027-03-17 | Try shadow run on your next migration. Quickstart: https://lattice-sample.example/1-0?utm_source=cli&utm_medium=banner&utm_campaign=launch&utm_content=followup (silence: LATTICE_NOTICES=off) | 191 / 200 |

### Email footer

| Phase | Date | Copy | Chars / budget |
|---|---|---|---|
| teaser | 2027-03-03 (7 days before) | Lattice 1.0 with shadow run ships March 10. Preview: https://lattice-sample.example/1-0?utm_source=email&utm_medium=banner&utm_campaign=launch&utm_content=teaser | 162 / 200 |
| live | 2027-03-10 (launch day) | Lattice 1.0 is out. Run migrations in a shadow copy first: https://lattice-sample.example/1-0?utm_source=email&utm_medium=banner&utm_campaign=launch&utm_content=live | 166 / 200 |
| followup | 2027-03-11 to 2027-03-17 | Missed the 1.0 launch? Run your first shadow run: https://lattice-sample.example/1-0?utm_source=email&utm_medium=banner&utm_campaign=launch&utm_content=followup | 161 / 200 |

### Discord topic and pinned message

| Phase | Date | Copy | Chars / budget |
|---|---|---|---|
| teaser | 2027-03-03 (7 days before) | Lattice 1.0 + shadow run ships March 10. Ask your questions in #general. Preview: https://lattice-sample.example/1-0?utm_source=discord&utm_medium=banner&utm_campaign=launch&utm_content=teaser | 193 / 250 |
| live | 2027-03-10 (launch day) | Lattice 1.0 is out! Quickstart and launch page: https://lattice-sample.example/1-0?utm_source=discord&utm_medium=banner&utm_campaign=launch&utm_content=live | 157 / 250 |
| followup | 2027-03-11 to 2027-03-17 | 1.0 is out. Stuck on the quickstart or a shadow run? Ask here. Start: https://lattice-sample.example/1-0?utm_source=discord&utm_medium=banner&utm_campaign=launch&utm_content=followup | 183 / 250 |

### In-app message (Lattice Cloud dashboard)

| Phase | Date | Copy | Chars / budget |
|---|---|---|---|
| teaser | 2027-03-03 (7 days before) | Lattice 1.0 with shadow run arrives March 10. See what changes. -> https://lattice-sample.example/1-0?utm_source=app&utm_medium=banner&utm_campaign=launch&utm_content=teaser | 63 / 120 |
| live | 2027-03-10 (launch day) | Lattice 1.0 is out. Add a shadow run to your next migration. -> https://lattice-sample.example/1-0?utm_source=app&utm_medium=banner&utm_campaign=launch&utm_content=live | 60 / 120 |
| followup | 2027-03-11 to 2027-03-17 | Try a shadow run on your next migration. See the quickstart. -> https://lattice-sample.example/1-0?utm_source=app&utm_medium=banner&utm_campaign=launch&utm_content=followup | 60 / 120 |

### Support auto reply

| Phase | Date | Copy | Chars / budget |
|---|---|---|---|
| teaser | 2027-03-03 (7 days before) | Lattice 1.0 ships March 10. Preview: https://lattice-sample.example/1-0?utm_source=support&utm_medium=banner&utm_campaign=launch&utm_content=teaser | 148 / 200 |
| live | 2027-03-10 (launch day) | Lattice 1.0 is out with shadow run. Quickstart: https://lattice-sample.example/1-0?utm_source=support&utm_medium=banner&utm_campaign=launch&utm_content=live | 157 / 200 |
| followup | 2027-03-11 to 2027-03-17 | Tip: try a shadow run before your next migration. Start: https://lattice-sample.example/1-0?utm_source=support&utm_medium=banner&utm_campaign=launch&utm_content=followup | 170 / 200 |

Real limit found: GitHub social preview image. Source https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview : PNG, JPG or GIF under 1 MB; at least 640 by 320 pixels, 1280 by 640 for best display. Image text suggestion: "Lattice 1.0: shadow run" (no link, since an image is not clickable; the link lives in the About text). The About description limit was not stated on the pages opened (https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories and the topics page showed no such number), so 350 is a working budget, not verified.

UTM pattern: `utm_source=<surface>&utm_medium=banner&utm_campaign=launch&utm_content=<phase>`. The "Chars / budget" column counts visible text (link anchor not counted) for web banners, and text plus the full URL for plain-text surfaces. Counts were computed by script, not estimated.

## A/B variants (website top bar, live phase, 2027-03-10)

- Variant A (75 characters, budget 100): "Lattice 1.0 is out: run every migration in a shadow copy first. Try it now." Link: `...?utm_source=banner&utm_medium=banner&utm_campaign=launch&utm_content=live_a`
- Variant B (76 characters, budget 100): "Lattice 1.0 is out: see lock risk and duration before you apply a migration." Link: `...?utm_source=banner&utm_medium=banner&utm_campaign=launch&utm_content=live_b`

Measurement: assign each visitor to A or B at random once and keep it in a first-party cookie. Log `banner_impression` and `banner_click` with the variant. Click rate per variant is banner_click divided by banner_impression, read in the analytics tool by `utm_content`. Also compare downstream signups by `utm_content` (secondary). Decide the stopping rule before launch (a fixed number of impressions per variant); not set here because it depends on traffic. No winner is claimed: there is no data. For scale only: sample launch day visits ranged from 310 (LinkedIn) to 5,200 (Hacker News) by source, which may or may not be enough; do not conclude from a small gap.

## CLI and README text

CLI notice (one line, printed after a version check; example live phase):

```
Lattice 1.0 is out with shadow run. Upgrade notes: <launch URL with utm_source=cli> (silence: LATTICE_NOTICES=off)
```

Telemetry rule (assumed, because no policy was supplied; owner to confirm): the notice is a fixed string compiled into the release, so showing it makes no network call of its own and sends no data about the user. It is skipped when output is not a terminal (CI). It prints at most once per day. `LATTICE_NOTICES=off` silences it (proposed variable name, to confirm with the engineer). Any version check network call already in the CLI stays under the project's existing consent setting; no new tracking is added. Following the link opens a web page, where normal site analytics apply.

README block (top of README.md; badge image asset needed):

```
> Lattice 1.0 is out. Plan, shadow run, apply, roll back. [Read the launch page](<launch URL with utm_source=readme>)

[![Lattice 1.0](<badge image URL: asset needed>)](<launch URL with utm_source=readme>)

<confirm from docs: install>
```

## Removal schedule

| Surface | Action | Date | Owner |
|---|---|---|---|
| Website top bar | Swap teaser to live | 2027-03-10 morning (UTC, confirm) | Founder (name to confirm) |
| Website top bar | Swap live to follow-up | 2027-03-11 | Founder |
| Website top bar | Remove | 2027-03-24 | Founder |
| Docs banner | Teaser, live, follow-up swaps on the same dates; remove | 2027-03-24 | Docs owner |
| README top line | Swap on the same dates; remove the line, keep the badge until 1.1 is out | 2027-03-24 | Maintainer |
| GitHub About text | Teaser to live to follow-up; keep the follow-up as the new default | 2027-03-17 | Maintainer |
| CLI notice | Keep through 1.0.x only if it ships in a release; remove in the next minor release | next minor release (date to set) | Core engineer |
| Email footer | Swap per phase; remove | 2027-03-24 | Newsletter tool owner |
| Discord topic and pin | Swap per phase; unpin | 2027-03-17 | Community owner |
| In-app message | Swap per phase; remove | 2027-03-17 | Product owner |
| Support auto reply | Swap per phase; revert | 2027-03-24 | Support owner |

Review checkpoint: 2027-03-14 (last row of the sample CSV) to confirm nothing says "coming" after launch.

## Accessibility checklist

- [ ] Text contrast against the banner background meets WCAG AA (4.5:1 for normal text; standard, not re-verified from a page here); check in both themes.
- [ ] Link text makes sense alone: use "Read the launch page" or "See the 1.0 quickstart", never "click here".
- [ ] Banner is static: no scrolling, rotating or auto-moving text.
- [ ] A visible dismiss button reachable by Tab, closable with Enter and Space and Escape, with an accessible name "Dismiss announcement".
- [ ] Dismiss works on a 390 px wide phone: the button is at least 44 px square, never off screen, and does not cover the page header; the choice is remembered so it does not return on every page.
- [ ] Banner does not shift the page after load (reserve its height).
- [ ] Mobile check: text wraps to at most 2 lines at 390 px.
- Not run: no real site exists, so none of the checks above has been performed.

## Sources opened
- https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview
- https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories (no About limit shown)
