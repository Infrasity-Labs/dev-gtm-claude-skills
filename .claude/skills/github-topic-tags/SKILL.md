---
name: github-topic-tags
description: "Chooses the GitHub topics and repo description for each repo using evidence from topic pages and competitor repos. Use when asked \"which topics should we set\", \"tag our repo for discovery\" or \"fix our repo About box\"."
---

# Topic Tags

Role: The Claude GitHub Marketer. Folder: Discovery.

## When to use
Topics and the About box are the cheapest discovery levers on GitHub. Many repos have none, or generic ones. The skill picks a small set that matches how developers browse.

## Inputs
- Repo URL and its purpose. If the repo cannot be opened (private, unreleased), use the supplied README and brief, label every such fact "based on supplied data" and mark the current topics and About box "not verified".
- Language and ecosystem terms. Ask for the category word users use (for example "database migrations") if not obvious.
- Competitor repos to benchmark. If none, find 3 to 5 via GitHub search.

## Steps
1. Open the repo and record current topics, description, website field and social preview image state. Record URL.
2. Open `github.com/topics/<candidate>` pages for 10 to 15 plausible topics; record the repo count shown ("N public repositories") and whether the page is curated (curated pages show a short description plus fields such as Created by, Released or Wikipedia; uncurated pages show only the repo list). Curated topics are more visible; very small topics have little browse traffic.
3. Open 5 competitor or neighbour repos and list their topics with frequency. Record URLs. A repo with no topics counts as evidence too (a gap you can take); note it. The unauthenticated GitHub API rate limits fast, so read the repo pages instead.
4. Check current GitHub documentation for topic rules (limits on count, allowed characters and length) and record the URL; follow what the page says rather than memory.
5. Choose up to 10 topics: 2 category terms, 2 language or runtime, 2 ecosystem or integration, 2 use case, and 1 to 2 brand or product topics. Justify each with evidence (topic page size or competitor use). Drop over-broad topics such as "tool".
6. Rewrite the About description in 120 characters or fewer: what it does, for whom, and a key term; set the website field to docs.
7. Give the exact steps or `gh repo edit --add-topic` commands to apply the changes and a recheck date in 30 days.

## Output
Write `discovery/topic-tags-<date>.md`: Current state, Topic evidence table (topic, repos on topic page, used by competitors, decision), Final topic list, About text, Commands, Recheck date, Sources.

## Done when
- [ ] Final topics are 10 or fewer and each has evidence.
- [ ] The About text is 120 characters or less and names the use.
- [ ] The topic rules come from a cited current GitHub page.
- [ ] Commands to apply the change are included.

## Do not
- Do not stuff unrelated trending topics.
- Do not copy a competitor description verbatim.
- Do not apply changes to a repo you do not own.
