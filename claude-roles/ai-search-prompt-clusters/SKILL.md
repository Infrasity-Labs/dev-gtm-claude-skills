---
name: ai-search-prompt-clusters
description: "Groups a prompt list into topic clusters and maps each cluster to one page or content gap. Use when asked to \"cluster our prompts\", \"group these AI prompts by topic\" or \"which pages do we need for these questions\"."
---

# Prompt Clusters

Role: The Claude AI Search Lead. Folder: Prompt Research.

## When to use
A prompt list exists and the content owner needs to know how many pages it implies. Ten prompts that differ only by wording should be answered by one strong page, not ten thin ones. The output is a map from clusters to pages.

## Inputs
- Prompt list (file or pasted). If missing, ask for it; do not invent one.
- The site's page inventory: sitemap URL, docs navigation, or a list of URLs. If missing, fetch `/sitemap.xml` of the product site and record the URL and the result. If the fetch fails, ask for a URL list; if none is given, or if a supplied list cannot be opened, say "mapping unverified" at the top of the file. A supplied inventory file counts as the page list but its page descriptions are only as good as the user's notes.
- Optional intent tiers from Intent Tiers.

## Steps
1. Normalise prompts: lowercase copy, strip product names and filler words, keep the core job ("roll back failed migration").
2. Group by the underlying question, not by shared keywords. Two prompts belong together if one page answer would satisfy both. Aim for 6 to 15 clusters; split any cluster over 12 prompts.
3. Name each cluster with a short noun phrase and write its canonical question (the single best phrasing).
4. For each cluster, search the site inventory for an existing page. Open the best candidate and record the URL. Judge in one sentence: answers directly, answers partly, or does not answer. If the page cannot be opened, judge from the inventory description only, label the verdict "from inventory, not opened", and never write "opened" for it.
5. Label each cluster action: keep, rewrite for direct answer, new page, or merge into an existing page. Put the page type (guide, comparison, FAQ, glossary, docs reference).
6. Rank clusters by number of prompts times average tier weight (Tier 3 = 3, Tier 2 = 2, Tier 1 = 1). Show the arithmetic as count, average weight and score for every cluster.
7. List orphan prompts that fit no cluster and say whether to ignore them.

## Output
Write `prompt-research/prompt-clusters-<date>.md` with a cluster table `Cluster`, `Canonical question`, `Prompts (numbers)`, `Count`, `Score`, `Existing page URL`, `Verdict`, `Action`, then the orphan list and an "Opened URLs" list.

## Done when
- [ ] Every prompt is assigned to exactly one cluster or listed as an orphan.
- [ ] Each cluster has a canonical question and an action.
- [ ] Existing page verdicts cite URLs that were opened, or are labelled "from inventory, not opened" with the mapping marked unverified.
- [ ] Ranking arithmetic is visible and uses only counts from the input.

## Do not
- Create one cluster per prompt.
- Say a page answers a question without opening it.
- Recommend a new page when an existing one only needs a direct answer paragraph.
