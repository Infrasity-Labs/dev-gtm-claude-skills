# Example run: Sponsor History

A recorded run of `/creators-sponsor-history` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Before we reach out to this creator for Lattice, build their sponsor history for the last 12 months. Who sponsored them, how often, are they over-sponsored, and did any migration or database tooling competitor work with them? Date: 2026-12-29.

## The result

# Sponsor history: Dreams of Code (@dreamsofcode)

Check date: 2026-12-29. Window: 2025-12-29 to 2026-12-29 (12 months). Stand-in creator for a method test; Lattice (fictional) is the product the history is read against. Long-form uploads only; Shorts, lives and community posts were not checked. Channel: https://www.youtube.com/@dreamsofcode and https://www.youtube.com/@dreamsofcode/videos

## 1. Items in the window and sponsor table
15 long-form uploads in the window. Dates and view counts were read from each video page. "Label" means the platform text "Includes paid promotion" was found in the page source of that video. "Spoken" means the auto-captions were read in full and the sponsor is named aloud.

| Date | Sponsor | Category | Format and evidence | URL |
|---|---|---|---|---|
| 2026-11-03 | Hostinger | VPS hosting | Integrated. Description: "This video was sponsored by Hostinger", coupon link. Label yes. Spoken yes (opening, mid-video, closing). | https://www.youtube.com/watch?v=zCzQ88aXV4g |
| 2026-09-27 | Neon | Managed Postgres | Integrated. Description: "A part of this video was sponsored by Neon." Label yes. Spoken yes. | https://www.youtube.com/watch?v=HfRQjix9tU4 |
| 2026-08-16 | CodeRabbit | AI code review | Integrated. Description: "A section of this video was sponsored by CodeRabbit", has a Sponsor chapter. Label yes. Spoken not read. | https://www.youtube.com/watch?v=bzYziksDslU |
| 2026-07-12 | Hostinger | VPS hosting | Description: "This video is sponsored by Hostinger." Label yes. Spoken not read. | https://www.youtube.com/watch?v=8vDN_8rd5yQ |
| 2026-06-23 | Hostinger | VPS hosting | Description has Hostinger coupon link only, no word "sponsored". Label yes, so paid promotion is confirmed by the platform; sponsor name comes from the link. Spoken not read. | https://www.youtube.com/watch?v=KqOceMFrMqA |
| 2026-06-10 | Neon | Managed Postgres | Integrated. "This video is sponsored by Neon." Label yes. Spoken yes. | https://www.youtube.com/watch?v=kT7IqQWcMtg |
| 2026-05-19 | Tailscale | Networking | Description: "This video was sponsored by Tailscale", free-plan link and a code. Label yes. Spoken not read. | https://www.youtube.com/watch?v=WkpEuogh3OY |
| 2026-04-21 | Hostinger | VPS hosting | Coupon link only, no word "sponsored". Label yes. Spoken not read. | https://www.youtube.com/watch?v=yeeEmnAnAVs |
| 2026-04-14 | none | n/a | Description: "This video is NOT sponsored (btw)." Captions read in full: says again "this video is not sponsored". No label. Product links (Fireworks) are unsponsored per the creator. | https://www.youtube.com/watch?v=qwo6w_sLTSw |
| 2026-02-28 | Boot.dev | Coding course platform | Promo link, 25 percent code, Sponsor chapter at 00:01:45. Label yes. | https://www.youtube.com/watch?v=4LwTJpURhTY |
| 2026-02-17 | Hostinger | VPS hosting | "A portion of this video was sponsored by hostinger", Sponsor chapter at 00:10:40. Label yes. | https://www.youtube.com/watch?v=WhjEL817Onw |
| 2026-01-31 | Boot.dev | Coding course platform | Promo link and code, no word "sponsored". Label yes. | https://www.youtube.com/watch?v=_aQ8xJ5DuHY |
| 2026-01-25 | Hostinger | VPS hosting | "This video was sponsored by Hostinger." Label yes. | https://www.youtube.com/watch?v=Z-FXHuiUJSU |
| 2026-01-18 | Neon | Managed Postgres | "A portion of this video is sponsored by Neon", Sponsor chapter at 00:07:33. Label yes. | https://www.youtube.com/watch?v=CpBgjjnXuy4 |
| 2025-12-30 | Boot.dev | Coding course platform | "A portion of this video is sponsored by Boot.dev", Sponsor chapter at 00:06:03. Label yes. | https://www.youtube.com/watch?v=3fVAtaGhUyU |

The "no sponsor found" row (2026-04-14) was concluded only after reading the description, the label check and the full captions, as the skill requires. For rows marked "Spoken not read" the sponsor rests on the description and platform label, not on captions.

## 2. Frequency
Sponsored items 14 divided by total items 15 = **93 percent** (about 14 in 15). This is far above the "more than 1 in 3 can mean fatigue" guidance, so **fatigue risk applies**. It is also not "hard to book". Third-party corroboration (not platform data, labelled as such): the aggregator Babbl reports "21 of 22 recent long-form" videos sponsored, data as of 2026-12-28 (https://www.babbl-labs.com/creators/dreamsofcode). Babbl also lists more sponsor names than I verified; I did not use them in the table.

## 3. Grouping and competitor flags
| Category | Sponsor | Videos | Dates |
|---|---|---|---|
| VPS hosting | Hostinger | 6 | 2026-11-03, 07-12, 06-23, 04-21, 02-17, 01-25 |
| Managed Postgres (adjacent to Lattice) | Neon | 3 | 2026-09-27, 06-10, 01-18 |
| Coding course platform | Boot.dev | 3 | 2026-02-28, 01-31, 2025-12-30 |
| AI code review | CodeRabbit | 1 | 2026-08-16 |
| Networking | Tailscale | 1 | 2026-05-19 |

- Direct competitors (Flyway, Liquibase, Atlas, Alembic): **none found** among the 14 sponsor entries, after checking each description and the label, and reading full captions on four videos.
- Adjacent: **Neon** (managed Postgres with database branching). Its most recent sponsorship was 2026-09-27, 93 days before this check. In the 2026-06-10 video he says he uses branches to test migrations and manages migrations with SQLx, a personal tool preference, not a sponsor (read in captions).

## 4. Two deep-dives (closest to our category)
**A. https://www.youtube.com/watch?v=kT7IqQWcMtg (Neon, 2026-06-10, 20:44, 31,139 views).** Format: integrated read inside a technical story about an audio processing pipeline. Length: about a minute of spoken product talk (my estimate from the caption text, not timed). Position: early, around the first fifth of the captions, with a second thank-you and call to action in the final paragraph (captions carry no timestamps and the description has no chapter marker, so exact minute not known). CTA: link in the description, free account "with rather generous limits". Product claims: branching to test schema migrations, data anonymization, point-in-time restore. Audience reaction: 60 comments fetched and searched for the words neon, sponsor, ad, promo, advert; two mention Neon, both positive (other comments were not read word for word). Quotes: "Neon is awesome too!" and a short comment saying they had just used Neon to deploy a database for a website. No sponsor complaint among the matches.
**B. https://www.youtube.com/watch?v=HfRQjix9tU4 (Neon, 2026-09-27, 12:39, 97,290 views).** Format: integrated read in a Rust web framework video; the description says only "a part" is sponsored. Position: roughly the first quarter of the captions (estimate), after the framework overview, then a closing thank-you. He demos the Neon CLI creating a data branch and says it writes the connection URL into .env (on-screen proof not watched). CTA: free plan via link in the description. Audience reaction: 60 comments fetched and keyword-searched the same way, none about Neon beyond the creator's own pinned link comment. Quote: none, no sponsor-related comment to quote.

## 5. Repeats
Hostinger 6, Neon 3, Boot.dev 3 in 12 months. Repeat deals show sponsors keep renewing; they do not prove audience conversion (no conversion data is public).

## 6. Implication
**Needs a cooling-off and exclusivity ask before outreach.** A database-adjacent sponsor (Neon) ran three times, the latest 93 days ago, using the same "branch and test migrations" angle Lattice would pitch. Ask for category exclusivity (schema migration tooling) for at least 90 days around the slot and a placement not stacked with another sponsor in the same video. No direct competitor conflict found. No deal values are stated here; none were verified.

URLs opened: the channel and Videos tab, the 15 video pages above, the Babbl page.
