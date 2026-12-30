# Example run: Language Ports

A recorded run of `/docs-language-ports` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Port our Go create-plan sample to Python and Node so every reader has an example.

## The result

# Language ports: create plan sample (code-samples/language-ports-2026-12-29.md)

Based on sample data (FICTIONAL). All runs below are **stand-in runs** against a local server that invents the response bodies (the `id` field is not in the spec). Nothing was run against the real API.

## Source summary
Go sample `create_plan.go` (37 lines, standard library). Behaviour, in order:
1. Read `LATTICE_API_URL`, `LATTICE_PROJECT_ID`, `LATTICE_TOKEN` from the environment.
2. POST `/v1/projects/{project_id}/plans` with JSON `{"migration_sql": "ALTER TABLE orders ADD COLUMN note text;"}`, headers `Authorization: Bearer <token>` and `Content-Type: application/json`.
3. On 201 print `plan created: <id>`.
4. On 409 print `a plan for this migration already exists (409)`.
5. On 422 print `the SQL could not be parsed (422)`.
6. On any other status print `unexpected status: <code>` and exit 1.
7. On a network error print `request failed: <reason>` and exit 1.
Source code:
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

## Python
**Install:** none. Python 3.8 or later, standard library only (tested with 3.12.7). No official Lattice SDK was supplied, and the unofficial `requests` library is not used.
**Code** (`create_plan.py`):
```python
# Tested with: Python 3.12.7, standard library only, Lattice Cloud API 0.4 (stand-in run), 2026-12-29
import json
import os
import sys
import urllib.error
import urllib.request

url = f"{os.environ['LATTICE_API_URL']}/v1/projects/{os.environ['LATTICE_PROJECT_ID']}/plans"
body = json.dumps({"migration_sql": "ALTER TABLE orders ADD COLUMN note text;"}).encode()
req = urllib.request.Request(url, data=body, method="POST", headers={
    "Authorization": f"Bearer {os.environ['LATTICE_TOKEN']}",
    "Content-Type": "application/json",
})
try:
    with urllib.request.urlopen(req) as res:  # 2xx only; other statuses raise HTTPError
        plan = json.load(res)
        print("plan created:", plan.get("id"))  # "id" is not in the spec
except urllib.error.HTTPError as err:
    if err.code == 409:
        print("a plan for this migration already exists (409)")
    elif err.code == 422:
        print("the SQL could not be parsed (422)")
    else:
        print("unexpected status:", err.code)
        sys.exit(1)
except urllib.error.URLError as err:
    print("request failed:", err.reason)
    sys.exit(1)
```
**Run:**
```bash
export LATTICE_API_URL="<API_URL>" LATTICE_PROJECT_ID="<PROJECT_ID>" LATTICE_TOKEN="<YOUR_API_TOKEN>"
python3 create_plan.py
```
**Expected output:** `plan created: <id>` the first time and `a plan for this migration already exists (409)` on a repeat. Stand-in run: observed exactly those two lines.
**Gotchas:** `urllib` raises `HTTPError` for every non-2xx status, so statuses are handled in `except`, not in an `if`.

## Node.js
**Install:** none. Node 18 or later has `fetch` built in (tested with 23.6.0; the earliest version with `fetch` enabled was not checked, so treat 18 as to confirm). Save as `.mjs` so top-level `await` works.
**Code** (`create_plan.mjs`):
```javascript
// Tested with: Node.js 23.6.0 (built-in fetch), Lattice Cloud API 0.4 (stand-in run), 2026-12-29
const url = `${process.env.LATTICE_API_URL}/v1/projects/${process.env.LATTICE_PROJECT_ID}/plans`;
let res;
try {
  res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.LATTICE_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ migration_sql: "ALTER TABLE orders ADD COLUMN note text;" }),
  });
} catch (err) {
  console.error("request failed:", err.message);
  process.exit(1);
}
if (res.status === 201) {
  const plan = await res.json();
  console.log("plan created:", plan.id); // "id" is not in the spec
} else if (res.status === 409) {
  console.log("a plan for this migration already exists (409)");
} else if (res.status === 422) {
  console.log("the SQL could not be parsed (422)");
} else {
  console.error("unexpected status:", res.status);
  process.exit(1);
}
```
**Run:**
```bash
export LATTICE_API_URL="<API_URL>" LATTICE_PROJECT_ID="<PROJECT_ID>" LATTICE_TOKEN="<YOUR_API_TOKEN>"
node create_plan.mjs
```
**Expected output:** same two lines as above. Stand-in run: observed exactly those.
**Gotchas:** `fetch` does not throw on 4xx or 5xx, so the status is checked explicitly; it only throws on network errors.

## Go (source, for the tab set)
Install: Go 1.23 or later, standard library. Run: `go run create_plan.go`. Same two expected lines (stand-in run).

## Parity table
Stand-in results observed on 2026-12-29. The SQL string was varied per language during the test only because the stand-in remembers earlier plans; the published code uses the same SQL.
| Step | Source behaviour (Go) | Python | Node.js | Difference |
|---|---|---|---|---|
| 1 Env vars | `os.Getenv` | `os.environ[...]` | `process.env` | Python raises KeyError if a variable is missing; Go and Node send an empty string |
| 2 Request | POST JSON | POST JSON via `urllib.request` | POST JSON via `fetch` | none |
| 3 Headers | Bearer plus Content-Type | same | same | none |
| 4 201 | `plan created: <id>` | observed same | observed same | none |
| 5 409 | message printed | observed same | observed same | none |
| 6 422 | message printed (sent bad SQL: observed) | observed same | observed same | none |
| 7 Other status | `unexpected status: 401`, exit 1 | observed same | observed same | none |
| 8 Network error | `request failed: <reason>`, exit 1 (not run for Go) | observed `request failed: [Errno 61] Connection refused` | observed `request failed: fetch failed` | reason text differs by runtime |

No retries, pagination or types are involved in this sample.

## Run-status table
| Language | Toolchain | Run against | Result |
|---|---|---|---|
| Go | go1.27.1 darwin/arm64 | stand-in | run: 201, 409, 422, 401 (network error branch not run) |
| Python | 3.12.7 | stand-in | run: 201, 409, 422, 401, connection refused |
| Node.js | 23.6.0 | stand-in | run: 201, 409, 422, 401 (network error: observed `fetch failed`) |
| Any | any | real Lattice Cloud API | not run (does not exist) |

## Tabbed snippet markup and naming
Markup used by many docs sites (the docs site in use is unknown; adjust to it):
````
<Tabs>
  <Tab title="Go">  ...go code...  </Tab>
  <Tab title="Python">  ...python code...  </Tab>
  <Tab title="Node.js">  ...node code...  </Tab>
</Tabs>
````
File naming: `samples/<task>/<task>.<ext>` such as `samples/create-plan/create_plan.go`, `create_plan.py`, `create_plan.mjs`. Each file carries a first-line comment with the tested toolchain version and date.
