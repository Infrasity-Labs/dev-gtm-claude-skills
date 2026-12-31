# Content Hub authentication guide: MCP server and sign-in

Run on: the public Infrasity docs at https://app.infrasity.com/docs, 2026-12-31. Sources: mcp-integrations/security-and-access, connecting-claude-desktop, overview, faq-and-troubleshooting, and getting-started/sign-up-and-sign-in (plus install-keys for the one other credential the docs describe).

Status of examples: I could not authenticate, so every example, command and expected output below is NOT VERIFIED. Statements marked "Docs:" restate the source pages. Statements marked "inferred" or "to confirm" are not in the docs.

## Overview

Content Hub has two ways to authenticate that a developer meets:

1. **Signing in to the web app** (Google, or email and password, work email only). This is the human account everything else hangs off.
2. **The MCP server** at `https://app.infrasity.com/api/mcp`, which uses OAuth. Docs: "There's no API key to generate, store, or accidentally leak."

Docs also describe a third credential in a different feature: the Dev Intelligence API key (`infra_live_...`). It is not used for MCP. It is covered briefly so nobody mixes them up.

What the docs do not publish: a REST API with bearer tokens, OAuth scopes, token lifetimes (other than the 30 day refresh window), SSO/OIDC for customer workspaces, or any documented 401 or 403 response. This guide does not invent them. See "Facts needing confirmation".

How MCP auth works (Docs):
- The first time the assistant needs a Content Hub tool, it opens your browser. You sign in with your normal Content Hub account and approve access.
- Access tokens are short-lived and refresh silently in the background for up to 30 days. You are not asked again until then, or until you revoke access.
- Every request is tied to the account you signed in with. Company scoping is enforced server-side per tool.
- Rate limit per connection: 120 calls per minute and 2,000 per hour.
- MCP is behind the `MCP_ENABLED` switch. When off, the MCP endpoint and OAuth endpoints return `404`.

Assumed callers (the brief did not name any): a person using an MCP client such as Claude Desktop; a script or CI job; a server app; a user-facing app. The docs only describe the first.

## Choose a credential

### Credential inventory

| Credential | Who creates it, where | Lifetime | Who should use it | Never use it for |
| --- | --- | --- | --- | --- |
| Content Hub account sign-in (Google or email and password) | You, on the sign-up page. Docs: work email required, password at least 6 characters | Session length not documented (to confirm) | A person, in the browser | Pasting into scripts or MCP config; the MCP flow does not need it handed to a client |
| MCP OAuth access token | Issued automatically after you sign in and approve in the browser. You do not generate or copy it | Docs: "short-lived", refreshed silently for up to 30 days. Exact access-token lifetime not documented | The MCP client (Claude Desktop or another remote-HTTP, OAuth-capable client) acting for you | Anything outside an MCP client; there is no documented way to mint one for a script |
| MCP refresh (silent renewal) | Same flow, handled by the client | Up to 30 days, then you sign in again | The MCP client | Sharing between people or machines (inferred, to confirm) |
| Dev Intelligence API key (`infra_live_...`) | You, in Dev Intelligence, Install & Keys tab, **Generate API key** | No expiry documented; lasts until revoked (to confirm) | The agent-tracker snippet on your docs site, server side | Calling MCP. Docs: keep it in an environment variable or Cloudflare secret, never in client-side code or a repository |

### Which credential should I use

| Caller | Use | Notes |
| --- | --- | --- |
| A person asking Claude questions about Content Hub data | MCP OAuth through Claude Desktop | Documented path. Setup takes about two minutes |
| A person using another AI client | MCP OAuth through that client | Docs: any MCP client supporting remote HTTP servers with OAuth "should work the same way". Only Claude Desktop is documented step by step |
| A person using the web app | Account sign-in (Google or email and password) | Work email only |
| A script or CI job calling Content Hub data | No documented credential | The docs describe no API key or service account for MCP, and do not say whether a headless OAuth flow is supported. Ask your Content Hub contact (to confirm) |
| A server app or user-facing app calling MCP on behalf of end users | No documented credential | Same gap. Do not embed a person's token in a front end |
| Sending agent-traffic events from your docs site | Dev Intelligence API key | Server side or Cloudflare secret only |

## First authenticated call

Goal: get one tool call through MCP. You never handle the token yourself; the client does.

Prerequisites: a Content Hub account with a work email; MCP enabled on the server (Settings, Integrations, AI Connections (MCP) shows status **Online**, not **Disabled**).

1. Check the server is reachable. In the web app open **Settings, Integrations**, find the **AI Connections (MCP)** card and click **Re-check**. Expected (Docs): status pill **Online** with the response time in milliseconds. **Disabled** means the server returned 404 (MCP off). **Offline** means unreachable or an error.
2. In the same card, open **Connect Claude Desktop** and follow the tab for your OS (macOS, Windows, Linux). It shows the config file path and the config block to paste. The block itself is rendered by the page and is not in the Markdown source, so it is not reproduced here. Point the client at:
   `https://app.infrasity.com/api/mcp`
3. Restart the client. Ask: "List my sprints in ContentHub".
4. Your browser opens. Sign in with your normal account and approve access.
5. Expected (Docs, not verified by me): the assistant returns your sprints. In Settings, **Your connections** lists the app with **Connected** date, **Active tokens**, **24h calls** and **Last used**.

If the browser then shows "Site can't be reached" (Docs): this is expected. The client already received its token. Close the tab.

No token goes in an environment variable for this path, because the client stores what it needs. If you do test the endpoint by hand with any bearer credential in the future, keep it in an environment variable, never inline:

```bash
# NOT VERIFIED. Illustration only: the docs do not describe issuing a token for manual use.
# Header format and body are standard MCP over HTTP, inferred, to confirm.
export CONTENTHUB_MCP_TOKEN="<token-from-your-oauth-client>"   # placeholder
curl -sS -o /dev/null -w "%{http_code}\n" \
  -X POST "https://app.infrasity.com/api/mcp" \
  -H "Authorization: Bearer $CONTENTHUB_MCP_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"ping"}'
```

Expected output: not documented. Documented status codes for this endpoint are only `404` (MCP disabled) and `405` (GET or DELETE; Allow: POST, OPTIONS). Do not open the endpoint in a browser; GET returns 405.

## Scopes

The docs publish no OAuth scope names and no per-scope endpoint mapping. Do not guess scope strings in a client config. What the docs do define is access by account and company, shown below.

| Access rule | Effect | Source |
| --- | --- | --- |
| Company scoping | You only see and modify your own company's data, enforced per tool on the server | Docs |
| Read tools | Never require confirmation | Docs |
| Seven confirm-gated tools: `update_sprint`, `delete_sprint`, `update_topic`, `delete_topic`, `set_ga_property`, `set_integration_defaults`, `update_settings` | Without `confirm: true` they return a preview and change nothing | Docs |
| Other write tools: `create_sprint`, `create_topic`, `move_topic`, `create_geo_cluster`, `add_geo_cluster_prompts`, `scan_distribution_topic`, `decide_distribution_recommendation`, `check_distribution_llm_citation` | Run immediately, no server-side confirmation | Docs |
| Distribution tools (e.g. `get_distribution_overview`) | "Not enabled" error unless Distribution is enabled for your account (today Infrasity accounts only) | Docs |
| Scope tools (`get_scope`, `list_scope_history`, `get_scope_config`) | Infrasity accounts only, "not found" for everyone else. `get_scope_config` limited to Infrasity agency access | Docs |
| Infrasity staff accounts | Can access data across companies for support, derived from the signed-in account, cannot be requested by a client | Docs |

Per-tool-to-role mapping beyond the above: not documented (to confirm).

## Troubleshooting 401 and 403

The docs never mention 401 or 403 for MCP. The only documented HTTP codes are 404 and 405. The table below mixes documented symptoms (marked Docs) with likely causes (marked inferred, to confirm). Do not quote the inferred rows to customers as product behaviour.

| Symptom | Likely cause | Check or fix | Basis |
| --- | --- | --- | --- |
| `404` from `/api/mcp` or the OAuth endpoints; card says **Disabled** | MCP switched off on this server (`MCP_ENABLED`) | Settings, Integrations, **Re-check**. Ask your Content Hub contact | Docs |
| Card says **Offline** | Server unreachable or returned an error | **Re-check**, then **Retry** or **Open health URL** (shown when Offline or Disabled) | Docs |
| `405 Method not allowed` | You used GET or DELETE (for example, opened it in a browser) | Use POST. Check server health with **Re-check** instead | Docs |
| Browser did not open for sign-in | Automatic launch blocked | Look for a link in Claude's response, or check OS default browser | Docs |
| Connection stopped working | More than 30 days since last refresh, or you revoked access | Repeat the connection steps and approve again | Docs |
| `401` (missing or invalid credential) | No token sent, malformed `Authorization: Bearer <token>` header (header format), token expired, or token revoked | Reconnect through the client. Confirm the app still appears under **Your connections**. If absent, it was revoked | Inferred, to confirm |
| `401` after a long gap | Refresh window of 30 days passed | Re-run sign-in and approval | Docs (30 days); the 401 status is inferred |
| `401` with a valid token on the wrong host | Wrong environment; token issued by a different server | Confirm the endpoint URL matches the server you signed in to | Inferred, to confirm |
| `401` with a correct token and good header | Clock skew affecting token validation | Check the machine clock is synced (`date -u` against a time source). Whether the server tolerates skew is not documented | Inferred, to confirm |
| `403` or "not enabled" on Distribution tools | Account not enabled for Distribution | Not fixable by re-authenticating; account setting | Docs (error text), the 403 mapping is inferred |
| "Not found" on Scope tools | Not an Infrasity account | Expected; these tools are not for customers | Docs |
| Rate limit reached | Over 120 calls per minute or 2,000 per hour on one connection | Wait a moment and retry; look for a runaway loop. Whether it returns 429 is not documented | Docs (limits), status inferred |
| Tool returned a preview and changed nothing | Confirm-gated tool called without `confirm: true` | Repeat the call with `confirm: true` | Docs |
| Sign-in page rejects the email | Personal domain (Gmail, Yahoo, Hotmail, Outlook, etc.) | Use a work email. A Google Workspace account on your company domain works with **Continue with Google** | Docs |
| "Invalid email or password." | Wrong combination | Retry, or use Continue with Google | Docs |
| "An account with this email already exists." | Sign-up with an existing email | Sign in instead | Docs |
| "Account created, but sign-in failed. Try logging in from the sign-in page." | Automatic sign-in after sign-up failed | Log in from the sign-in page | Docs |

Differences, in one line each (inferred, standard HTTP meaning, to confirm for Content Hub): 401 means "I do not know who you are", fix the credential; 403 means "I know you, but this is not allowed", fix the account or role, not the token.

## Rotation and revocation

Docs describe revocation and silent refresh only. There is no documented manual rotation, second token, or expiry warning.

### Revoke (Docs)
1. Settings, Integrations, **AI Connections (MCP)**, **Your connections**.
2. Click **Revoke** next to the app and confirm the prompt ("The app will immediately lose access").
3. Optionally also remove the server entry from your MCP client's own configuration.

### Rotation without downtime
- MCP OAuth: rotation is automatic via silent refresh. No action needed (Docs). A second parallel token for a service: not documented (to confirm).
- To force a fresh grant (general procedure, to confirm product behaviour): revoke the app, then reconnect and approve again. Expect a short gap for that client.
- Dev Intelligence key (Docs for the mechanics): **Generate key** adds another key (an organization can hold several); deploy the new key to your site; confirm in the key list that **Last used** moves to the new key; then revoke the old key with the trash button. Revoking stops every site using that key. Whether keys overlap safely during the switch is implied by multiple keys being allowed, but to confirm.

### Expiry warnings
None documented. The **Your connections** table shows **Last used** and **Active tokens**, which can help you spot stale connections (Docs for the columns; using them for hygiene is a suggestion).

### After a leak
General procedure; product-specific steps marked.
1. Revoke immediately. MCP: **Revoke** in Your connections (Docs). Dev Intelligence key: trash button (Docs).
2. Check what happened. Docs: every tool call is logged with what was accessed or changed, when, and through which connection. How a customer reads that log is not documented (to confirm). **Your connections** shows **24h calls** and **Last used** per app (Docs).
3. Review write actions made in that window, especially the eight no-confirmation write tools listed under Scopes.
4. If an account password may be exposed, change it. A password reset flow is not described in the sources (to confirm).
5. Reconnect with a fresh approval, and remove the leaked secret from the place it leaked (repository history, chat, logs).
6. Tell your Content Hub contact if the account is a company-wide admin one (inferred, to confirm).

## Security checklist

Confirmed by the docs:
- [ ] MCP uses OAuth; there is no API key for it. If someone asks you to paste a key for MCP, treat it as wrong.
- [ ] Review what the assistant proposes before approving a tool call for the eight write tools with no server-side confirmation.
- [ ] Use `confirm: true` only after reading the preview from the seven gated tools.
- [ ] Revoke connections you no longer use (**Revoke** in Your connections), and remove the entry from the client config.
- [ ] Use a work email; personal addresses are blocked.
- [ ] Dev Intelligence key: environment variable or Cloudflare secret, never client-side code or a repository. Copy it when generated, it is shown in full once.
- [ ] Every tool call is logged server-side.
- [ ] Stay under 120 calls per minute and 2,000 per hour per connection.

General practice, not stated in the docs (apply, but do not cite as product behaviour):
- [ ] Never put tokens in URLs or query strings, front-end bundles, mobile apps or screenshots.
- [ ] Turn on secret scanning in your repository host.
- [ ] Least privilege: connect with an account that has only the data access you need. Whether roles narrow MCP access is not documented.
- [ ] Do not share one connection between people or machines.

## Facts needing confirmation

1. Whether any credential exists for scripts, CI or server apps (service account, API key, headless OAuth) for MCP. The docs say only that no API key exists.
2. OAuth scope names and which tools each unlocks. None published.
3. Exact lifetime of an access token ("short-lived"), and whether the 30 days is a rolling window from last use or a fixed cap.
4. HTTP status and body for a missing, expired, revoked or malformed token (401 expected?), for a valid token without access (403 or an error in the tool result?), and for rate limiting (429?).
5. The `Authorization` header format the server expects, and whether manual bearer use is supported at all.
6. The config block shown in Settings (rendered by a component, not in the Markdown source).
7. Whether the OAuth endpoints are discoverable (for example standard metadata paths) and their URLs.
8. Clock skew tolerance.
9. How customers read the audit log of tool calls.
10. Web app session length, password reset flow, and any SSO/OIDC support for customer workspaces. The sign-in docs list only Google and email plus password.
11. Whether there is a manual "second token" or overlap mechanism for rotation, and any expiry warning or notification.
12. Dev Intelligence key expiry, and whether the `infra_live_` key prefix implies a test environment key exists.
13. Whether the same company can have multiple MCP connections per user, and what **Active tokens** counts.
14. Real 401/403 reports from tickets: none were supplied. Provide ticket text to replace the inferred rows.

## Limits of this run

- I did not authenticate, call the endpoint, or open the live site; all content comes from the local Markdown copies of the docs.
- Every example is NOT VERIFIED.
- No ticket data, no spec and no auth design doc were available.
