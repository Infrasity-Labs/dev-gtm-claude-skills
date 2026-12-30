# Example run: Screenshot List

A recorded run of `/launch-screenshot-list` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lattice 1.0 launches in about six weeks. We will be on Product Hunt, GitHub, our blog, X and LinkedIn. What screenshots do we need? I want one checklist the designer and I can finish in an afternoon. Capture once, use everywhere.

## The result

# Screenshot list: Lattice 1.0 launch (2026-12-29)

Based on sample data: Lattice is a FICTIONAL product (product-brief.md). Its UI and CLI cannot be run here, so every image below has the status "to be captured" and nothing has been mocked up. Launch date assumed 2027-02-09 (six weeks from today); L-10 = 2027-01-30, L-7 = 2027-02-02.

## Channel specs with URLs

| Channel | What the opened page says | URL |
|---|---|---|
| Product Hunt logo | Required. Recommended 240x240px. JPG, PNG or GIF, up to 2 MB. Animated GIF only plays on hover, so the first frame must work alone | https://help.producthunt.com/en/articles/17834537-4-build-your-product-page |
| Product Hunt gallery | At least 1 image required; recommended 1270x760px; 3 or more images listed under "Make it stand out"; video and demo are added by link. A file type and size limit for gallery images is not stated on this page (not verified) | same URL |
| GitHub social preview | PNG, JPG or GIF under 1 MB; at least 640 by 320 pixels, 1280 by 640 for best display; can be shared only from a public repository | https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview |
| Open Graph (blog link previews) | `og:image` is a required property, with optional `og:image:width`, `og:image:height`, `og:image:alt`. The protocol page gives no pixel size | https://ogp.me/ |
| LinkedIn shares | Needs `og:title`, `og:image`, `og:description`, `og:url`. Image: max 5 MB, minimum 1200x627, recommended ratio 1.91:1; images under 401 pixels wide show as a thumbnail | https://www.linkedin.com/help/linkedin/answer/a521928 |
| X post images | Upload limits: image up to 5 MB, JPG, PNG, GIF or WEBP; animated GIF up to 15 MB chunked (5 MB simple upload). Post image or card pixel size: not verified (the X help page returned HTTP 403 and the cards page was not reachable) | https://docs.x.com/x-api/media/introduction (found via https://docs.x.com/.well-known/search?q=summary_large_image+card+image+size) |
| GitHub README images | No spec page opened: not verified | not verified |

## Image table

| Filename | Channel | Size | Capture instructions | Caption (words) | Alt text (chars) | Owner | Due | Status |
|---|---|---|---|---|---|---|---|---|
| `ph-logo-240.png` | Product Hunt logo | 240x240, PNG (limit 2 MB) | Lattice logo on a plain background. First frame must read on its own if animated. Logo file to be supplied by the founder; none exists in the sample files. | "Lattice" (1) | "Lattice logo, square mark on a dark background." (47) | Designer | L-10 | to be captured |
| `ph-gallery-1-hero.png` | Product Hunt gallery (image 1) | 1270x760, PNG | Split screen in one dark terminal window. Left pane: `0042_add_index.sql` open. Right pane: the shadow run result with the red `lock risk` line. Command and file name visible. To be captured from the real 1.0 build. | "See the lock before you ship." (6) | "Terminal showing a Lattice shadow run result that flags a high lock risk for a migration file." (94) | Founder | L-10 | to be captured |
| `ph-gallery-2-problem.png` | Product Hunt gallery (image 2) | 1270x760, PNG | The migration file in the editor, only the one `ALTER TABLE` or `CREATE INDEX` statement, cursor on it, file path visible. Use the sample database from the demo reset script. No other tabs. | "This passes review. Does it lock?" (6) | "Editor showing a short SQL migration that adds an index, with no sign of its lock impact." (89) | Founder | L-10 | to be captured |
| `ph-gallery-3-command.png` | Product Hunt gallery (image 3) | 1270x760, PNG | Terminal with only the shadow run command typed (copy the exact command from `lattice --help`; not run here), cursor at end, before pressing Enter. | "One command. A copy, not production." (6) | "Terminal with the Lattice shadow run command typed and ready to run against a migration file." (93) | Founder | L-10 | to be captured |
| `ph-gallery-4-output.png` | Product Hunt gallery (image 4) | 1270x760, PNG | Full output of the shadow run: statement list, lock risk, estimated duration. Zoom so text is at least 24 pt equivalent. Real run on the sample database; capture once, no editing of values. | "Lock risk and duration, up front." (6) | "Shadow run output listing migration statements, the lock risk level and an estimated duration." (94) | Founder | L-10 | to be captured |
| `ph-gallery-5-result.png` | Product Hunt gallery (image 5) | 1270x760, PNG | Two frames stacked: the fixed migration re-run with the lower risk line, and below it the apply output including a rollback message from a deliberately failing check. Real run on the sample database. | "Fix it. Apply. Auto rollback if it fails." (8) | "Two terminal panes: a re-run showing reduced lock risk, and an apply that rolls back after a failed check." (106) | Founder | L-10 | to be captured |
| `ph-gallery-6-config.png` | Product Hunt gallery (image 6) | 1270x760, PNG | The real config file that defines the checks (file name and keys copied from the 1.0 docs), 15 lines at most, no secrets, database URL replaced with the sample database host name from the reset script. | "Checks live in your repo." (5) | "Editor showing a short Lattice configuration file that defines the checks run before a migration is applied." (108) | Eng lead | L-10 | to be captured |
| `ph-gallery-7-pricing.png` | Product Hunt gallery (image 7) | 1270x760, PNG | Plain two-column card built from the brief: Open source core, Apache-2.0; Lattice Cloud, 40 USD per seat per month, 3 month pilot at a flat 600 USD. Text must match the live pricing page on launch day. | "Open source core. Optional cloud." (5) | "Pricing card: open source core under Apache-2.0 and Lattice Cloud at 40 USD per seat per month." (95) | Founder | L-7 (copy check) | to be captured |
| `architecture-flow.png` | Blog, README, press kit | own design choice 1600x900, PNG, plus SVG (no channel spec; not from a spec page) | Diagram boxes: migration file, plan, shadow copy, risk report, checks, apply, automatic rollback. Arrows only for steps that exist in the product brief. Draw it, do not screenshot. | "From migration to safe apply." (5) | "Flow diagram: plan a migration, run it on a shadow copy, check risk, apply, roll back automatically if checks fail." (115) | Designer | L-10 | to be captured |
| `github-social-preview.png` | GitHub social preview | 1280x640, PNG (max 1 MB) | Logo, the words `Lattice` and `Safe database migrations`, the shadow run result crop at right. No stars count and no version number that will go stale. | "Safe database migrations." (3) | "Lattice logo and the tagline Safe database migrations beside a crop of a shadow run result." (91) | Designer | L-10 | to be captured |
| `og-blog-card.png` | Blog and link previews (og:image, also LinkedIn) | 1200x627, PNG or JPG (max 5 MB) | Post title as large text, logo bottom left, a crop of the shadow run result. Same file referenced by `og:image` in the blog post metadata, with `og:image:alt` set to the alt text. | "Lattice 1.0: shadow run." (4) | "Card reading Lattice 1.0 shadow run, with the Lattice logo and a terminal crop on a dark background." (100) | Designer | L-10 | to be captured |
| `x-launch-image.png` | X post image | size not verified; JPG, PNG, GIF or WEBP up to 5 MB | Use the hero crop of the shadow run result at 16:9. Confirm the crop in the X composer preview before posting because no X page opened states a post image size. | "See the lock before you ship." (6) | "Terminal crop showing a Lattice shadow run result with a high lock risk line highlighted." (89) | Founder | L-7 | to be captured |
| `linkedin-launch-image.png` | LinkedIn post and link preview | 1200x627 minimum, 1.91:1 ratio, up to 5 MB | Same artwork as `og-blog-card.png` so the link preview and the post image match. | "Lattice 1.0: shadow run." (4) | "Card reading Lattice 1.0 shadow run, with the Lattice logo and a terminal crop on a dark background." (100) | Designer | L-7 | to be captured |
| `readme-demo.gif` | GitHub README | size not verified; keep under 1 MB | Screen recording of rows 2 to 5 of the video script, looped, 10 to 15 seconds, terminal at 24 pt. No GitHub page opened gives a README image limit, so check the rendered README. | "Plan, rehearse, apply." (3) | "Looping recording of the Lattice shadow run command, its result and a re-run with reduced risk." (95) | Eng lead | L-10 | to be captured |

Skipped on purpose: the comparison table graphic. Every row would need a verified Lattice claim from the real 1.0 build and a competitor claim read on the competitor page during this task; none of those exist yet, so the skill's rule (only if every row can be sourced) means no graphic. Revisit after the real run and a sourced comparison.

Press kit: reuse `ph-logo-240.png` (also export a larger master), `ph-gallery-1-hero.png`, `architecture-flow.png` and `github-social-preview.png`. No customer logos are used anywhere; none may be added without written permission from the customer.

## Capture standards

- Terminal: one dark theme and one light theme, same font, 24 pt minimum in the captured image so text reads on a phone. Window 1270x760 aspect for gallery shots (crop to exact size after capture, do not stretch).
- Data: one sample database created by a reset script, fake table names only, prompt shortened to `$`, no personal data, no real customer names, no secrets, no real hostnames.
- Frame: no device mockups for terminal shots; 24 px padding on every side; a thin neutral border. Same frame on every image.
- Variants: export every gallery and social image in dark and light. Alt text and captions are the same for both.
- File names exactly as in the table; keep PNG masters in a folder `assets/launch/` and export JPG only if a size limit forces it.
- Status values: to be captured, captured, redaction checked, approved.

## Redaction checklist

Run this on every image, then tick the table row (each owner signs their own image, a second person reviews at L-7):

- [ ] Tokens, API keys, license keys and cloud credentials: none visible, including in scrollback and in window titles.
- [ ] Emails and usernames: none real; sample data only.
- [ ] Hostnames, IP addresses, internal URLs and file paths containing a real username: replaced by sample values.
- [ ] Other people: no names, avatars, chat windows or notifications; turn on Do Not Disturb before capture.
- [ ] Customer or design partner names and logos: none, unless written permission exists.
- [ ] Browser tabs, bookmarks and other open applications: closed or cropped out.
- [ ] Version strings, star counts and prices: only values that match the live site on launch day.

Image-specific risks: `ph-gallery-1-hero.png` and `ph-gallery-4-output.png` show real run output (check table names and durations are sample values); `ph-gallery-6-config.png` shows a config file (check the database URL and any keys); `readme-demo.gif` is a recording (check every frame, including the first and last, for notifications); `ph-gallery-7-pricing.png` and `github-social-preview.png` must contain no stale prices or counts. Every row in the table must pass all seven checks; the owner column is the person who signs.

## Gallery order (Product Hunt)

1. `ph-gallery-1-hero.png` (works alone: the headline "See the lock before you ship." plus the red lock risk line; many viewers see only this one)
2. `ph-gallery-2-problem.png`
3. `ph-gallery-3-command.png`
4. `ph-gallery-4-output.png`
5. `ph-gallery-5-result.png`
6. `ph-gallery-6-config.png`
7. `ph-gallery-7-pricing.png`

The logo (`ph-logo-240.png`) is uploaded separately. Seven gallery images is the hero plus the six story images (problem, command, output, result, config, pricing). Product Hunt lists 3 or more images as a quality signal, so 7 is above that.

## Schedule and owners

- Capture everything by L-10 (2027-01-30), owners as in the table.
- Review, redaction sign-off and pricing copy check at L-7 (2027-02-02), reviewer: the founder for designer images and the designer for founder images.
- Re-capture any image whose version or UI changes after L-7 and repeat the redaction check.
