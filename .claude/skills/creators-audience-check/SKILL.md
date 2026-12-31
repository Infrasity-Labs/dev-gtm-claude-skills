---
name: creators-audience-check
description: "Checks whether a creator's audience is made of the product's buyers, using public comments, topics and engagement signals. Use when asked 'is their audience developers we sell to', 'who watches this channel', or 'is this audience right for us'."
---

# Audience Check

Role: The Claude Creator Manager. Folder: Creator Search.

## When to use
A creator is on the long list and the manager needs evidence that the viewers are backend engineers or platform leads, not students or general tech fans. Only public evidence is used, plus whatever the creator shares.

## Inputs
- Creator channel or newsletter URL. Required.
- Buyer profile from the product brief (role, company size, stack). If missing, ask for the buyer role.
- Creator-shared analytics (country split, age, traffic sources) if available. If not, note it as a request to make, never guess it.

## Steps
1. List the last 15 uploads. The channel page often does not render when read, so use the channel's public feed `https://www.youtube.com/feeds/videos.xml?channel_id=<UC id>` (it gives titles and dates, usually about 10 to 15) and say how many uploads you actually got. Read each video page for the description. Classify each upload as target topic, adjacent or off topic and compute the share that is target topic.
2. Pick the three most viewed recent videos on the target topic (or the closest adjacent ones, say so). Try to read at least 40 comments each. Reading a video page usually returns no comments. If you cannot read them, ask the user to paste 40 or more per video; if nothing is pasted, write 'comments not read' and go on. Never write comments from memory. If you have comments, tag each signal: job role mentioned, company type, stack mentioned, question asked, or generic reaction.
3. If comments were read, count tagged signals and report comments read and the fraction with a buyer signal (tagged / read). Quote at most three short comments, with the video URL. If not read, state 'buyer-signal fraction not computed: 0 comments read' and, as weaker substitute evidence, note how the video descriptions or transcripts address the audience (labelled as creator-side evidence, not viewer evidence).
4. If comments were read, check purchase intent: asking about tools, pricing, migration pain, and any naming competitors. If not read, write 'not checked'.
5. Check geography and language only from public clues (language of comments, creator's stated market). Say clearly that it is an inference.
6. Draft the analytics request to send the creator: country split, audience age, returning vs new viewers, average view duration, and traffic sources for the last 90 days, shared as screenshots or a PDF.
7. Give a verdict of strong, mixed or weak fit with the three strongest pieces of evidence and the biggest uncertainty. Without read comments the verdict cannot be 'strong'; the biggest uncertainty is then the missing viewer evidence.

## Output
File `creator-search/audience-check-<creator>-<date>.md`: verdict, topic share table, comment evidence table (video URL, comments read, buyer signals), inferred geography, the analytics request text, and the list of URLs opened.

## Done when
- [ ] The report states how many videos and comments were actually read, with URLs.
- [ ] The buyer-signal fraction is computed from tagged comments with the method shown, or is explicitly stated as not computed because no comments were read.
- [ ] Inferences are labelled as inferences, and no demographic number appears without a source.
- [ ] A ready-to-send analytics request is included.
- [ ] The verdict is one of strong, mixed or weak with the main uncertainty named.

## Do not
- Do not infer age or income from a creator's style.
- Do not treat likes or subscriber count as proof of buyer fit.
- Do not use tools that need login to extract private data.
- Do not invent analytics the creator never shared.
