---
skill: docs-sample-writer
run_date: 2026-12-31
run_on: public Infrasity Content Hub docs (https://app.infrasity.com/docs), 75 Markdown pages
tested_with: node v23.6.0, npm 10.9.2, @infrasity/agent-tracker 0.2.0 (npm latest on 2026-12-31), express 4.22.3, macOS arm64
---

# Code samples for Infrasity Content Hub docs

Run on the public docs on 2026-12-31. The product itself was not run: no sign-in, no call to app.infrasity.com/api/*. Claims about the product are limited to what the docs and the published npm package README state.

## Where examples would help most

| Rank | Page | Gap | Sample |
|---|---|---|---|
| 1 | docs/dev-intelligence/install-keys.md | Only Next.js has code. Express is one inline import line, and "anything else" points to a package README with no copy-paste code on the page. No way to check the install worked before real agent traffic arrives. | 1, 2, 3 |
| 2 | docs/mcp-integrations/overview.md and available-tools.md | 100+ tools are listed, but only four example prompts exist, none showing which tool answers or the confirm preview. | 4 |
| 3 | docs/mcp-integrations/connecting-claude-desktop.md | The config block lives in an MCPSetupGuide component that is not in the Markdown version, so agents and Markdown readers see no config. | none (see not run list) |

Findings found while writing (for the page owner):
- install-keys.md tells Express users to import `agentTracker`. The package README calls `agentTracker` a deprecated alias of `withAgentTracking`; the export exists in 0.2.0 (checked). Samples use `withAgentTracking`.
- install-keys.md uses the matcher `/((?!api|_next|admin|favicon.ico).*)`. The README uses `/((?!api|_next/static|_next/image|favicon.ico|admin).*)`. Both are shown below as the page has them; the page and README should agree.
- The README says Next.js and Vercel middleware cannot report status or latency (the app shows "status not tracked"). install-keys.md does not say this.
- The page says to call `track()` for other frameworks "see the package README". Sample 2 gives that code.

---

## Sample 1: Express agent tracker, with a local check

**Purpose.** Supports install-keys.md, Code install method, "Under Other frameworks: for Express". Shows the Express middleware and a way to confirm a beacon is sent.

**Prerequisites.**
- Node 18 or later (tested on 23.6.0). [INFERENCE: minimum version not stated in the package README; global `fetch` is assumed.]
- A Dev Intelligence API key from Install & Keys, in the environment: `export INFRASITY_API_KEY=<YOUR_KEY>` (keys start with `infra_live_`).
- `npm install @infrasity/agent-tracker@0.2.0 express@4`

**Code** (`server.mjs`)
```js
import express from 'express';
import { withAgentTracking } from '@infrasity/agent-tracker/express';

const apiKey = process.env.INFRASITY_API_KEY;
if (!apiKey) throw new Error('Set INFRASITY_API_KEY first'); // the middleware no-ops on an empty key

const app = express();
app.use(withAgentTracking({
  apiKey,
  debug: true, // logs "beacon sent" or the warning; remove in production
}));
app.get('/docs/quickstart', (_req, res) => res.send('# Quickstart'));
app.listen(3000, () => console.log('docs on http://localhost:3000'));
```

**Run it**
```bash
node server.mjs
# in a second terminal, pretend to be a coding agent:
curl -s -A "claude-code/1.0" -H "Accept: */*" http://localhost:3000/docs/quickstart
```

**Expected output** (server terminal)
```
docs on http://localhost:3000
[agent-tracker] beacon sent, status=200
```
Then the visit should show on Install & Keys under "Recent visits" within about a minute, as the page states. Status: **not run against the real service**.

**Stand-in run (what was actually executed).** I ran this file with `INFRASITY_API_KEY=infra_live_PLACEHOLDER` and `endpoint` set to a 10-line local HTTP server on port 4010 that prints what it receives. Output observed:
```
docs on http://localhost:3000
[agent-tracker] beacon sent, status=200
```
and the stand-in printed one `POST /track` with an `x-api-key` header and this JSON body:
```
{"host":"localhost:3000","path":"/docs/quickstart","user_agent":"claude-code/1.0","accept":"*/*","country":null,"referer":null,"ip":null,"tracking_source":"sdk","api_key":"infra_live_PLACEHOLDER","status":200,"latency_ms":294}
```
Label: **stand-in run**. The stand-in always answers `{"status":"ok"}` with 200, so "beacon sent, status=200" says nothing about the real service accepting the key, classifying the agent, or showing it in the dashboard. The `endpoint` option is documented in the README ("Override for self-hosted setups") and is not needed in production. It was removed from the sample above.

**What to change.**
- `<YOUR_KEY>`: your key. Never put it in client-side code or a repo (the page says this too).
- Port, route and mount point: your own.
- Remove `debug: true` once it works.

**Next step.** Open Install & Keys and look for the visit under Recent visits; then Agent Analytics for charts.

**Tested with.** node 23.6.0, @infrasity/agent-tracker 0.2.0, express 4.22.3, 2026-12-31 (stand-in).

---

## Sample 2: Any other framework, `shouldTrack` and `track()`

**Purpose.** Supports install-keys.md, "For anything else, call `track()`". Gives the code the page defers to the README, in a form that runs without a web server.

**Prerequisites.** Node 18+ (global `Request`), `npm install @infrasity/agent-tracker@0.2.0`, `INFRASITY_API_KEY` set.

**Code** (`generic.mjs`)
```js
import { shouldTrack, trackVisit } from '@infrasity/agent-tracker';

// Build the request your framework would hand you.
const request = new Request('https://docs.example.com/docs/quickstart', {
  headers: { 'user-agent': 'claude-code/1.0', accept: '*/*' },
});
const url = new URL(request.url);
const path = url.pathname + url.search;

console.log('page tracked? ', shouldTrack(path, request.method));
console.log('png tracked?  ', shouldTrack('/logo.png', 'GET')); // static assets are skipped

const result = await trackVisit(
  {
    host: url.hostname,
    path,
    userAgent: request.headers.get('user-agent') ?? '',
    accept: request.headers.get('accept') ?? '',
    status: 200, // optional: pass it if you call after the response
  },
  { apiKey: process.env.INFRASITY_API_KEY },
);
console.log(result); // { ok: true, ... }, or { ok: false, error } on failure
```
`trackVisit()` is the awaitable form of `track()`. Use `track(config, req)` when you do not want to wait.

**Run it**
```bash
INFRASITY_API_KEY=<YOUR_KEY> node generic.mjs
```

**Expected output (real service): not run.** Expected shape, from the package typings:
```
page tracked?  true
png tracked?   false
{ ok: true, category: ..., agent: ... }
```
(`category` and `agent` are filled only if the server returns them.)

**Stand-in run.** With `endpoint` pointed at the same local listener, the console printed:
```
shouldTrack page: true
shouldTrack png : false
{ ok: true, category: undefined, agent: undefined }
```
(Labels differed slightly in that run's script.) `category` and `agent` were undefined because the stand-in does not classify; the real server is described in the README as doing so. **stand-in run.**

**What to change.** The `Request` (use your framework's), the `host`, the key. Run it per request, not at startup.

**Next step.** Check Install & Keys for the visit.

**Tested with.** node 23.6.0, @infrasity/agent-tracker 0.2.0, 2026-12-31 (stand-in).

---

## Sample 3: Next.js middleware

**Purpose.** Supports install-keys.md step "Add middleware.ts" and "Add the key to .env.local". Adds what the page omits: the key placeholder format, and that status and latency are not reported.

**Prerequisites.** Next.js 13 or later (README: App Router, 13+; package peer `next >=13`), `npm install @infrasity/agent-tracker@0.2.0`.

**Code** (`middleware.ts`, same as the page)
```ts
import { withAgentTracking } from '@infrasity/agent-tracker/next';

export default withAgentTracking({
  apiKey: process.env.INFRASITY_API_KEY!,
});

export const config = {
  matcher: ['/((?!api|_next|admin|favicon.ico).*)'],
};
```
`.env.local`
```
INFRASITY_API_KEY=<YOUR_KEY>
```

**Run it**
```bash
npm run dev    # the README says to leave the key unset in dev, or use a separate dev key
curl -s -A "claude-code/1.0" -H "Accept: */*" http://localhost:3000/ > /dev/null
```
Per the README the middleware does nothing when the key is empty, so set a key only where you want to test.

**Expected output.** No console output. The visit should appear on Install & Keys within about a minute, with "status not tracked" because Next middleware runs before the response exists (README). **Not run:** no Next.js project was created and the real service was not called.

**What to change.** `<YOUR_KEY>`; the matcher for your own admin paths. For error and latency reporting the README suggests a Vercel Log Drain.

**Next step.** Agent Analytics.

**Tested with.** Not tested. Source: docs/dev-intelligence/install-keys.md and the @infrasity/agent-tracker 0.2.0 README.

---

## Sample 4: Prompts to ask over MCP

**Purpose.** Supports mcp-integrations/overview.md ("What you can do with it") and available-tools.md. Maps prompts to the exact tools in the catalog, and shows the confirm preview.

**Prerequisites.** Content Hub connected in an MCP client (Connect Claude Desktop page). MCP enabled on the server. Distribution and Scope tools are not usable on non-Infrasity accounts.

**Prompts** (tool names are from available-tools.md; which tool the assistant picks is its choice, so the "likely tool" column is expectation, not guarantee):

| Task | Prompt | Likely tool(s) | Changes data? |
|---|---|---|---|
| Orient | "List my sprints in Content Hub, most recent first." | `list_sprints` | No |
| Stale content | "Which topics were last published more than 180 days ago?" | `get_freshness_audit` (`stale_after_days` default 180) | No |
| AI visibility | "Show the GEO overview for the last period and the top cited domains." | `get_geo_overview` | No |
| Weak prompts | "For cluster <CLUSTER_SLUG>, which prompts lost rank?" | `list_geo_clusters`, `get_cluster_prompt_breakdown` | No |
| Page check | "Run a live AEO audit on <YOUR_URL>." | `run_geo_audit` (live, can take 20 to 60 s for domain and docs audits) | No |
| Cached audit | "Show the latest cached audit for <YOUR_URL> without re-running it." | `get_geo_audit` or `validate_geo_audit` | No |
| Create | "Create a sprint called Q3 Launch from Aug 1 to Aug 14." | `create_sprint` | **Yes, no server confirm** |
| Update | "Rename sprint <SPRINT_NAME> to <NEW_NAME>." | `update_sprint` | Yes, server returns a preview until `confirm: true` |

**Run it.** Paste a prompt into the connected client.

**Expected output. Not run.** Read prompts return data in the client's own wording. For the update prompt the docs say the first call returns a preview and changes nothing, and the change happens only when repeated with `confirm: true`. The exact preview text is not documented, so it is not shown here.

**What to change.** Angle-bracket placeholders. Dates for the sprint. Do the create prompt only in a workspace where a new sprint is acceptable: `create_sprint` runs as soon as it is called.

**Next step.** Security & Access for the full confirm list; the rate limit is 120 calls a minute and 2,000 an hour per connection.

**Tested with.** Not tested. Source: mcp-integrations/available-tools.md, overview.md, security-and-access.md.

---

## Not run list

| Item | Why |
|---|---|
| Real-service result of Samples 1 to 3 (key accepted, agent classified, visit in dashboard) | Needs a real key and sign-in; the brief forbids calls to the product. Only stand-in runs for 1 and 2. |
| Sample 3 entirely | No Next.js project built. |
| Sample 4 entirely | Cannot call the MCP endpoint. |
| MCP client config block | Not written. The docs render it in an MCPSetupGuide component absent from the Markdown (searched docs/ and llms-full.txt for `mcpServers`, `claude_desktop_config`, `mcp-remote`: no matches). Writing one would use unverified syntax. Ask the docs owner to export that block as text, then add it as a sample. |
| Cloudflare no-code path (install-keys.md) | No code to sample; the page has only Dashboard steps. The package has a `/cloudflare` adapter (README) but the page does not mention it. |
| Minimum Node version | Not stated by the package. |

## Not verified
- No docs-gap POST was sent (the existing curl sample on guides/when-the-docs-dont-have-the-answer.md was not run).
- The beacon payload shown comes from the stand-in output of the installed package, not from the real server's schema.

## To remove the limits
Provide a test key and a staging endpoint, or confirm that a stand-in is acceptable; export the MCPSetupGuide config text; confirm the supported Node range.
