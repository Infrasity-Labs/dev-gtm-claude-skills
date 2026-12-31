---
name: cmo-show-hn-draft
description: "Drafts a Show HN submission with title options, a first comment scaffold, FAQ answers and a moderation-safe launch approach for a developer product, grounded in the current Hacker News guidelines. Use when someone says 'write a Show HN', 'how do we post on Hacker News' or 'prepare for the HN comments'."
---

# Show HN Draft

Role: The Claude Devtool CMO. Folder: Launches.

## When to use
The product is something people can try right now and the team wants to share it with Hacker News. HN is sceptical of marketing and quick to find holes. The draft must read as a plain technical post and disclose that the poster is a maker. HN asks that posted text is written by the human, so this skill delivers facts and a scaffold that the maker rewrites by hand.

## Inputs
- Product facts, repo and a try-it link that needs no signup if possible. If missing, ask for a link people can use today.
- The technical story: what was hard, design choices, limits. If missing, ask the user 5 questions about it before drafting.
- Competitor facts (from `cmo-competitor-map` if it exists). If not, open each competitor's own docs or repo page in step 6.

## Steps
1. Open the Show HN rules (`https://news.ycombinator.com/showhn.html`), the general guidelines (`https://news.ycombinator.com/newsguidelines.html`) and the HN tips for Show HN (`https://news.ycombinator.com/item?id=22336638`). Record the URLs, the date and the rules on upvote requests, signup walls, landing pages, new versions, usernames and generated text. If a page does not open, write 'not verified' and do not quote it.
2. Find peers with the Algolia API: `https://hn.algolia.com/api/v1/search?tags=show_hn&query=<topic>`. Open 5 posts with 30 or more points and 3 with under 10 points on the same topic. For each record the item URL, title, points, comment count, whether the maker added intro text, and how long they took to reply. State what differed. Report facts only.
3. Check readiness by opening the repo and try-it link. Is there a README, a clear licence, and a way to try it with no signup or waitlist? Does this release qualify (a small upgrade usually does not, a major overhaul probably does)? If a link does not open, mark it 'fail: not reachable' and label the draft 'pre-staged, do not post yet'. List the fixes and recommend postponing when any check fails.
4. Write 5 title options in the form 'Show HN: Name - what it does', under 80 characters, plain, with no hype words, capitals for emphasis or exclamation marks. Pick one and say why.
5. Write the first comment scaffold, 150 to 300 words: who made it, why, how it works in two technical paragraphs, what it does not do, what feedback you want. Head it 'SCAFFOLD: maker rewrites by hand before posting' because HN asks for human-written text. Say it is posted as a regular comment right after the link is submitted.
6. Prepare 10 likely questions with honest answers, including 'how is this different from X', 'why not just use X', 'is it open source', 'how do you make money' and 'security'. For each competitor claim open that competitor's own page and cite the URL. If a competitor already does the thing, say so. Mark anything unverified 'not verified'.
7. Write the team rules: a personal account (not the company name), one submission, no asking friends to upvote or comment, reply to every substantive comment in the first hours, answer criticism with facts and own mistakes plainly.

## Output
Write `launches/show-hn-draft-<date>.md` with sections: Rules read (URLs), Peer posts (URLs), Readiness check, Title options, First comment, Q and A prep, Team rules.

## Done when
- [ ] The Show HN rules and guidelines were opened and linked.
- [ ] Readiness check lists whether the product is usable without signup and what to fix if not.
- [ ] 5 titles are under 80 characters and free of hype words.
- [ ] The first comment states limits and the feedback sought, and discloses the maker.
- [ ] At least 10 prepared answers rely on given or opened facts.

## Do not
- Do not suggest asking others to upvote or using multiple accounts.
- Do not present the scaffold as final text; the maker writes the posted words.
- Do not use superlatives or marketing language.
- Do not post a landing page or a page that only collects emails.
- Do not argue with critics; answer them with facts.
