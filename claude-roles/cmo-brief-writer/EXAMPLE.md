# Example run: Brief Writer

A recorded run of `/cmo-brief-writer` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> DevOps & AI Toolkit (Viktor Farcic) is first on our creator shortlist. Write the sponsorship brief we can send him for a Lattice video. We are launching Lattice 1.0 in six weeks. I do not have a quote from him yet.

## The result

# Creator brief: Lattice x DevOps & AI Toolkit (draft for review before sending)

Status: **NOT READY TO SEND**. No named technical contact and no real tracking link exist yet (see Contacts and Deliverables). Product facts are FICTIONAL (sample `product-brief.md`: Lattice does not exist; its site and repo are placeholders). Creator facts are REAL and come from pages opened on 2026-12-28 (UTC). Date of file: 2026-12-29.

This brief is shaped by the creator's own published terms (https://devopstoolkit.live/sponsor and https://devopstoolkit.live/sponsor/faq/index.html): fixed fees only, no sponsor scripts or talking points, no control of title or thumbnail, factual review of script and cut allowed. Where a normal brief would ask for more, this one does not.

## Goal and measure

- **Goal (one action):** viewers run the Lattice quickstart through to a first successful `lattice apply`.
- **Measure:** visits to the quickstart page through one tracked link, counted 7 and 30 days after publication. The sample has no CLI telemetry, so completed runs cannot be counted; visits are the only measure. For scale, the sample funnel for 2026-12 is 5,100 docs visits, 300 signups, 41 activated, 6 paying teams (sample data, `monthly-funnel.csv`). The creator offers YouTube Analytics (views, retention through the sponsor part, engagement) about four weeks after publication and does not track anything outside YouTube.
- Known friction (sample `quickstart-current.md`): the published quickstart needs a manually created shadow database and a config file with 5 required keys, and users report 25 minutes to a first run. We give him a working sample setup and an engineer call so on-camera time is not spent on our docs problems.

## Audience

His sponsorship page (last updated December 9, 2026) reports for the last 90 days: ages 25-34 at 37.6% and 35-44 at 34.4%, 98.2% male; top countries United States 29.7%, India 24.9%, Germany 11.7%; 99,200 subscribers. These are his own figures, not verified by us. His FAQ says almost all viewers are DevOps engineers, SREs, platform engineers and developers. His last 10 uploads (titles) cover platform engineering, Kubernetes and AI agents for operations. These viewers change schemas on live systems and want to see lock risk and expected duration before applying, which is what Lattice reports. Median views of his last 10 videos are 4,226 (minimum 463, maximum 26,462): expect a focused, not mass, audience.

## Must-haves and creative freedom

Facts that must be correct (3):
1. Name and licence: Lattice is open source, core under Apache-2.0; Lattice Cloud is a paid hosted product.
2. Databases: PostgreSQL and MySQL are supported; SQLite is in **beta** and must be called beta if mentioned.
3. Pricing, only if he mentions it: Lattice Cloud is 40 USD per seat per month, pilot of 3 months at a flat 600 USD.

One thing we ask to be shown on screen (1), as a **request only**: a migration planned and run in a shadow copy, with the lock risk and estimated duration report, then applied. His FAQ says he does not use scripts or talking points from sponsors and that feedback cannot change his opinions, framing or conclusions, so he may decline or show it differently. Shadow run ships with 1.0; he gets a pre-release build and must call it pre-release if the video goes out before 1.0.

**Everything else is his choice:** structure, comparison with Flyway, Liquibase, Atlas or Alembic, criticism, what he runs, his opinion, the title and the thumbnail (he does not allow sponsors to set either).

## Disclosure

- The video is marked as paid promotion in YouTube Studio, which adds a label at the start of the video. His FAQ says he does this for sponsored videos. Source: https://support.google.com/youtube/answer/154235. He can also tag our YouTube channel as brand partner, which gives us view counts and audience insights in our own account (his FAQ); we have no YouTube channel in the sample, so that is optional.
- The video should say it is sponsored in plain words, for example 'This video is paid for by Lattice', and the description keeps a labelled 'Sponsor: Lattice' block like his last five sponsored videos. Where the spoken disclosure sits in those videos is not verified (no playback).
- Rule source: FTC Endorsement Guides FAQ, https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking. It says an endorsement must reflect the endorser's honest opinion, a paid connection should be disclosed clearly and conspicuously ('This video is paid for by BRAND' is given as a simple wording), and a paid review that mentions negatives is still an endorsement. Local rules outside the US (for example the UK ASA) may also apply to him; not verified, not legal advice.
- He is free to give honest opinions, including criticism. We do not require positive statements.

## Deliverables and timeline

Format: one dedicated review or tutorial video, or a broader-topic video that features Lattice; his FAQ describes the second as often the better fit and notes the first is hands-on and covers downsides. Length his choice. His last five sponsored videos run 14:03 to 29:25: https://www.youtube.com/watch?v=AP3ZJ1B8Bnk (PostHog, 26:17), https://www.youtube.com/watch?v=7APOB-yiQBg (dash0, 29:25), https://www.youtube.com/watch?v=E9EekxrP3j8 (Nebius, 23:27), https://www.youtube.com/watch?v=XfbCcTMT5DA (verity.md, 25:05), https://www.youtube.com/watch?v=-5bdbU9Iygs (Laravel, 14:03). Each has a 'Sponsor: <name>' block with a link in the description; spoken placement is not verified. Transcript and all commands are published on his site.

Proposed timeline (day offsets from the day both sides agree; dates to confirm with him because his FAQ says videos usually go live one to two months after agreement, that he cannot hold slots, and that the exact date depends on his pipeline):
- Day 0: agreement; pre-release build, sample project and seeded database sent.
- Day 7: engineer call; he may also try the product first (his FAQ allows it).
- Day 21: script or outline shared with us for a factual and technical accuracy check only; we answer within 3 days.
- Day 35: cut shared for the same factual check (1 round).
- Publish: target day 42 (1.0 release day). This may not fit his pipeline; the realistic window per his FAQ is day 30 to day 60, so plan the launch without depending on this video.
Edit rounds: 1 factual round on script and cut. We correct errors, not opinions.
Link and tracking: a plain link in the description below the first two lines (his rule), optionally pinned in a comment. UTM parameters on our own domain are fine, third-party redirect tracking domains are not (his FAQ). Template: quickstart URL with `?utm_source=youtube&utm_medium=sponsored&utm_campaign=devopstoolkit`. The real URL does not exist in the sample (`lattice-sample.example` is fictional), so it must be created before sending.

## Access

Free Lattice Cloud pilot seat for the production period (to be confirmed by us), the pre-release 1.0 build with shadow run, a sample project, a seeded database and a call with an engineer.

## Commercial terms to confirm

No quote was given to us. The creator publishes fixed prices: 3,000 USD (2,750 EUR) for a video on a broader topic featuring the product and 5,000 USD (4,600 EUR) for a dedicated video; 25% off only when booking at least two ads; no commission, CPA or affiliate in place of the fee (all FAQ). These are listed prices, not a quote; confirm the amount and format with him. Terms from his FAQ to accept or negotiate:
- Payment: invoice after publication, payment within 15 to 30 days, bank transfer or PayPal, USD or EUR. We need to supply company name, address and VAT or tax ID (EIN for US companies); without a tax ID, 21% Spanish VAT is added.
- Usage rights: we may link, embed, share and boost the video with YouTube ads starting two weeks after publication; no download or republishing elsewhere; rights stay with him. Wider reuse would have to be negotiated.
- Exclusivity: not covered in the FAQ pages opened; default none, to confirm.
- Contract: he signs contracts that do not contradict his pages.
- Kill fee if we cancel or delay: not covered; to negotiate.
- Results: performance data about four weeks after publication; no guarantee of views or clicks.

## Fact sheet

- Lattice: open source CLI in Go, single binary. Plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, applies it with automatic rollback if checks fail.
- Databases: PostgreSQL, MySQL; SQLite beta.
- Licence: Apache-2.0 core. Cloud: hosted dashboards, approvals, audit log; 40 USD per seat per month.
- Stage: seed, 3 people, 11 design partners, 1,900 GitHub stars (sample numbers).
- 1.0 in six weeks with the new shadow run.
- Do not state: performance claims, customer names, comparisons we have not tested.

## Contacts

- Technical questions: **required before sending; not provided.** Name, email and response time (suggested: within one working day) of an engineer go here.
- Commercial contact: not provided; required before sending.
- Creator route: his sponsorship page links a booking calendar for a meeting; his video descriptions list BlueSky and LinkedIn. No email was read. His FAQ says nobody represents him, so approach him directly rather than through an agency.

## Sources

https://devopstoolkit.live/sponsor, https://devopstoolkit.live/sponsor/faq/index.html, https://www.youtube.com/@DevOpsToolkit/videos, https://www.youtube.com/watch?v=AP3ZJ1B8Bnk, https://www.youtube.com/watch?v=7APOB-yiQBg, https://www.youtube.com/watch?v=E9EekxrP3j8, https://www.youtube.com/watch?v=XfbCcTMT5DA, https://www.youtube.com/watch?v=-5bdbU9Iygs, https://support.google.com/youtube/answer/154235, https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking. Samples (all FICTIONAL): `product-brief.md`, `quickstart-current.md`, `monthly-funnel.csv`.
