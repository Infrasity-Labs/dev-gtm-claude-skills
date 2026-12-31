---
name: devrel-linkedin-posts
description: "Writes LinkedIn posts for a developer audience: story-led text, a short technical takeaway, comment prompt and disclosure. Use when asked for \"a LinkedIn post\", \"founder post about the launch\" or \"post for engineering managers\"."
---

# LinkedIn Posts

Role: The Claude Head of DevRel. Folder: Social.

## When to use
The audience includes platform leads, engineering managers and practitioners on LinkedIn, and the team wants posts that share a lesson or a result in a human voice. It differs from X: longer, story-led, buyer-aware.

## Inputs
- Source (post, talk, launch, customer lesson and interview notes). If missing, ask for the one thing the post should teach.
- Author profile: role and what they can honestly claim. Default: a founder or developer advocate.
- Optional: link, image or clip.

## Steps
1. Choose the post type: lesson learned, behind the build, event recap, customer or champion spotlight (with consent), release explainer. Choose one.
2. Write the first two lines as the hook: they show before the "see more" cut, so they must hold a concrete problem or claim, not a greeting.
3. Write the body in 150 to 250 words: a short scene or a problem, what was tried, what worked, the takeaway as a rule of thumb, and an honest limit. Use short paragraphs, plain words and line breaks. One technical detail a practitioner will respect.
4. Disclose affiliation naturally when the product appears, and avoid claims you cannot support. All numbers must come from the source or an opened page, with the URL in notes.
5. End with a question that invites practitioners to share their own experience, not a sales call to action. Put links in a first comment or at the end, per the user preference, and say that reach effects are not guaranteed.
6. Write 2 variants: one for engineering managers (cost of the problem, risk) and one for practitioners (how it works). Add alt text for any image.
7. Add the follow-up routine: reply to every comment within a day, thank critics, take questions to the FAQ or feedback log, and a tracking line for impressions and comments recorded for the content reach report.

## Output
One file `social/linkedin-posts-<date>.md` with: Post type and aim, Two variants (hook, body, closing question), Notes on sources and disclosure, Image alt text, Follow-up routine.

## Done when
- [ ] The first two lines state a concrete problem or claim.
- [ ] The body is 150 to 250 words and contains one practitioner-grade detail.
- [ ] Affiliation is disclosed where the product appears.
- [ ] There are two audience variants and a closing question.
- [ ] A follow-up routine is included.

## Do not
- Do not use fabricated stories, engagement pods, or comment pods.
- Do not write in a hype or buzzword voice.
- Do not name customers without written consent.
- Do not claim numbers without sources.
