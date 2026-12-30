# Example run: Error Codes

A recorded run of `/docs-error-codes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What does E1042 mean? Document our error codes and improve the error messages.

## The result

# Error codes: Lattice (api-reference/error-codes-2026-12-29.md)

Based on sample data (FICTIONAL). Sources: `support-tickets.md` (ST), `docs-search-queries.csv` (SQ), `openapi-snippet.yaml` (SPEC). No CLI error table or logs were supplied, so the CLI code E1042 cannot be documented yet; it is in the unknowns list with its evidence. HTTP codes below use the spec's response descriptions as the message text.

## Evidence ranking (which codes to document first)
| Code | Evidence | Source |
|---|---|---|
| E1042 | 1 ticket ("Error E1042 on apply. What does it mean?"), 33 searches for "error E1042", all with zero results | ST ticket 5, SQ |
| 409, 422, 401, 403 | no ticket or search mentions found; ordered by where a caller meets them (create plan, then approve) | SPEC |

## Index
| Code | Class | Retryable | Summary | Anchor |
|---|---|---|---|---|
| E1042 | unknown | unknown | CLI error on apply; meaning not known | [#e1042](#e1042) |
| 401 | caller error | not stated by source | Unauthorized | [#http-401](#http-401) |
| 409 | caller error | not stated by source | A plan for this migration hash exists | [#http-409](#http-409) |
| 422 | caller error | not stated by source | SQL could not be parsed | [#http-422](#http-422) |
| 403 | caller error (permissions) | not stated by source | Approver not in project policy | [#http-403](#http-403) |

## HTTP 401
### Message
`Unauthorized` (SPEC, create plan, response 401). Source: openapi-snippet.yaml, path `/v1/projects/{project_id}/plans`.
### Meaning
The API did not accept the credentials on the request.
### Causes (ordered by likelihood is not known; the spec gives one cause)
1. The bearer token is missing or not accepted (spec: Unauthorized). Which exact conditions (expired, revoked, wrong format) trigger 401: cause to confirm.
### Fix
1. Check the header is `Authorization: Bearer <token>` (the spec's auth line says a bearer API token created in Cloud settings).
2. Create a new token in Cloud settings if the old one may be revoked (to confirm that revoked tokens give 401).
### Example (constructed, not captured)
```
HTTP/1.1 401 Unauthorized
```
Body: not in spec.
### Escalate
If a freshly created token returns 401, contact support with the request time and the endpoint (never the token). The support process is not in the sample files: to confirm.

## HTTP 409
### Message
`A plan for this migration hash exists` (SPEC, create plan).
### Meaning
You submitted SQL for which Cloud already has a plan.
### Causes
1. The same migration SQL was submitted before (spec: the plan is keyed by migration hash).
2. A pipeline was re-run: cause to confirm (inference, not in spec).
### Fix
1. Do not resubmit identical SQL.
2. To use the existing plan you need its id. The spec has no call that returns it: gap, to confirm with maintainers.
### Example (constructed, not captured)
```
HTTP/1.1 409 Conflict
```
### Escalate
If you believe no plan exists, send the project id and the time of the call.

## HTTP 422
### Message
`SQL could not be parsed` (SPEC, create plan).
### Meaning
Cloud could not parse `migration_sql`.
### Causes
1. A syntax error in the SQL (spec).
2. SQL for a dialect Cloud does not parse: cause to confirm.
### Fix
1. Run the SQL against your database client first and fix any error it reports.
2. Resubmit the corrected SQL.
### Example (constructed, not captured)
```
HTTP/1.1 422 Unprocessable Entity
```
### Escalate
If valid SQL for a supported database returns 422, send the project id, the database type and the SQL (remove data and secrets).

## HTTP 403
### Message
`Approver not in project policy` (SPEC, approve plan).
### Meaning
The caller is not an approver for this project.
### Causes
1. The token's user is not listed as an approver in the project policy (spec).
2. The token lacks the `plans:approve` scope: cause to confirm; the spec names the scope but does not state that a missing scope returns 403.
### Fix
1. Ask a project admin to add the approver to the project policy.
2. Check the token has `plans:approve` (scopes from the spec's auth line).
### Example (constructed, not captured)
```
HTTP/1.1 403 Forbidden
```
### Escalate
Send the project id, plan id and the approver's account name.

## E1042
Not documented. See the list below.

## Codes lacking known causes
| Code | Missing | Evidence | Question for maintainers |
|---|---|---|---|
| E1042 | exact message text, cause, fix, class, retry advice | ticket 5, 33 zero-result searches | What is the exact text printed with E1042, what raises it, and is it safe to retry? |

## Message improvement suggestions
1. E1042: print the code and a docs link in the message (`https://<DOCS_HOST>/docs/reference/errors#e1042`, host not given), since 33 searches for it found nothing.
2. 409: include the existing plan id in the response body. (Proposal; the spec has no such field.)
3. 403: name the project and say whether the policy or the scope was the reason.
4. 422: return the position of the parse error. (Proposal.)
5. Keep code strings unchanged: E1042, 401, 403, 409 and 422 were copied exactly.
