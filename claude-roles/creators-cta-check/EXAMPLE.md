# Example run: CTA Check

A recorded run of `/creators-cta-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Is the call to action clear in the @bytesizedbackend Lattice video? Where should the link go, and why would nobody click?

## The result

# CTA check 2026-12-29

STAND-IN NOTICE: audited video = https://www.youtube.com/watch?v=sR2inxAhJhY by LearnITGuide Tutorials (real, live). The creator was not contacted or sponsored and the video has no Lattice call to action. Lattice and lattice-sample.example are FICTIONAL (product-brief.md); the Lattice landing page was not opened ("not opened") and Lattice was not run. Captions have no timestamps, so locations use the video's own chapters.

## 1. CTA inventory
| # | Touchpoint | Location | Text |
|---|---|---|---|
| 1 | Spoken CTA | Intro chapter (00:00 to 01:04), right after the agenda | "hit subscribe and join our WhatsApp community linked in the description for more resources" |
| 2 | Spoken CTA | Outro, after the "Key Takeaways" chapter (06:25 to end) | "please do like and hype the video... Hit subscribe... Join our WhatsApp community using the link in the description"; the captions repeat this paragraph twice in a row |
| 3 | Description first line | Top of description | "Stop manually running SQL scripts. We compare the two industry-standard database migration tools..." : no link, no ask |
| 4 | Description links | Below the chapters | 30 http links counted: 4 channel videos, channel join, WhatsApp, 16 course playlists, socials, a tip jar |
| 5 | On-screen text, end card, pinned comment | not observed | Reader gave captions and description only; not observed, not claimed absent |

## 2. One action, one destination, one reason
| CTA | Actions | Destination | Reason | Result |
|---|---|---|---|---|
| 1 | 2 (subscribe, join WhatsApp) | "the description", no exact link named | "more resources" | FAIL |
| 2 | 3 (like, subscribe, WhatsApp) | "the link in the description" | "helps more people find this content" | FAIL |
| Description | up to 30 | 30 links | none | FAIL |

## 3. Funnel match and link tests (opened 2026-12-29 01:28 IST)
| Link | Final URL after redirects | Result |
|---|---|---|
| https://bit.ly/whatsapp-learnitguide | https://www.whatsapp.com/channel/0029VaFDxxWLY6d16LqV9m1j | 200, 1 redirect, 1.3s (curl). Page opened: a WhatsApp channel with "2.2K followers"; shows a list of playlist links but no Flyway or Liquibase content. Promise "more resources" is loosely matched. |
| https://www.learnitguide.net | https://www.learnitguide.net/ | 200, 0.65s. Page opened: blog home with Python, Docker, Kubernetes posts; nothing about database migrations. |
| https://bit.ly/learnitguide | https://www.youtube.com/learnitguide?sub_confirmation=1 | 200, 3 redirects, 1.1s (curl only) |
| https://www.youtube.com/channel/UCG5i5RvlRtUf2XJUzHw6pyg/join | same | 200 (curl only) |
| https://buymeacoffee.com/learnitguide | same | HTTP 403 to curl; not verified |
| Lattice link (sample) | n/a | not opened: lattice-sample.example is fictional; no tracked link exists |

Mobile behaviour: not tested. Tracking: none of these are tracked links; none carry campaign parameters (visible in the final URLs above). For a Lattice sponsorship a tracked link must exist first (tracking folder); creating one was out of scope here.
Quickstart length stated in the video: none. For Lattice, the sample says users report about 25 minutes to a first successful run, so a CTA must not promise "ten minutes".

## 4. Placement mix
Spoken at start and at end: yes, but for subscribe and WhatsApp, not a product. Pinned comment: not observed. Description first line: no link. Verdict: the placement pattern is fine, the content of the asks is not.

## 5. Three alternatives for a Lattice sponsorship (offers per sample brief; sponsor must approve before use; no discount is offered)
- Soft: "Read the Lattice quickstart at the link below to see the migration plan before you run anything." Destination: tracked docs link (to be created).
- Medium: "Install Lattice from the link below and run it against a staging database. Budget about 25 minutes for the first run." Destination: tracked install page. Reason: see lock risk before applying.
- Strong: "If your team runs migrations every week, ask about the three month pilot, a flat 600 USD. Link below." Destination: tracked pilot page. Needs sponsor approval of the offer.

## 6. Recommendation
Medium. The viewer of a Flyway-vs-Liquibase video is solution-aware: they know the migration pain and are comparing tools, so "install and try on staging" is the natural next step; a pilot is too early and "read the docs" asks too little. Say it once at the sponsor segment and once at the end, with one tracked link in the pinned comment and as the first line of the description, and cut the 30 other links below it.
