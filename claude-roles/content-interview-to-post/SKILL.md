---
name: content-interview-to-post
description: "Turns a founder or engineer interview transcript into a publishable post that keeps their real stories and opinions, with every claim traced to the transcript. Use when asked \"turn this interview into a blog post\", \"write up this call\" or \"make a post from the transcript\"."
---

# Interview to Post

Role: The Claude Content Engineer. Folder: Founder Voice.

## When to use
A recorded or written interview exists and a post is wanted without inventing content. The skill structures the speaker ideas, cuts the filler and adds only verified support.

## Inputs
- Transcript. If missing, ask for the file.
- Target reader and keyword. If missing, assume backend engineers and derive the keyword from the main topic.
- Permission to quote and attribute the speaker. If not stated, write in the third person without naming and mark attribution as pending.

## Steps
1. Read the transcript fully. Mark the stories, numbers, opinions and instructions, with their line or time reference. If the transcript has no timestamps, number the question and answer exchanges (Q1, Q2, ...) and cite those.
2. Choose one thesis the speaker clearly holds. Write it in one sentence. If the transcript has several, pick the one with the most concrete evidence and park the rest.
3. Outline: hook (the failure story or surprising claim), the problem, the speaker view, how it works (steps or mechanism), what to do tomorrow, counterpoint (what a skeptic says and the answer), close.
4. Draft in the speaker voice where quoting, and in plain prose elsewhere. Quotes must be verbatim; light cleanup of filler words only and no change in meaning.
5. For every number or technical claim, add a source from the transcript or an opened official page. If the transcript is the only source, label it as "the founder says".
6. Open at least two external sources to support or contextualise (docs, incident reports, studies) and cite URLs. Keep them visibly apart from the speaker claims, for example under a heading "Context from public docs". Do not add facts that no source supports.
7. Produce a quote check table and send-back questions where the transcript is thin or ambiguous.

## Output
Write `founder-voice/interview-to-post-<date>.md` with the post draft, a claim and quote trace table (statement, transcript reference, verbatim yes or no), external sources opened, and clarifying questions for the speaker.

## Done when
- [ ] The post has one stated thesis and follows the outline sections.
- [ ] Every quote is verbatim from the transcript and marked in the trace table.
- [ ] Every number or claim is traceable to the transcript or an opened URL.
- [ ] Open questions for the speaker are listed.
- [ ] No invented anecdote appears.

## Do not
- Do not put words in the speaker mouth.
- Do not invent figures such as "saved 80 percent".
- Do not attribute by name without permission.
- Do not flatten a strong opinion into generic advice.
