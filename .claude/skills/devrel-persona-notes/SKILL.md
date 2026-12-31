---
name: devrel-persona-notes
description: "Writes evidence-backed developer persona notes (jobs, triggers, tools, objections, where they learn) from research inputs. Use when asked for \"developer personas\", \"who is our audience\" or \"ICP for DevRel\"."
---

# Persona Notes

Role: The Claude Head of DevRel. Folder: Developer Research.

## When to use
Content, talks and community work are aimed at "developers" in general and the team needs sharper targets. You have interviews, community data or a customer list. Personas here are working notes that change as evidence changes.

## Inputs
- Interview notes, community export or pain map. If none, build from the product brief and label every claim "assumption".
- Product brief with buyer and user roles.
- Optional: signup or CRM fields such as role, stack, company size.

## Steps
1. List the distinct roles in the inputs (for example hands-on engineer, platform lead, ORM-bound app developer). Keep 2 to 4 personas; if the evidence supports only 2, write 2.
2. For each persona create a card with: name label (role, not a fake human name), seniority, company size band, stack, who they report to, whether they are user, influencer or buyer.
3. Add the job to be done in the form "When I ..., I want to ..., so I can ...", built from observed behaviour.
4. Add triggers (what makes them search for a tool), current workaround, top 3 pains with evidence refs, and what they must see to try (time to first result, open source licence, no sales call).
5. Add objections and trust signals, plus where they learn (list real channels named in the inputs; if the inputs do not name channels, mark channels "to verify" and run a web search for the stack, recording each URL opened).
6. Write a "message and content fit" row per persona: the headline that would earn a click, the content format that fits (tutorial, comparison, calculator, talk) and a channel.
7. Tag every statement with E (evidence ref) or A (assumption). Close with a validation list: the 3 cheapest ways to test the assumptions.

## Output
One file `developer-research/persona-notes-<date>.md` containing one card per persona, a comparison table (job, trigger, objection, content fit) and the validation list.

## Done when
- [ ] Two to four personas exist, each tied to a role from the inputs.
- [ ] Every statement is tagged E with a reference or A as assumption.
- [ ] Each persona has job to be done, trigger, workaround, 3 pains and objections.
- [ ] A content and channel fit row exists per persona.
- [ ] A validation list names how assumptions will be tested.

## Do not
- Do not invent demographics, quotes or percentages.
- Do not use stock human names and photos or fake biographies.
- Do not create a persona for a role with no evidence just to fill a slot.
- Do not list channels as facts without a source in the inputs or an opened page.
