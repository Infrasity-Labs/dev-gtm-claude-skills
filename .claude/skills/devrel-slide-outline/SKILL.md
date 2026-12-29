---
name: devrel-slide-outline
description: "Builds a slide-by-slide talk outline with speaker notes, timing, demo cues and a backup plan. Use when asked for a \"talk outline\", \"slide deck structure\" or \"prepare my conference talk\"."
---

# Slide Outline

Role: The Claude Head of DevRel. Folder: Talks & Events.

## When to use
A talk has been accepted or is being rehearsed and the speaker needs structure. The speaker has an abstract and some material; the outline turns it into a deck plan.

## Inputs
- Abstract and slot length (for example the CFP abstract output). If missing, ask for the title and minutes.
- Core story and evidence: incidents, results, code. If missing, mark each slide that needs real evidence.
- Audience level and the event format (stage, workshop, online).

## Steps
1. State the one sentence the audience should remember and the action they should take afterwards. Everything else serves them.
2. Allocate time: opening hook 10 percent, problem 20, core 50, demo or example 15, close 5. Compute the slide count at roughly one slide per 1 to 2 minutes.
3. Write each slide as: number, working title (a claim, not a topic), the visual (code, diagram, screenshot, one number), and 2 to 4 lines of speaker notes in spoken language, with minutes.
4. Place a story or failure early, and the product no earlier than the midpoint, unless the event is vendor-friendly. Make sure the talk teaches something usable without the product.
5. Mark demo moments with a cue, the exact steps, a fallback (screenshot or recorded clip) and the time limit.
6. Add an accessibility pass: minimum font guidance, contrast, code with large font and highlighted lines, no walls of text, alt text for diagrams.
7. Add a rehearsal plan: three run-throughs with timing targets, cuts to make if running over (list which slides drop first), and a Q&A buffer of 5 minutes.
8. List assets to prepare: repo, slides link, QR to a resource, and the closing slide with contact and the disclosure of the speaker affiliation.

## Output
One file `talks-and-events/slide-outline-<date>.md` with: Core message, Timing plan, Slide table (number, title, visual, notes, minutes), Demo cues and fallbacks, Cut list, Rehearsal plan, Asset checklist.

## Done when
- [ ] A single audience takeaway sentence opens the outline.
- [ ] Slide minutes add up to the slot length minus the Q&A buffer.
- [ ] Each slide has a claim title, a visual and speaker notes.
- [ ] Every demo has a fallback and a time limit.
- [ ] A cut list and accessibility notes are included.

## Do not
- Do not fill slides with paragraphs or read from them.
- Do not include statistics or customer logos without a source.
- Do not plan live demos without a recorded backup.
- Do not bury the speaker affiliation.
