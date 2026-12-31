# Example run: Language Ports

A recorded run of `/docs-language-ports` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Port our Go create-plan sample (examples/create_plan.go) to Python and Node so every reader has an example. Run the ports against tools/mock_cloud.py; Python 3 and Node are installed.

## The result

---
title: Language ports - create a plan (Go, Python, Node)
url: https://docs.lattice-demo.example/docs/samples/create-plan
last_updated: 2026-12-30
---

# Language ports: create a plan

> **Sample data.** Lattice, its Cloud API, the tokens and every output below are made up. The "server" is `tools/mock_cloud.py`, a stand-in written for these samples. It copies the status codes and auth rules in `api/openapi.yaml`, but the response bodies (`id`, `status`) are invented by the stand-in and are not in the spec. Nothing here shows real product behaviour beyond what those files state.

Ports of `examples/create_plan.go` to Python and Node.js. New files: `examples/create_plan.py`, `examples/create_plan.mjs`. The Go source was not edited.

## 1. Source summary (what every port must do)

Source: `examples/create_plan.go` (Go, standard library `net/http`). Steps, in order:

1. Read `LATTICE_TOKEN` from the environment (empty string if unset).
2. Build the JSON body `{"migration_sql": "CREATE TABLE users (id integer primary key, email text);", "target": "staging"}`.
3. `POST /v1/projects/demo/plans` with `Authorization: Bearer <token>` and `Content-Type: application/json`.
4. If the request cannot be sent or no response arrives: print `error: <message>` and exit 1.
5. Otherwise branch on the HTTP status (exit code 0 in every branch):
   - `201`: print `plan created: <id>` (id read from the JSON body).
   - `409`: print `a plan for this migration already exists`.
   - anything else (401, 403, 422, ...): print `status <code>`.

Expected output against the stand-in (fresh server, token `demo-writer-token`):

```text
plan created: plan_3d6db7f7
```

Run a second time against the same server process (the stand-in remembers the plan in memory):

```text
a plan for this migration already exists
```

The id `plan_3d6db7f7` is the first 8 hex characters of the SHA-256 of the SQL, so it is the same on every fresh server.

**One deliberate change in the ports.** The Go source hardcodes `http://127.0.0.1:8791`. The ports read the base URL from `LATTICE_API` instead, and fall back to `http://127.0.0.1:8980`. 8980 is the port used for this sample run runs on this page. Use any free port, and set `LATTICE_API` to match. This is the only behaviour that differs from the Go source on purpose. The Go file still hardcodes 8791 (see "Open items").

## 2. Choices per language

| | Go (source) | Python | Node.js |
| --- | --- | --- | --- |
| HTTP | `net/http` (standard library) | The official Lattice Cloud Python SDK, `api/sdk-python/lattice_cloud.py` 0.4.1 (standard library only, wraps `urllib`) | Built-in global `fetch` (no dependency). **There is no official Node SDK in the repo, so this port uses plain HTTP.** |
| Env vars | `os.Getenv` | `os.environ.get("LATTICE_TOKEN", "")` | `process.env.LATTICE_TOKEN ?? ""` |
| Errors | return `err`, check `res.StatusCode` | SDK raises typed exceptions (`PlanExistsError`, `LatticeError` with `.status`); `OSError` for network failures | `fetch` rejects only on network failure; HTTP errors are normal responses, so `switch (res.status)` |
| Style | `main()` with `switch` | `main()` returning an exit code, `try/except/else` | ES module, top-level `await`, `try/catch` around the request only |

No unofficial libraries are used. The Python SDK is the one in `api/sdk-python/` and is treated as the official SDK. I found no evidence in the repo of how it is published (no PyPI name, no `pyproject`), so the install step is to put the file on `PYTHONPATH`.

## 3. Go (reference)

Source file `examples/create_plan.go`, unchanged.

**Install:** Go toolchain only, no modules.

```go
// Creates a plan on the stand-in Cloud server. Run: go run examples/create_plan.go
// Prints "plan created: <id>" or "a plan for this migration already exists".
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]string{"migration_sql": "CREATE TABLE users (id integer primary key, email text);", "target": "staging"})
	req, _ := http.NewRequest("POST", "http://127.0.0.1:8791/v1/projects/demo/plans", bytes.NewReader(body))
	req.Header.Set("Authorization", "Bearer "+os.Getenv("LATTICE_TOKEN"))
	req.Header.Set("Content-Type", "application/json")
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		fmt.Println("error:", err)
		os.Exit(1)
	}
	defer res.Body.Close()
	var out map[string]any
	json.NewDecoder(res.Body).Decode(&out)
	switch res.StatusCode {
	case 201:
		fmt.Println("plan created:", out["id"])
	case 409:
		fmt.Println("a plan for this migration already exists")
	default:
		fmt.Println("status", res.StatusCode)
	}
}
```

**Run** (stand-in server in another terminal: `python3 tools/mock_cloud.py 8791`):

```bash
export LATTICE_TOKEN=demo-writer-token
go run examples/create_plan.go
```

**Expected output:** `plan created: plan_3d6db7f7`

## 4. Python

**Prerequisites:** Python 3 (run on 3.12.7). No packages to install. Copy or point at the SDK file:

```bash
export PYTHONPATH=api/sdk-python   # makes `import lattice_cloud` work
```

**Code** (`examples/create_plan.py`):

```python
"""Create a plan on the stand-in Lattice Cloud server (made-up API, sample data).

Run: PYTHONPATH=api/sdk-python python3 examples/create_plan.py
Prints "plan created: <id>" or "a plan for this migration already exists".
Set LATTICE_TOKEN (for example demo-writer-token) and, optionally, LATTICE_API.
"""
import os
import sys

from lattice_cloud import Client, LatticeError, PlanExistsError

MIGRATION_SQL = "CREATE TABLE users (id integer primary key, email text);"


def main() -> int:
    client = Client(
        os.environ.get("LATTICE_TOKEN", ""),
        base_url=os.environ.get("LATTICE_API", "http://127.0.0.1:8980"),
    )
    try:
        plan = client.create_plan("demo", MIGRATION_SQL, target="staging")
    except PlanExistsError:
        print("a plan for this migration already exists")
    except LatticeError as exc:  # 401, 403, 422 and any other HTTP error
        print("status", exc.status)
    except OSError as exc:  # connection refused, DNS failure, timeout
        print("error:", exc)
        return 1
    else:
        print("plan created:", plan["id"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
```

**Run:**

```bash
export LATTICE_API=http://127.0.0.1:8980
export LATTICE_TOKEN=demo-writer-token
PYTHONPATH=api/sdk-python python3 examples/create_plan.py
```

**Expected output:** `plan created: plan_3d6db7f7` (first run), `a plan for this migration already exists` (second run).

**Gotchas:**
- `create_plan` is the name since SDK 0.4.0. `make_plan` was removed in 0.4.0 (`api/sdk-python/CHANGELOG.md`), so older tutorials that call `make_plan` fail with `AttributeError`.
- The SDK only converts HTTP error statuses into exceptions. Network failures surface as `urllib.error.URLError`, a subclass of `OSError`, which is why the port catches `OSError`. Order matters: `LatticeError` and `OSError` are unrelated classes, so either order works here.
- `Client(timeout=...)` defaults to 10 seconds (honoured for every request since 0.4.1). The Go source has no timeout.
- TLS/proxy: not exercised. The SDK uses `urllib`, which reads the standard `HTTP(S)_PROXY` variables; I did not test this.

## 5. Node.js

**Prerequisites:** Node.js with global `fetch` (run on v23.6.0; I did not test older versions). No `npm install`. The `.mjs` extension makes the file an ES module, so top-level `await` works without a `package.json`.

**Code** (`examples/create_plan.mjs`):

```javascript
// Creates a plan on the stand-in Lattice Cloud server (made-up API, sample data).
// Run: node examples/create_plan.mjs
// Prints "plan created: <id>" or "a plan for this migration already exists".
// Set LATTICE_TOKEN (for example demo-writer-token) and, optionally, LATTICE_API.
const base = process.env.LATTICE_API ?? "http://127.0.0.1:8980";
const token = process.env.LATTICE_TOKEN ?? "";

let res;
try {
  res = await fetch(`${base}/v1/projects/demo/plans`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      migration_sql: "CREATE TABLE users (id integer primary key, email text);",
      target: "staging",
    }),
  });
} catch (err) {
  // fetch rejects only on network failure; HTTP error statuses resolve normally.
  console.log("error:", err.cause?.message ?? err.message);
  process.exit(1);
}

switch (res.status) {
  case 201: {
    const { id } = await res.json();
    console.log("plan created:", id);
    break;
  }
  case 409:
    console.log("a plan for this migration already exists");
    break;
  default:
    console.log("status", res.status);
}
```

**Run:**

```bash
export LATTICE_API=http://127.0.0.1:8980
export LATTICE_TOKEN=demo-writer-token
node examples/create_plan.mjs
```

**Expected output:** `plan created: plan_3d6db7f7` (first run), `a plan for this migration already exists` (second run).

**Gotchas:**
- `fetch` does not throw on 4xx/5xx. Checking `res.ok` or `res.status` is required, which is why the port switches on the status.
- The network error message comes from `err.cause` (`fetch failed` is the outer message), so the port prints the cause.
- With an empty `LATTICE_TOKEN`, the header value is `Bearer ` with a trailing space. [INFERENCE] `fetch` strips leading and trailing whitespace from header values, so the request on the wire may differ from Go's; I did not inspect it. Observed result: the stand-in answers 401 in all three languages.
- Putting `await` in a `.js` file needs `"type": "module"` in `package.json`; `.mjs` avoids that.
- TLS/proxy: not exercised. [INFERENCE] Node's `fetch` does not read `HTTP(S)_PROXY` by default; I did not test proxy setup.

## 6. Parity table

"Checked" means I ran it against the stand-in (details in section 7). Messages after `error:` are the only text that differs.

| Step | Go (source) | Python | Node.js | Same? |
| --- | --- | --- | --- | --- |
| 1. Token from `LATTICE_TOKEN`, empty if unset | `os.Getenv` | `os.environ.get(..., "")` | `process.env ?? ""` | Yes. Checked with empty token: `status 401` in all three. |
| 2. Body: `migration_sql`, `target: staging` | `json.Marshal` of a map | SDK builds the body from args | `JSON.stringify` | Yes. Same plan id `plan_3d6db7f7` in all three, which is a hash of the SQL, so the SQL matches. |
| 3. `POST /v1/projects/demo/plans`, bearer auth, JSON content type | `net/http` | SDK `create_plan("demo", ...)` | `fetch` | Yes. Server accepted all three (201). |
| 4. Base URL | hardcoded `127.0.0.1:8791` | `LATTICE_API`, default `127.0.0.1:8980` | `LATTICE_API`, default `127.0.0.1:8980` | **No, by design** (see section 1). The Go copy used for the checks had the port edited. |
| 5. 201 -> `plan created: <id>` | prints | prints | prints | Yes |
| 6. 409 -> `a plan for this migration already exists` | prints | `PlanExistsError` | `case 409` | Yes (second run on same server) |
| 7. Other status -> `status <code>`, exit 0 | `default` | `LatticeError.status` | `default` | Yes. 403 (read-only token), 401 (wrong token), 422 (unparseable SQL) all print `status <code>`, exit 0. |
| 8. Network failure -> `error: ...`, exit 1 | `err != nil` | `OSError` | `catch` | Yes for behaviour and exit code. Message text differs (below). |
| Retries | none | none | none | Yes |
| Pagination | not applicable | not applicable | not applicable | n/a |
| Timeout | none (`DefaultClient`) | SDK default 10 s | none set | **No.** Python times out after 10 s, Go and Node do not. Not tested. |
| Response parsing | `map[string]any`, error ignored | SDK parses JSON, returns `dict` | `res.json()` | Yes for the 201 path |

Connection-refused messages, as observed:

```text
Go:     error: Post "http://127.0.0.1:8981/v1/projects/demo/plans": dial tcp 127.0.0.1:8981: connect: connection refused
Python: error: <urlopen error [Errno 61] Connection refused>
Node:   error: connect ECONNREFUSED 127.0.0.1:8981
```

(Errno 61 is the macOS value, so Python's text varies by OS.)

## 7. Run-status table

Toolchains: go1.27.1 darwin/arm64, Python 3.12.7, Node v23.6.0, Python SDK 0.4.1. Server: `python3 tools/mock_cloud.py 8980`, restarted fresh for each language, then stopped. Each cell is the observed output; every run had exit code 0, except network failure (exit 1).

| Case | Go (source, port edited) | Python | Node.js |
| --- | --- | --- | --- |
| Run 1, `demo-writer-token`, fresh server | `plan created: plan_3d6db7f7` | same | same |
| Run 2, same server | `a plan for this migration already exists` | same | same |
| `demo-readonly-token` | `status 403` | same | same |
| Wrong token | `status 401` | same | same |
| Empty token | `status 401` | same | same |
| SQL `SYNTAX ERROR users...` (422)* | `status 422` | same | same |
| Server not running (port 8981) | `error: ...` exit 1 | `error: ...` exit 1 | `error: ...` exit 1 |
| Default `LATTICE_API` (unset), server on 8980 | not run (URL hardcoded) | `plan created: plan_3d6db7f7` | `a plan for this migration already exists`** |

\* The 422 case used scratch copies of each file with the SQL string replaced, because the samples hardcode the SQL. The scratch files were deleted.
\** The Python default-URL run had just created the plan on that fresh server, so Node's run on the same server correctly returned 409.

| Port | Status |
| --- | --- |
| Python (`examples/create_plan.py`) | **Run**, all cases above |
| Node.js (`examples/create_plan.mjs`) | **Run**, all cases above |
| Go (`examples/create_plan.go`) | **Run** only as a scratch copy with `8791` replaced by `8980`/`8981` (the original hardcodes a port I was not allowed to use); the file in `examples/` was not run or changed |
| Real Lattice Cloud API | **Not run** (made-up service; none exists) |
| TLS, proxy, Windows, other Python/Node versions | **Not run** |

## 8. Tabbed snippet markup

The docs site uses Docusaurus-style MDX with `Tabs` and `TabItem` (`docs-site.md`, `mdx/quickstart.mdx`). Same markup as the existing quickstart page; `groupId` keeps the reader's language choice across pages. `Callout` is used in `mdx/quickstart.mdx` without an import, so I assume it is a global component there; I did not verify that.

````mdx
---
title: Create a plan
url: https://docs.lattice-demo.example/docs/samples/create-plan
last_updated: 2026-12-30
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Callout type="info">Sample data: Lattice and its Cloud API are made up. Set `LATTICE_API` to your stand-in server URL.</Callout>

<Tabs groupId="language">
  <TabItem value="go" label="Go">

```bash
export LATTICE_TOKEN=demo-writer-token
go run examples/create_plan.go
```

  </TabItem>
  <TabItem value="python" label="Python">

```bash
export LATTICE_API=http://127.0.0.1:8980 LATTICE_TOKEN=demo-writer-token
PYTHONPATH=api/sdk-python python3 examples/create_plan.py
```

  </TabItem>
  <TabItem value="node" label="Node.js">

```bash
export LATTICE_API=http://127.0.0.1:8980 LATTICE_TOKEN=demo-writer-token
node examples/create_plan.mjs
```

  </TabItem>
</Tabs>

Expected output:

```text
plan created: plan_3d6db7f7
```
````

(Each tab in the real page should hold the full source from sections 3 to 5, not only the run command. I show commands here to keep the example short. Whether the site can include a file as a code block, for example through raw-loader, is not stated in `docs-site.md`, so I did not use it.)

### Naming convention for sample files

`examples/<task>.<ext>` with the task in `snake_case`, one file per language, same basename:

| Language | File |
| --- | --- |
| Go | `examples/create_plan.go` |
| Python | `examples/create_plan.py` |
| Node.js (ES module) | `examples/create_plan.mjs` |

Rules: same task name in every language; the first comment lines give the run command and the expected output; token and base URL always come from `LATTICE_TOKEN` and `LATTICE_API`; the tab label is the language name (`Go`, `Python`, `Node.js`) and the `TabItem` value is lower case.

## 9. Open items

- `examples/create_plan.go` hardcodes `http://127.0.0.1:8791`. For parity it should read `LATTICE_API` too. I left it alone because it is an existing sample; the change is a few lines (`os.Getenv` with a default).
- `examples/api-samples.md` also hardcodes `:8791` in its Python and Node snippets. Same fix; not touched.
- The Python SDK has no documented install route (no package name in the repo). Decide whether to publish it, then replace the `PYTHONPATH` step.
- No Node SDK exists. If one ships, rewrite the Node port to use it; the `fetch` version then becomes the "plain HTTP" example.
- Python and Node differ from Go on timeout (see parity table). Decide whether the Go sample should set one too.
- Not checked: whether the live site renders `Tabs` with `groupId`.
