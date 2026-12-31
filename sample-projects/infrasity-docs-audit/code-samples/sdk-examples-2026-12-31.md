# SDK examples: @infrasity/agent-tracker

Run on: the public Infrasity Content Hub docs (https://app.infrasity.com/docs) on 2026-12-31, plus the public npm package `@infrasity/agent-tracker`.
Skill: docs-sdk-examples. Request: check whether the docs describe an SDK (install-keys page, mcp-integrations pages); if none, say so plainly and list the examples that would be needed.

## 1. Answer first

- The docs describe no general SDK and no REST client library. There is no "SDK reference", no method list, no error class list, no version and no client config page in the 75 docs pages.
- The only SDK-like thing the docs mention is one npm package, `@infrasity/agent-tracker`, on `docs/dev-intelligence/install-keys.md`. The page shows three things only: `npm install @infrasity/agent-tracker`, a Next.js `middleware.ts` snippet using `withAgentTracking`, and one sentence: Express uses `import { agentTracker } from '@infrasity/agent-tracker/express'`, and "for anything else, call `track()` from `@infrasity/agent-tracker` directly (see the package README)". No version is named.
- The `mcp-integrations/` pages (5 files) describe an OAuth MCP server. They say "there's no API key to generate" (connecting-claude-desktop.md, security-and-access.md). No client library, no package. `available-tools.md` lists MCP tools (names and one-line effects), not SDK methods. That is out of scope for this skill and is not documented here.
- `dev-intelligence/agent-benchmark.md` and `agent-citations.md` mention "SDK" and an "npm package name" only as inputs to tests of the customer's own API. They do not document an Infrasity SDK.
- The package itself is public on npm. The skill says to read the package when the name is known, so this file documents it from the npm registry, not from the docs: https://registry.npmjs.org/@infrasity/agent-tracker (opened; metadata, README and the 0.2.0 tarball with type declarations and compiled JS). The npmjs.com package page returned a 403 bot challenge and was not read. The source repository is not public from this data (no repository field was checked beyond the tarball), so only the published `dist/` was read, not TypeScript source.
- So this is the "tracker package" case: a small, real SDK with 4 core functions and 5 framework adapters, but the docs cover about 5% of it. Everything below that is not on install-keys.md is marked "from npm, not in docs".

## 2. SDK version

- Pinned: `@infrasity/agent-tracker@0.2.0` (npm `latest`, published 2026-12-21). All examples target 0.2.0 only. No example mixes versions.
- Versions on npm: 0.1.0 (2026-05-28), 0.1.1 (2026-05-28), 0.1.2 (2026-07-01), 0.1.3 (2026-07-08), 0.2.0 (2026-12-21). Licence MIT. Node 23.6.0 was used for runs.
- The docs name no version. The docs changelog (changelog.md) mentions the code install and the Cloudflare Worker, with no package version.
- Since-version is derived by diffing the exported declarations of each published version (0.1.0 to 0.2.0). The package has no CHANGELOG file in the tarball; only the README section "What changed in 0.2.0". So the 0.1.x entries are inferred from declaration diffs, not an official changelog.

## 3. Method table

Import paths are the package `exports` map in 0.2.0. All adapters also re-export `init`, `shouldTrack`, `track`, `trackVisit` and the types.

| # | Export | Import path | Signature (0.2.0, as in the .d.ts) | Returns | Calls | In docs? | Since |
|---|---|---|---|---|---|---|---|
| 1 | `init` | `@infrasity/agent-tracker` | `init(config: TrackerConfig): void` | void | none (stores global config) | No | 0.1.2 |
| 2 | `shouldTrack` | `@infrasity/agent-tracker` | `shouldTrack(path: string \| null \| undefined, method?: string \| null): boolean` | boolean | none | No | 0.1.0 (arg was `accept`; changed in 0.2.0) |
| 3 | `track` | `@infrasity/agent-tracker` | `track(config: TrackerConfig \| undefined, req: TrackRequest): Promise<void>` | Promise that never rejects | POST `https://app.infrasity.com/api/dev-intelligence/track` | Mentioned by name only, no signature | 0.1.0 (returned void until 0.1.2, Promise from 0.1.3) |
| 4 | `trackVisit` | `@infrasity/agent-tracker` | `trackVisit(req: TrackRequest, config?: TrackerConfig): Promise<TrackResult>` | `TrackResult` | same endpoint | No | 0.1.2 |
| 5 | `withAgentTracking` (Next) | `.../next` | `withAgentTracking(config: TrackerConfig, next?: Handler): Handler` | Next middleware | same endpoint | Yes (snippet) | 0.1.0 |
| 6 | `withAgentTracking` (Vercel) | `.../vercel` | `withAgentTracking(config: TrackerConfig, next?: VercelHandler): VercelHandler` | edge middleware | same | No | 0.1.2 |
| 7 | `trackRequest` (Vercel) | `.../vercel` | `trackRequest(config, request: Request, waitUntil): void` | void | same | No | 0.1.2 |
| 8 | `withAgentTracking` (Express) | `.../express` | `withAgentTracking(config: TrackerConfig): (req, res, next) => void` | Express middleware | same | Docs name `agentTracker` instead | 0.1.2 (as alias target) |
| 9 | `agentTracker` (Express) | `.../express` | same signature | Express middleware | same | Yes, but it is `@deprecated` in 0.2.0 | 0.1.0, deprecated 0.2.0 |
| 10 | `withAgentTracking` (Cloudflare Worker) | `.../cloudflare` | `withAgentTracking(config, handler: CfFetchHandler): CfFetchHandler` | Worker fetch handler | same | No | 0.2.0 |
| 11 | `onRequest` (Cloudflare Pages) | `.../cloudflare` | `onRequest(config, handler?: CfPagesHandler): CfPagesHandler` | Pages middleware | same | No | 0.2.0 |
| 12 | `trackRequest` (Cloudflare) | `.../cloudflare` | `trackRequest(config, request, waitUntil, result?): void` | void | same | No | 0.2.0 |
| 13 | `proxyWithAgentTracking` | `.../netlify` | `proxyWithAgentTracking(config?: NetlifyProxyConfig): NetlifyEdgeHandler` | Netlify edge handler | origin (`ORIGIN_URL`) plus tracking endpoint | No | 0.2.0 |

Types (0.2.0): `TrackerConfig`, `TrackRequest`, `TrackResult`, `TrackingSource` (`'sdk' | 'cloudflare_worker' | 'netlify_edge_proxy'`), `NetlifyProxyConfig`.

Undocumented methods: rows 1, 2, 4, 6, 7, 8 (the preferred name), 10, 11, 12, 13. In the docs: 5 and 9 as snippets, 3 by name. That is 10 of 13 exports with no mention in the docs.

Related, not an SDK method: the log-ingest HTTP endpoint `POST https://app.infrasity.com/api/dev-intelligence/ingest` is described in the package README only. It was not called (rules: no POSTs).

## 4. Client configuration (from `TrackerConfig`, 0.2.0 declarations and compiled JS)

| Option | Type | Default | Verified how |
|---|---|---|---|
| `apiKey` | string | falls back to env `INFRASITY_API_KEY`, then `INFRASITY_TRACKING_KEY`; empty means no-op | source read, run |
| `endpoint` | string | `https://app.infrasity.com/api/dev-intelligence/track` | source read, run against a local stub |
| `timeoutMs` | number | 2500 (AbortController) | run (200 ms against a stub that never answers) |
| `debug` | boolean | false; logs `[agent-tracker] ...` to console | run |
| `trackingSource` | `'sdk' \| 'cloudflare_worker' \| 'netlify_edge_proxy'` | adapter default, else env `INFRASITY_TRACKING_SOURCE`, else `sdk` | run |

- Base URL: only `endpoint` (full URL of the track endpoint). No other base URL setting.
- Retries: none in source. A failed beacon is dropped. Do not document retries.
- Proxy: no proxy option in source. Uses global `fetch`; any proxy comes from the runtime (not supported by the SDK itself). Not documented as a feature.
- Logging: only `debug: true`, via `console.log` / `console.warn`.
- Env var reading works on Node, Deno and Netlify (`Netlify.env`).
- Security note from the source: the key is sent both in the `x-api-key` header and in the JSON body field `api_key` (observed in the stub run). The docs say never to put the key in client-side code; the Cloudflare adapter example in the README hard-codes `apiKey: 'infra_live_xxx'`, which conflicts with that advice. Use a Worker secret (the adapter reads the `INFRASITY_API_KEY` binding if `apiKey` is omitted).

## 5. Errors: what the SDK actually does

This SDK defines no exception or error classes. Checked in the compiled code of 0.2.0: no `class ... extends Error`, no `throw` in the core path. Therefore:

| Situation | Behaviour (observed in run) | How to handle |
|---|---|---|
| No API key | `track` resolves `undefined` (warns if `debug`); `trackVisit` resolves `{ ok: false, error: 'no api key (then: call init() or set INFRASITY_API_KEY env var)' }` | check `result.ok` |
| Asset path (for example `/a.png`) | `trackVisit` resolves `{ ok: true, skipped: 'asset-path' }` | none needed |
| HTTP error from the endpoint (stub returned 500) | `trackVisit` resolves `{ ok: false }`, no `error` text | check `ok` |
| Timeout | `{ ok: false, error: 'This operation was aborted' }` | check `ok`, raise `timeoutMs` |
| Network failure | `{ ok: false, error: 'fetch failed' }` | check `ok` |
| `track()` failure of any kind | Promise resolves `undefined`; failure is only logged when `debug: true` | cannot be caught; use `trackVisit` if you need the outcome |
| Cloudflare handler throws | adapter reports visit as 500, then re-throws your error | catch in your own handler |
| Netlify proxy, `ORIGIN_URL` equals the proxy host | returns 508 (no loop) | fix env |
| Netlify proxy, origin unreachable | returns 502 and reports it | fix origin |

So the usual `try/catch` example is wrong for this SDK; the correct pattern is checking `TrackResult.ok`. No documented error codes exist for the track endpoint's HTTP responses; the real server's responses were not observed (no POST allowed). The `category` and `agent` fields of `TrackResult` are only filled by the real server; in runs they came from my stub, so their real values are unverified.

## 6. Examples

Run status key: RUN = executed against pinned 0.2.0 with a local stub server standing in for the Infrasity endpoint (never the live API); NOT RUN = see section 7. The stub is a stand-in I wrote (`.work` folder, deleted after the run); only the call and payload shape are verified, not how the real server classifies visits.

Shared setup for every example (do not skip):

```bash
npm install @infrasity/agent-tracker@0.2.0
export INFRASITY_API_KEY=infra_live_xxxxxxxxxxxxx   # from Dev Intelligence > Install & Keys; keep it out of client code
```

### 6.1 `init`
- Signature: `init(config: TrackerConfig): void`
- What it does: stores a global config so `track` and `trackVisit` can omit it. From npm, not in docs.
- Minimal:
```ts
import { init } from '@infrasity/agent-tracker';
init({ apiKey: process.env.INFRASITY_API_KEY! });
```
- Realistic:
```ts
import { init, trackVisit } from '@infrasity/agent-tracker';

init({
  apiKey: process.env.INFRASITY_API_KEY!,
  timeoutMs: 1500,
  debug: process.env.NODE_ENV !== 'production',
  trackingSource: 'sdk',
});
const r = await trackVisit({ host: 'docs.acme.com', path: '/docs/quickstart', userAgent: 'claude-code/1.0' });
if (!r.ok) console.warn('tracking failed', r.error);
```
- Errors: none thrown. If the key is missing, later calls return `ok: false`.
- Since: 0.1.2. Status: RUN (global key was used by a later `trackVisit` and `track`).

### 6.2 `shouldTrack`
- Signature: `shouldTrack(path: string | null | undefined, method?: string | null): boolean`
- What it does: true for a GET (or no method) whose path is not a static asset. Accept header is not used in 0.2.0.
- Minimal:
```ts
import { shouldTrack } from '@infrasity/agent-tracker';
shouldTrack('/docs/a');        // true
```
- Realistic:
```ts
shouldTrack('/llms.txt', 'GET');   // true
shouldTrack('/styles.css');        // false
shouldTrack('/docs', 'POST');      // false
```
- Errors: none.
- Since: 0.1.0 as `shouldTrack(accept)`. Breaking change in 0.2.0: the argument is now the path. Old call sites passing an Accept string will misbehave (README "What changed in 0.2.0").
- Status: RUN. Results above were true, false, false, true.

### 6.3 `track` (fire and forget)
- Signature: `track(config: TrackerConfig | undefined, req: TrackRequest): Promise<void>`
- What it does: sends one beacon; never rejects. Docs say "call `track()`" with no arguments shown. Note the config comes first, unlike `trackVisit`.
- Minimal:
```ts
import { track } from '@infrasity/agent-tracker';
void track({ apiKey: process.env.INFRASITY_API_KEY! }, { host: 'docs.acme.com', path: '/docs/a', userAgent: ua });
```
- Realistic (any server runtime, from the README generic pattern):
```ts
import { shouldTrack, track } from '@infrasity/agent-tracker';

export async function handle(request: Request, ctx: { waitUntil(p: Promise<unknown>): void }) {
  const url = new URL(request.url);
  const path = url.pathname + url.search;
  if (shouldTrack(path, request.method)) {
    ctx.waitUntil(track({ apiKey: process.env.INFRASITY_API_KEY!, timeoutMs: 2000 }, {
      host: url.hostname,
      path,
      userAgent: request.headers.get('user-agent') ?? '',
      accept: request.headers.get('accept') ?? '',
      status: 200,       // optional, only if you track after the response
      latencyMs: 12,     // optional
    }));
  }
  return fetch(request);
}
```
- Errors: never throws or rejects. Failure is visible only with `debug: true`. Handing the Promise to `waitUntil` matters on edge runtimes (declaration comment).
- Since: 0.1.0. Status: RUN for the minimal form and the unreachable-endpoint case with `debug: true` (resolved undefined, logged a "beacon failed" warning). The `ctx.waitUntil` wrapper above was NOT RUN as written.

### 6.4 `trackVisit` (awaitable)
- Signature: `trackVisit(req: TrackRequest, config?: TrackerConfig): Promise<TrackResult>`
- What it does: skips asset paths, otherwise posts and returns `{ ok, category?, agent?, skipped?, error? }`.
- Minimal:
```ts
import { trackVisit } from '@infrasity/agent-tracker';
const r = await trackVisit({ host: 'docs.acme.com', path: '/docs/a', userAgent: 'claude-code/1.0' }, { apiKey: process.env.INFRASITY_API_KEY! });
```
- Realistic:
```ts
import { trackVisit, type TrackResult } from '@infrasity/agent-tracker';

const result: TrackResult = await trackVisit(
  { host: 'docs.acme.com', path: '/docs/q?x=1', userAgent: 'claude-code/1.0', accept: '*/*', status: 200, latencyMs: 41.6 },
  { apiKey: process.env.INFRASITY_API_KEY!, timeoutMs: 3000, debug: true },
);
if (result.skipped) return;                 // 'asset-path'
if (!result.ok) console.error(result.error); // timeout, network, no key; HTTP errors give ok:false with no message
```
- Errors: no exception; see section 5 table. `latencyMs` was rounded to 42 and `status` sent as 200 (stub payload).
- Since: 0.1.2. Status: RUN (ok, no key, asset, HTTP 500, timeout, unreachable).

### 6.5 Next.js `withAgentTracking`
- Signature: `withAgentTracking(config: TrackerConfig, next?: Handler): Handler`
- Minimal: the docs snippet (install-keys.md), unchanged:
```ts
import { withAgentTracking } from '@infrasity/agent-tracker/next';
export default withAgentTracking({ apiKey: process.env.INFRASITY_API_KEY! });
export const config = { matcher: ['/((?!api|_next|admin|favicon.ico).*)'] };
```
- Realistic (wrap an existing middleware; forward both arguments or the beacon may be dropped):
```ts
import { NextResponse, type NextRequest, type NextFetchEvent } from 'next/server';
import { withAgentTracking } from '@infrasity/agent-tracker/next';

export default withAgentTracking(
  { apiKey: process.env.INFRASITY_API_KEY!, trackingSource: 'sdk' },
  (req: NextRequest, event: NextFetchEvent) => NextResponse.next(),
);
```
- Errors: none thrown by the tracker. Next/Vercel adapters cannot report status or latency (README: Dev Intelligence shows "status not tracked").
- Docs vs README: docs matcher excludes `api|_next|admin|favicon.ico`; the README matcher is `api|_next/static|_next/image|favicon.ico|admin`. Both appear in published text; the declaration comment matches the docs.
- Since: 0.1.0. Status: NOT RUN (requires `next`, not installed; no Next app built).

### 6.6 Vercel `withAgentTracking` and `trackRequest`
- Minimal (README):
```ts
import { withAgentTracking } from '@infrasity/agent-tracker/vercel';
export default withAgentTracking({ apiKey: process.env.INFRASITY_API_KEY! });
```
- Realistic (own `waitUntil`):
```ts
import { trackRequest } from '@infrasity/agent-tracker/vercel';
export default function handler(request: Request, ctx: { waitUntil(p: Promise<unknown>): void }) {
  trackRequest({ apiKey: process.env.INFRASITY_API_KEY! }, request, ctx.waitUntil.bind(ctx));
  return new Response('ok');
}
```
- Errors: none; no status or latency.
- Since: 0.1.2. Status: `withAgentTracking(config, next)` RUN with a stand-in `waitUntil` (beacon delivered, tracking_source `sdk`, no status field). `trackRequest` example NOT RUN.

### 6.7 Express `withAgentTracking` (and deprecated `agentTracker`)
- Minimal:
```ts
import express from 'express';
import { withAgentTracking } from '@infrasity/agent-tracker/express';
const app = express();
app.use(withAgentTracking({ apiKey: process.env.INFRASITY_API_KEY! }));
```
- Realistic:
```ts
app.use(withAgentTracking({ apiKey: process.env.INFRASITY_API_KEY!, timeoutMs: 2000, debug: false }));
app.get('/docs/*', (req, res) => res.status(404).send('missing')); // beacon will carry status 404 and latency
```
- Errors: none. Aborted requests never emit `finish` and are not reported.
- The docs show `agentTracker`; it still works in 0.2.0 but is marked `@deprecated`. Docs should switch to `withAgentTracking`.
- Since: `agentTracker` 0.1.0, `withAgentTracking` 0.1.2, deprecation 0.2.0. Status: RUN with a fake req/res pair (not a live Express server): `next()` was called, beacon had status 404, latency_ms 1. `express@4` was installed but the middleware was driven with plain objects; the realistic route above is NOT RUN.

### 6.8 Cloudflare `withAgentTracking`, `onRequest`, `trackRequest`
- Minimal (Worker, key from the binding, not hard-coded):
```ts
import { withAgentTracking } from '@infrasity/agent-tracker/cloudflare';
export default {
  fetch: withAgentTracking({}, async (request, env, ctx) => fetch(request)),
};
```
  Set the secret with `wrangler secret put INFRASITY_API_KEY`. (The README hard-codes `apiKey: 'infra_live_xxx'`.)
- Realistic (Pages Functions, `functions/_middleware.ts`):
```ts
import { onRequest as track } from '@infrasity/agent-tracker/cloudflare';
export const onRequest = track({ trackingSource: 'cloudflare_worker' }, async (ctx) => ctx.next());
```
- Errors: if the handler throws, the visit is reported as 500 and the error is re-thrown (observed: `Error: boom` re-thrown, beacon status 500).
- Since: 0.2.0 (not in any earlier version). Not in docs; docs describe only the no-code Cloudflare Worker deploy.
- Status: `withAgentTracking` RUN with a fake `ctx.waitUntil` (status 200, tracking_source `cloudflare_worker`) and a throwing handler. `onRequest` NOT RUN. Key-from-binding path NOT RUN (an explicit key was passed in runs).

### 6.9 Netlify `proxyWithAgentTracking`
- Minimal (README):
```ts
// netlify/edge-functions/infrasity-proxy.ts
import { proxyWithAgentTracking } from '@infrasity/agent-tracker/netlify';
export default proxyWithAgentTracking();
export const config = { path: '/*' };
```
  Env vars: `INFRASITY_API_KEY`, `ORIGIN_URL`, optional `INFRASITY_TRACKING_SOURCE`.
- Realistic: `proxyWithAgentTracking({ originUrl: 'https://my-site.framer.website', timeoutMs: 2000 })`.
- Errors: 508 when the origin is the proxy's own host, 502 when the origin is unreachable (both observed), both reported.
- Since: 0.2.0. Status: RUN against a local stub origin (302 passed through, Location rewritten to the incoming host, 508 and 502 cases). Deployment on real Netlify NOT RUN.

## 7. Not-run list and commands

| Item | Why not run | Command to run it |
|---|---|---|
| Any call to the real `https://app.infrasity.com/api/dev-intelligence/track` or `/ingest` | Rules forbid POSTs; no key | `curl -X POST https://app.infrasity.com/api/dev-intelligence/track -H "x-api-key: $INFRASITY_API_KEY" -H "Content-Type: application/json" -d '{"host":"docs.acme.com","path":"/docs/a","user_agent":"claude-code/1.0"}'` (owner, with a test key) |
| Real `category`/`agent` values in `TrackResult` | Only the server sets them | Run example 6.4 with a real key and print `result` |
| Next.js adapter (6.5) | `next` not installed | `npx create-next-app@latest t && cd t && npm i @infrasity/agent-tracker@0.2.0`, add middleware.ts, run `next dev`, request `/` with `curl -A claude-code/1.0 -H 'Accept: */*'` and check the Install & Keys tab |
| Vercel `trackRequest` (6.6) | no Vercel project | deploy a middleware to a Vercel preview |
| Cloudflare `onRequest`, key from binding (6.8) | no Wrangler/Pages project | `npx wrangler pages dev` with `INFRASITY_API_KEY` in `.dev.vars` |
| Express with a real server (6.7) | driven with plain objects | `node server.mjs` then `curl -i localhost:3000/docs/missing` |
| `ctx.waitUntil` wrapper in 6.3 | not executed as written | run in a Worker |
| The docs' no-code Cloudflare Worker (Deploy button) | needs a Cloudflare and GitHub account | follow install-keys.md steps |
| Netlify DNS proxy starter in `examples/netlify-dns-proxy` | not deployed | `cd examples/netlify-dns-proxy && npx netlify dev` |
| TypeScript compile of the examples | no `tsc` run, only the compiled JS exercised | `npx tsc --noEmit` with `moduleResolution: bundler` |
| Log-ingest endpoint | no POST allowed | see README of the package |

## 8. Gaps between the docs and the package (0.2.0)

1. install-keys.md names `agentTracker` for Express; it is deprecated in 0.2.0. Use `withAgentTracking`.
2. The docs `track()` mention gives no signature, and `track(config, req)` takes config first, unlike `trackVisit(req, config)`.
3. The docs omit `init`, `trackVisit`, `shouldTrack`, the Vercel, Cloudflare and Netlify adapters, the config table (`endpoint`, `timeoutMs`, `debug`, `trackingSource`), and the log-ingest endpoint.
4. The docs never say the Next.js and Vercel adapters cannot report status or latency, which the README does. The docs also give no pinned version or minimum Node version (not stated in the package metadata that was read).
5. `shouldTrack` changed its argument in 0.2.0; there is no upgrade note in the docs.
6. The docs page says to find more in "the package README" but give no link.
7. Docs text on the Next.js matcher differs from the README matcher.
8. The docs changelog does not name package versions; no package changelog file ships in the tarball.

## 9. If this is to become a real SDK reference: what examples would be needed

If a client library (REST or otherwise) is added, or the tracker is documented as a public SDK, these are the examples needed:
- Construct the client / `init` with key from env, plus each config option (`endpoint`, `timeoutMs`, `debug`, `trackingSource`).
- One minimal and one realistic example per export in section 3, with the since-version.
- Error handling for each failure listed in section 5, plus the real HTTP statuses of the track and ingest endpoints (401 for a revoked key, rate limits, 2 MB / 1000 record ingest limits). These need to come from the owner; they could not be observed.
- A migration example 0.1.x to 0.2.0 (`shouldTrack(accept)` to `shouldTrack(path, method)`, `agentTracker` to `withAgentTracking`).
- Per framework: Next, Vercel, Express, Cloudflare Worker, Cloudflare Pages, Netlify proxy, generic server, log ingest, with a table of what each can report (status, latency).
- For any future REST API client: auth, pagination, retries and idempotency examples, plus per-language ports. None of this exists in the docs today, and none of it is invented here.
- For the MCP server: that is a different deliverable (tool call examples, `confirm: true` previews on the seven confirm tools listed in available-tools.md), not an SDK.

## 10. Done-when check

- Public methods in scope each have minimal and realistic examples: yes for the tracker package (sections 6.1 to 6.9; `trackRequest` and `onRequest` are covered in a realistic form only inside 6.6 and 6.8, with no separate minimal one).
- Error types match the source: the SDK has no error classes; documented behaviour was observed in runs.
- Version pinned: 0.2.0. Since-versions derived from declaration diffs, not an official changelog.
- Run status per example: stated above.

## 11. Limits

- No source repo was available; compiled `dist/` JS and `.d.ts` files were read. `src/` and `tests/` were not.
- The real server was never contacted, so server behaviour (classification, HTTP errors, rate limits) is unverified.
- Since-versions for 0.1.0 to 0.1.3 come from declaration diffs I ran, not from release notes.
- To improve this: export or connect the package's GitHub repo and a CHANGELOG, plus the Infrasity track/ingest API responses.
