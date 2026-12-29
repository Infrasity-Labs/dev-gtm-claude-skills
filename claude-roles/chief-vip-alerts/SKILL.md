---
name: chief-vip-alerts
description: "Builds a VIP sender and keyword watchlist from a founder's inbox and deals, then scans an inbox export for urgent items from them. Use when someone says \"what from my important people did I miss\", \"set up VIP rules\" or \"alert me on key senders\"."
---

# VIP Alerts

Role: The Claude Chief of Staff. Folder: Inbox.

## When to use
Important messages drown in noise. The user wants a short, explicit list of people and phrases that deserve attention, and a scan of the current inbox against it. Nothing is monitored live; the skill works on exports and produces filter rules the user applies.

## Inputs
- Inbox export. If missing, ask for it.
- Pipeline, client and investor lists: names, companies, domains, for example `pipeline.csv` and `clients.csv` in the supplied folder. If missing, ask for the ten most important domains.
- The user's urgent phrases, if any. If missing, use the defaults in step 3.
- Mail client in use (Gmail, Outlook, other) for filter syntax. If missing, give generic rules.

## Steps
1. Build the VIP table: person or domain, tier (1 board or investor or paying customer at risk, 2 live deal or candidate in process, 3 team and vendors that block work), and why.
2. Check each inbox sender domain against the lists. The lists often hold company names, not domains: match by name, label the match "inferred", and ask the user to confirm. Mark domains found in the inbox but missing from the lists as "unlisted, ask the user".
3. Define urgent phrases: cancel, renewal, not working, outage, security, contract, legal, deadline, by Friday, budget approval, offer, resign. Add user phrases.
4. Scan the export. For each hit record id, sender, tier, the matched phrase and the quote.
5. Rank hits: tier 1 with urgent phrase first, then tier 1 alone, then tier 2 with phrase, and so on. Give a recommended response window per tier.
6. Write filter or rule definitions for the user's mail client using sender and keyword conditions, labelled "to apply yourself".
7. Recommend a review cadence for the VIP list, such as monthly, and a trigger to add people.

## Output
Write `inbox/vip-alerts-<date>.md` with: VIP table, urgent phrase list, hits ranked with quotes, unlisted domains, filter rules, review cadence.

## Done when
- [ ] VIP table has a tier and reason for every entry.
- [ ] Each hit includes the sender, tier, matched phrase and a quote from the message.
- [ ] Hits are ranked by tier and urgency.
- [ ] Filter rules are written as text for the user to apply, not claimed as applied.
- [ ] Unlisted domains are flagged.

## Do not
- Say alerts are active or monitoring is running; the skill cannot watch an inbox.
- Include personal or family senders unless the user lists them.
- Match on subject words alone when the body shows a false positive.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
