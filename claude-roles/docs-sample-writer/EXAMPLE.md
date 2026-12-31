# Example run: Sample Writer

A recorded run of `/docs-sample-writer` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The Create plan and Approve plan reference pages have no examples. Write minimal runnable samples in Go. The spec is api/openapi.yaml, the stand-in server is tools/mock_cloud.py, and Go is installed.

## The result

---
title: Go samples for Create plan and Approve plan
date: 2026-12-30
skill: docs-sample-writer
tested_with: Go 1.27.1 darwin/arm64; Python 3.12.7 (stand-in server); Lattice Cloud API spec 0.4 (api/openapi.yaml); stand-in tools/mock_cloud.py
---

# Go samples: Create plan and Approve plan

Lattice is a made-up product and everything here (the API, the tokens, the plan ids) is sample data. Every "Run it" below was a **stand-in run** against `tools/mock_cloud.py`, not the real Lattice Cloud API.

**What the stand-in invents.** `api/openapi.yaml` gives no response bodies. The stand-in returns `{"id": "plan_<8 hex chars>", "status": "pending"}` for Create plan and `{"id": ..., "status": "approved"}` for Approve plan. The `id` and `status` fields, and the id format, are not in the spec. It also checks token scopes only. The spec's 403 for Approve plan is "Approver not in project policy", and the stand-in cannot model a project policy.

**Which pages.** The docs repo has no page titled "Create plan" or "Approve plan". The titles come from the `summary` fields in `api/openapi.yaml`. The nearest pages are `docs/cloud/api.md` (Cloud API) and `docs/cloud/approvals.md` (Approvals). I wrote each sample as a block for a reference page with the same name as the endpoint summary. Where those pages should live is your decision.

**Spec facts used** (`api/openapi.yaml`, with the comments at the bottom of that file):

| | Create plan | Approve plan |
| --- | --- | --- |
| Request | `POST /v1/projects/{project_id}/plans` | `POST /v1/plans/{plan_id}/approve` |
| Body | JSON with `migration_sql` and `target` (strings) | none |
| Token scope | `plans:write` | `plans:approve` |
| Responses | 201, 401, 403, 409, 422 | 200, 401, 403 |

Auth is a bearer API token. The rate limit is 60 requests per minute per token.

**Placeholder style.** Every value you must supply is an environment variable: `$LATTICE_API`, `$LATTICE_PROJECT`, `$LATTICE_TOKEN`, `$LATTICE_PLAN_ID`. Nothing is hard-coded. The base URL has no default in code. Pick one yourself (the spec lists `https://api.lattice-demo.example`; a local stand-in is `http://127.0.0.1:<port>`).

---

## Sample 1: Create plan

### Purpose
Create a migration plan from a SQL string, and tell "created" apart from "this migration already has a plan". It supports the request-example block on the Create plan reference page.

The failure that matters is **409**: the spec says a plan for the same migration hash already exists, so re-running a script is not an error in itself. 401, 403 and 422 fall through to a generic message with exit code 1.

### Prerequisites
- Go 1.27.1 (tested). The code uses only the standard library, so no `go.mod` is needed for `go run main.go`.
- A Lattice Cloud API token with the `plans:write` scope.
- A project id.
- Environment variables set:

```bash
export LATTICE_API="http://127.0.0.1:PORT"    # base URL, no trailing slash
export LATTICE_PROJECT="demo"                 # your project id
export LATTICE_TOKEN="<token with plans:write>"
```

### Code
`main.go` (38 lines):

```go
// Create plan: POST /v1/projects/{project_id}/plans
package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"
)

func main() {
	body, _ := json.Marshal(map[string]string{
		"migration_sql": "CREATE TABLE users (id integer primary key, email text);",
		"target":        "staging",
	})
	url := os.Getenv("LATTICE_API") + "/v1/projects/" + os.Getenv("LATTICE_PROJECT") + "/plans"
	req, _ := http.NewRequest("POST", url, strings.NewReader(string(body)))
	req.Header.Set("Authorization", "Bearer "+os.Getenv("LATTICE_TOKEN"))
	req.Header.Set("Content-Type", "application/json")
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		fmt.Println("request failed:", err)
		os.Exit(1)
	}
	defer res.Body.Close()
	switch res.StatusCode {
	case 201: // the response body is not in the spec; "id" comes from the stand-in
		var out struct{ ID string }
		json.NewDecoder(res.Body).Decode(&out)
		fmt.Println("created plan", out.ID)
	case 409: // same migration SQL was already planned
		fmt.Println("a plan for this migration already exists")
	default:
		fmt.Println("failed with HTTP", res.StatusCode)
		os.Exit(1)
	}
}
```

### Run it
```bash
go run main.go
```

### Expected output
Stand-in run, first time on a fresh server (exit code 0):

```text
created plan plan_3d6db7f7
```

Second run with the same SQL (exit code 0):

```text
a plan for this migration already exists
```

The id `plan_3d6db7f7` is the first 8 hex characters of the SHA-256 of the SQL string, an invention of the stand-in. A real service may return a different id format, or a different body. Check the real response before you print `id` on a published page.

Other results seen in the stand-in run (exit code 1 each time):

| Situation | Output |
| --- | --- |
| Unknown token | `failed with HTTP 401` |
| Token with only `audit:read` | `failed with HTTP 403` |
| `migration_sql` set to `SYNTAX ERROR` (the stand-in's trigger for 422) | `failed with HTTP 422` |
| `LATTICE_API` unset | `request failed: Post "/v1/projects/demo/plans": unsupported protocol scheme ""` |

### What to change
- `migration_sql`: your migration SQL. The 409 check works on the SQL content, so changing it gives a new plan.
- `target`: the environment name the plan is for. The spec types it as a string and does not say which values are valid.
- `LATTICE_PROJECT`: your project id.
- To use the plan in the next step, copy the id from the output into `LATTICE_PLAN_ID`.

Next step: approve the plan (Sample 2).

### Tested with
Go 1.27.1 darwin/arm64, API spec 0.4, `tools/mock_cloud.py` stand-in, 2026-12-30. Stand-in run.

---

## Sample 2: Approve plan

### Purpose
Approve a pending plan by id, and give a clear message when the token's user is not allowed to approve. It supports the request-example block on the Approve plan reference page.

The failure that matters is **403**: the spec says "Approver not in project policy", a permissions problem that retrying will not fix. Everything else that is not 200 prints the status code and exits 1.

### Prerequisites
- Go 1.27.1 (tested), standard library only.
- A plan id (from Sample 1, or from the dashboard).
- A token with the `plans:approve` scope, belonging to someone in the project's approval policy.
- Environment variables set:

```bash
export LATTICE_API="http://127.0.0.1:PORT"
export LATTICE_TOKEN="<token with plans:approve>"
export LATTICE_PLAN_ID="<plan id from Create plan>"
```

### Code
`main.go` (30 lines):

```go
// Approve plan: POST /v1/plans/{plan_id}/approve
package main

import (
	"fmt"
	"net/http"
	"os"
)

func main() {
	url := os.Getenv("LATTICE_API") + "/v1/plans/" + os.Getenv("LATTICE_PLAN_ID") + "/approve"
	req, _ := http.NewRequest("POST", url, nil)
	req.Header.Set("Authorization", "Bearer "+os.Getenv("LATTICE_TOKEN"))
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		fmt.Println("request failed:", err)
		os.Exit(1)
	}
	defer res.Body.Close()
	switch res.StatusCode {
	case 200:
		fmt.Println("plan approved")
	case 403: // the token's user is not an approver in the project policy
		fmt.Println("not allowed to approve this plan")
		os.Exit(1)
	default:
		fmt.Println("failed with HTTP", res.StatusCode)
		os.Exit(1)
	}
}
```

### Run it
```bash
go run main.go
```

### Expected output
Stand-in run, with the id from Sample 1 (exit code 0):

```text
plan approved
```

With a token that only has `audit:read`, the stand-in returns 403 and the sample prints (exit code 1):

```text
not allowed to approve this plan
```

The stand-in answers 403 here because the token lacks the `plans:approve` scope. The real 403 in the spec is about the project's approver policy. The sample treats both the same way, but this run did not exercise the policy case.

The stand-in returns 200 for any plan id, even one that was never created, so a typo in `LATTICE_PLAN_ID` shows "plan approved" there. The spec lists no 404 for this endpoint. Do not claim that the real service behaves like this.

### What to change
- `LATTICE_PLAN_ID`: the plan to approve.
- `LATTICE_TOKEN`: the approver's token. Use a different token from the one that created the plan if your project policy bars self-approval. The spec does not say whether it does.

Next step: confirm the result in the audit log (`GET /v1/audit-events`, scope `audit:read`). In the stand-in run it returned the events `plan.created` and `plan.approved` for the plan. That endpoint is outside this task and has no sample here.

### Tested with
Go 1.27.1 darwin/arm64, API spec 0.4, `tools/mock_cloud.py` stand-in, 2026-12-30. Stand-in run.

---

## How the runs were made
- Both files were run from a scratch directory inside the project, one file per directory, with `go run main.go`.
- The stand-in was started with `python3 tools/mock_cloud.py <port>` on a port in 8900 to 8999 and stopped afterwards. The tokens were the stand-in's `demo-writer-token` and `demo-readonly-token`, which are listed in `api/README.md`.
- Both files pass `gofmt -l` with no output. `go vet` was not run successfully (it needs a module), so it is not claimed.
- The chain was run end to end on a fresh server: Sample 1 printed the id, that id went into Sample 2, then a second Sample 1 run printed the 409 message.

## Not run / not verified
- **Real Lattice Cloud API.** Not available. All outputs are stand-in runs.
- **Response bodies.** The spec has none, so the `id` field in Sample 1 is from the stand-in only.
- **Approval policy 403.** The stand-in cannot model "approver not in project policy". Only the scope-based 403 was seen.
- **Unknown plan id.** The stand-in approves it. The real behaviour is not in the spec.
- **Create plan 403 and 401** were seen from the stand-in only. In the real service they are as the spec states: 401 Unauthorized, 403 token lacks `plans:write`.
- **Rate limit (60 requests per minute per token).** Not tested, and the samples do not handle HTTP 429. The spec lists no 429 response.
- **Valid values of `target`.** Not in the spec. The sample uses `staging`, copied from the existing `examples/create_plan.go`.
- **Other Go versions and operating systems.** Only Go 1.27.1 on macOS arm64 was tried. No `go.mod` was created, so older toolchains were not checked.
- **Timeouts.** The samples use Go's default client with no timeout, to stay short. Add `http.Client{Timeout: ...}` for production use.

## Related problems found in the repo (not changed)
- `docs/cloud/api.md` documents `GET /migrations` and `POST /approvals/{id}`. Neither is in `api/openapi.yaml`, which has `POST /v1/projects/{project_id}/plans` and `POST /v1/plans/{plan_id}/approve`. Check which is current before publishing either sample.
- `docs/cloud/api.md` gives the base URL as `https://api.lattice-demo.example/v1`, and the spec's paths already start with `/v1`. The samples use `$LATTICE_API` without `/v1` so the path matches the spec. A reader who copies the docs base URL would get `/v1/v1/...`.
- `examples/create_plan.go` already exists, with the base URL hard-coded to `http://127.0.0.1:8791` (a stand-in port, not a real address) and 34 lines. It reads only the token from the environment, hard-codes the project `demo`, and exits 0 on any status other than 201 and 409. I did not edit it. If you adopt Sample 1, delete or replace it so two versions do not drift.
- `examples/api-samples.md` also hard-codes `127.0.0.1:8791` and has no Create plan or Approve plan example.
