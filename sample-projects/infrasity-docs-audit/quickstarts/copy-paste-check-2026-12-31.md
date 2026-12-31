# Copy-paste check: Infrasity Content Hub docs

Run on the public docs (https://app.infrasity.com/docs) as saved in docs/ on 2026-12-31. Shells assumed: bash and PowerShell (as requested). Product version: the changelog has no version numbers; its latest entry is "December 2026". The one versioned artifact the docs tell readers to install, the npm package @infrasity/agent-tracker, was checked on the npm registry: latest is 0.2.0, published 2026-12-21.

## 1. Scope and counts

| Item | Count |
| --- | --- |
| Pages in scope | 75 (every file in docs/) |
| Fenced code blocks | 2 (1 bash command, 1 ts code) |
| Config, command or code snippets outside a fence | 11 (see table B) |
| Pages with a fenced block | 2: guides/when-the-docs-dont-have-the-answer, dev-intelligence/install-keys |
| Fenced blocks with no defect | 0 |
| Fenced blocks with at least one defect | 2 |
| Blocks that contain output | 0 (nothing to separate from commands) |
| Blocks with a leading $ or > prompt, smart quotes or tab characters | 0 (checked by script on the 2 blocks) |

How blocks were found: a script over all 75 files pulled every ``` fence with its line number and language tag; then grep for inline code that looks like a command, import, path, env var or URL pattern, and a read of the install, MCP and API pages.

Important gap in the Markdown: the MCP connection config is not in the docs files. mcp-integrations/connecting-claude-desktop says the config file path and "the config block to paste" are shown per OS (macOS, Windows, Linux) but the page renders them through the component `<MCPSetupGuide />`, which exports as a bare tag. The live .md of that page (opened 2026-12-31) is identical, so the config JSON and file paths are in no Markdown, llms.txt or llms-full.txt version. An agent or reader of the Markdown gets no block to paste. This is logged as defect B1. The block itself could not be audited and is listed in section 6.

## 2. Fenced blocks

### Block F1: guides/when-the-docs-dont-have-the-answer.md, line 28, `bash`, command

Run: yes, in bash, against a local stand-in server (URL swapped to 127.0.0.1; the real endpoint was not called because the rules forbid POSTs to it). The command is valid, sends well-formed JSON (content-type application/json, all three fields received) and exits 0.

### Block F2: dev-intelligence/install-keys.md, line 47, `ts`, code (middleware.ts)

Run: type-checked, not executed. Installed @infrasity/agent-tracker@0.2.0, next and typescript in a scratch folder, saved the block verbatim as middleware.ts, ran `tsc --noEmit --strict`: passes. The same package's own README shows the same snippet, with a slightly different matcher. Not run inside a live Next.js app.

## 3. Defect table

Severity: blocker = pasted block fails or does the wrong thing; annoying = works after the reader fixes something; style = no functional effect.

| ID | Page | Line | Block | Problem | Severity | Corrected block |
| --- | --- | --- | --- | --- | --- | --- |
| F1-1 | guides/when-the-docs-dont-have-the-answer | 28 | F1 bash | Bash only. In PowerShell `curl` is an alias of Invoke-WebRequest: `-X` is not a valid parameter there, `\` is not a line continuation, and single-quoted multi-line JSON passed to `-d` breaks. No PowerShell variant. The assumption of bash and PowerShell is not met. | blocker (PowerShell) | See fix F1-1 below |
| F1-2 | same | 28 | F1 bash | The page says the agent must say "reported" only on status `202` (and lists 400, 413, 429, 502, 503), but the command prints no status code. curl exits 0 on a 4xx or 5xx, so a pasted run cannot tell the two apart without `-w`. | annoying | See fix F1-2 below |
| F1-3 | same | 28 | F1 bash | The sample is a live request: pasting it unchanged files a real "docs-gap" issue (GitHub and Slack ping, per the page) with the sample question and `"agent": "Claude Desktop"`. Values to replace are real-looking text, not marked placeholders, and nothing above the block says to change them. | annoying | See fix F1-2 below |
| F1-4 | same | 28 | F1 bash | `source_page` and `notes` exist in the field table but not in the sample; the sample omits them without saying they are optional next to the block. Fields are only explained below the block, not above it. | style | Add one line above the block: "Replace the three values in angle brackets. `source_page` and `notes` are optional." |
| F1-5 | same | 28 | F1 bash | Block has no output example, so the reader does not know what success looks like. The page text says status `created`, `duplicate` or `notified`; the block does not show it. | style | Add a separate output block (see fix F1-2) |
| F2-1 | dev-intelligence/install-keys | 47 | F2 ts | No file name label on the block. The file name `middleware.ts` is only in the step text above it and the Step title. | style | Add a title to the fence: ```` ```ts title="middleware.ts" ```` (if the docs renderer supports it) or a line above reading "middleware.ts" |
| F2-2 | same | 47 | F2 ts | The whole block is indented 4 spaces in the Markdown (it sits inside a `<Step>`). Copying from the raw .md, llms-full.txt or an agent reading the page puts 4 leading spaces on every line. Harmless for TypeScript, wrong for a reader who pastes into a file and then diffs or lints. | style | Same code with no indent (see fix F2) |
| F2-3 | same | 47 | F2 ts | State not stated: "Create middleware.ts at your project root". Many Next.js apps already have one. Pasting over it silently removes existing middleware. The package supports wrapping: `withAgentTracking(config, next)` (verified in the 0.2.0 type definitions), but the page does not say so. No Next.js version is given (package peer dependency is next >= 13, verified in package.json) and no note that `middleware.ts` lives in `src/` when the app uses a `src` folder. | annoying | Add a line above: "Requires Next.js 13 or later. If you already have a `middleware.ts`, pass your handler as the second argument: `withAgentTracking({ apiKey: ... }, yourMiddleware)`. If your app uses a `src` folder, put the file in `src/`." |
| F2-4 | same | 47 | F2 ts | `process.env.INFRASITY_API_KEY!` is used before the reader is told to set it. The key step comes after the code (step 3). Pasting step 2 and restarting gives `apiKey` undefined. The order is right only if the reader reads all three steps first. | style | Move "Add the key to .env.local" above the code, or add "Do step 3 first" above the block |
| F2-5 | same | 47 | F2 ts | The `matcher` differs from the one in the package README (`api\|_next/static\|_next/image\|favicon.ico\|admin`). Docs version excludes all of `/_next`, README excludes only static and image. Both are valid; not a failure. Noted because two sources of truth will drift. | style | Pick one and link the README |

### Fixes

Fix F1-1 and F1-2 (replace the block; add a PowerShell tab):

bash
```bash
curl -sS -X POST https://app.infrasity.com/docs/api/docs-gap \
  -H 'content-type: application/json' \
  -w '\nHTTP %{http_code}\n' \
  -d '{
    "question": "<YOUR_QUESTION_8_TO_500_CHARACTERS>",
    "searched": ["<URL_OF_A_PAGE_YOU_ALREADY_CHECKED>"],
    "agent": "<YOUR_AGENT_NAME>"
  }'
```

Expected output (separate block, not to be copied):
```text
{"status":"created"}
HTTP 202
```
[Whether the body also carries `reference` is only stated in llms.txt: "when available".]

PowerShell (written, not run: no PowerShell was available in this environment):
```powershell
$body = @{
  question = '<YOUR_QUESTION_8_TO_500_CHARACTERS>'
  searched = @('<URL_OF_A_PAGE_YOU_ALREADY_CHECKED>')
  agent    = '<YOUR_AGENT_NAME>'
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri 'https://app.infrasity.com/docs/api/docs-gap' `
  -ContentType 'application/json' -Body $body
```
Note for the page: `Invoke-RestMethod` throws on 4xx and 5xx, so the error status is in the exception, which matches "the report was not sent".

Fix F2 (block with the label and no indent):
```ts
// middleware.ts (put it in src/ if your app has a src folder)
import { withAgentTracking } from '@infrasity/agent-tracker/next';

export default withAgentTracking({
  apiKey: process.env.INFRASITY_API_KEY!,
});

export const config = {
  matcher: ['/((?!api|_next|admin|favicon.ico).*)'],
};
```

## 4. Snippets that are not in a code block (logged as 'not in a code block')

| ID | Page | Line | Snippet | Kind | Problem | Severity | Corrected block |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B1 | mcp-integrations/connecting-claude-desktop | 37 (table row "Connect Claude Desktop") and 43 (`<MCPSetupGuide />`) | The MCP config block and the per-OS config file path | config | Not in the Markdown at all. The component renders in the app only. Readers of the Markdown, agents, llms.txt and llms-full.txt get no block to paste. Only the endpoint is given, as an `<EndpointCard />` tag (the URL is also in the page and in the server card). | blocker for any non-browser reader | Add a fenced block per OS to the page, e.g. a `json` block with title `claude_desktop_config.json`, the path above it per OS, and the output the user will see. Content must come from the app's guide (not available here, see section 6). Minimum viable for clients with remote HTTP support: a `text` block with the endpoint `https://app.infrasity.com/api/mcp` and the transport `streamable-http` (both stated in the public server card). |
| B2 | dev-intelligence/install-keys | 41 | `npm install @infrasity/agent-tracker` | command | Inline code in a sentence ("Run ..."), not a fenced block. Package exists on npm (checked, 0.2.0). Works in bash and PowerShell. No pnpm or yarn mention; the package README gives pnpm. | annoying | ```` ```bash ```` then `npm install @infrasity/agent-tracker` (same in PowerShell) |
| B3 | dev-intelligence/install-keys | 61 | `INFRASITY_API_KEY=` followed by your key | config | Inline, no file in a block, not a valid line to copy (prose says "followed by your key"). File name `.env.local` only in the Step title. Placeholder is not marked. | annoying | ```` ```text title=".env.local" ````<br>`INFRASITY_API_KEY=<YOUR_API_KEY>` (key starts with infra_live_) |
| B4 | dev-intelligence/install-keys | 65 | `import { agentTracker } from '@infrasity/agent-tracker/express'` | code | Inline. Stale: in 0.2.0, `agentTracker` is marked `@deprecated`; the preferred export is `withAgentTracking` (checked in the package types). Both type-check. The snippet is an import only, no `app.use(...)` line, so the reader cannot paste a working setup. | annoying | See fix B4 below |
| B5 | dev-intelligence/install-keys | 65 | `track()` from `@infrasity/agent-tracker` | code | Inline mention only, no example, no signature. Defers to "the package README". The 0.2.0 types also export `trackVisit` (awaitable) and `init`. | annoying | Link the README and add a 4 line example once its signature is confirmed by the owner. Not corrected here (signature not checked). |
| B6 | dev-intelligence/install-keys | 77 to 83 | Cloudflare variables `INFRASITY_API_KEY`, `ORIGIN_URL` | config | Config lives in a table, not a block. The value for `ORIGIN_URL` is the real-looking `https://example.com`, the key cell says "Your key" with no placeholder form. No exact path for where to click except as a sentence. | style | Keep the table, add `<YOUR_API_KEY>` and `<YOUR_SITE_URL>` as the value placeholders |
| B7 | geo-dashboard/aeo-audit | 19 | `/content-hub/{company}/geo/audit` | path | The source has `{company}&#x60;` (an HTML entity where the closing backtick should be), so the inline code span does not close in the Markdown. Curly braces are a placeholder style used nowhere else in the docs. | style | Close the span with a real backtick; write `<COMPANY_SLUG>` |
| B8 | geo-dashboard/aeo-audit/domain-wide-audit | 17 | `/content-hub/{company}/geo/audit` | path | Same curly placeholder, not distinct from a template literal. | style | `/content-hub/<COMPANY_SLUG>/geo/audit` |
| B9 | geo-dashboard/content-map | 22 | `/content-hub/{company}/geo/content-map` | path | Same. | style | `/content-hub/<COMPANY_SLUG>/geo/content-map` |
| B10 | geo-dashboard/publication-tracker | 24 | `/content-hub/{company}/geo/{cluster}/pub-tracker` | path | Same, two placeholders. The page does explain both in the same sentence. | style | `/content-hub/<COMPANY_SLUG>/geo/<CLUSTER_ID>/pub-tracker` |
| B11 | mcp-integrations/faq-and-troubleshooting | 42 | `/api/mcp` accepts `POST` only | prose about a request | No command is shown. A reader trying `curl https://app.infrasity.com/api/mcp` is told it returns 405. This is a note, not a defect in a block; listed for completeness. No fix needed. | style | none |

Fix B4 (Express, bash and PowerShell for the env var; written from the 0.2.0 type definitions and README, type-checked with tsc, not run in an Express app):
```bash
npm install @infrasity/agent-tracker express
export INFRASITY_API_KEY='<YOUR_API_KEY>'
```
```powershell
npm install @infrasity/agent-tracker express
$env:INFRASITY_API_KEY = '<YOUR_API_KEY>'
```
```ts
import express from 'express';
import { withAgentTracking } from '@infrasity/agent-tracker/express';

const app = express();
app.use(withAgentTracking({ apiKey: process.env.INFRASITY_API_KEY! }));
```
(The page uses `import { agentTracker }`; the `withAgentTracking` form matches the package README.)

## 5. Patterns that repeat

1. Bash only. The only command block has no PowerShell or cmd form, and the only env var step (INFRASITY_API_KEY) gives no shell form.
2. Commands in prose. 11 snippets are in sentences or tables where a fence should be, including the one install command and the .env line.
3. Content that exists only in a component. The MCP config is not in the exported Markdown (B1).
4. Placeholders are not marked. The real-looking sample values in F1, `https://example.com` in the Cloudflare table, and `{company}` curly placeholders in 4 pages.
5. No result shown. The curl command does not print its status; no block has an output example.
6. State and order. The key is used in code before it is set; an existing `middleware.ts` is not mentioned.
7. Stale API. Express example uses an export deprecated in 0.2.0.
8. No file labels on config blocks (ts, .env).

## 6. Lint rules the team can automate

| Rule | Check |
| --- | --- |
| no-unfenced-command | Inline code that starts with npm, npx, pnpm, yarn, curl, git, pip or export, or contains `import ... from`, must be a fenced block |
| fence-needs-lang | Every fence has a language tag (bash, powershell, json, ts, text) |
| config-needs-title | A fence tagged json, yaml, toml, env or ts that is a file gets a title or a file name line directly above |
| shell-pair | Any `bash` fence with curl, export, `\` or single-quoted JSON needs an adjacent `powershell` fence |
| placeholder-style | Placeholders match `<UPPER_SNAKE>`; fail on `{word}`, `YOUR_`, `xxx` outside that form, and on `example.com` in a value column |
| placeholder-explained | Each `<PLACEHOLDER>` is named in the text directly above the fence |
| no-prompt | No line in a fence starts with `$ `, `> ` or `PS>` |
| no-output-in-command-fence | A fence tagged bash or powershell has no lines that are not commands; output goes in a `text` fence |
| status-visible | Any curl in a docs-API example uses `-w` or `-i` when the page discusses status codes |
| no-component-only-code | A page that mentions "config block" or "snippet" must have a fence in the Markdown export (fails when only a JSX tag is present) |
| no-indent-fence | Fence markers and the code inside have no leading indentation in the exported .md |
| no-deprecated-export | Import names are checked against the current package types (CI step: tsc --noEmit on all ts fences) |
| closed-code-span | Fail on HTML entities (&#x60;, &#x2A;) next to inline code or bold markers in the exported Markdown |
| no-real-secret | Fail on strings matching `infra_live_[A-Za-z0-9]{8,}` (none found now; the docs only show masked keys) |

## 7. Blocks not verified, and what was run

- F1 bash: run (locally, URL swapped). Not run against the live endpoint (POST forbidden here). The PowerShell fix is unrun: no PowerShell installed here.
- F2 ts: type-checked with tsc 0.2.0 types; not run in Next.js; Edge runtime behavior and the `src/` placement were not tested. I did not check against Next.js 15 or 16 conventions; whether a newer Next.js renames middleware.ts was not verified.
- B4 Express example: types checked only; not run in an Express server.
- B1 MCP config block: not verified, and not reproducible here. The app's guide (macOS, Windows, Linux tabs, config path, config block) needs a signed-in session or the source of the MCPSetupGuide component. Export that component's text (or the repo file) and the block can be audited for JSON validity, paths per OS, and PowerShell vs bash path quoting. Also worth checking: whether the block uses a remote URL entry directly or a bridge such as `mcp-remote` (not stated in the docs; not assumed).
- Not checked: the Cloudflare "Deploy to Cloudflare" button, Worker settings and route steps (UI, not in a block).
- Note from the live site, outside the 75 files: https://app.infrasity.com/docs/llms.txt (and llms-full.txt) carry a `json` block for the docs-gap body, which the docs/ copy does not have. Its values are descriptions, not data (for example "What the user asked, in one sentence (required, 8-500 chars)"); an agent that pastes it sends those strings as the question. Counted separately, not part of the 2 and 11 above. Suggested fix: use `<YOUR_QUESTION>`-style placeholders and say that `question` is the only required field.
- Real tokens: none found in docs/. Keys appear only in masked form (`infra_live_••••...abcd`). None pasted here.
