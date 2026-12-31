---
name: growth-page-drafts
description: "Writes complete landing page drafts for a developer tool: a section-by-section page with headline, proof, how it works, comparison, FAQ and a single call to action, for a specific audience and traffic source. Use when asked to \"write a landing page\", \"draft the page for this campaign\" or \"new product page copy\"."
---

# Page Drafts

Role: The Claude Head of Growth. Folder: Landing Pages.

## When to use
A campaign, launch or product line needs a landing page. The team has a brief and a target audience but no page, or a page that mixes audiences. The draft should be ready for design and engineering handoff.

## Inputs
- Product brief and offer. Missing: ask for the offer and the one action wanted.
- Audience and traffic source (for example search intent "flyway alternative", or platform leads from LinkedIn). Missing: ask which, since the page must match one intent.
- Proof available: numbers, quotes, logos with permission (do not invent). Missing: use only facts from the brief and mark proof gaps.

## Steps
1. Define the page job: audience, intent in one sentence, and the single conversion (install, signup or book a pilot). Write a match line to the ad or search term.
2. Open 3 competitor or comparable landing pages and note their structure, promise and CTA. Record URLs and quote only what is visible. Find the angle they are not taking.
3. Write the headline (specific outcome, under 12 words) and the subhead (who it is for and how). Write 3 alternates for the headline test.
4. Write sections in order: hero with CTA and a visible product artefact (terminal output or screenshot description), the problem in the reader's words, how it works in 3 steps with the real commands from the inputs (if the inputs give no command names, write clearly marked placeholders to confirm with engineering and do not invent flags), proof (use proof blocks), comparison against the alternatives the buyer is evaluating, objections and FAQ (security, lock-in, data, pricing), and the closing CTA repeating the single action.
5. Add developer specifics: copy-pasteable install command, supported databases and versions, links to docs and source code, open source licence.
6. Add page mechanics for handoff: URL slug, title tag under 60 characters, meta description under 155, h1 only once, form fields, UTM capture, analytics events (view, cta_click, form_submit).
7. Run the checks: every claim traces to the brief or an opened page, one CTA, no unexplained jargon, readable at a glance.
8. Return the draft and the handoff spec.

## Output
Write `landing-pages/page-drafts-<date>.md` with: Page job; Competitor page notes (URLs); Headline options; Full copy by section; Proof placeholders marked as gaps; Handoff spec (meta, events, form); Claim trace table.

## Done when
- [ ] The page has one audience, one intent and one conversion action.
- [ ] The copy includes hero, problem, how it works with commands from the inputs or clearly marked placeholders, proof, comparison, FAQ and closing CTA.
- [ ] A claim trace table links each factual claim to a source.
- [ ] Competitor page notes cite URLs of pages opened.
- [ ] The handoff spec includes title, meta, and events.

## Do not
- Do not invent testimonials, logos, numbers or customers.
- Do not put several competing CTAs on the page.
- Do not claim features that are not shipped.
- Do not write comparison claims about competitors without an opened page. Do not invent product commands.
