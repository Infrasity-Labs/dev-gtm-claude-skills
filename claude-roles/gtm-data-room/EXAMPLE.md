# Example run: Data Room

A recorded run of `/gtm-data-room` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> An investor wants to move to diligence. Prepare the data room for Lattice and tell me what we are missing.

## The result

# Data room plan: Lattice seed (FICTIONAL company, built from sample files only)

Legal items below need review by a qualified lawyer. Nothing here is a legal conclusion. No documents were provided, so status is "unknown" unless a sample states a fact. Owners are PROPOSED roles for the 3-person team (CEO, CTO, Ops lead) and must be confirmed by the founder.

Questions for the founder before anything is shared: (1) legal entity and jurisdiction, (2) who has committed code to the repo, (3) whether signed contracts exist for all 6 paying teams.

## 1. Folder tree
```
Lattice data room
  1 Company: incorporation, cap table, board and stockholder approvals
  2 Financial: bank statements, burn, runway model, revenue and billing exports
  3 Product and technology: architecture overview, security, dependency and license inventory, roadmap
  4 Legal and IP: IP assignments, open source license and DCO, trademark, contracts, privacy policy and terms
  5 Customers and market: pipeline summary, pilot agreements, approved case studies, pricing
  6 Team: org chart, employment and contractor agreements, option plan
  7 Fundraising: deck, one pager, update archive
```

## 2. Checklist (status: have, partial, missing, unknown; date = target date to close; S = share only late stage)
| Folder | Item | Why investors ask | Status | Owner | Date |
|---|---|---|---|---|---|
| 1 | Certificate of incorporation | proves the entity exists | unknown | CEO | 2027-01-02 |
| 1 | Cap table (current, fully diluted) | ownership and dilution | unknown | CEO | 2027-01-02 |
| 1 | Board and stockholder approvals | valid issuance of shares | unknown | CEO | 2027-01-05 |
| 1 | Outstanding SAFEs or notes (S) | terms may conflict | unknown | CEO | 2027-01-05 |
| 2 | Bank statements, last 6 months (S) | actual cash | unknown | Ops | 2027-01-05 |
| 2 | Monthly burn and runway model | how long the money lasts | missing (not in sample files) | CEO | 2027-01-07 |
| 2 | Revenue and billing export, per customer | verify the 6 paying teams | partial (customer list exists, no invoices) | Ops | 2027-01-05 |
| 3 | Architecture overview | technical credibility | unknown | CTO | 2027-01-07 |
| 3 | Security overview (and answers to the Northwind security note) | customers and investors ask | partial (customer list notes a pending security note) | CTO | 2027-01-09 |
| 3 | Dependency and license inventory | detect conflicting licenses | unknown | CTO | 2027-01-07 |
| 3 | Roadmap incl. Lattice 1.0 shadow run in six weeks (brief) | forward plan | partial (brief mentions 1.0 only) | CTO | 2027-01-09 |
| 4 | IP assignment, every contributor (S) | company must own the code | unknown | CEO with lawyer | 2027-01-05 |
| 4 | Open source license file and DCO or CLA | rights to relicense, monetise | partial (brief states Apache-2.0, file not opened) | CTO | 2027-01-02 |
| 4 | Trademark ownership (Lattice name and logo) | open source brand protection | unknown | CEO | 2027-01-09 |
| 4 | Customer contracts (6) | unusual terms, exclusivity | unknown | CEO | 2027-01-07 |
| 4 | Privacy policy and terms of service | Cloud product compliance | unknown | CEO | 2027-01-09 |
| 5 | Pipeline summary | forward revenue | missing | CEO | 2027-01-09 |
| 5 | Pilot agreements (3 pilots per customer list) | pilot terms and end dates | unknown | CEO | 2027-01-07 |
| 5 | Approved case studies | permission to name customers | missing | CEO | 2027-01-12 |
| 5 | Pricing (40 USD per seat per month, 600 USD pilot, per brief) | revenue logic | have (in brief) | CEO | 2026-12-30 |
| 5 | Usage and health summary from customer list | retention | have (sample), with 2 at-risk teams | CEO | 2026-12-30 |
| 6 | Org chart | who is on the team | have (3 people, brief) | CEO | 2026-12-30 |
| 6 | Employment and contractor agreements (S) | IP and obligations | unknown | CEO | 2027-01-07 |
| 6 | Option plan (S) | dilution and hiring | unknown | CEO | 2027-01-09 |
| 7 | Deck | the pitch | partial (deck outline sample, no final slides) | CEO | 2027-01-05 |
| 7 | One pager | quick summary | missing | CEO | 2027-01-07 |
| 7 | Update archive | track record | missing (no previous update) | CEO | 2027-01-12 |

## 3. Open source and IP checks
- License: the brief says Apache-2.0 for the core. The repo github.com/lattice-sample/lattice is fictional and does not exist, so the license file was not opened. Status: stated by founder, not verified from the file. A lawyer should confirm.
- Contributor rights: unknown whether every contributor has granted rights (no CLA or DCO known). Unknown whether the 3 founders signed IP assignments to the company. Never assume; ask.
- Dependencies: unknown whether any dependency has a license that conflicts with Apache-2.0 for a Go binary. Needs a license scan of go.mod (not run here, no repo).
- Trademark: unknown whether the company holds it.
- Cloud (hosted) code: unknown whether it is proprietary and where it lives.

## 4. Risk flags
| Risk | Rating | Fix |
|---|---|---|
| IP assignments missing or unknown for founders and contributors | high | Collect signed assignments; add a DCO or CLA; lawyer review. |
| Entity, cap table and SAFE terms unknown | high | Produce the cap table and all SAFEs; check conflicting terms. |
| 6 customer contracts not seen; pilot terms may be unusual (3 pilots end 2027-01-15, 2027-02-01, 2027-02-20 per customer list) | medium | Collect and read each contract; list termination, exclusivity and data terms. |
| Security questionnaire pending at Northwind Freight (customer list: CTO threatened platform freeze) | medium | Answer it and file the answer in folder 3. |
| Healthcare customer (Birchfield Health) may need privacy or data terms not yet checked | medium | Lawyer to review the contract; status unknown. |
| Revenue recognition for flat pilots unclear | medium | Write a one page note with the accountant. |
| Dependency licenses unknown | medium | Run a license scan when the repo is available; document results. |
| Trademark not confirmed | low | Check and file if missing. |
| Two at-risk customers (Kite Mobility, Birchfield Health) | medium | Prepare an honest retention note; do not hide in the metrics. |

## 5. Two week gap plan (2026-12-30 to 2027-01-12), ranked by risk then effort
- Days 1 to 2 (to 2026-12-31): CEO answers the three founder questions; CTO opens the license file and lists all contributors.
- Week 1 (to 2027-01-05): signed IP assignments, cap table and SAFEs, bank statements and revenue export, deck v1.
- Week 2 (to 2027-01-12): contracts read, security answers, license scan, roadmap and architecture one pagers, one pager, runway model, first update archived.
- Lawyer review booked in week 1 for IP, contracts and the NDA.

## 6. Sharing rules
- Use a tracked viewer with a logged access list; revoke access for anyone who passes.
- Stage 1 (now): deck, metrics, one pager, pricing, roadmap. Stage 2 (after serious interest or a term sheet): cap table, contracts, bank statements, employment agreements, security answers.
- NDA where appropriate, reviewed by a lawyer.
- Never upload customer personal data or credentials; redact names if the customer has not agreed to be named.

## 7. Index page (readme for the room)
Lattice data room, seed round. Folders 1 Company, 2 Financial, 3 Product and technology, 4 Legal and IP, 5 Customers and market, 6 Team, 7 Fundraising. Stage 1 documents are visible to all invited investors; stage 2 folders open on request after serious interest. Contact: the CEO. Last updated: 2026-12-29. This index is a plan; documents marked unknown or missing above are not yet in the room.
