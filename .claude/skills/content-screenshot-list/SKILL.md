---
name: content-screenshot-list
description: "Creates a shot list of screenshots, terminal captures and diagrams for a tutorial, with exact capture instructions, alt text and annotation notes. Use when asked \"what screenshots do we need\", \"make a visual plan for this post\" or \"write alt text for the images\"."
---

# Screenshot List

Role: The Claude Content Engineer. Folder: Tutorials.

## When to use
A tutorial draft is complete and the visuals must be captured or commissioned. A designer or the writer needs unambiguous instructions so that images are consistent and still correct after a UI change.

## Inputs
- The tutorial draft (for example output of the tutorial drafts skill). If missing, ask for it.
- Brand and image style: theme (light or dark), width, tooling. If missing, assume dark terminal, 1200 px wide, and say so.
- Which UIs exist (terminal only, dashboard, web console).

## Steps
1. Read the draft and mark each step where a visual helps comprehension: before and after states, dashboards, two sessions that must be seen side by side, architecture diagrams. Skip decorative images.
2. Choose the medium for each: text (preferred for terminal output so it is searchable), screenshot, annotated screenshot, diagram, or short screen recording. For a terminal-only tutorial, a few images (or none) is a valid result; list what stays text and why. Error strings always stay text.
3. For each item write an ID, the step it belongs to, what must be on screen, exact state to set up (version, sample data, window size), crop area, and annotations (numbered callouts with text).
4. Write alt text of 80 to 140 characters that says what the reader should learn, not "screenshot of terminal".
5. Add a redaction checklist: hostnames, tokens, emails, billing data; use sample data only.
6. Add a maintenance note: which images depend on version or UI and the trigger to recapture.
7. Provide filenames in the form `<post-slug>-<NN>-<description>.png`, and a caption for each. If a number in an image can differ from the number in the post text, say which one must be updated so the page never contradicts itself.

## Output
Write `tutorials/screenshot-list-<date>.md` with a shot table (ID, step, medium, setup, crop, annotations, filename, alt text, caption), a redaction checklist, and a recapture trigger list.

## Done when
- [ ] Every image has ID, step, setup state, crop, filename, alt text and caption.
- [ ] Terminal output is kept as text unless there is a stated reason to image it.
- [ ] Alt text for each is between 80 and 140 characters and informative.
- [ ] A redaction checklist exists with specific items.
- [ ] A recapture trigger is given for each version-dependent image.

## Do not
- Do not add images that do not help the reader.
- Do not use real customer data in captures.
- Do not write alt text that begins "image of".
- Do not specify capturing UI that does not exist in the product version.
