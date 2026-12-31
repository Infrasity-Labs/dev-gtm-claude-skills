---
name: launch-creator-briefs
description: "Writes a creator brief for developer YouTubers, bloggers, streamers or newsletter authors: what to cover, freedom, access, disclosure and the logistics. Use when the user says \"brief for creators\", \"work with developer influencers\" or \"send a creator kit\"."
---

# Creator Briefs

Role: The Claude Launch Lead. Folder: Press & Creators.

## When to use
The team wants independent developers with an audience to try and talk about the release, and sometimes to pay for sponsorship. The brief gives them what they need without scripting them, and makes disclosure clear. It covers both free early access and a paid placement.

## Inputs
- The product, news, demo story and assets. If assets are not ready, mark the brief "draft pending assets".
- Creator list or the type of creator sought. If none, search public sources to find five and record URLs.
- Whether any payment or free product is offered, and the budget. If unknown, write the brief for an unpaid early access and mark paid terms "not set".

## Steps
1. If no creators are named, search YouTube, newsletters and developer blogs for people who covered tools like yours in the last 12 months, open their public pages (a video watch page shows its upload date; a channel About page shows links and any public business email), and record the URL, a recent relevant video or post with date, and the public business contact. Audience size only if the opened page shows it. A creator with no public contact route stays on the shortlist as "route not shown" and is not emailed. Do not guess private emails.
2. Write the one-page brief: what the product is in two sentences, who it is for, what is new, what you believe is genuinely good, what is limited, and what you would like covered but not scripted. State plainly that the creator may criticise.
3. Write the access section: install command, a test project, a key or a cloud trial, who to ask for help (a named person and a response time), and the embargo date and time with time zone if any. Anything the user did not supply (support name, response time, trial key, embargo time) is written as `[to be supplied]` and listed under open items.
4. Write the deliverable and logistics: format they usually make, rough dates, review of factual accuracy only (not of opinion), and links to use with a tracking parameter such as `utm_source=creator-name`.
5. Write the disclosure section: any creator who receives money or free product must disclose it as the rules of their platform and local advertising law require. Name the relevant guidance page you opened (for example the FTC endorsement guides or the platform paid promotion policy), with the URL, and tell the creator to follow it.
6. Write the offer: free access or a stated fee only if the user gave it; no pay for positive opinion; the creator keeps editorial control.
7. Add the outreach email of under 100 words, a creator tracker and a list of facts the creator can check against.

## Output
One file `press-and-creators/creator-briefs-<date>.md` with: Creator shortlist (URLs, route, audience size only if shown), Brief, Access and embargo, Deliverable and links, Disclosure section with guidance URL, Offer, Outreach email, Facts sheet, Tracker, Open items.

## Done when
- [ ] The brief contains what is new, honest limits and a statement that the creator can criticise.
- [ ] Access steps, embargo date and tracking parameters are written out; the support contact and embargo time are given, or marked `[to be supplied]` when the user gave none.
- [ ] A disclosure section cites an opened guidance page with its URL.
- [ ] Offer terms use only inputs supplied by the user, with unknowns marked.
- [ ] A shortlist of at least five creators with evidence URLs exists, or the user supplied names.

## Do not
- Do not pay for or script positive opinions.
- Do not hide sponsorship; disclosure is mandatory.
- Do not invent audience sizes or rates.
- Do not send private data about the creator in the outreach.
