---
name: ai-search-mention-vs-cite
description: "Separates the two AI search outcomes, mentions (brand named in text) and citations (brand's page used as a source), and reports the four combinations by engine. Use when asked for \"mentions versus citations\", \"are we named or linked\" or \"mention vs cite report\"."
---

# Mention vs Cite

Role: The Claude AI Search Lead. Folder: Reporting.

## When to use
Teams often celebrate being named while the answer links to a competitor, or get cited without being named. These need different fixes. This is the core measurement view of the role: it reads an observation log and sorts every answer into four outcomes.

## Inputs
- Observation log with prompts, engines, brands named in text, and URLs shown as sources (Mention Tracker output). If missing, ask for it or run Mention Tracker.
- Brand names, aliases and owned domains, from the brief.

## Steps
1. Define in the output: Mention means the brand name appears in the answer text. Citation means a URL on the brand's owned domains is listed as a source. A third-party page that names the brand is not a citation of the brand; log it as "third-party citation".
2. For each answer, assign one outcome: Both, Mention only, Citation only, Neither. If the engine shows no sources (for example "no web access"), the citation side is unknown: label the answer "Mention yes, citations not observable" or "Mention no, citations not observable". Never call it Neither or Mention only. It still counts in mention rates but is excluded from every citation rate.
3. Build the matrix per engine: counts of the four outcomes, and the rates over observable answers. Show the counts first.
4. Check the Mention only group: what sources were cited instead, and were they third-party pages naming the brand or rivals. List the top three domains; if the log holds fewer than three, list all and say so.
5. Check the Citation only group: why the brand was not named, for example the page answers but the engine summarised without attribution.
6. Check the Neither group for the highest-tier prompts; list those as the priority gaps. If no tier labels exist, assume tier 2 for all prompts and say so. Also list the not observable answers that did not name the brand as "unknown, recheck on a sourced engine".
7. Give the interpretation: what each outcome means for action (Mention only: create or fix owned pages so the engine can cite you; Citation only: strengthen brand naming in the page; Neither: earn third-party and owned coverage).

## Output
Write `reporting/mention-vs-cite-<date>.md` with the definitions, the per-engine matrix, lists for each outcome with prompt numbers, the top cited domains in Mention only answers, the interpretation, and the list of Neither prompts for Tier 2 or 3.

## Done when
- [ ] Definitions of mention and citation appear and are applied consistently.
- [ ] Each answer is assigned exactly one of four outcomes, or marked citations not observable.
- [ ] Counts per engine are given before any rates.
- [ ] Each outcome has an action implication.
- [ ] Third-party citations are not counted as brand citations.

## Do not
- Merge mentions and citations into one visibility score.
- Compute citation rates for engines that show no sources.
- Infer an outcome that is not in the log.
