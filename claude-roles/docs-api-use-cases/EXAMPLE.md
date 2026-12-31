# Example run: API Use Cases

A recorded run of `/docs-api-use-cases` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The endpoints are documented but nobody knows the flow. Write API recipes for our customers. The spec is api/openapi.yaml, the stand-in server is tools/mock_cloud.py, jobs come from data/support-tickets.csv and product-brief.md. Languages: curl and Go.

## The result

# Lattice Cloud API use cases

> Lattice and all data here are made up (sample product). Examples ran only against the stand-in `tools/mock_cloud.py`, not a real service. The stand-in invents response bodies (`id`, `status`, `events`), so anything using them is marked **constructed**.

Date: 2026-12-30. Sources: `api/openapi.yaml` (v0.4, 3 endpoints, no response schemas), `tools/mock_cloud.py`, `data/support-tickets.csv` (18 tickets), `product-brief.md`. Languages: curl and Go.

## Candidate jobs, ranked

Evidence is thin. Of 18 tickets, 2 touch Cloud at all (#9 audit export for SOC 2, #13 how approvers are notified). None asks for the API directly. So demand is **assumed** from the brief (Cloud = approvals + audit log) unless noted.

| Rank | Job (customer words) | Evidence | Spec support |
|---|---|---|---|
| 1 | Gate a deploy on an approved plan | Assumed (brief: approvals; ticket #13 is about approvers) | create plan, approve |
| 2 | Re-run my CI job without breaking on "plan exists" | Assumed (spec documents 409) | create plan, approve; reading a plan is a gap |
| 3 | Pull audit evidence for SOC 2 | Ticket #9 (1 of 18) asks to export the audit log; the brief mentions CSV export in the dashboard, not in this spec | approve, audit events |
| 4 | Split duties: CI writes, humans approve | Assumed | same 3 endpoints, different tokens (covered in recipe 3) |
| 5 | Alert when something is approved | Assumed | no webhook or event subscription in the spec |
| 6 | Check a plan's status by id | Assumed | **not in spec** |

Top 3 are written below. Jobs 5 and 6 are not possible with this spec.

## Index

| Recipe | Endpoints | Difficulty |
|---|---|---|
| [1. Gate a deploy on an approved plan](#recipe-1) | `POST /v1/projects/{project_id}/plans`, `POST /v1/plans/{plan_id}/approve`, `GET /v1/audit-events` | Easy |
| [2. Retry-safe plan step in CI](#recipe-2) | `POST /v1/projects/{project_id}/plans`, `POST /v1/plans/{plan_id}/approve` | Medium |
| [3. Approve and collect audit evidence](#recipe-3) | `POST /v1/plans/{plan_id}/approve`, `GET /v1/audit-events` | Medium |

## Common setup

- Base URL: `$LATTICE_API` (published: `https://api.lattice-demo.example`; stand-in: `http://127.0.0.1:<port>`).
- Auth: `Authorization: Bearer <token>`, token created in Cloud settings. Scopes: `plans:write` (create plan), `plans:approve` (approve), `audit:read` (audit events).
- Rate limit: 60 requests per minute per token.
- Stand-in tokens: `demo-writer-token` (all scopes), `demo-readonly-token` (`audit:read` only).
- Go examples below share this helper file (`common.go`), saved next to each `main.go`:

```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"time"
)

var api = envOr("LATTICE_API", "http://127.0.0.1:8791")
var client = &http.Client{Timeout: 10 * time.Second}

func envOr(k, d string) string {
	if v := os.Getenv(k); v != "" {
		return v
	}
	return d
}

// call sends one request and returns status and decoded JSON body.
func call(method, path, token string, body any) (int, map[string]any, error) {
	var rd io.Reader
	if body != nil {
		b, _ := json.Marshal(body)
		rd = bytes.NewReader(b)
	}
	req, err := http.NewRequest(method, api+path, rd)
	if err != nil {
		return 0, nil, err
	}
	req.Header.Set("Authorization", "Bearer "+token)
	if body != nil {
		req.Header.Set("Content-Type", "application/json")
	}
	res, err := client.Do(req)
	if err != nil {
		return 0, nil, err
	}
	defer res.Body.Close()
	var out map[string]any
	json.NewDecoder(res.Body).Decode(&out)
	return res.StatusCode, out, nil
}

func die(f string, a ...any) { fmt.Printf(f+"\n", a...); os.Exit(1) }
```

Docs conflict to fix: `docs/cloud/api.md` lists `GET /migrations` and `POST /approvals/{id}`, which are not in the spec. These recipes use only the spec.

---

<a id="recipe-1"></a>
## Recipe 1: Gate a deploy on an approved plan

**Goal.** In CI, create a plan for a migration, approve it, and confirm the approval is recorded before the deploy step runs.

**Prerequisites.** Token with `plans:write`, `plans:approve`, `audit:read`; a project id; the migration SQL. Note: the approver must be in project policy (403 otherwise), so a real gate usually uses two tokens (see recipe 3). This recipe uses one for brevity.

**Sequence.**

```text
CI script                         Lattice Cloud API
   | POST /v1/projects/{p}/plans ---> |   idempotency: same SQL hash => 409, not a duplicate
   | <--- 201 {id} (constructed)       |
   | POST /v1/plans/{id}/approve ---> |   id from step 1 goes into the path
   | <--- 200                            |
   | GET /v1/audit-events?since=T --->  |   poll/retry only on network error or 429-like limits
   | <--- 200 events                     |

   (no webhook exists in the spec; nothing to wait for between steps)
```

Data flow: `id` from the create response (not in the spec, seen only in the stand-in) becomes `plan_id` in the approve path. `since` is a timestamp taken before step 1.

**Code (curl).** Ran against the stand-in; output matched (201, 200, 200).

```bash
export LATTICE_API="${LATTICE_API:-http://127.0.0.1:8791}"
export LATTICE_TOKEN="<your-token>"          # placeholder
PROJECT="<project-id>"                         # placeholder
SINCE="$(date -u +%Y-%m-%dT%H:%M:%SZ)"         # format of since is not in the spec: constructed

PLAN_ID=$(curl -sf -H "Authorization: Bearer $LATTICE_TOKEN" -H 'Content-Type: application/json' \
  -d '{"migration_sql":"CREATE TABLE users (id integer primary key);","target":"staging"}' \
  "$LATTICE_API/v1/projects/$PROJECT/plans" | jq -r .id)       # .id: constructed

curl -sf -X POST -H "Authorization: Bearer $LATTICE_TOKEN" "$LATTICE_API/v1/plans/$PLAN_ID/approve"
curl -sf -H "Authorization: Bearer $LATTICE_TOKEN" "$LATTICE_API/v1/audit-events?since=$SINCE"
```

**Code (Go, `main.go` + `common.go`).** Ran against the stand-in, printed `approved: plan_168f4af7 events: [...]`.

```go
package main

import (
	"fmt"
	"os"
	"time"
)

func main() {
	token := os.Getenv("LATTICE_TOKEN")     // needs plans:write, plans:approve, audit:read
	project := os.Getenv("LATTICE_PROJECT") // your project id
	sql := os.Getenv("MIGRATION_SQL")
	since := time.Now().UTC().Add(-time.Second).Format(time.RFC3339) // format of `since` is not in the spec: constructed

	// 1. Create the plan.
	st, out, err := call("POST", "/v1/projects/"+project+"/plans", token,
		map[string]string{"migration_sql": sql, "target": "staging"})
	if err != nil {
		die("network error: %v", err)
	}
	switch st {
	case 201:
	case 409:
		die("a plan for this migration already exists (409); see recipe 2")
	case 401, 403, 422:
		die("create plan failed: %d", st)
	default:
		die("unexpected status %d", st)
	}
	planID, _ := out["id"].(string) // "id" is not in the spec: constructed from the stand-in
	if planID == "" {
		die("201 without an id in the body; check your real response")
	}

	// 2. Approve it, passing the id from step 1.
	st, _, err = call("POST", "/v1/plans/"+planID+"/approve", token, nil)
	if err != nil || st != 200 {
		die("approve failed: status %d err %v", st, err)
	}

	// 3. Confirm in the audit log.
	st, ev, _ := call("GET", "/v1/audit-events?since="+since, token, nil)
	if st != 200 {
		die("audit read failed: %d", st)
	}
	fmt.Println("approved:", planID, "events:", ev["events"])
}
```

**Failures.**

| Error | Detect | Recover |
|---|---|---|
| 403 on create ("Token lacks plans:write") | status 403 at step 1 (reproduced with `demo-readonly-token`) | Issue a token with `plans:write`; do not retry |
| 409 on create ("A plan for this migration hash exists") | status 409 (reproduced on a second run) | Not an error to retry. Go to recipe 2: reuse the saved id. The spec has no call to read the existing plan (**spec gap**) |
| 422 on create ("SQL could not be parsed") | status 422 (reproduced) | Fix the SQL; retrying the same body will fail again |
| 403 on approve ("Approver not in project policy") | status 403 at step 2 | Use the approver's token or add the user to project policy; do not retry |

401 on any call: token missing, wrong, or expired; replace it.

**Production notes.** Scopes as above. Rate limit 60/min/token; this recipe uses 3 calls. Set a client timeout (the Go helper uses 10s). The spec documents no pagination for audit events, no retry guidance and no timeouts: [not verified]. Log: project id, plan id, HTTP status, request time. Never log the token or full SQL.

**Spec gaps.** No call to read a plan's status by id. Response schemas are absent, so `id` is constructed. The stand-in also returned 200 for approving an id that was never created; the spec lists no 404, so do not rely on approve to validate ids.

**Links.** `POST /v1/projects/{project_id}/plans`, `POST /v1/plans/{plan_id}/approve`, `GET /v1/audit-events`; [Approvals](/docs/cloud/approvals); [Audit log](/docs/cloud/audit-log).

---

<a id="recipe-2"></a>
## Recipe 2: Retry-safe plan step in CI

**Goal.** Let a CI job be re-run (flaky runner, manual retry) without failing on "plan already exists".

**Prerequisites.** Token with `plans:write` and `plans:approve`; a place to keep one small file between runs (CI cache or artifact).

**Sequence.**

```text
CI run 1: POST plans --> 201 {id} --> save id to plan-id.txt --> POST approve --> 200
CI run 2 (retry): read plan-id.txt --> POST approve --> 200   (no second create)
Lost state: POST plans --> 409 (same SQL hash)  --> stop; the spec cannot read the plan back
```

Idempotency: the API itself is idempotent on the migration hash (409 instead of a duplicate). Saving the id is what makes the rerun usable. Approving twice returned 200 both times on the stand-in; the spec does not say if a repeat approve is safe in the real API: [not verified].

**Why not look the id up in the audit log?** I tried it: on a 409, listing audit events and taking the latest `plan.created` returned a **different** plan's id, because the stand-in's events carry no migration hash. Do not do this.

**Code (Go).** Ran three times on the stand-in: first run approved, second run reused the id, third (state file deleted) stopped with the 409 message. Uses `common.go` from above.

```go
package main

import (
	"fmt"
	"os"
	"strings"
)

// Retry-safe CI step: remember the plan id from the first 201, reuse it on reruns.
func main() {
	token := os.Getenv("LATTICE_TOKEN") // plans:write and plans:approve
	project := os.Getenv("LATTICE_PROJECT")
	sql := os.Getenv("MIGRATION_SQL")
	stateFile := envOr("PLAN_STATE", "plan-id.txt") // persist between CI retries (cache or artifact)

	var planID string
	if b, err := os.ReadFile(stateFile); err == nil {
		planID = strings.TrimSpace(string(b))
		fmt.Println("reusing saved plan id:", planID)
	} else {
		st, out, err := call("POST", "/v1/projects/"+project+"/plans", token,
			map[string]string{"migration_sql": sql, "target": "staging"})
		if err != nil {
			die("network error: %v", err)
		}
		switch st {
		case 201:
			planID, _ = out["id"].(string) // "id": constructed from the stand-in
			os.WriteFile(stateFile, []byte(planID), 0o600)
		case 409:
			die("409: a plan for this SQL exists but no saved id. The spec has no call to read it; find it in the dashboard")
		default:
			die("create plan failed: %d", st)
		}
	}
	st, _, err := call("POST", "/v1/plans/"+planID+"/approve", token, nil)
	if err != nil || st != 200 {
		die("approve failed: status %d err %v", st, err)
	}
	fmt.Println("approved:", planID)
}
```

**Failures.**

| Error | Detect | Recover |
|---|---|---|
| 409 with no saved id | status 409 | Stop and find the plan in the dashboard; this is a **spec gap** (no read-plan call) |
| 403 on approve | status 403 | Approver is not in project policy; use an allowed token. Do not loop |
| Network error or timeout on create | `err != nil` | Safe to retry create once or twice with backoff: a duplicate gives 409, not a second plan. If the retry gets 409 and you have no id, see row 1 |

**Production notes.** Scopes: `plans:write`, `plans:approve`. Back off on retries to stay under 60 requests/min/token. Log plan id with the run id so a lost state file can be matched by hand. Write the state file with mode 0600 only if you treat ids as sensitive (assumed).

**Links.** `POST /v1/projects/{project_id}/plans`, `POST /v1/plans/{plan_id}/approve`; recipe 1.

---

<a id="recipe-3"></a>
## Recipe 3: Approve and collect audit evidence

**Goal.** An approver bot approves a plan with one token, then an auditor token pulls the audit events since a given time into a file for SOC 2 evidence (ticket #9 asks for an audit export; the dashboard CSV export is separate and not in this spec).

**Prerequisites.** Approver token with `plans:approve`; separate read-only token with `audit:read`; a plan id from recipe 1 or 2; a `since` value.

**Sequence.**

```text
Approver bot                       Lattice Cloud API
   | POST /v1/plans/{plan_id}/approve (approver token) --> 200

Auditor job
   | GET /v1/audit-events?since=T (audit token) ---------> 200 events (constructed shape)
   | write events to audit-evidence.jsonl

   (poll: rerun the GET on a schedule; the spec has no webhook or paging)
```

Data flow: `plan_id` from recipe 1 or 2 feeds the approve path; `since` from your last successful run feeds the audit call.

**Code (curl).**

```bash
curl -sf -X POST -H "Authorization: Bearer $APPROVER_TOKEN" "$LATTICE_API/v1/plans/$PLAN_ID/approve"
curl -sf -H "Authorization: Bearer $AUDIT_TOKEN" "$LATTICE_API/v1/audit-events?since=$SINCE" > audit-evidence.json
```

**Code (Go).** Ran against the stand-in with approver `demo-writer-token` and auditor `demo-readonly-token`: wrote 6 events. Uses `common.go`.

```go
package main

import (
	"encoding/json"
	"fmt"
	"os"
)

func main() {
	approver := os.Getenv("LATTICE_APPROVER_TOKEN") // plans:approve
	auditor := os.Getenv("LATTICE_AUDIT_TOKEN")     // audit:read
	planID := os.Getenv("PLAN_ID")
	since := os.Getenv("SINCE") // value format not in the spec: constructed

	st, _, err := call("POST", "/v1/plans/"+planID+"/approve", approver, nil)
	if err != nil || st != 200 {
		die("approve failed: status %d err %v", st, err)
	}
	st, ev, _ := call("GET", "/v1/audit-events?since="+since, auditor, nil)
	if st != 200 {
		die("audit read failed: %d", st)
	}
	f, _ := os.Create("audit-evidence.jsonl")
	defer f.Close()
	list, _ := ev["events"].([]any)
	enc := json.NewEncoder(f)
	for _, e := range list {
		enc.Encode(e)
	}
	fmt.Println("wrote", len(list), "events")
}
```

**Failures.**

| Error | Detect | Recover |
|---|---|---|
| 403 on approve | status 403 (reproduced with `demo-readonly-token`) | Token lacks `plans:approve` or approver is not in project policy |
| 403 on audit read ("Token lacks audit:read") | status 403 | Issue a token with `audit:read` |
| 401 on either call | status 401 | Replace the token |

**Production notes.** Run the audit pull on a schedule, keep the last successful `since`. Stand-in ignored `since` and returned all events, so **dedupe by event** on your side; the real behavior is [not verified]. The spec shows no pagination or event ids. Rate limit 60/min/token. Log counts of events written, not event contents. A file this size is evidence only if you also keep the token scopes used.

**Links.** `POST /v1/plans/{plan_id}/approve`, `GET /v1/audit-events`; [Audit log](/docs/cloud/audit-log).

---

## Back-links to add on each endpoint page

- `POST /v1/projects/{project_id}/plans`: "Used in recipe 1 (gate a deploy) and recipe 2 (retry-safe CI)."
- `POST /v1/plans/{plan_id}/approve`: "Used in recipes 1, 2 and 3."
- `GET /v1/audit-events`: "Used in recipe 1 (confirm approval) and recipe 3 (audit evidence)."
- `docs/cloud/api.md`: replace the endpoints not in the spec (`GET /migrations`, `POST /approvals/{id}`) or confirm they exist.

## Limits and not verified

- All runs were on the stand-in on a local port, not a real API. Real response bodies, rate-limit headers (429), `since` format, event shape and repeat-approve behavior are not verified.
- Spec gaps: no read-plan call, no webhook, no pagination, no response schemas, no 404 on approve.
- Customer demand for these jobs is assumed except ticket #9.
