---
name: github-changelog-posts
description: "Converts a release into a blog or docs changelog post with narrative, examples and calls to action. Use for \"write the changelog post\", \"announce v1.0 on the blog\" or \"release blog post\"."
---

# Changelog Posts

Role: The Claude GitHub Marketer. Folder: Releases.

## When to use
GitHub release notes are for upgraders. A changelog post is for people who have not decided to use the product yet and for search. It explains why the release matters. The release notes already exist or are being written; this post does not repeat them line by line.

## Inputs
- Release notes or change list and the product brief.
- Blog or docs changelog format and examples of two previous posts. Ask for the URL; if none is given, state "no house format given, plain Markdown used" and continue.
- The primary call to action (try the feature, upgrade, star, join community). If missing, assume "try the headline feature and report feedback" and say so.
- Internal links (docs, upgrade guide, earlier posts). Use only URLs the user gave; otherwise write "internal links: none provided".

## Steps
1. Pick the single story of the release: the one feature or fix that changes what users can do. Write it in one sentence. Note whether the release is stable or a pre-release; a candidate must be called a candidate in the headline or first paragraph.
2. Read the docs, PR or code for the story feature and record URLs. If none can be opened (private), write "feature docs not opened" and describe the feature only with words from the input.
3. Outline: headline with the benefit, short intro (problem, solution), the feature in action, other changes as a short list, upgrade notes, thanks to contributors, CTA.
4. Write 600 to 900 words in plain language, one idea per paragraph, no hype adjectives. Count the words of the post body (headline to CTA, excluding metadata and the Fact check table) with `wc -w`, not by eye.
5. Add metadata: title (under 60 characters), meta description (under 155), slug, suggested tags, internal links, and the repo and release links. Count characters with a command.
6. Add a short code block that can be copied. Use only commands that appear in the input. State what the output should contain using only facts from the input. Never invent sample output; if the input shows none, say "output not shown in the input; not executed here". If you can install the real tool, run it and paste the real output.
7. Put the upgrade steps in their own section before the CTA, with breaking changes and the deprecation shown as before and after.
8. Proof the facts against the input; every number or capability maps to a source line. Leave out any claim without one (for example a speed number whose method is not in the input) and note that it was left out.

## Output
Write `releases/changelog-post-<version>-<date>.md`: frontmatter-style metadata (title, description, slug, tags, links, word count, character counts), the post, then a Fact check table (statement, source in input) and a "Not executed / not verified" list.

## Done when
- [ ] The post has one clear story, a headline with a benefit and a copyable example whose commands all come from the input (marked executed or not executed).
- [ ] Length is 600 to 900 words, measured with a command.
- [ ] Metadata fields are present with length limits met.
- [ ] The fact check table maps each claim to a source.
- [ ] Upgrade steps and breaking changes appear before the call to action.

## Do not
- Do not list every commit.
- Do not claim benchmark numbers not in the input.
- Do not bury the upgrade steps.
- Do not invent command output, URLs or customer quotes.
- Do not call a release candidate "released" or "stable".
