---
name: gtm-data-room
description: "Plans and builds the index of a seed-stage data room: folder structure, document checklist with status, owner and risk flags, plus a gap list to close before investors ask. Use when a founder says \"prepare the data room\", \"what do investors need for diligence\" or \"get our documents organised\"."
---

# Data Room

Role: The Claude GTM Co-founder. Folder: Fundraising.

## When to use
An investor shows interest, or the founder is about to start a raise, and diligence requests are coming. The founder needs to know what exists, what is missing and what looks risky (for example open source license issues, IP assignment) before sharing anything.

## Inputs
- What the founder has: a list of documents or a folder listing, cap table, contracts, metrics (and the customer list). If missing, run the checklist as a questionnaire and use status "unknown" for every item that no input states; never mark an item "have" without evidence in the inputs.
- Company facts: entity, jurisdiction, license of the open source core, customers and contracts count. If missing, ask for entity and jurisdiction; if the user cannot answer now, list them as open questions and do not assume a jurisdiction.
- Raise stage. If missing, assume seed.

## Steps
1. Draft the folder structure: 1 Company (incorporation, cap table, board and stockholder approvals), 2 Financial (bank statements, burn, runway model, revenue and billing exports), 3 Product and technology (architecture overview, security, dependency and license inventory, roadmap), 4 Legal and IP (IP assignment from every contributor, open source license and contributor agreements or DCO, trademark, contracts, privacy policy and terms), 5 Customers and market (pipeline summary, pilot agreements, case studies approved, pricing), 6 Team (org, employment and contractor agreements, option plan), 7 Fundraising (deck, one pager, update archive).
2. For each item in the structure write the document needed, why investors ask for it, status (have, partial, missing, unknown), a proposed owner (a role such as CEO, CTO or ops lead, marked as proposed) and a target date to close it; mark items that are sensitive and should be shared only at the later stage of the process.
3. Check open source specifics: open the license file of the repository if it is public and the contributor agreement route; if the repo is private, unreachable, say the file was not opened and record the license as "stated by founder, not verified". Write whether all contributors have granted rights, whether dependencies have conflicting licenses (a license scan of the dependency file is needed; say if it was not run), and whether the trademark is held by the company. Mark unknowns, never assume.
4. Identify the risk flags: missing IP assignments, customer contracts with unusual terms or exclusivity, unclear revenue recognition, SAFEs with conflicting terms, security questionnaires you cannot answer. Rate each high, medium, low with the fix.
5. Create the gap closing plan ranked by the risk and effort with owners and a two week schedule.
6. Write the sharing rules: use a tracked viewer, staged access (deck and metrics first, deeper documents only after a term sheet or serious interest), a logged access list and an NDA where appropriate (to be checked by a lawyer).
7. Write the one page index that can be pasted into the room as the readme.

## Output
Write `fundraising/data-room-<date>.md` with the folder tree, checklist table (item, why, status, owner, date), open source and IP checks, risk flags, gap plan, sharing rules and the index page. State that legal items need review by a qualified lawyer.

## Done when
- [ ] The folder structure covers company, financial, product, legal and IP, customers, team and fundraising.
- [ ] Every checklist item has a status, owner and date.
- [ ] Open source license and IP assignment checks are explicit with unknowns marked.
- [ ] Risk flags carry a rating and a fix.
- [ ] A two week gap closing plan and sharing rules are included.

## Do not
- Invent that documents exist or that rights were assigned.
- Give legal conclusions; flag them for a lawyer.
- Put everything in the room at once.
- Share customer personal data or credentials.
