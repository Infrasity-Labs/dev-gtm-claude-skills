---
name: gtm-investor-list
description: "Builds a researched target list of investors for a developer product seed or pre-seed raise, with stage and check size evidence, portfolio fit, a warm path idea and a ranked outreach order. Use when a founder says \"who should I raise from\", \"build an investor list\" or \"find devtool seed investors\"."
---

# Investor List

Role: The Claude GTM Co-founder. Folder: Fundraising.

## When to use
The founder is preparing to raise and has no investor CRM. They need a list tiered by fit, with real evidence from public pages for every investor, and a plan to get warm introductions rather than cold sending.

## Inputs
- Company stage, traction, the raise size and the geography. If missing, ask for the amount and the stage; assume a seed of a size consistent with the brief and state it.
- Existing network: advisors, customers, angels, other founders. If missing, list the founder's likely warm paths as a question.
- Sector description: open source developer infrastructure. Use the brief.

## Steps
1. Write the investor criteria: stage and check size that match the raise, sector (devtools, open source, infrastructure), geography, a thesis match, whether they lead or follow, and recent activity (an investment in the last 12 months).
2. Source candidates from public pages: firm sites and portfolios, announcements of rounds of comparable open source or devtool companies (search for funding announcements of the competitors named in the brief and open the pages), and public lists such as the GitHub list `octolens/awesome-oss-investors`. Open at least 25 distinct pages yourself and record their URLs; search summaries do not count as opened pages and facts known only from them are "not verified". Some sites block fetches or render nothing; note that and rely on another page. Do not use paid databases or logins.
3. For each investor record: firm and partner, stage and check size (label each as "site" when read on the firm's own page, "list" when taken from a third-party list, or "not verified"), relevant portfolio companies (only those seen on pages), recent comparable deals, thesis statements quoted briefly with URL, conflicts (a portfolio company that competes; name investors of the competitors, then exclude or flag them), and how to reach the person publicly. Name partners only if seen on a page.
4. Score each 0 to 3 on thesis fit, stage and check fit, recent activity (a deal seen on an opened page in the last 12 months) and a warm path; total 12. If the founder gave no network, score warm path 0 for everyone and say the maximum is 9 until they answer. Tier A (top 10 targets), Tier B (next 15, firms known only from a list may fill the tail if flagged), Tier C (angels and operators who add value; name an individual only if seen on an opened page, otherwise describe the type and say names are not verified).
5. Draft the warm intro map: for each Tier A, the types of people who could introduce (portfolio founders, customers, advisors), written as a request to ask the founder's network, not as claims of connections that were not verified.
6. Write the outreach order: start with Tier B for practice and feedback, then Tier A in a compressed 2 week window to create a process.
7. Write a forwardable blurb (under 120 words) that a connector can send with the intro request.
8. Define tracking fields for the CRM sheet: stage of conversation, next step, date, notes, feedback themes.

## Output
Write `fundraising/investor-list-<date>.md` with the criteria, the scored investor table with URLs, tiers, the warm intro map, the outreach order, the forwardable blurb and the CRM sheet template.

## Done when
- [ ] At least 25 pages were opened and every investor row has a source URL.
- [ ] Check size and stage facts are sourced or marked not verified.
- [ ] Investors have scores and a tier; Tier A has 10 names.
- [ ] Each Tier A has a warm path idea stated as an ask, not an invented connection.
- [ ] A forwardable blurb under 120 words and a CRM template exist.

## Do not
- Invent investors, check sizes, portfolios or quotes.
- Include investors with a conflicting competitor without flagging it.
- Scrape private data or guess personal emails.
- Claim a connection that the founder does not have.
