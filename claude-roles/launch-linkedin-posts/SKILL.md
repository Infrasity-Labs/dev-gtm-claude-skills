---
name: launch-linkedin-posts
description: "Writes LinkedIn launch posts for the company page, the founder and employees, in distinct angles, with formatting and timing. Use when the user says \"LinkedIn posts for the launch\", \"write the LinkedIn announcement\" or \"posts for the team to share\"."
---

# LinkedIn Posts

Role: The Claude Launch Lead. Folder: Social.

## When to use
Launch day needs LinkedIn content because decision makers (heads of platform, VPs of engineering) live there. LinkedIn rewards a plain story and a specific lesson, not an announcement. The skill creates a small set so the feed shows different voices rather than copies.

## Inputs
- The news, audience and the demo story (buyers are heads of platform and VPs engineering). If missing, ask for the persona.
- The people who will post: founder, other team members, design partners who agreed. If none are named, write company page and founder only.
- The call to action and link, and whether a document, video or image will be attached.

## Steps
1. Open the LinkedIn help or Pages page on post limits and formatting, plus three recent launch posts or announcements by developer tools; record the URLs and what pattern (a short hook line before the see-more cut, a story, a visual) they use. LinkedIn feed posts usually need a login, so a public blog or release post is an acceptable example and any feed post you could not open is marked "not verified". Do not copy.
2. Write the founder post (1,000 to 1,500 characters): the first two lines are the hook before the truncation, then a short story of the problem, what changed, what it means for a platform team, one honest limit and the link in the first comment or text as chosen. Provide two versions with different hooks.
3. Write the company page post (under 700 characters) with the news, one media item and the link, in a neutral tone.
4. Write three employee posts, one each from engineering, product and customer perspective, each about a different true part of the work taken only from the supplied facts (for example how the shadow run works, or what users said about the quickstart), not a copy of the founder post. Where the person's own story is needed, leave a bracketed prompt for them instead of inventing it. Mark each "to be edited by the person in their words".
5. Write a design partner post only for people who agreed, in outline, and let them write it; include the disclosure phrase when they have a business relationship.
6. Write the comment plan: reply to every comment in the first 3 hours, and three questions to seed discussion. Do not ask for likes, do not tag unrelated people and no engagement pods.
7. Set the schedule (weekday, local time of the audience) and alt text, and a document or carousel outline only if a real asset exists.

## Output
One file `social/linkedin-posts-<date>.md` with: Format notes and examples reviewed (URLs), Founder post (two versions), Company post, Three employee posts, Partner post outline, Comment plan, Schedule.

## Done when
- [ ] The founder post has two versions each with a hook in the first two lines and an honest limit.
- [ ] The company post is under 700 characters and employee posts differ in subject.
- [ ] Posts requiring media or a document say what to attach.
- [ ] The comment plan has seeded questions and a response window.
- [ ] No post asks for likes or tags people who did not agree.

## Do not
- Do not put words in an employee or customer mouth without their approval.
- Do not use engagement pods or tag-farming.
- Do not invent metrics or testimonials.
- Do not paste identical text from several accounts.
