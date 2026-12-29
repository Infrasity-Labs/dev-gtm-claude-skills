---
name: github-show-hn-draft
description: "Prepares a Show HN submission for a repo: title options, a fact sheet for the author's own first comment, readiness checklist and reply plan, based on the current Hacker News rules. Use for \"draft our Show HN\", \"launch on Hacker News\" or \"post our repo to HN\"."
---

# Show HN Draft

Role: The Claude GitHub Marketer. Folder: Distribution.

## When to use
A repo that is ready to try can get honest feedback on Show HN. HN rewards a working thing and a plain, humble post and punishes marketing speak and vote manipulation. HN now asks authors to write their post text by hand, so this skill prepares facts and a scaffold, not final copy.

## Inputs
- Repo URL, product brief and the thing to try.
- The poster's HN account name and affiliation. Ask; the poster must be a real maintainer using a personal username, not the company or project name.
- Whether the product is usable without signup.
- If the repo cannot be opened, say so and grade readiness from the README and brief only, marking each unchecked item "not executed".

## Steps
1. Open and record the URLs of https://news.ycombinator.com/showhn.html, https://news.ycombinator.com/newsguidelines.html and the Show HN tips comment linked from the Show HN page. Quote the rules that bind this post: must be runnable, not a landing page, new versions only if significantly different, no asking for votes, no generated text, no company-name usernames.
2. Find 5 recent Show HN posts for similar tools (hn.algolia.com search with the show_hn tag works without login). Open each. Record URL, date, points, title pattern, and what the author's first text contains. Do not copy their wording.
3. Check readiness: runs without signup or has a free trial, README quickstart works, licence visible, demo or terminal GIF, limitation list, and whether this launch counts as a major change under the "new releases" rule. Mark pass or fail per item; list failures as blockers.
4. Write 3 title options as "Show HN: Name - plain description", 80 characters or less, no superlatives, no brand fluff. Count characters.
5. Write a fact sheet for the first comment (author text): who you are, why you built it, how it works in 5 lines, what it does not do, what feedback is wanted, how to try it, links to earlier HN threads if any. Add a rough scaffold, labelled "scaffold: the author rewrites this by hand in their own words before posting; do not paste". Include the limits and the feedback request.
6. Prepare answers to the likely 8 questions (comparison with competitors from fresh research, licence, data handling, roadmap). Mark facts only maintainers can confirm. These are notes for the human to answer in their own words.
7. Plan the day: post time reasoning, stay available about 6 hours, reply to each comment without defensiveness, no asking friends or users to upvote or comment, no reposting after deletion. State that nothing was posted.

## Output
Write `distribution/show-hn-draft-<date>.md`: Rules cited, Readiness checklist, 3 titles, First comment (fact sheet and scaffold), Prepared answers, Day plan, Sources.

## Done when
- [ ] Readiness checklist has pass or fail per item with blockers named.
- [ ] Titles are 80 characters or less and contain no superlatives.
- [ ] The first comment includes limits and a feedback request.
- [ ] The rules pages and 5 example posts are cited with URLs.
- [ ] The output tells the author to write the final text by hand, per the current HN rule on generated text.

## Do not
- Do not ask for or coordinate upvotes.
- Do not post from a new alias or a company-named account; use a real maintainer account with disclosed affiliation.
- Do not use marketing language.
- Do not present generated text as ready to paste.
