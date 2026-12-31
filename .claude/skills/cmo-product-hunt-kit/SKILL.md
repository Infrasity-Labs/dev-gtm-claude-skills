---
name: cmo-product-hunt-kit
description: "Builds a complete Product Hunt launch kit: listing copy, gallery plan, maker comment, supporter approach, launch day schedule and reply templates that follow the platform's rules. Use when someone says 'prepare our Product Hunt launch', 'write the PH listing' or 'what do we post on Product Hunt'."
---

# Product Hunt Kit

Role: The Claude Devtool CMO. Folder: Launches.

## When to use
The team has chosen Product Hunt as one launch channel and needs the assets ready. A developer tool has to stand out through clarity and a demo rather than hype. Rules change, so they must be read again on the day.

## Inputs
- Product facts and the headline feature. If missing, ask for them.
- Launch date and team members who will be online. If missing, assume a weekday and 3 people, each with a personal account.
- Existing demo video or screenshots. If missing, list what must be made.
- Launch plan context from `cmo-launch-plan`.
- Competitor facts from `cmo-competitor-map`, or open each competitor's own page in step 7.

## Steps
1. Open the Product Hunt Launch Guide in the Help Center (`https://help.producthunt.com/en/collections/19793093-launch-guide`) and its articles on building the page, promotion and relaunch. Record the URLs and the date. Write down the field limits and the rules on upvotes, incentives, company accounts and scheduling. The main producthunt.com pages answer automated readers with a 403 Cloudflare block; do not try to bypass it.
2. Look at peer launches in the same category. Live launch pages may be blocked; if so open the Wayback Machine copy and record its snapshot date. Aim for 5, accept at least 3. Record URL, tagline, topics, upvotes, comments and rank where shown. Write 'not verified' for gallery count and maker comment when the copy does not show them. Note patterns, not text to copy.
3. Write listing copy inside the limits from step 1: name, tagline, description, 3 launch tags, links, pricing note. Give 3 tagline options and the claim each makes. Prefer a plain description of what it does.
4. Plan the gallery: a 30 to 60 second demo whose first 5 seconds show the result, plus 4 to 5 images (problem, command, result, comparison using a verified fact, pricing or open source note) with a caption for each and the recommended sizes from the page.
5. Write the maker comment under 200 words: who you are, why you built it, what is new, one honest limitation, one specific question for the community. Ask for feedback, never upvotes.
6. Write a supporter message asking real users and friends to try it and give honest feedback or criticism. It must not ask for upvotes, offer rewards for them, or go to people who have never heard of you. It must disclose the relationship.
7. Prepare reply templates for 8 likely comments (pricing, vs competitor, security, roadmap, bug report, 'is it open source', integration request, criticism). Use facts from inputs or opened pages with URLs. Add an hours 0 to 24 schedule with who answers, using Pacific Time because launches start at 12:01 AM PT.
8. Add a pre-launch checklist: links work, install works from a clean machine, pricing page matches, the site handles traffic, every maker has a personal account, scheduled date is within the allowed window, the same product URL has not launched in the last two months.

## Output
Write `launches/product-hunt-kit-<date>.md` with sections: Rules read (URLs), Peer launches (URLs), Listing copy with 3 taglines, Gallery plan, Maker comment, Outreach message, Reply templates, 24 hour schedule, Checklist.

## Done when
- [ ] Rules of the platform were opened and the URL and date are recorded.
- [ ] Listing copy respects the stated character limits and has 3 tagline options.
- [ ] The maker comment includes a limitation and a question.
- [ ] Outreach text does not ask for upvotes or incentivise, and discloses the relationship.
- [ ] At least 8 reply templates and a 24 hour schedule exist.

## Do not
- Do not recommend vote rings, paid upvotes, extra accounts or fake comments.
- Do not copy other launches.
- Do not claim rankings or awards that have not happened.
- Do not launch without a working install path.
- Do not post from a company account.
