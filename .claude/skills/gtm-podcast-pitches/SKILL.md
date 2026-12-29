---
name: gtm-podcast-pitches
description: "Finds developer podcasts that reach your buyers and drafts personalised guest pitches with an angle, talking points and a follow-up plan. Use when a founder says \"get us on podcasts\", \"pitch dev podcasts\" or \"find shows for our ICP\"."
---

# Podcast Pitches

Role: The Claude GTM Co-founder. Folder: Content.

## When to use
The founder can tell a credible story and wants reach beyond their own channels. A podcast is worth the time only if its audience matches the ICP and the founder brings a topic the host's listeners want.

## Inputs
- Product brief and the founder's stories. If missing, ask for 3 things the founder knows that few others do.
- ICP and the topics they care about. If missing, use the brief.
- Constraints: time zone, willingness to appear on video, language. If missing, assume remote audio in English.

## Steps
1. Pick 3 talk angles that are about the listener's problem, not the product (for example what we learned about lock risk in production migrations, running an open source core with a paid cloud, a postmortem), each with a one line premise and 3 talking points the founder can back with real experience.
2. Search for podcasts and shows that cover backend, platform engineering, databases, devtools founders and open source business. Open the show pages and recent episode lists of at least 12 shows and record URLs. For each note the audience, frequency, last episode date, guest format and how they accept pitches (a form, an email, a hosts' stated rules). If no route is stated, write "no route found" and never guess an address. If a guest page mentions fees or packages, flag the show as possible pay to play.
3. Check fit: listen to or read the notes of 2 recent episodes of the top candidates and note the tone, and whether they take founder guests. State which you did (read notes or listened). Exclude inactive shows (no episode in 6 months) and pay-to-play ones.
4. Rank the shows by audience match, guest fit and effort and choose the top 8.
5. Write each pitch in under 150 words: a specific reference to a recent episode, the angle in one sentence, why you are credible (a fact from the brief), 3 bullet talking points, and the logistics. Disclose the product in one honest line. Use only credentials and numbers from the brief; leave unknown facts (headshot, bio details) as marked placeholders.
6. Prepare a one page guest sheet with bio, topics, a headshot link, and a few sample questions, and a follow-up note for 2 weeks later, then a stop rule after the second.
7. Prepare for the recording: a talking points list, three stories, and a plain mention of the product only if asked or at the end.

## Output
Write `content/podcast-pitches-<date>.md` with the angles, a show table (URL, audience, last episode, pitch route, fit score), the top 8 pitches, the guest sheet, follow-up notes and the recording prep.

## Done when
- [ ] Three angles are listed with talking points.
- [ ] At least 12 shows are tabulated with URLs and a pitch route.
- [ ] Each of the top 8 pitches is under 150 words and references a specific recent episode that was opened.
- [ ] The guest sheet and follow-up rules exist.
- [ ] No pay-to-play or inactive shows are in the top 8.

## Do not
- Pitch the product instead of a topic.
- Reference episodes that were not opened.
- Mass send identical pitches.
- Invent credentials, audience sizes or host details.
