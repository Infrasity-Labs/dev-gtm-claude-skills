# Example run: Endpoint Pages

A recorded run of `/docs-endpoint-pages` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Turn this OpenAPI excerpt into reference pages that explain when to use each endpoint, with working examples.

## The result

# Endpoint pages: Lattice Cloud API 0.4 (api-reference/endpoint-pages-2026-12-29.md)

Based on sample data (FICTIONAL). Source: `openapi-snippet.yaml`. All example response bodies are **constructed from schema, not captured**: the spec has no response schemas. The request shapes were sent to a local stand-in server only to check the shape of the calls and the status codes it was built to return (201, 409, 401, 403, 422, 200); that stand-in is not the real API.

Jobs, not URL prefixes: **Get a migration plan approved** (create plan, approve plan) and **Review what happened** (audit events).

Auth for all endpoints (from the spec's auth line): `Authorization: Bearer <token>`; token created in Cloud settings; scopes `plans:write`, `plans:approve`, `audit:read`. Rate limit 60 requests per minute per token (sample value). Which scope each endpoint needs is not stated in the spec; the pairing below is **inferred, to confirm**.

---

## Create plan
`POST /v1/projects/{project_id}/plans`

### Purpose
Use this to submit migration SQL to a Cloud project and get a plan that can be reviewed and approved.

### When to use
- Use it when you have a migration and want Cloud to record a plan for it.
- Do not use it to approve: call **Approve plan** with the plan id.
- Do not use it to look up past activity: call **List audit events**.

### Request
Minimal (only the fields the spec lists; which are required is not stated, so `migration_sql` is assumed):
```bash
curl -X POST "https://<API_HOST>/v1/projects/<PROJECT_ID>/plans" \
  -H "Authorization: Bearer $LATTICE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"migration_sql": "ALTER TABLE users ADD COLUMN age int;"}'
```
Realistic (adds `target`):
```bash
curl -X POST "https://<API_HOST>/v1/projects/<PROJECT_ID>/plans" \
  -H "Authorization: Bearer $LATTICE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"migration_sql": "ALTER TABLE users ADD COLUMN age int;", "target": "<TARGET_NAME>"}'
```
`<API_HOST>` is not in the spec (not verified). `$LATTICE_TOKEN` is a placeholder environment variable.

### Parameters
| Name | In | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| project_id | path | string | yes (path) | none stated | none | The Cloud project the plan belongs to |
| migration_sql | body | string | not stated | none stated | none | The SQL that Cloud parses and plans; a parse failure returns 422 |
| target | body | string | not stated | none stated | none | What the plan is for; allowed values and effect not stated in spec |

### Example
Request above. Verified only against the stand-in: status 201 for a new SQL, 409 when the same SQL is sent again, 422 for unparseable SQL, 401 without a token, 403 with a token lacking the scope.

### Response
Success is `201 Created`. Response schema not in spec. Constructed, not captured:
```json
{"id": "<PLAN_ID>", "status": "<STATUS>"}
```
| Field | Meaning | Status |
|---|---|---|
| id | the plan id used by Approve plan | unconfirmed; the spec never names the field |
| status | state of the plan | unconfirmed |

### Errors
| Code | Cause (from spec) | Caller fix |
|---|---|---|
| 401 | Unauthorized | Send a valid bearer token |
| 409 | A plan for this migration hash exists | Do not resubmit identical SQL; the spec does not say how to fetch the existing plan (gap) |
| 422 | SQL could not be parsed | Fix the SQL and retry |
| 403 | not in spec for this endpoint | not verified (the stand-in returns it for a missing scope) |
| 429 | not in spec | not verified; a rate limit of 60 per minute per token is stated, the status code is not |

### Related
Next: **Approve plan**. Side effects: a 409 on identical SQL implies plans are keyed by a migration hash (from the 409 description). Idempotency, events and permissions beyond that: not stated.

---

## Approve plan
`POST /v1/plans/{plan_id}/approve`

### Purpose
Use this to approve a plan so it can proceed.

### When to use
- Use it after **Create plan**, when a person or a service in the project policy accepts the plan.
- Do not use it to create or change a plan.

### Request
Minimal and realistic are the same: no request body is described.
```bash
curl -X POST "https://<API_HOST>/v1/plans/<PLAN_ID>/approve" \
  -H "Authorization: Bearer $LATTICE_TOKEN"
```

### Parameters
| Name | In | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| plan_id | path | string (type not stated in spec; shown as no schema) | yes (path) | none stated | none | Which plan is approved |

### Example
Verified only against the stand-in: 200 with an approver token, 403 with a read-only token.

### Response
`200 Approved`. Schema not in spec. Constructed, not captured: `{"id": "<PLAN_ID>", "status": "<STATUS>"}`. Fields unconfirmed.

### Errors
| Code | Cause (from spec) | Caller fix |
|---|---|---|
| 403 | Approver not in project policy | Ask a project admin to add the approver to the project policy |
| 401 | not in spec for this endpoint | not verified |
| 404 | not in spec | not verified |

### Related
Before: **Create plan**. After: **List audit events** to confirm the approval was recorded (that an approval event exists is not stated in the spec). Notification of approvers: not in spec.

---

## List audit events
`GET /v1/audit-events`

### Purpose
Use this to list audit events for your account.

### When to use
- Use it to review who did what, for example for a compliance export.
- Do not use it to read the state of a plan; the spec has no read endpoint for plans.

### Request
Minimal:
```bash
curl "https://<API_HOST>/v1/audit-events" -H "Authorization: Bearer $LATTICE_TOKEN"
```
Realistic:
```bash
curl "https://<API_HOST>/v1/audit-events?since=<SINCE>" -H "Authorization: Bearer $LATTICE_TOKEN"
```
`<SINCE>` format is not stated in the spec (type is string); an ISO 8601 date-time was used against the stand-in only.

### Parameters
| Name | In | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| since | query | string | no | format not stated | not stated | Limits events to those after this time (meaning implied by the name; behaviour not stated) |

### Response
`200 OK`. Schema not in spec; pagination not stated. Constructed, not captured: `{"events": [{"event": "<TYPE>"}]}`. Fields unconfirmed.

### Errors
200 is the only response listed. 401 and 403 are not in the spec for this endpoint (not verified).

### Related
Before: **Create plan** or **Approve plan** produce the activity. Export formats CSV and JSON exist in the product (sample commit #518) but no endpoint parameter for them is in the spec.

---

## Spec gaps that blocked complete documentation
1. No response schemas for any endpoint.
2. No `required` list for request bodies.
3. No endpoint to read a plan or find an existing plan after a 409.
4. No scope-to-endpoint mapping, no 401 or 403 on endpoints other than those listed, no 429.
5. `since` format, pagination and event fields unknown.
6. API host and token header details beyond "Bearer" not given.
