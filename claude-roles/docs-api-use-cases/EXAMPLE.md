# Example run: API Use Cases

A recorded run of `/docs-api-use-cases` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The endpoints are documented but nobody knows the flow. Write API recipes for our customers.

## The result

# API use cases: Lattice Cloud API 0.4 (api-reference/api-use-cases-2026-12-29.md)

Based on sample data (FICTIONAL). The spec has three endpoints (create plan, approve plan, list audit events) and no response schemas, so every response field used below is **constructed**, not from the spec. Recipe 1 was run in Go against a local stand-in server (output shown); the other recipes were not run as scripts, only the individual requests were sent to the stand-in. The stand-in is not the real API.

## Candidate jobs (ranked)
| # | Job (user's words) | Evidence | Feasible with the spec |
|---|---|---|---|
| 1 | Gate a deploy on an approved plan | assumed (brief: Cloud has approvals; page /docs/cloud/approvals has 180 views) | yes |
| 2 | Prove an approval to an auditor (SOC 2) | ticket 9 "How do I export the audit log for SOC 2?", search "audit log export" 47 searches, 47 zero results | yes |
| 3 | Re-run my pipeline without creating duplicate plans | inferred from the spec: 409 "A plan for this migration hash exists" | partly, see gaps |
| 4 | Tell approvers a plan is waiting | ticket 13 "How do approvers get notified in Lattice Cloud?" | no endpoint in spec |
| 5 | Check a plan's status before deploying | assumed | no read endpoint in spec |
| 6 | List all pending plans | assumed | no list endpoint in spec |

Jobs 4 to 6 are not recipes: they are spec gaps. Demand for jobs 1 and 3 is assumed, not researched.

## Recipe index
| Recipe | Job | Endpoints | Difficulty | Back-link to add on endpoint pages |
|---|---|---|---|---|
| 1 Submit and approve a plan | Gate a deploy on an approved plan | Create plan, Approve plan | Easy | "Used in: Gate a deploy" on both |
| 2 Audit trail for an approval | Prove an approval to an auditor | Create plan, Approve plan, List audit events | Medium | "Used in: Audit trail" on all three |
| 3 Idempotent re-submit | Re-run without duplicate plans | Create plan, List audit events | Medium (uses constructed fields) | "Used in: Idempotent re-submit" on Create plan and List audit events |

Auth for all: `Authorization: Bearer $LATTICE_TOKEN`. Scopes (from the spec): `plans:write`, `plans:approve`, `audit:read`. Which endpoint needs which scope is inferred, to confirm.

---

## Recipe 1: Submit a migration and approve it
### Goal
A pipeline step submits migration SQL as a plan and approves it, so the next step can deploy.
### Prerequisites
A Cloud project id, a token with `plans:write` and `plans:approve` (inferred), and the token's owner listed in the project policy (else 403).
### Sequence
```
caller            API
  | POST /v1/projects/{project_id}/plans  (migration_sql)
  |------------------------------------->|
  |<-- 201 body (plan id: constructed) --|
  | POST /v1/plans/{plan_id}/approve   (plan id from the 201 body)
  |------------------------------------->|
  |<-- 200 --------------------------------|

```
No polling or webhook is described in the spec. Retries: a retry of the first call returns 409 (same SQL), so do not blindly retry; idempotency is by migration hash only.
### Code (Go, standard library; curl equivalent below)
```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func call(method, url, token string, body any) (int, map[string]any, error) {
	var buf bytes.Buffer
	if body != nil {
		json.NewEncoder(&buf).Encode(body)
	}
	req, _ := http.NewRequest(method, url, &buf)
	req.Header.Set("Authorization", "Bearer "+token)
	req.Header.Set("Content-Type", "application/json")
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		return 0, nil, err
	}
	defer res.Body.Close()
	var out map[string]any
	json.NewDecoder(res.Body).Decode(&out)
	return res.StatusCode, out, nil
}

func main() {
	api, token, project := os.Getenv("LATTICE_API_URL"), os.Getenv("LATTICE_TOKEN"), os.Getenv("LATTICE_PROJECT_ID")
	code, plan, err := call("POST", api+"/v1/projects/"+project+"/plans", token,
		map[string]string{"migration_sql": "ALTER TABLE users ADD COLUMN nickname text;"})
	if err != nil || code != 201 {
		fmt.Println("create plan failed:", code, err) // 409 means an identical plan exists
		os.Exit(1)
	}
	planID, _ := plan["id"].(string) // field name "id" is constructed, not in the spec
	code, _, err = call("POST", api+"/v1/plans/"+planID+"/approve", token, nil)
	if err != nil || code != 200 {
		fmt.Println("approve failed:", code, err) // 403: approver not in project policy
		os.Exit(1)
	}
	fmt.Println("approved", planID)
}
```
Run result (against the stand-in, Go 1.27.1, 2026-12-29): first run printed `approved plan_caa8776d`; a second run printed `create plan failed: 409 <nil>` and exited 1; with a read-only token it printed `create plan failed: 403 <nil>`. The id value is from the stand-in, not the real API.
curl equivalent:
```bash
curl -X POST "$LATTICE_API_URL/v1/projects/$LATTICE_PROJECT_ID/plans" -H "Authorization: Bearer $LATTICE_TOKEN" -H "Content-Type: application/json" -d '{"migration_sql": "<SQL>"}'
curl -X POST "$LATTICE_API_URL/v1/plans/<PLAN_ID>/approve" -H "Authorization: Bearer $LATTICE_TOKEN"
```
### Failures
| Error | Detection | Recovery |
|---|---|---|
| 422 (SQL could not be parsed) | status 422 on step 1 | fix the SQL, resubmit |
| 409 (a plan for this migration hash exists) | status 409 on step 1 | do not approve a guessed id; see Recipe 3 |
| 403 (approver not in project policy) | status 403 on step 2 | add the approver to the project policy; the plan stays created |

### Production notes
Scopes as above (inferred). Rate limit 60 requests per minute per token (sample value). Timeouts and pagination: not in spec. Log the project id, plan id, status codes and timings; never log the token.
### Links
Endpoints: Create plan, Approve plan.

## Recipe 2: Audit trail for an approval
### Goal
After an approval, produce the audit events from that moment for a reviewer.
### Prerequisites
Token with `audit:read` (inferred) plus Recipe 1 scopes.
### Sequence
```
caller: T0 = current time (client clock)
caller -> POST plans -> 201 (plan id)            feeds ->
caller -> POST plans/{plan_id}/approve -> 200   then ->
caller -> GET /v1/audit-events?since=T0 -> 200 (list of events)
```
The `since` format is not in the spec; ISO 8601 was used against the stand-in only.
### Code
```bash
T0=$(date -u +%Y-%m-%dT%H:%M:%SZ)
# run Recipe 1 here
curl -H "Authorization: Bearer $LATTICE_TOKEN" "$LATTICE_API_URL/v1/audit-events?since=$T0"
```
Run result (stand-in): status 200 and a JSON list that included a plan.created and plan.approved entry for the new plan; event field names are the stand-in's, not the real API. The stand-in ignores `since` and returns all events, so filtering by time was not tested.
### Failures
| Error | Detection | Recovery |
|---|---|---|
| 401 | status 401 | check the token and the `Bearer` prefix |
| 403 (token lacks `audit:read`, inferred, not in spec for this endpoint) | status 403 | use a token with the scope |
| empty list | no events returned | check `since`; format and clock rules are not documented (gap) |

### Production notes
Pagination, retention and the maximum range: not in spec. Export formats (CSV, JSON) exist in the product (sample commit #518) but no parameter is in the spec.
### Links
Endpoints: Create plan, Approve plan, List audit events.

## Recipe 3: Idempotent re-submit (uses constructed fields)
### Goal
A pipeline may run twice; do not fail the build when the plan already exists.
### Sequence
```
POST plans -> 201 : use the new plan id
POST plans -> 409 : plan already exists. The spec has no call that returns its id.
fallback (constructed): GET audit-events?since=<recent> -> find the plan.created event for this migration
```
### Code
```bash
code=$(curl -s -o plan.json -w "%{http_code}" -X POST "$LATTICE_API_URL/v1/projects/$LATTICE_PROJECT_ID/plans" -H "Authorization: Bearer $LATTICE_TOKEN" -H "Content-Type: application/json" -d '{"migration_sql": "<SQL>"}')
if [ "$code" = "409" ]; then curl -s -H "Authorization: Bearer $LATTICE_TOKEN" "$LATTICE_API_URL/v1/audit-events?since=<RECENT_TIME>"; fi
```
Constructed: the plan id appears in an audit event. The spec does not say so. The status codes were checked on the stand-in (201 then 409); the event lookup was not run as a script.
### Failures
409 handled above; 422 fix the SQL; 401 token. 
### Production notes
This recipe depends on a field the spec does not define. Treat it as a stopgap until the API offers a plan lookup (see gaps).
### Links
Endpoints: Create plan, List audit events.

## Spec gaps that limit recipes
1. No response schemas (plan id field name is assumed to be `id`).
2. No endpoint to read or list plans, so plan status and existing plans cannot be queried.
3. No documented event shape, `since` format or pagination.
4. No notification endpoint or webhook (ticket 13).
