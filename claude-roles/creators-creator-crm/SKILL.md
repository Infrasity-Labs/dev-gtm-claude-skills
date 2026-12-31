---
name: creators-creator-crm
description: "Builds a lightweight creator CRM in a markdown or spreadsheet-ready table covering contacts, deals, results, preferences and next touch dates. Use when someone says 'set up a creator CRM', 'keep track of our creator relationships', or 'organise the creator database'."
---

# Creator CRM

Role: The Claude Creator Manager. Folder: Relationships.

## When to use
The team now has more than a handful of creators and deals scattered across email, DMs and sheets. The manager needs one source of truth that supports renewals and prevents double outreach.

## Inputs
- Existing records: outreach log, deal notes and results.
- Tooling preference: spreadsheet, Notion, Airtable, or a markdown file. If missing, produce a markdown table that imports into any of them.
- Privacy rules: only business contact details the creator published for business, no private phone numbers.

## Steps
1. Define the schema: creator, handle and URLs, platform, niche, business contact and route, manager or agency, preferred channel, timezone, stage, owner and last touch.
2. Add deal columns: deal date, format, fee, usage rights, exclusivity end date, deliverable status, payment status and the contract location.
3. Add results columns: median views, deal views at 30 days, credited signups, cost per signup, quality of work (1 to 5) and the reason.
4. Add relationship columns: how they like to work (script review preferences, lead time), topics they love, topics they refuse, birthdays are not stored unless the creator shared them publicly, and the next touch date.
5. Load every creator from the inputs. Where data is missing, write not recorded instead of guessing, and list the data gaps as tasks.
6. Set hygiene rules: update within 48 hours of any contact, review weekly, flag creators idle over 60 days and keep the notes factual because a creator may ask what you store.
7. Produce the views: active deals, renewals due in 30 days, parked creators with revisit dates, and top five by results.

## Output
File `relationships/creator-crm-<date>.md`: the schema, the loaded table, the four saved views, gap tasks and hygiene rules.

## Done when
- [ ] The schema covers contact, deal, results and relationship fields.
- [ ] Every creator from the inputs is loaded, with missing data marked not recorded.
- [ ] Four saved views are produced.
- [ ] Hygiene rules and a data-gap task list exist.
- [ ] No private personal data is stored.

## Do not
- Do not store personal data that was not published for business contact.
- Do not write opinions about a creator that you would not show them.
- Do not guess missing fields.
