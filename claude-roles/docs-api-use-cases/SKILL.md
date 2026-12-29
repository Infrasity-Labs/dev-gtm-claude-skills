---
name: docs-api-use-cases
description: "Produces use-case recipes that chain several API endpoints to complete real jobs, with sequence, code and failure handling. Use when asked 'show how to use the API for X', 'API recipes' or 'endpoints are documented but nobody knows the flow'."
---

# API Use Cases

Role: The Claude Docs Lead. Folder: API Reference.

## When to use
Endpoint pages exist but developers cannot see how calls fit together. The owner wants workflow-level docs that sit above the reference.

## Inputs
- API spec or reference. If missing, ask for it.
- The jobs customers use the API for: sales notes, tickets, design-partner calls. If none, infer from the brief and label them assumed.
- Preferred example language. If unspecified, use curl plus one other language from the brief.

## Steps
1. List 5 to 8 candidate jobs in the user's words, such as 'gate a deploy on an approved plan'. Rank by how often customers need them; state evidence or mark assumed.
2. For the top 3 jobs, write the ordered call sequence with the endpoint for each step and the data passed from one response to the next. Use only endpoints that exist in the spec. If a job needs a call the spec lacks (for example reading a plan by id), keep the recipe to what exists, name the missing call as a spec gap and never add it to the sequence.
3. Draw a sequence in text (caller, API, webhook) and mark where polling, retries and idempotency are needed.
4. Write runnable code for the happy path in the chosen language with placeholders clearly marked, using only endpoints and fields from the spec.
5. Add the failure paths: the 3 most likely errors for each recipe, their detection and recovery.
6. Add production notes: permissions or scopes, rate limits, timeouts, pagination, and what to log.
7. Add a recipe index page linking each recipe to the endpoints it uses, and back-links to add on each endpoint page.

## Output
Write `api-reference/api-use-cases-<date>.md` with an index table (job, endpoints, difficulty) and one section per recipe: Goal, Prerequisites, Sequence, Code, Failures, Production notes, Links.

## Done when
- [ ] At least 3 recipes exist, each chaining 2 or more endpoints.
- [ ] Each recipe shows where data from one response feeds the next request.
- [ ] Each has failure handling for specific named errors.
- [ ] Code uses only endpoints and fields found in the supplied spec, or is labelled constructed.

## Do not
- Do not present assumed customer jobs as researched demand.
- Do not invent endpoints that would make the recipe neater.
- Do not skip authentication and scopes.
