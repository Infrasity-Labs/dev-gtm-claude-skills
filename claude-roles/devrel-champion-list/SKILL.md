---
name: devrel-champion-list
description: "Identifies and ranks potential developer champions from public community, GitHub and content activity, with evidence and a first ask each. Use when asked to \"find our champions\", \"who could speak for us\" or \"power users list\"."
---

# Champion List

Role: The Claude Head of DevRel. Folder: Champions.

## When to use
The team has an active-enough community or user base and wants to find the people who help others, build on the product or write about it. The list feeds a champions program; it uses public activity only.

## Inputs
- Candidate sources: Discord export, GitHub issues and pull requests, blog mentions, customer list. If missing, ask for at least one export or the repo URL.
- Program goals: speakers, content, support, code contributions.
- Any consent or data policy on member data.

## Steps
1. List candidates from every source with handle, source and date. Use only public activity or data the user supplied; do not look behind logins or build profiles from private messages.
2. Define scoring dimensions with a 0 to 3 scale: helpfulness (answers given), creation (posts, talks, PRs), product depth (real usage or customer), reach (audience for their content, as stated on their public page), and goodwill (tone, reliability). State the evidence needed for each score.
3. Score each candidate and cite the evidence (link or message reference) per score. Leave a score blank where no evidence exists rather than guessing. For reach, record the number from an opened public page with its URL. A number the user supplied (for example in a candidate file) may be used only if it is labelled "supplied, not verified"; with no source at all, leave reach blank.
4. Segment into: ready (3 or more dimensions strong), rising (one strong, others open), and not a fit yet. Explain why high reach without product usage ranks lower than high help with low reach.
5. For each ready or rising person write the first ask, sized to their pattern (for example a testimonial, a guest post, a meetup talk with slide help, a docs PR review). Add what they get in return.
6. Add an outreach order and rules: staff should reach out in the venue the person already uses, disclose their role, accept a no, and never pay for undisclosed endorsement.
7. Record privacy handling: what data is stored, for how long, and a note to ask permission before listing a person publicly.

## Output
One file `champions/champion-list-<date>.md` with: Method and sources, Scoring table (candidate, dimensions with evidence refs, segment), First asks, Outreach order and rules, Privacy notes.

## Done when
- [ ] Every score has an evidence reference or is left blank.
- [ ] Candidates are segmented as ready, rising or not yet with reasons.
- [ ] Each ready or rising candidate has a sized first ask and a reciprocal benefit.
- [ ] Reach numbers are sourced from opened URLs, labelled as user-supplied and not verified, or omitted.
- [ ] Privacy and consent notes are included.

## Do not
- Do not use private data, scraping behind logins or personal data not offered publicly.
- Do not rank on follower count alone.
- Do not invent activity, numbers or employers.
- Do not plan undisclosed paid endorsements.
