# Example run: Endpoint Pages

A recorded run of `/docs-endpoint-pages` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Turn api/openapi.yaml into reference pages that explain when to use each endpoint, with working examples. Run the examples against tools/mock_cloud.py on port 8791; tokens are in api/README.md.

## The result

# Lattice Cloud API: endpoint pages (2026-12-30)

> Lattice and all its data are made up (sample project). Source: `api/openapi.yaml` (v0.4, 3 endpoints). The spec has **no response schemas**, so every response body below is **constructed, not captured from a real product**. The bodies were observed from the stand-in `tools/mock_cloud.py` (a made-up server, run locally); its `id`, `status`, `events`, `event`, `plan` and `error` fields are **not in the spec** and are all **unconfirmed**.

Conventions in examples: `$LATTICE_API` is the base URL (spec server `https://api.lattice-demo.example`; for the stand-in, `http://127.0.0.1:<port>`). `$LATTICE_TOKEN` is a bearer API token created in Cloud settings (spec comment). The stand-in's demo tokens are not real credentials and are not repeated here. Auth, per the spec comments: bearer token; scopes `plans:write`, `plans:approve`, `audit:read`. Rate limit (spec comment): 60 requests per minute per token.

## Endpoints by job

| Job | Method and path | Summary |
|---|---|---|
| Submit a migration for review | `POST /v1/projects/{project_id}/plans` | Create plan |
| Let a reviewer sign off | `POST /v1/plans/{plan_id}/approve` | Approve plan |
| See what happened | `GET /v1/audit-events` | List audit events |

Typical flow: create plan, approve plan, then check the audit events.

---

## Create plan: `POST /v1/projects/{project_id}/plans`

### Purpose
Use this to submit a migration's SQL to Lattice Cloud as a plan that approvers can review.

### When to use
- Use when a migration is ready for review and you want a plan record in a project (for example from CI).
- Do not use to sign off a plan: call `POST /v1/plans/{plan_id}/approve`.
- Do not use to read history: call `GET /v1/audit-events`.

### Request
`POST $LATTICE_API/v1/projects/{project_id}/plans`, header `Authorization: Bearer <token>`, JSON body. Token needs scope `plans:write`.

### Parameters
| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| `project_id` | path | string | yes | not stated in spec | none | Selects the project the plan is created in. |
| `migration_sql` | body | string | not marked required in spec | SQL must be parseable (else 422) | none | The migration the plan is for. A plan for the same migration hash already existing returns 409. |
| `target` | body | string | not marked required in spec | allowed values not in spec | none | Intended target of the plan. Effect not described in spec (unconfirmed). |

The spec does not mark any body field required. The minimal example sends `migration_sql` only, since a plan with no SQL is not meaningful; whether an empty body is rejected is **not verified**.

### Example
Minimal:
```bash
curl -s -X POST "$LATTICE_API/v1/projects/proj_demo/plans" \
  -H "Authorization: Bearer $LATTICE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"migration_sql":"ALTER TABLE a ADD COLUMN x int;"}'
```
Realistic (`proj_demo` is a placeholder id):
```bash
curl -s -X POST "$LATTICE_API/v1/projects/proj_demo/plans" \
  -H "Authorization: Bearer $LATTICE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"migration_sql":"ALTER TABLE orders ADD COLUMN note text;","target":"postgres"}'
```
Both ran against the stand-in and returned HTTP 201. The value `postgres` for `target` is my choice; the spec lists no values.

### Response
Spec: `201 Created`; **response schema not in spec**. Constructed, not captured (shape seen from the stand-in):
```json
{"id": "plan_12dacea4", "status": "pending"}
```
| Field | Meaning | Status |
|---|---|---|
| `id` | Plan identifier to pass to approve | unconfirmed |
| `status` | Plan state; `pending` seen | unconfirmed |

### Errors
| Code | Cause (spec) | Caller fix |
|---|---|---|
| 401 | Unauthorized | Send a valid bearer token. |
| 403 | Token lacks `plans:write` | Use a token with that scope. |
| 409 | A plan for this migration hash exists | Do not resubmit; find the existing plan. How to look it up is not in spec. |
| 422 | SQL could not be parsed | Fix the SQL and retry. |

Observed on the stand-in: all four codes above reproduced. Rate-limit status (429) is **not verified**: the spec states the limit but lists no status code.

### Related
- Before: none documented (a project must exist; how to get `project_id` is not in spec).
- After: `POST /v1/plans/{plan_id}/approve`; `GET /v1/audit-events`.
- Side effects: 60 requests per minute per token (spec comment). Duplicate SQL returns 409, which acts as a duplicate guard; no idempotency key is documented. The stand-in records a `plan.created` event, but the spec does not list events (unconfirmed).

---

## Approve plan: `POST /v1/plans/{plan_id}/approve`

### Purpose
Use this to approve a plan so it can proceed.

### When to use
- Use when a person or system in the project's approval policy signs off a plan.
- Do not use to create a plan: call `POST /v1/projects/{project_id}/plans`.
- Do not use to check who approved what: call `GET /v1/audit-events`.

### Request
`POST $LATTICE_API/v1/plans/{plan_id}/approve`, header `Authorization: Bearer <token>`, no body. Token needs scope `plans:approve`. The caller must be an approver in the project policy.

### Parameters
| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| `plan_id` | path | string | yes | not stated | none | Selects the plan to approve. |

No request body is defined in the spec.

### Example
Minimal and realistic are the same (one required field):
```bash
curl -s -X POST "$LATTICE_API/v1/plans/plan_EXAMPLE/approve" \
  -H "Authorization: Bearer $LATTICE_TOKEN"
```
Replace `plan_EXAMPLE` with the `id` returned by create plan. Run against the stand-in with a real created id, it returned HTTP 200.

### Response
Spec: `200 Approved`; **response schema not in spec**. Constructed, not captured:
```json
{"id": "plan_12dacea4", "status": "approved"}
```
| Field | Meaning | Status |
|---|---|---|
| `id` | The plan approved | unconfirmed |
| `status` | New state, `approved` | unconfirmed |

### Errors
| Code | Cause (spec) | Caller fix |
|---|---|---|
| 401 | Unauthorized | Send a valid bearer token. |
| 403 | Approver not in project policy | Ask a project admin to add the approver, or use an approver's token. |

Stand-in observation: the 403 was returned for a token without the `plans:approve` scope. That cause is from the stand-in and the README scope list; the spec's 403 text mentions only project policy. Unknown plan id (404), already-approved plans, and approvals by the plan's author are **not verified** (not in spec; the stand-in approved an id that was never created, so it does not model them).

### Related
- Before: `POST /v1/projects/{project_id}/plans` (to get a `plan_id`).
- After: `GET /v1/audit-events`.
- Side effects: 60 requests per minute per token. Product brief says Cloud approvers get an email and a Slack message; the spec does not link these to this endpoint, so that is not verified here. No idempotency behaviour is documented.

---

## List audit events: `GET /v1/audit-events`

### Purpose
Use this to read the audit log of what happened in Lattice Cloud.

### When to use
- Use to confirm a plan was created or approved, or to feed an audit export or report.
- Do not use to change anything: use create plan or approve plan.
- The brief mentions CSV export in the Cloud product; this endpoint's format is not stated as CSV.

### Request
`GET $LATTICE_API/v1/audit-events`, header `Authorization: Bearer <token>`. Token needs scope `audit:read`.

### Parameters
| Name | Location | Type | Required | Constraints | Default | What it changes |
|---|---|---|---|---|---|---|
| `since` | query | string | no | format not in spec (timestamp assumed, unconfirmed) | none | Limits results to events since that point. Whether it is inclusive and its accepted format are not specified. |

No pagination parameters are in the spec.

### Example
Minimal:
```bash
curl -s "$LATTICE_API/v1/audit-events" -H "Authorization: Bearer $LATTICE_TOKEN"
```
Realistic:
```bash
curl -s "$LATTICE_API/v1/audit-events?since=2026-12-01T00:00:00Z" \
  -H "Authorization: Bearer $LATTICE_TOKEN"
```
Both returned HTTP 200 on the stand-in. The stand-in **ignores `since`** (the filtered call returned the same events as the unfiltered one), so the filter behaviour is not verified.

### Response
Spec: `200 OK`; **response schema not in spec**. Constructed, not captured:
```json
{"events": [{"event": "plan.created", "plan": "plan_93b9f70c"},
            {"event": "plan.approved", "plan": "plan_12dacea4"}]}
```
| Field | Meaning | Status |
|---|---|---|
| `events` | List of audit events; may be empty | unconfirmed |
| `events[].event` | Event name, e.g. `plan.created`, `plan.approved` | unconfirmed |
| `events[].plan` | Plan the event refers to | unconfirmed |

Actor, timestamp and other fields a real audit log would carry are not in the spec and not shown.

### Errors
| Code | Cause (spec) | Caller fix |
|---|---|---|
| 401 | Unauthorized | Send a valid bearer token. |
| 403 | Token lacks `audit:read` | Use a token with that scope. |

Stand-in: 401 reproduced; 403 for this endpoint was not exercised with a token lacking `audit:read` (both demo tokens have it), so it is **not verified**.

### Related
- Before: `POST /v1/projects/{project_id}/plans` and `POST /v1/plans/{plan_id}/approve` produce the events.
- After: none documented.
- Side effects: read-only; 60 requests per minute per token.

---

## Spec gaps that blocked complete documentation
1. No response schemas for any endpoint; all response fields above are unconfirmed.
2. No required body fields marked for create plan; `target` allowed values and effect are undocumented.
3. `project_id` / `plan_id` formats and where `project_id` comes from are not described.
4. 409 on create plan: no way documented to fetch the existing plan.
5. Approve plan: 404 and already-approved behaviour absent; 403 cause wording (policy vs scope) ambiguous.
6. Audit events: `since` format and inclusivity, event types, pagination, and ordering are not documented.
7. Rate limit exists only as a comment; the over-limit status code and headers are not in the spec (429 not verified).
8. Events, idempotency keys and notifications (email/Slack per the brief) are not documented per endpoint.
9. The stand-in's `since` handling and approve-unknown-plan behaviour do not match a plausible real server, so they were not used as evidence.

## What was run
Stand-in server `tools/mock_cloud.py` on local port 8808, curl against all three endpoints, including the codes 200, 201, 401, 403, 409, 422. The server was stopped afterwards. Output is stand-in behaviour only, not real product behaviour.
