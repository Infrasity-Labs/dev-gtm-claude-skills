# Content Hub errors and failure modes (draft reference)

Run on: the public docs at https://app.infrasity.com/docs, snapshot of 2026-12-31 (75 pages saved in docs/). Pages were read from the saved Markdown; no live site, API, MCP endpoint or sign-in was used.

## Read this first: there is no error code list

The docs define no product error codes (nothing like E1042) and no OpenAPI spec or CLI output was supplied. What the docs do contain is:

- A few HTTP status codes: `404`, `405` (MCP endpoint), and `202`, `400`, `413`, `429`, `502`, `503` (docs gap endpoint).
- UI messages quoted in the docs (sign-in, Google connections, Referrals, Settings, blog source, Notifications).
- MCP behaviours described in prose without message text: the confirmation preview, the "not enabled" error, "not found", and the rate limit.

So this file documents the **message strings and statuses as the docs quote them**, labelled by source. The `ID` in the index is a stable anchor for this document only. It is not a product error code, and engineers should not treat it as one. Where the docs describe a failure but quote no exact text, it is in the "lacking known text" list, not documented.

No frequency evidence exists (no search logs, tickets, or analytics were provided), so entries are grouped by user journey, not ranked by frequency. Evidence for each is "docs mention only". To rank them, export search queries with zero results, support tickets tagged with these messages, and MCP server logs of 404, 405 and rate-limit responses.

Example labels: **captured** means copied from a docs page that shows real output; **constructed** means written by me from the docs' description and not seen from a live system. Retry advice appears only where the source says so.

## Index

| ID (anchor) | Where it shows | Class | Retryable (per docs) | Summary |
|---|---|---|---|---|
| [mcp-disabled-404](#mcp-disabled-404) | MCP endpoint, Settings card | Config error (server) | Not stated; ask your contact | `404` from the health check; MCP card says Disabled |
| [mcp-offline](#mcp-offline) | Settings MCP card | Service error | Retry offered in UI | Server unreachable or returned an error |
| [mcp-get-405](#mcp-get-405) | MCP endpoint in a browser | Caller error | No; use POST | `405 Method not allowed` on GET or DELETE |
| [mcp-site-cant-be-reached](#mcp-site-cant-be-reached) | Browser after OAuth sign-in | Expected, not an error | n/a | "Site can't be reached" after sign-in |
| [mcp-browser-not-opening](#mcp-browser-not-opening) | Client sign-in | Config error (client or OS) | Not stated | Sign-in page does not open |
| [mcp-connection-stopped](#mcp-connection-stopped) | MCP client | Caller error (expired or revoked) | Re-connect | Token expired after 30 days or revoked |
| [mcp-rate-limit](#mcp-rate-limit) | MCP calls | Caller error | "wait a moment and try again" | 120 per minute, 2,000 per hour per connection |
| [mcp-confirm-preview](#mcp-confirm-preview) | 7 MCP write tools | Caller error (by design) | Repeat with `confirm: true` | Preview returned, nothing changed |
| [mcp-feature-not-enabled](#mcp-feature-not-enabled) | Distribution tools | Config error (account) | Not stated | "not enabled" error |
| [mcp-scope-not-found](#mcp-scope-not-found) | Scope tools | Config error (account) | No | "not found" for non Infrasity accounts |
| [auth-work-email](#auth-work-email) | Sign in and sign up | Caller error | Use a work email | Personal email blocked |
| [auth-invalid-credentials](#auth-invalid-credentials) | Sign in | Caller error | Yes, re-enter | "Invalid email or password." |
| [auth-account-exists](#auth-account-exists) | Sign up | Caller error | Sign in instead | Email already registered |
| [auth-autosignin-failed](#auth-autosignin-failed) | Sign up | Service error | Sign in manually | "Account created, but sign-in failed..." |
| [gsc-no-sites](#gsc-no-sites) | Settings, GSC row | Config error | Not stated | "No verified sites found for this account." |
| [ga4-no-properties](#ga4-no-properties) | Settings, GA4 row | Config error | Enter ID manually | "No GA4 properties found for this account." |
| [google-reconnect-banners](#google-reconnect-banners) | Referrals | Config error (expired token) | Retry button, Reconnect | Google session expired or revoked |
| [referrals-no-data](#referrals-no-data) | Referrals page sheet | Service or config | Not stated | "No data available for this page in the selected range." |
| [gsc-write-access](#gsc-write-access) | Checklist actions | Config error | Re-connect with write access | Connection needs write access |
| [blog-detect-failed](#blog-detect-failed) | Add Blog Source | Config error | Provide feed URL | No posts found by Detect |
| [slack-not-connected](#slack-not-connected) | Notifications | Config error | Connect Slack | Alert rules disabled |
| [onboarding-eval-failed](#onboarding-eval-failed) | Onboarding wizard | Service error | Results appear later | Quick evaluation failed |
| [geo-low-data](#geo-low-data) | GEO Overview | Not an error | Re-run the scan | Low data chip, engine possibly failed |
| [empty-dashboards](#empty-dashboards) | Several dashboards | Config error or timing | Wait, widen range | Empty until a source is connected |
| [docs-gap-status](#docs-gap-status) | Docs gap endpoint | Mixed | Not stated | 202, 400, 413, 429, 502, 503 |

---

## MCP connection and OAuth

<a id="mcp-disabled-404"></a>
### mcp-disabled-404: MCP returns 404 / card says Disabled

- **Message:** Status pill **Disabled**; red notice "MCP feature is not enabled on the server." (settings.md); under Your connections: "MCP is not enabled on this server." (security-and-access.md). HTTP status: `404`.
- **Meaning:** The health check got `404`, which the docs say means the `MCP_ENABLED` switch is off for this server. The endpoint and OAuth endpoints stay hidden until it is enabled.
- **Causes:** (1) MCP is not enabled on this deployment (the only cause the docs give). Other causes: cause to confirm.
- **Fix:**
  1. Open **Settings, Integrations, AI Connections (MCP)** and click **Re-check** to confirm the state.
  2. Ask your Content Hub contact to enable MCP on your server.
- **Example (constructed):** `POST https://app.infrasity.com/api/mcp` returns `404` while MCP is off. The response body is not documented: body to confirm.
- **Escalate:** If Re-check still says Disabled after your contact says MCP is on. Include the endpoint URL, the time, and a screenshot of the card.
- **Sources:** mcp-integrations/faq-and-troubleshooting.md, security-and-access.md, connecting-claude-desktop.md, settings.md.

<a id="mcp-offline"></a>
### mcp-offline: MCP card says Offline

- **Message:** Status pill **Offline**; the card also shows **Retry** and **Open health URL**. Exact notice text for the unreachable case: not quoted in the docs.
- **Meaning:** The server could not be reached or returned an error. The docs state this is different from Disabled.
- **Causes:** cause to confirm (the docs give no breakdown between network problems and server errors).
- **Fix:**
  1. Click **Re-check**, then **Retry**.
  2. Click **Open health URL** to see what the health check returns.
  3. If it stays Offline, contact your Content Hub contact.
- **Example:** none captured. Constructed: the status pill reads Offline and the response time is absent.
- **Escalate:** Persistent Offline. Include the health URL result and the time of the check.
- **Sources:** connecting-claude-desktop.md, settings.md.

<a id="mcp-get-405"></a>
### mcp-get-405: 405 Method not allowed

- **Message:** `405 Method not allowed`, with an `Allow: POST, OPTIONS` header.
- **Meaning:** `/api/mcp` accepts `POST` only. `GET` and `DELETE` return `405`. Opening the endpoint in a browser sends a GET.
- **Causes:** (1) Opening the URL in a browser. (2) A client or script using GET or DELETE.
- **Fix:**
  1. Do not open the endpoint in a browser; use an MCP client, which calls it with POST.
  2. To check the server is up, use **Re-check** on the MCP card in Settings.
- **Example (constructed from the docs, not captured):** `GET https://app.infrasity.com/api/mcp` returns `405 Method not allowed` and header `Allow: POST, OPTIONS`.
- **Escalate:** Not needed; this is expected behaviour.
- **Sources:** mcp-integrations/faq-and-troubleshooting.md.

<a id="mcp-site-cant-be-reached"></a>
### mcp-site-cant-be-reached: "Site can't be reached" after sign-in

- **Message:** "Site can't be reached" (a browser message, not Content Hub's).
- **Meaning:** Expected. The docs say Claude Desktop already received its token before that page loaded.
- **Causes:** The OAuth redirect lands on a page the browser cannot load. Why: cause to confirm.
- **Fix:**
  1. Close the tab.
  2. Return to your Claude Desktop chat and continue.
- **Example:** none captured.
- **Escalate:** If the chat then reports it is not connected, see [mcp-connection-stopped](#mcp-connection-stopped).
- **Sources:** mcp-integrations/faq-and-troubleshooting.md.

<a id="mcp-browser-not-opening"></a>
### mcp-browser-not-opening: Sign-in browser does not open

- **Message:** none quoted.
- **Meaning:** Some setups block automatic browser launches.
- **Causes:** (1) Automatic browser launch blocked in the setup. (2) OS default browser setting (docs suggest checking it).
- **Fix:**
  1. Look for a link in Claude's response and open it manually.
  2. Check your OS default-browser settings.
- **Example:** none.
- **Escalate:** Not specified by the docs.
- **Sources:** mcp-integrations/faq-and-troubleshooting.md.

<a id="mcp-connection-stopped"></a>
### mcp-connection-stopped: connection stopped working

- **Message:** none quoted.
- **Meaning:** Access tokens refresh automatically for up to 30 days. After that, or after a revoke, you must sign in again. (Settings footnote: tokens last 15 minutes and refresh automatically; revoke cuts access within seconds.)
- **Causes:** (1) More than 30 days since the last refresh. (2) Access was revoked. Other causes: cause to confirm.
- **Fix:**
  1. Repeat the connection steps in Connecting Claude Desktop.
  2. Sign in and approve access again.
  3. Check **Settings, Integrations, AI Connections (MCP), Your connections** to see whether the app is listed.
- **Example:** none captured.
- **Escalate:** If reconnecting fails, send your contact the error text your client shows, which the docs do not quote.
- **Sources:** faq-and-troubleshooting.md, security-and-access.md, settings.md.

<a id="mcp-rate-limit"></a>
### mcp-rate-limit: rate limit reached

- **Message:** not quoted in the docs. **Needs engineers:** the status code (likely `429`, but that is not in the docs, so do not publish it) and the response body.
- **Meaning:** Each connection is limited to **120 calls per minute** and **2,000 calls per hour**.
- **Causes:** (1) A runaway script or loop (the docs say normal conversation would rarely hit it).
- **Fix:**
  1. Wait a moment and try again (the docs' wording).
  2. Stop any loop or script making repeated calls.
- **Example:** none. Cannot be constructed without the response format.
- **Escalate:** Not specified.
- **Sources:** mcp-integrations/security-and-access.md.

<a id="mcp-confirm-preview"></a>
### mcp-confirm-preview: write tool returns a preview

- **Message:** a preview is returned; exact text and shape not quoted.
- **Meaning:** Seven tools enforce confirmation on the server: `update_sprint`, `delete_sprint`, `update_topic`, `delete_topic`, `set_ga_property`, `set_integration_defaults`, `update_settings`. Without `confirm: true` they return a preview and change nothing.
- **Causes:** The call omitted `confirm: true`. This is by design.
- **Fix:**
  1. Review the preview.
  2. Repeat the same call with `confirm: true`.
- **Example (constructed):** `update_topic` called with no `confirm` argument returns a preview and no change. Add `"confirm": true` to apply.
- **Note:** `create_sprint`, `create_topic`, `move_topic`, `create_geo_cluster`, `add_geo_cluster_prompts`, and the Distribution write tools run immediately with no server confirmation.
- **Escalate:** If a change is applied without `confirm: true` on one of the seven tools.
- **Sources:** security-and-access.md, available-tools.md, guides/faq.md.

<a id="mcp-feature-not-enabled"></a>
### mcp-feature-not-enabled: Distribution tool "not enabled"

- **Message:** a "not enabled" error (exact string not quoted).
- **Meaning:** Distribution is not enabled for your account. Today that is Infrasity accounts only (`infrasity.com` email domain), per the docs.
- **Causes:** (1) Your account is not Distribution-enabled.
- **Fix:** There is no self-service fix in the docs. Ask your Content Hub contact whether Distribution can be enabled.
- **Example:** none.
- **Escalate:** Include the tool name, for example `get_distribution_overview`.
- **Sources:** security-and-access.md, available-tools.md.

<a id="mcp-scope-not-found"></a>
### mcp-scope-not-found: Scope tool "not found"

- **Message:** "not found" (exact string not quoted).
- **Meaning:** `get_scope`, `list_scope_history`, `get_scope_config` are for Infrasity accounts only; others get "not found". `get_scope_config` is limited to Infrasity agency access.
- **Causes:** Using a non Infrasity account.
- **Fix:** None for customers; these tools are not available to them.
- **Escalate:** Not needed unless an Infrasity account sees it: cause to confirm.
- **Sources:** security-and-access.md, faq-and-troubleshooting.md.

## Sign in and sign up

<a id="auth-work-email"></a>
### auth-work-email: personal email blocked

- **Message (exact, by location):**
  - Sign in: `This platform is for business use only. Please sign in with your work email.`
  - Sign up: `Please use your work or company email to sign up.`
  - Continue with Google, personal account: `This platform is for business use only. Please sign up with your work email.`
- **Meaning:** The email domain is on a personal-provider blocklist (Gmail, Yahoo, Hotmail, Outlook, Live, MSN, AOL, iCloud, Proton, Yandex, GMX, Fastmail and similar).
- **Causes:** (1) A personal address such as gmail.com. (2) A Google account on a personal domain.
- **Fix:**
  1. Use your company email.
  2. With Google, use an account on your company domain (a Google Workspace account is fine).
- **Example (captured, as a screenshot described in the docs):** the Log in card showing a gmail.com address and the red message above.
- **Escalate:** If your work domain is blocked. Include the domain.
- **Sources:** getting-started/sign-up-and-sign-in.md.

<a id="auth-invalid-credentials"></a>
### auth-invalid-credentials

- **Message:** `Invalid email or password.`
- **Meaning:** The email and password combination is wrong.
- **Causes:** Not ordered by likelihood in the docs. Typo in either field; wrong email: cause to confirm. Password reset is not described in the docs.
- **Fix:** Re-enter both fields. Check you use the account you signed up with.
- **Example (constructed):** Log in form, red text "Invalid email or password."
- **Escalate:** Docs give no process: gap, see questions below.
- **Sources:** sign-up-and-sign-in.md.

<a id="auth-account-exists"></a>
### auth-account-exists

- **Message:** `An account with this email already exists.`
- **Meaning:** The sign-up email is registered.
- **Fix:** Go to the sign-in page and log in.
- **Example (constructed):** Create account form with that message under submit.
- **Sources:** sign-up-and-sign-in.md.

<a id="auth-autosignin-failed"></a>
### auth-autosignin-failed

- **Message:** `Account created, but sign-in failed. Try logging in from the sign-in page.`
- **Meaning:** The account exists but the automatic sign-in after creation did not work.
- **Causes:** cause to confirm.
- **Fix:** 1. Open the sign-in page. 2. Log in with the new email and password.
- **Example (constructed):** shown on the sign-up form.
- **Escalate:** If manual login also fails with "Invalid email or password.".
- **Sources:** sign-up-and-sign-in.md.

## Integration connection failures

<a id="gsc-no-sites"></a>
### gsc-no-sites

- **Message:** `No verified sites found for this account.` Related: when no company domain matches, the line says it found no match and asks you to select manually (exact text not quoted).
- **Meaning:** The Google account used lists no Search Console properties.
- **Causes:** (1) You signed in with a Google account that does not have access to the property. Other causes: cause to confirm.
- **Fix:**
  1. Click **Reconnect** and sign in with the Google account that has access to your Search Console property.
  2. Choose the property under **Connected Site** and click **Save**.
- **Example (constructed):** GSC row with the message and an empty dropdown.
- **Escalate:** Not specified.
- **Sources:** integrations/connect-google-search-console.md, settings.md.

<a id="ga4-no-properties"></a>
### ga4-no-properties

- **Message:** `No GA4 properties found for this account.` The field placeholder is `Enter GA4 Property ID (e.g., 123456789)`.
- **Meaning:** The Google account lists no GA4 properties, for example because it lacks Admin access on the property.
- **Causes:** (1) The account lacks Admin access on the property.
- **Fix:**
  1. Find the numeric property ID in GA4.
  2. Paste it into **GA4 Property ID** and click **Save**.
  3. Or click **Reconnect** and use an account with access.
- **Example (constructed):** GA4 row with the message and an ID field.
- **Sources:** integrations/connect-ga4.md, settings.md.

<a id="google-reconnect-banners"></a>
### google-reconnect-banners: Google session expired or revoked

- **Message (exact):**
  - `Your Google Analytics session has expired or been revoked. Reconnect in settings to restore data.` (banner **Reconnect GA4**)
  - `Your Google Search Console session has expired. Reconnect in settings to restore search metrics.` (banner **Reconnect GSC**)
  - For other errors the link reads **Settings** and **Technical details** shows the raw error.
- **Meaning:** The stored Google token expired or was revoked. The banner replaces the data.
- **Causes:** (1) Token expired. (2) Access revoked in your Google account.
- **Fix:**
  1. Click **Retry** once (the banner has it).
  2. Open Settings, Integrations, and click **Reconnect** on that row.
  3. Complete Google sign-in, pick the property, **Save**.
- **Example (captured text, constructed layout):** banner with text above, **Retry** button and a Settings link.
- **Escalate:** For other errors, send the **Technical details** text.
- **Sources:** performance-reporting/referrals.md, connect-ga4.md, connect-google-search-console.md.

<a id="referrals-no-data"></a>
### referrals-no-data

- **Message:** `No data available for this page in the selected range.` Partial failure: notice above tiles starting `GSC: ...` or `GA4: ...`.
- **Meaning:** Neither source returned data for that page and range (page-detail sheet, last 28 days).
- **Causes:** (1) One source failed (notice shows which). (2) Little tracked history. Other causes: cause to confirm.
- **Fix:** 1. Widen the date range. 2. Check the connection under Settings, Integrations. 3. Hit **Refresh** on Referrals (data does not update live on every view).
- **Sources:** performance-reporting/referrals.md.

<a id="gsc-write-access"></a>
### gsc-write-access

- **Message:** the actions "tell you the connection needs write access" (exact text not quoted).
- **Meaning:** **Resubmit sitemap** and **Indexing API (experimental)** need extra permission; the default connection is read only.
- **Fix:** 1. In Checklist, click **Connect Google account** (or **Connect the owner's Google account**). 2. On Google's screen pick an account that is a verified owner of the property.
- **Sources:** connect-google-search-console.md.

<a id="blog-detect-failed"></a>
### blog-detect-failed

- **Message (exact):**
  - `No links found. This site may use JavaScript rendering. Provide a sitemap or RSS URL below.`
  - `No blog posts found at this URL. Try providing a sitemap or RSS URL directly.`
- **Meaning:** Detect found no feed or sitemap posts. A **Provide a feed URL directly** box appears.
- **Causes:** (1) The site renders its blog with JavaScript. (2) The URL is the homepage and not the blog index. (3) No posts at the URL.
- **Fix:** 1. Use the blog index URL. 2. Enter the **Sitemap URL** or **RSS Feed URL**, click **Try Feed URL**.
- **Example (constructed):** URL `https://example.com/blog`, error above, fallback box with `https://example.com/sitemap.xml`.
- **Sources:** integrations/connect-blog-cms.md.

<a id="slack-not-connected"></a>
### slack-not-connected

- **Message:** `Connect Slack first to enable alert rules.` Related: "No channel selected".
- **Meaning:** Alert rules are disabled until Slack is connected and a channel is picked.
- **Fix:** 1. Connect Slack in Settings, Notifications. 2. **Change channel** and pick one. 3. Create the rule.
- **Note:** a rule cannot fire until its cluster's next scan.
- **Sources:** settings/notifications.md.

<a id="onboarding-eval-failed"></a>
### onboarding-eval-failed

- **Message:** an error is shown with `Full results will still appear on the dashboard.` (error text itself not quoted).
- **Meaning:** The quick evaluation (about 30 seconds) failed; the full evaluation runs in the background.
- **Fix:** Continue with **Next: Add Competitors**; check the GEO Overview later.
- **Sources:** getting-started/onboarding.md, guides/set-up-your-workspace.md.

## Empty dashboards and data health

<a id="geo-low-data"></a>
### geo-low-data

- **Message:** **Low data** chip, "only N prompts", rate shown as a dash. Also "Scans and data look healthy." and **Needs attention** items: Target domain looks wrong, Owned URLs split, clusters not tracked, No recent scan (last scan over 5 days ago).
- **Meaning:** Too few answers to trust a rate (fewer than the larger of 30 answers or 3% of all).
- **Causes:** (1) Short date range. (2) Few scans. (3) The engine may have failed to return answers if every prompt shows not cited on it.
- **Fix:** 1. Widen the range. 2. Re-run the scan before acting on a drop.
- **Sources:** geo-dashboard/overview.md, guides/faq.md.

<a id="empty-dashboards"></a>
### empty-dashboards

- **Message:** none; blank charts or tables. Also a dash character under Freshness for unpublished topics, `0` MSV when not yet fetched.
- **Meaning:** Most dashboards are empty until a source is connected. Referrals stays empty without Search Console and GA4.
- **Causes (docs order):** (1) No source connected yet. (2) Data takes time after the first connection. (3) Date range too narrow on a fresh site. (4) Topic not yet live (Freshness) or MSV not fetched.
- **Fix:** 1. Connect Blog, Search Console, GA4 (see Set up your workspace). 2. Check the connection page for the source. 3. Widen the range. 4. Press **Refresh** on Referrals.
- **Sources:** guides/set-up-your-workspace.md, quick-start-guide.md, referrals.md, guides/faq.md.

## HTTP statuses from the docs-gap endpoint

<a id="docs-gap-status"></a>
### docs-gap-status

This endpoint is aimed at AI agents. Messages are the docs' meanings, not response bodies.

| Status | Docs' meaning | Class |
|---|---|---|
| `202` | Accepted; `status` is `created`, `duplicate` or `notified` | Success |
| `400`, `413` | Report invalid or too large | Caller error |
| `429` | Too many reports from this address | Caller error |
| `502`, `503` | Delivery failed, or reporting is not configured | Service error |

- **Fix:** For 400/413 check limits: `question` 8 to 500 characters, `searched` 10 entries of 300 characters, `agent` 80, `source_page` 300, `notes` 1000. For 429 slow down (retry timing not stated). `503` is returned if neither `GITHUB_TOKEN` nor `DOCS_GAP_SLACK_WEBHOOK_URL` is set (maintainers).
- **Example (captured from the docs):** the `curl -X POST .../docs/api/docs-gap` request with fields `question`, `searched`, `agent`. Response bodies are not shown.
- **Sources:** guides/when-the-docs-dont-have-the-answer.md.

---

## Lacking known text or causes (move to engineering)

| Failure | Evidence | Question for maintainers |
|---|---|---|
| MCP rate limit | Limits stated (120 per minute, 2,000 per hour); no response shown | HTTP status, body, any `Retry-After` header? |
| MCP confirmation preview | Behaviour described | Exact preview payload and wording? |
| MCP "not enabled" and "not found" | Phrases only | Exact error strings and codes? |
| Other MCP errors (tool failures, invalid arguments, expired token) | None | Is there an error enumeration or JSON-RPC code list? |
| Offline status | Pill only | What error does the health check return per cause? |
| OAuth sign-in failures | Only "Site can't be reached" | What errors can the consent screen or token endpoint return? |
| Google OAuth failures at Connect | None | Messages when consent is denied or the callback fails? |
| Resubmit sitemap and Indexing API failures | "needs write access" paraphrase | Exact messages? |
| Failed scans, "No recent scan" cause | Overview items | Why scans fail; where to see engine errors? |
| Sync failures for blog sources (Manual, Daily, Weekly) | None | Sync error messages and states? |
| Slack webhook errors, test report failures | Only success text `Sent - N issues flagged.` quoted | Failure messages? |
| Password reset | None | Is there a reset flow and message? |
| Product error codes (E-style) | None exist in the docs | Is there an error table in code, OpenAPI spec or logs? |

## Message improvement suggestions

1. MCP responses (`404`, `405`, rate limit, "not enabled", "not found") should carry a stable error code and a docs URL, for example a link to the anchors in this file.
2. Rate limit response should state which limit (minute or hour) and when to retry.
3. `404` for MCP off is indistinguishable from a wrong URL; the body should say "MCP is not enabled on this server" and point to the Disabled card.
4. Confirmation preview should say "Repeat with `confirm: true` to apply" in the response itself.
5. "Distribution not enabled" and Scope "not found" should say the tool is not available for this account type, and whom to ask. "Not found" hides a permission cause.
6. Google reconnect banners are good (state cause and fix). Make the GSC banner mention "or revoked", as the GA4 one does.
7. `Invalid email or password.` should link to a password reset, if one exists.
8. `Account created, but sign-in failed.` should offer a sign-in link.
9. Blog detect errors should name the Sitemap URL and RSS Feed URL fields.
10. Connection failure messages (Offline) should show the underlying reason, not only a pill.
11. Consistent copy: "MCP feature is not enabled on the server." and "MCP is not enabled on this server." describe the same state with different text.

## Limits of this run

- Only the saved docs were read. The MCP Troubleshooting section inside the Connect Claude Desktop guide is an interactive component not present in the Markdown, so its messages are not covered.
- No live checks, tickets, search logs or analytics were available, so no frequency ranking was possible.
- All "constructed" examples are unverified against the live product.
