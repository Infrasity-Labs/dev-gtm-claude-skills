# Example run: Sample Writer

A recorded run of `/docs-sample-writer` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The Create plan and Approve plan reference pages have no examples. Write minimal runnable samples. Our examples repo is stale.

## The result

# Sample writer: Lattice Cloud API (code-samples/sample-writer-2026-12-29.md)

Based on sample data (FICTIONAL). Language chosen: Go, because the product brief says Lattice is written in Go (assumption, stated). Both samples were **stand-in runs**: executed against a local stand-in server that returns invented bodies (it invents the `id` field and a `status` field; neither is in the spec) and enforces the status codes in the spec. Nothing here is real API behaviour.

Placeholders follow one style: environment variables named `LATTICE_*` (never hard-coded secrets).

---

## Sample 1: Create a plan
### Purpose
Supports the line "Submit your migration SQL to create a plan" on the Create plan page (`POST /v1/projects/{project_id}/plans`). One task: create a plan and handle the duplicate case.
### Prerequisites
- Go 1.23 or later (tested with go1.27.1; no other libraries).
- Environment variables: `LATTICE_API_URL` (API host, not in the spec: placeholder), `LATTICE_PROJECT_ID`, `LATTICE_TOKEN` (a token with the scope for creating plans; the scope `plans:write` is inferred, not stated).
### Code
File `create_plan.go` (37 lines):
```go
// Tested with: Go 1.27.1, standard library only, Lattice Cloud API 0.4 (stand-in run), 2026-12-29
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func main() {
	url := os.Getenv("LATTICE_API_URL") + "/v1/projects/" + os.Getenv("LATTICE_PROJECT_ID") + "/plans"
	body, _ := json.Marshal(map[string]string{"migration_sql": "ALTER TABLE orders ADD COLUMN note text;"})
	req, _ := http.NewRequest("POST", url, bytes.NewReader(body))
	req.Header.Set("Authorization", "Bearer "+os.Getenv("LATTICE_TOKEN"))
	req.Header.Set("Content-Type", "application/json")
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		fmt.Println("request failed:", err)
		os.Exit(1)
	}
	defer res.Body.Close()
	switch res.StatusCode {
	case 201:
		var plan map[string]any
		json.NewDecoder(res.Body).Decode(&plan)
		fmt.Println("plan created:", plan["id"]) // "id" is not in the spec
	case 409:
		fmt.Println("a plan for this migration already exists (409)")
	case 422:
		fmt.Println("the SQL could not be parsed (422)")
	default:
		fmt.Println("unexpected status:", res.StatusCode)
		os.Exit(1)
	}
}
```
### Run it
```bash
export LATTICE_API_URL="<API_URL>" LATTICE_PROJECT_ID="<PROJECT_ID>" LATTICE_TOKEN="<YOUR_API_TOKEN>"
go run create_plan.go
```
### Expected output
Stand-in run on 2026-12-29 (first run, then the same command again):
```
plan created: plan_12dacea4
a plan for this migration already exists (409)
```
Against the real API the first line should read `plan created: <the id>` only if the 201 body has an `id` field; that field is not in the spec (not verified). The 409 line follows the spec ("A plan for this migration hash exists").
### What to change
- Replace the SQL string with your migration.
- Add handling for 401 if your token may be wrong.
Next step: approve the plan with Sample 2.
### Tested with
Go 1.27.1 darwin/arm64, Lattice Cloud API 0.4 spec, stand-in server, 2026-12-29.

---

## Sample 2: Approve a plan
### Purpose
Supports the line "Approve a plan" on the Approve plan page (`POST /v1/plans/{plan_id}/approve`). One task: approve and report a permission failure.
### Prerequisites
- Go 1.23 or later (tested with go1.27.1).
- Environment variables: `LATTICE_API_URL`, `LATTICE_PLAN_ID` (from Sample 1), `LATTICE_TOKEN` (the scope `plans:approve` is inferred) and membership in the project policy.
### Code
File `approve_plan.go` (30 lines):
```go
// Tested with: Go 1.27.1, standard library only, Lattice Cloud API 0.4 (stand-in run), 2026-12-29
package main

import (
	"fmt"
	"net/http"
	"os"
)

func main() {
	url := os.Getenv("LATTICE_API_URL") + "/v1/plans/" + os.Getenv("LATTICE_PLAN_ID") + "/approve"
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
	case 403:
		fmt.Println("you are not an approver in the project policy (403)")
		os.Exit(1)
	default:
		fmt.Println("unexpected status:", res.StatusCode)
		os.Exit(1)
	}
}
```
### Run it
```bash
export LATTICE_API_URL="<API_URL>" LATTICE_PLAN_ID="<PLAN_ID>" LATTICE_TOKEN="<YOUR_API_TOKEN>"
go run approve_plan.go
```
### Expected output
Stand-in run on 2026-12-29: with an approver token `plan approved`; with a read-only token `you are not an approver in the project policy (403)` and exit status 1. The 403 meaning follows the spec text "Approver not in project policy"; the stand-in returns it for a missing scope, which the real API may not do.
### What to change
- Use a token that belongs to an approver.
- Do not log the token.
Next step: list audit events to see the approval (endpoint List audit events).
### Tested with
Go 1.27.1 darwin/arm64, Lattice Cloud API 0.4 spec, stand-in server, 2026-12-29.

---

## Not run list
- Neither sample was run against the real Lattice Cloud API (it does not exist).
- The `id` field in Sample 1 and all response bodies are constructed.
- Windows and Linux were not tried; only macOS arm64.
