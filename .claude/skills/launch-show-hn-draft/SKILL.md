---
name: launch-show-hn-draft
description: "Drafts a Show HN post: title options, body text, first comment and a rules check against the current Hacker News guidelines. Use when the user says \"write our Show HN\", \"Hacker News launch post\" or \"title for Show HN\"."
---

# Show HN Draft

Role: The Claude Launch Lead. Folder: Hacker News.

## When to use
The product is something people can try right now, and the team wants to post to Hacker News. Show HN has strict norms: no marketing language, something to try without signup if possible, and a maker who stays in the thread. The draft must pass the guidelines before it is posted.

## Inputs
- Product facts and what can be tried now. If nothing can be tried without a signup or purchase, flag it as a rules risk and ask the user for an alternative such as a demo or a binary. If the exact install command is not supplied, write the likeliest form from the facts (for example `go install <repo>@latest` for a Go binary), label it "illustrative, engineer to confirm" and never present it as tested. If the product is cannot be run, label the draft "illustrative, not run".
- The repo or demo link and the audience. If missing, ask for the URL.
- Technical details worth sharing: how it works, tradeoffs, what you learned. If missing, ask the founder for three.

## Steps
1. Open the Show HN rules, the Hacker News guidelines, the FAQ and the Show HN tips linked from the rules page, and record the URLs. Extract the rules that apply: what counts as a Show HN, signup walls, titles, voting and asking for votes, being the author in the thread, and any rule about generated text.
2. Open 8 recent Show HN posts for developer tools (at least 5 are required; say how many you opened), both successful and those with no traction. Note title style, body length, whether the maker left a first comment and the points and comment count when seen. Record each URL and what you learned; do not copy or name users.
3. Write 8 title options that start with "Show HN:" followed by the product name and a plain description, 80 characters or fewer in total. The 80 limit is common knowledge and not stated on the pages above, so write "limit not verified on the pages read" in the output. No superlatives, no emoji, no all caps, no trailing punctuation tricks. Pick one and explain why.
4. Write the body or the first comment, not both repeated: one line on what it is, why you built it, how it works in two or three technical sentences including the interesting tradeoff, what is hard or unfinished, how to try it now with a link and the install command, and what feedback you want. Plain text, under 250 words, first person. Tell the maker to rewrite it by hand in their own words before posting if the tips or guidelines ask for human-written text.
5. Check against the rules: link goes to something usable, no gated signup as the only way in, no "please upvote" anywhere, no language of marketing, affiliation stated as the author.
6. Write two alternative angles (technical, story) and a list of three things not to say such as "disrupting" or comparative claims you cannot prove.
7. Plan the opening hour: who is available to answer, and note that the team should never ask others to upvote or comment, in line with the rules read.

## Output
One file `hacker-news/show-hn-draft-<date>.md` with: Rules read (URLs), Examples reviewed (URLs and notes), Title options with the pick, Body or first comment, Rules compliance checklist, Alternative angles, Do-not-say list.

## Done when
- [ ] Rules pages were opened and URLs are listed; the compliance checklist refers to them.
- [ ] At least five recent Show HN examples were opened and noted with URLs.
- [ ] Eight title options exist, one picked with a reason, and the pick fits the stated limit.
- [ ] The body is under 250 words, plain, includes an install command, a limitation and a feedback question.
- [ ] No upvote request or marketing language appears.

## Do not
- Do not ask anyone to vote, comment or share to rank the post.
- Do not fake an organic account for the post.
- Do not use marketing adjectives.
- Do not link to a page that requires signup as the only entry.
