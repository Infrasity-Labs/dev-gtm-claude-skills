---
name: docs-endpoint-pages
description: "Writes endpoint reference pages that explain what each API endpoint is for, with parameters, example request and response, errors and related calls. Use when asked 'document this endpoint', 'improve our API reference' or 'turn the OpenAPI spec into pages'."
---

# Endpoint Pages

Role: The Claude Docs Lead. Folder: API Reference.

## When to use
An API has an OpenAPI file or code but the generated reference only lists fields. The owner wants pages that say when to call each endpoint and show a working example.

## Inputs
- OpenAPI or code for the endpoints. If missing, ask for the spec or three example requests.
- Product brief for vocabulary and who the callers are.
- Sandbox or real example responses. If not available, mark all example bodies 'constructed from schema, not captured'.

## Steps
1. List endpoints from the spec with method, path and summary. Group them by the job a developer is doing, not by URL prefix.
2. For each endpoint write a one-sentence purpose starting with 'Use this to', then a 'When to use / when not to' pair that names the neighbouring endpoint to use instead.
3. Build the parameter table: name, location, type, required, constraints, default, description that says what it changes in behaviour.
4. Write one minimal curl request that runs with only required fields, then one realistic request. Use clearly marked placeholders for tokens and ids.
5. Write the success response with every field explained in a short table, noting fields that may be absent. If the spec gives no response schema, write 'response schema not in spec', show a constructed example labelled 'constructed, not captured', list its fields as 'unconfirmed' and add the gap to the spec gaps list.
6. List the status codes from the spec with the cause and the caller fix, and mark any code that appears in practice but not in the spec as not verified.
7. Add related calls (what to call before and after) and side effects such as idempotency, rate limits, permissions and events. Take them from the spec, never from assumption.

## Output
Write `api-reference/endpoint-pages-<date>.md` with one section per endpoint in the structure: Purpose, When to use, Request, Parameters, Example, Response, Errors, Related. End with a list of spec gaps that blocked complete documentation.

## Done when
- [ ] Every endpoint in scope has purpose, when-to-use, parameter table, request example, response and errors.
- [ ] Examples use only fields that exist in the spec or are labelled constructed.
- [ ] Each page names at least one related endpoint, or states there is none.
- [ ] Spec gaps and unverifiable statements are listed.

## Do not
- Do not invent fields, headers or status codes.
- Do not restate the spec without explaining intent.
- Do not include real credentials in examples.
