---
name: creators-hook-options
description: "Generates 10 to 15 hook options for the first 15 seconds of a sponsored developer video or short, grounded in the viewer's real pain and the creator's style. Use when someone says 'give us hooks', 'help the creator open the video', or 'we need a better first 15 seconds'."
---

# Hook Options

Role: The Claude Creator Manager. Folder: Scripts.

## When to use
The creator has the angle but the opening is weak or generic. The manager offers options, not orders, so the creator can pick or adapt one in their own voice.

## Inputs
- Brief and key message. Required.
- Creator reference videos and their usual openings. Open three and note the style.
- Format: long video, short or newsletter subject line.
- Viewer pain stories from support tickets, design partners or forums, with permission and source labelled. If none, use pains from the brief.

## Steps
1. Watch or read the first 20 seconds of three of the creator's best-performing videos and record the hook type they use: question, bold statement, story, demo first, or contrarian take. If view counts cannot be opened, pick the three most relevant recent videos and say that the choice is not by performance.
2. Write down five real pains from the brief or forum threads (with URLs if from the web), phrased as the viewer would say them.
3. Draft options across six hook patterns: the painful moment (a migration that locks a table at 2am), the surprising number (only if sourced), the demo-first result, the contrarian take, the question, and the mini story.
4. Write 10 to 15 hooks, each under 25 words for long video and under 12 for shorts. Mark the pattern and the pain used.
5. Cut any hook that promises more than the product shows or that cannot be verified. Add the visual that would support each, such as a terminal showing a lock warning.
6. Mark the best three for this creator with a reason linked to their style, and note which one is safest on claims.
7. Add a rule for the first 15 seconds: the pain by second 5, the promise by second 12, and the sponsor disclosure appears in the sponsor segment, not buried.

## Output
File `scripts/hook-options-<creator>-<date>.md`: the creator style notes, pain list, a table of hooks (pattern, text, visual, claim risk), top three with reasons, and the first 15 seconds rule.

## Done when
- [ ] There are at least 10 hooks across at least four patterns.
- [ ] Each hook states its pain and a supporting visual.
- [ ] Hooks respect the word limits for the format.
- [ ] The top three are chosen with a style-based reason.
- [ ] No hook contains an unverifiable number or claim.

## Do not
- Do not use clickbait that the video does not deliver.
- Do not make a hook that hides the sponsorship.
- Do not copy another creator's hook.
