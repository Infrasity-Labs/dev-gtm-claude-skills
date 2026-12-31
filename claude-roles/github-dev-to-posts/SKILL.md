---
name: github-dev-to-posts
description: "Turns a repo, example or release into a technical Dev.to article with tutorial structure, tags, canonical URL, AI disclosure and a promotion plan. Use for \"write a Dev.to post\", \"tutorial about our repo\" or \"cross-post our blog\"."
---

# Dev.to Posts

Role: The Claude GitHub Marketer. Folder: Distribution.

## When to use
Dev.to rewards practical tutorials with working code. A repo's example is the best base because the code already runs. The article should teach first and introduce the product as the tool used.

## Inputs
- Repo or example folder.
- Existing blog post for canonical URL, if cross-posting. If none, state "no canonical URL".
- Dev.to account name and affiliation. Disclose the affiliation in the article.
- Whether Claude helped write the draft. Assume yes unless told otherwise.

## Steps
1. Read the example repo and run its steps so you know the real output. Record what ran. If the repo cannot be opened or run, write "not executed" and mark every command output as "expected, unverified".
2. Open https://dev.to/p/editor_guide, https://dev.to/guidelines-for-ai-assisted-articles-on-dev and the tag pages of 4 candidate tags (for example dev.to/t/postgres). Record URLs, the front matter fields, the 4-tag limit, each tag's submission guidelines, and the AI rules. Read 3 recent popular posts on the topic (the Dev.to API `https://dev.to/api/articles?tag=<tag>&top=365` lists them) for structure and length.
3. Choose one reader problem and title it in plain language (under 70 characters, outcome in it).
4. Outline: problem, what you will build, prerequisites, step-by-step with code blocks and expected output, gotchas, repo link, next steps. Aim for 8 to 12 minutes of reading.
5. Write the article with real commands and outputs, a disclosure line ("I work on X"), an AI disclosure line, and a cover image instruction (best size 1000 x 420, with alt text for images). Use level-2 headings; the title is the level-1 heading.
6. Fill the front matter: title, published false, description, tags (up to 4, each fitting that tag's guidelines; do not use #opensource for a tutorial that merely uses an open source tool), canonical_url when cross-posting, cover_image, series if relevant, and `ai_disclosure_level` (`some_ai` when Claude drafted any part).
7. Add the promotion plan: share where rules allow, link from the README and docs, reply to comments for a week. The human author must verify every fact before publishing. Dev.to asks that AI-assisted posts do not promote a business, so keep the product mention factual and tutorial-led.

## Output
Write `distribution/dev-to-post-<date>.md`: Front matter, Article, Fact and run check, Promotion plan, Sources.

## Done when
- [ ] The article has a plain-language title, step-by-step code and expected output.
- [ ] The front matter has up to 4 tags, canonical URL when applicable, ai_disclosure_level, and published set to false.
- [ ] A disclosure of affiliation is in the article, and AI assistance is disclosed per Dev.to's AI guidelines.
- [ ] The run check says what was executed and what was not.
- [ ] Tag choices cite each tag page's guidelines you opened.

## Do not
- Do not copy competitor text.
- Do not use more tags than Dev.to allows.
- Do not publish; leave published false.
- Do not invent command output; label unrun output as expected.
