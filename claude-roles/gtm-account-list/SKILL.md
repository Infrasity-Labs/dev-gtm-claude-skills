---
name: gtm-account-list
description: "Builds a ranked target account list of 30 to 60 companies that match an ICP, with the public signal that makes each one timely and a named role to contact. Use when a founder says \"who do I email this week\", \"build me a prospect list\" or \"find companies like our best customers\"."
---

# Account List

Role: The Claude GTM Co-founder. Folder: ICP.

## When to use
The ICP is roughly known and the founder needs real companies to contact. They have no sales ops tool and no paid data subscription, so the list must come from public sources opened during the run.

## Inputs
- ICP document, for example the output of gtm-buyer-profile. If missing, state the ICP assumption in two lines before starting.
- Count wanted (default 40) and geography or timezone limits. If missing, assume 40 and global. If fewer than 30 accounts survive the cutoff in step 5, say so in the output instead of padding.
- Optional: existing customers and lookalikes to seed from, and companies to exclude (competitors, existing deals).
- Access: web search only. No logins, no scraped private data.

## Steps
1. Restate the ICP as a search recipe: 3 signals that are visible on the public web (stack in job posts, an engineering blog topic, an open-source repo or issue, a conference talk, a funding round, a recent hiring pattern).
2. Find candidates from public pages you open. Working sources: monthly Hacker News "Who is hiring" threads (job posts name the stack and the team), GitHub issues in company-owned repos that discuss migrations, locks or deploy incidents, and case studies of competing or adjacent tools. Record every URL opened. A company that already adopted a competing tool is a lookalike, not a hot lead: score its timing 0 unless the page shows it is switching or outgrowing the tool.
3. Collect candidate companies into a table with columns: company, site, size estimate and source, signal, signal URL, why now, target role, how to find that person publicly (company team page, public conference speaker bio, public GitHub org). Do not guess emails and do not copy emails shown on a page.
4. Score each account 0 to 3 on three axes, total 9. Fit: 3 if the ICP database is named and a platform, infra or database owner or an in-band headcount is shown, 2 if only the database is named, 1 if partial, 0 if it fails the ICP. Timing: 3 if a dated trigger from the ICP happened in the last 90 days, 2 if 91 to 180 days or a weaker trigger, 1 if only general hiring, 0 if none or undated. Reachability: 3 if a person with a relevant title is named or self-identified on an opened page, 2 if a specific team or role is named, 1 if only the company.
5. Drop anything under 4 and anything on the exclude list, and list each drop with its reason. Rank by total, then timing, then fit, then company name.
6. Split the list into three tiers: Tier A (top 10, personalised outreach), Tier B (next 20, semi-templated), Tier C (the rest, watch list, wait for a trigger).
7. For Tier A write one line of the specific observation to open with, based only on the signal URL and quoting no more than a short phrase.
8. End with the refresh rule: which signals to re-check weekly (for example the new Hacker News thread on the 1st of each month, a saved GitHub issue search) and what to add next.

## Output
Write `icp/account-list-<date>.md` containing the search recipe, the scored table grouped by tier, the Tier A opening observations, exclusions removed and why, and a Sources section of every URL opened. Mark size and role fields "not verified" when only inferred.

## Done when
- [ ] The list has at least 30 distinct companies, each with a source URL for its signal.
- [ ] Every row has fit, timing and reachability scores and the tier follows from the total.
- [ ] Tier A has 10 accounts each with an opening observation that cites its signal.
- [ ] No email addresses or personal data beyond public job titles and names from public pages are included.
- [ ] Uncertain facts are labelled "not verified".

## Do not
- Invent companies, headcounts or funding rounds.
- Guess or construct email addresses, or use data from behind a login.
- Pad the list with famous companies that fail the ICP.
- Include competitors or the founder's existing customers.
