# Language ports: docs-gap report sample

Run on the public Infrasity Content Hub docs (https://app.infrasity.com/docs), 2026-12-31. Product claims below are limited to what the docs state. Files live in `code-samples/docs-gap-report/`.

## Scan result: what is there to port

I searched all 75 docs pages for fenced code blocks. There are exactly two:

| # | Page | Block | Portable? |
| - | ---- | ----- | --------- |
| 1 | docs/guides/when-the-docs-dont-have-the-answer.md | `curl -X POST .../docs/api/docs-gap` (bash) | Yes. Plain HTTP, no SDK. Ported below. |
| 2 | docs/dev-intelligence/install-keys.md | `middleware.ts` using `@infrasity/agent-tracker/next` (TypeScript) | No. See below. |

Not portable, and why:
- Block 2 uses the npm package `@infrasity/agent-tracker` and Next.js middleware. The docs mention only a Node package (Next.js, Express, and `track()`); they describe no Python, Go or other tracker package, and the product brief says the docs describe no SDK. A port would invent a package. The docs' own non-Node route is the No-code Cloudflare Worker, which needs no code. Porting it is blocked until the product team publishes tracker packages or a documented HTTP tracking endpoint for other languages.
- docs/mcp-integrations/ has no code blocks (connection is described in prose for Claude Desktop), so nothing there to port.

So the only reference sample is the gap report. The docs give no language ranking, so the targets are my choice: Python, Node.js and Go, as common server languages. Confirm against your real user share (needs an export of analytics or docs search data, not provided).

## Source summary: what the sample does

From the curl command and the page's tables:
1. Send one HTTP POST to `https://app.infrasity.com/docs/api/docs-gap`.
2. Header `content-type: application/json`.
3. JSON body with `question` (required, 8 to 500 chars), `searched` (optional, max 10 entries of 300 chars), `agent` (optional, max 80). Optional fields not in the sample: `source_page`, `notes`.
4. Interpret the status: `202` means accepted (`status` is `created`, `duplicate` or `notified`) so say the gap was reported; `400`, `413`, `429`, `502`, `503` mean the report was not sent.

The docs show no response body beyond the `status` field, and no expected terminal output for the sample. The "expected output" lines below are therefore my own convention, not from the docs. All three ports print the same text.

Choices common to the ports (differences from curl, listed in the parity table): a 10 second timeout, a non-zero exit code on failure, and an override env var `DOCS_GAP_URL` (default is the real URL) so the code can be tested without hitting production. The override is mine, not from the docs.

## Python

- Version tested: Python 3.12.7. Library: standard library `urllib.request` (no install). `requests` is the popular third-party choice, but it is not official or required, so I did not use it.
- Install: none.
- Gotcha: `urllib` raises `HTTPError` for 4xx and 5xx, so the code catches it to read the status. Behind a proxy, `urllib` honours `HTTPS_PROXY`.

`python/docs_gap_report.py`
```python
import json
import os
import sys
import urllib.error
import urllib.request

URL = os.environ.get("DOCS_GAP_URL", "https://app.infrasity.com/docs/api/docs-gap")

payload = {
    "question": "Can I schedule a GEO run for a single prompt?",
    "searched": ["https://app.infrasity.com/docs/geo-dashboard/clusters"],
    "agent": "Claude Desktop",
}

request = urllib.request.Request(
    URL,
    data=json.dumps(payload).encode("utf-8"),
    headers={"content-type": "application/json"},
    method="POST",
)

try:
    with urllib.request.urlopen(request, timeout=10) as response:
        status_code = response.status
        body = response.read().decode("utf-8")
except urllib.error.HTTPError as err:
    status_code = err.code
    body = err.read().decode("utf-8", errors="replace")
except (urllib.error.URLError, TimeoutError) as err:
    print(f"The docs do not cover it. The report was not sent ({err}).")
    sys.exit(1)

if status_code == 202:
    print(f"Reported: status={json.loads(body).get('status')}")
else:
    print(f"The docs do not cover it. The report was not sent (HTTP {status_code}).")
    sys.exit(1)
```

Run: `python3 docs_gap_report.py`
Expected output on 202: `Reported: status=created` (the status word is whatever the service returns).

## Node.js

- Version tested: Node v23.6.0. Library: built-in global `fetch` (Node 18 or later; `AbortSignal.timeout` needs 17.3 or later). Not tested on 18 or 20.
- Install: none. Save as `.mjs` (or set `"type": "module"`) so top-level `await` works.
- Gotcha: `fetch` does not throw on 4xx or 5xx, only on network errors, so the code checks `response.status`. `fetch` ignores `HTTPS_PROXY` by default in Node.

`node/docs-gap-report.mjs`
```js
const url = process.env.DOCS_GAP_URL ?? "https://app.infrasity.com/docs/api/docs-gap";

const payload = {
  question: "Can I schedule a GEO run for a single prompt?",
  searched: ["https://app.infrasity.com/docs/geo-dashboard/clusters"],
  agent: "Claude Desktop",
};

try {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });

  if (response.status === 202) {
    const { status } = await response.json();
    console.log(`Reported: status=${status}`);
  } else {
    console.error(`The docs do not cover it. The report was not sent (HTTP ${response.status}).`);
    process.exitCode = 1;
  }
} catch (err) {
  console.error(`The docs do not cover it. The report was not sent (${err.message}).`);
  process.exitCode = 1;
}
```

Run: `node docs-gap-report.mjs`
Expected output on 202: `Reported: status=created`

## Go

- Version tested: go1.27.1 darwin/arm64 (as printed by `go version` on this machine). `go.mod` declares `go 1.21`; I only ran it on the one toolchain. Library: standard library `net/http`.
- Install: none. `go.mod` is `module docsgapreport` / `go 1.21`.
- Gotcha: `http.Client` has no timeout by default, so one is set. Always close `resp.Body`. `net/http` honours `HTTPS_PROXY` through the default transport.

`go/main.go`
```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"time"
)

type gapReport struct {
	Question string   `json:"question"`
	Searched []string `json:"searched"`
	Agent    string   `json:"agent"`
}

func main() {
	if err := run(); err != nil {
		fmt.Fprintln(os.Stderr, "The docs do not cover it. The report was not sent:", err)
		os.Exit(1)
	}
}

func run() error {
	url := os.Getenv("DOCS_GAP_URL")
	if url == "" {
		url = "https://app.infrasity.com/docs/api/docs-gap"
	}

	body, err := json.Marshal(gapReport{
		Question: "Can I schedule a GEO run for a single prompt?",
		Searched: []string{"https://app.infrasity.com/docs/geo-dashboard/clusters"},
		Agent:    "Claude Desktop",
	})
	if err != nil {
		return err
	}

	client := &http.Client{Timeout: 10 * time.Second}
	resp, err := client.Post(url, "application/json", bytes.NewReader(body))
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusAccepted {
		return fmt.Errorf("HTTP %d", resp.StatusCode)
	}

	var result struct {
		Status string `json:"status"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return err
	}
	fmt.Println("Reported: status=" + result.Status)
	return nil
}
```

Run: `cd go && go run .`
Expected output on 202: `Reported: status=created`

## Failure output (all three)

On any non-202 status or network error the port prints `The docs do not cover it. The report was not sent (...)` and exits 1. This wording comes from the docs page's "What the agent should say" column. The Go port prints a colon form instead of parentheses (`... was not sent: HTTP 503`), a cosmetic difference.

## Parity table

Checked by running each port against the stand-in server and reading the request log (`received` lines: same path, same JSON fields, same content-type).

| Step | Source (curl) | Python | Node.js | Go | Differences |
| ---- | ------------- | ------ | ------- | -- | ----------- |
| 1 POST to `/docs/api/docs-gap` | `-X POST` URL | `Request(method="POST")` | `fetch` method POST | `client.Post` | none |
| 2 Header content-type JSON | `-H` | headers dict | headers object | `Post` content type arg | none |
| 3 Body: question, searched, agent | inline JSON string | `json.dumps(dict)` | `JSON.stringify(object)` | `json.Marshal(struct)` | Ports serialise from native types, so no hand quoting. Key order is the same. Python adds spaces after `:` and `,`; the JSON is equivalent. |
| 4 Judge result by status | none (curl prints the body) | 202 vs other | 202 vs other | 202 vs other | Ports add the docs' "reported / not sent" rule. curl does not. |
| 5 Read `status` from 202 body | none | `json.loads` | `response.json()` | `Decode` | Extra in ports, needed for the printed line. |
| 6 Timeout | none (curl waits) | 10 s | 10 s | 10 s | Ports add it. |
| 7 Retries | none | none | none | none | Same. The docs state no retry policy; `429` means too many reports from the address. |
| 8 Pagination | n/a | n/a | n/a | n/a | n/a |
| 9 Client-side limit checks | none | none | none | none | Same. The server enforces limits; the stand-in checks only question length and `searched` count. |
| 10 Exit code | curl: 0 on any HTTP response | 1 on failure | 1 on failure | 1 on failure | Ports differ from curl on purpose. |

Honest caveat on "same output": the source sample has no defined output, so steps 4, 5, 6 and 10 are additions common to all three ports, not a translation of curl.

## Run-status table

| Port | Toolchain | Compiled or ran | Against | Result |
| ---- | --------- | --------------- | ------- | ------ |
| Python | 3.12.7 | Ran | Local stand-in (202) | `Reported: status=created`, exit 0 |
| Python | 3.12.7 | Ran | Stand-in (503), and nothing listening | `... not sent (HTTP 503)` and `(<urlopen error ... Connection refused>)`, exit 1 |
| Node.js | v23.6.0 | Ran | Stand-in (202) | `Reported: status=created`, exit 0 |
| Node.js | v23.6.0 | Ran | Stand-in (503), nothing listening | not sent messages, exit 1 |
| Go | go1.27.1 | Ran (`go run`) | Stand-in (202) | `Reported: status=created`, exit 0 |
| Go | go1.27.1 | Ran | Stand-in (503), nothing listening | not sent messages, exit 1 |
| Original curl | n/a | Not run against production | n/a | Not run. It is a POST, and this audit must not call the real endpoint. |
| All three | n/a | Not run | Real endpoint `https://app.infrasity.com/docs/api/docs-gap` | Not run, same reason. Real status and body format are unverified. |
| Statuses 400, 413, 429, 502 | n/a | Not run | n/a | Only 202, 503 and connection refused were exercised. The code treats every non-202 alike, so the others are untested but follow the same path. |
| Node 18/20, Python below 3.12, Go 1.21 | n/a | Not run | n/a | Only one toolchain per language. |

The stand-in (`code-samples/docs-gap-report/standin/server.py`) is my own local server. It returns the documented status codes and a made-up `{"status": "created"}` body. It is not the Infrasity service, so it proves the ports build the request and read status as documented, not that the real service accepts it. To close the gap, run each port once with a real question: `python3 docs_gap_report.py`, `node docs-gap-report.mjs`, `cd go && go run .` (this creates a real GitHub issue, so a maintainer should choose the text first).

## Tabbed snippets and naming

The Markdown files saved from the docs contain these components: Callout, Steps, Step, Screenshot, RelatedPages (and PathCards, BentoGrid, FeatureGrid, NextStep per docs-site.md). I found no tab or code-group component in any of the 75 pages, and I did not check the site's source. So the correct tabbed markup is not known. Proposal, to be confirmed with the docs engineers: if a tab component exists, use it with one tab per language, in this order: curl, Python, Node.js, Go. If not, use plain headings, as in this file. I will not invent a component name.

Naming convention proposed:
- Folder per sample: `code-samples/<sample-slug>/<language>/`, for example `docs-gap-report/python/`.
- File names follow the language norm: `docs_gap_report.py`, `docs-gap-report.mjs`, `main.go` with `go.mod`.
- One env var `DOCS_GAP_URL` for overrides across languages, and the key variable `INFRASITY_API_KEY` (already used by the docs) for any future authenticated sample.
- Sample front matter: `title`, `source` (the docs page URL), `verified` date, `toolchain` versions.

## Checklist

- [x] Each target language has code, install notes and expected output (expected output is my convention; the docs define none).
- [x] Parity table shows the same steps; differences are listed.
- [x] Run-status separates run (stand-in) from not run (real service).
- [x] Idiomatic error handling: Python exceptions, Node try/catch with `process.exitCode`, Go returned errors.
- [ ] The tracker sample (`middleware.ts`) is not ported; blocked as described above.
- [ ] Tabbed markup unverified.

## What would need porting once examples exist

- The Express and `track()` usage mentioned in install-keys.md, but only as prose today, with no code and no non-Node package.
- Any future MCP client config or HTTP example (docs/mcp-integrations/ has none now).
- Any REST API example, if one is ever published (the docs state there is none).
