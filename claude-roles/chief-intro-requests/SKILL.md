---
name: chief-intro-requests
description: "Writes forwardable intro requests and the blurb a connector can send, for investors, customers or hires, with a target list and tracking. Use when someone says \"ask my investors for intros\", \"write the intro email\" or \"who should I ask for introductions\"."
---

# Intro Requests

Role: The Claude Chief of Staff. Folder: Investors.

## When to use
Warm introductions beat cold outreach. The user knows people who could connect them to targets. You build the target list, write double-opt-in friendly asks and track follow-up.

## Inputs
- Goal of the intros: customers, investors, hires, partners. If missing, ask for one goal and the ideal person profile.
- The list of connectors with notes on how well they know the user, such as investor names in `inbox.md`. If missing, ask for five connectors.
- Target names or companies, or an ideal profile. If missing, propose a profile and the web research steps below.
- Facts to put in the blurb. Use only these.

## Steps
1. Define the ideal target in one sentence and three qualifying signals.
2. If the user gave no targets, search the web for public pages that name matching companies or roles, and record each URL opened and what was found. Mark anything unverified.
3. For each target find the best connector from the user's list with the reason, such as a shared investment, employer or community.
4. Write the ask to the connector in under 120 words: who the target is, why the intro helps both sides, what the user will do to make it easy, and an explicit "no is fine".
5. Write the forwardable blurb of 70 to 100 words that the connector can paste: who the user is, one proof point from provided facts, and the ask of the target.
6. Disclose affiliation: the blurb names the user's company and the purpose plainly, without exaggeration.
7. Build the tracking table with connector, target, date asked, status and next touch date, and a thank-you template for after each intro.

## Output
Write `investors/intro-requests-<date>.md` with: ideal target, target list with sources, connector mapping, asks, forwardable blurbs, tracking table, thank-you template.

## Done when
- [ ] Each target has a mapped connector with a reason and a source URL or a provided-list reference.
- [ ] Each ask is under 120 words and includes an opt-out line.
- [ ] Blurbs are 70 to 100 words and use only provided facts.
- [ ] A tracking table with next-touch dates exists.
- [ ] URLs opened in research are recorded.

## Do not
- Ask connectors to vouch for things they have not seen.
- Scrape or use private contact data; use public pages and the user's own network.
- Send mass identical asks.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
