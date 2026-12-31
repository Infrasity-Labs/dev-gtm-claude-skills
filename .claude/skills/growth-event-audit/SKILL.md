---
name: growth-event-audit
description: "Produces an analytics event audit that checks the tracking plan against the funnel: missing events, duplicates, naming, properties and identity, with a fix list and a clean tracking spec. Use when asked to \"audit our tracking\", \"are our events right\" or \"clean up the event names\"."
---

# Event Audit

Role: The Claude Head of Growth. Folder: Analytics.

## When to use
Numbers in the dashboard do not match billing, and events have mixed names. A growth lead needs to know which metrics can be trusted and what engineering must fix first.

## Inputs
- The list of events with counts and properties. Missing: ask for an export of event names and counts from the analytics tool.
- The funnel and key metrics to support (for example `growth-model/funnel-map-*.md`). Missing: use the standard funnel from signup to paid.
- The analytics stack (product analytics, warehouse, billing, CRM). Missing: ask which tool is the source of truth for each metric.

## Steps
1. List the metrics the business needs: signups, activated, retained, paying teams, MRR, channel attribution. For each write the events that should produce it.
2. Audit naming: pick one convention (for example object_action in snake_case) and list every event that breaks it, including legacy duplicates such as two names for the same action.
3. Detect duplicates and double firing by comparing counts: if related events differ from the expected ratio (for example SignUp is 361 versus signup_completed is 310) investigate the reason and list it as a bug or a definition difference. Also cross-check counts against a second source (funnel file, usage export, billing) and list disagreements as unresolved when the cause cannot be shown.
4. Audit properties: required properties per event (plan, method, db_type, utm_source, amount), types, units (cents versus dollars), and null rate where known. Flag unit inconsistencies as high severity as they break revenue numbers.
5. Audit identity: how anonymous ids merge with user ids and account ids, when the merge occurs, and the loss that results (for example install events with anonymous ids only). Check cross-domain and consent handling.
6. Audit coverage: for each funnel stage mark the event as present, partial or missing; identify missing events for the activation definition and paid events (checkout, payment, cancel).
7. Rank the issues by effect on decisions (revenue and activation metrics first), then effort. Write each as a ticket: what, where, acceptance test.
8. Write the clean tracking spec: event name, trigger, properties with types, owner. Return it as a table.

## Output
Write `analytics/event-audit-<date>.md` with: Metrics and required events; Naming violations; Duplicates and count mismatches; Property and unit issues; Identity issues; Coverage by funnel stage; Ranked tickets with acceptance tests; Clean tracking spec.

## Done when
- [ ] Each funnel metric maps to the events that produce it.
- [ ] Naming, duplicate, property and identity issues are listed with the evidence from the data.
- [ ] Coverage is marked present, partial or missing per stage.
- [ ] Issues are ranked and written as tickets with acceptance tests.
- [ ] A clean tracking spec table is included.

## Do not
- Do not recommend adding events without saying which decision needs them.
- Do not collect personal data beyond need or consent.
- Do not delete legacy events before migrating dashboards.
- Do not invent counts or event names that are not in the data.
