# Example run: Site Embeds

A recorded run of `/creators-site-embeds` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Put the creator video on our site. Where should it go, what copy goes around it, and what do we need to do for SEO and page speed?

## The result

# Site embeds plan: stand-in talk on the (fictional) Lattice site

STATUS: HOLD - do not publish. Embedding consent and quote permission are not confirmed. Lattice and its pages are fictional sample data; the video is a real public talk used as a stand-in for @pipelinepete. Rob Pike and the uploader were not contacted and the talk is not sponsored by Lattice.

## 1. Consent record
- Creator agrees to embed: not confirmed.
- Creator agrees to quotes: not confirmed.
- Contract allows it: no contract.
- Source: none. Observed instead: the video page https://www.youtube.com/watch?v=oV9rvDllKEg (third-party upload, no reuse licence seen) and https://go.dev/talks/2012/waza.slide (slides). Their reuse terms were not verified.
- First action: send the consent request (embed, quotes, transcript on page, credit wording). Nothing below goes live until it is answered in writing.

## 2. Pages opened to decide placement
- https://go.dev/talks/2012/waza.slide - opened. It is the slides for this talk; text-only slide deck, 29,549 bytes of HTML on fetch, no iframes. It shows the stand-in page type: a text page where a video would sit above the slides.
- https://developers.google.com/search/docs/appearance/structured-data/video - opened (schema, section 5).
- Lattice landing page, docs quickstart, comparison page: fictional, cannot be opened. Placement reasoning below uses only the brief: the quickstart takes 25 minutes to a first run (sample), the landing page needs proof, and a comparison page needs objection handling.

## 3. Placement table
| Page | Reason | Heading | Credit copy |
|---|---|---|---|
| Docs quickstart (top, under the intro) | Shorten the 25 minute first run with a visual walkthrough | "See it run first" | "Video by @creator. Sponsored by Lattice. [Watch on the creator's channel](VIDEO_URL)" |
| Landing page (below the fold, after the feature list) | Proof from a developer outside the team | "A backend engineer tries Lattice" | "Made by @creator, a paid collaboration with Lattice. Transcript below." |
| Comparison page (objection block) | Answers "will it lock my table?" in the creator's own words | "How the shadow run handles locks" | "From @creator's video, sponsored by Lattice. Quote used with permission." |

For this stand-in practice run the sponsor line does not apply (the talk is not sponsored). In a real run the sponsor note stays in the embedded context, next to the player.

## 4. Copy blocks
One line promise and text link for each embed, same video:
- Quickstart: "A [duration] minute walkthrough of install to first migration. Prefer text? [Watch on the creator's channel](VIDEO_URL) or use the steps below." The duration is a placeholder to be filled from the real video.
- Landing page: "Hear how a real backend team reads a migration plan." Link: VIDEO_URL.
- Comparison page: a verbatim quote, only after the creator approves the exact words. No quote from the real video is used here because the stand-in is not about Lattice.

## 5. Technical notes
- Privacy-friendly embed: use the platform's privacy-friendly embed domain if consent tooling is needed, with a poster image and lazy loading (`loading="lazy"` on the iframe, or click-to-load facade). Autoplay stays off. YouTube's own parameter page (https://developers.google.com/youtube/player_parameters) was opened: its `autoplay` default is 0 and enabling it starts playback and data collection on page load, which is why autoplay is not used.
- Schema: Google's page https://developers.google.com/search/docs/appearance/structured-data/video was opened. It says to add `VideoObject` markup to a page where users can watch the video, with required properties including `name` and `thumbnailUrl`. It recommends validating with the Rich Results Test and notes `Clip` and `SeekToAction` for key moments. Google's guidelines page https://developers.google.com/search/docs/appearance/video says the video must be embedded on a watch page that is indexed. So a third-party embed on a page that is not a dedicated watch page may not get a rich result, and the markup is only valuable when the page's main purpose is that video. Plan: add `VideoObject` (name, description, thumbnailUrl, uploadDate, duration, embedUrl) on a dedicated watch page, not on every embed.
- Page speed: PageSpeed Insights API was attempted for https://go.dev/talks/ and returned HTTP 429 quota exceeded. Lighthouse numbers were therefore NOT produced. Not run. Rough check actually done: curl of https://go.dev/talks/2012/waza.slide, HTTP 200, 29,549 bytes, about 0.46 seconds total (single fetch from one machine, not a performance score). Plan for a real run: record Lighthouse mobile performance score, LCP, CLS and total page weight on each target page before the embed, then after, with the facade or lazy loading in place. Fill the table: before = not run, after = not run.

## 6. Transcript and accessibility plan
- Under each player: a collapsible transcript, or a 150 word summary with timestamps, only with the creator's approval.
- Source for the transcript: the creator's file, or the platform's captions corrected against the audio (auto captions for the stand-in contain errors such as "powerl" for "powerful", so never paste them unedited).
- Player must have captions on, a visible title, keyboard focus, and a text link for the same video.

## 7. Measures and review
- Play rate, scroll depth to the video, assisted signups (UTM `utm_source=site-embed`), page speed score, bounce rate on the quickstart.
- Baseline from the sample brief: 5,200 docs visits, 310 signups per month.
- Review date: 30 days after publish (placeholder for a real date, not set here because nothing is published).

## Not run
No Lighthouse or PageSpeed result, no Lattice page opened (fictional), no embed shipped, no creator contacted.
