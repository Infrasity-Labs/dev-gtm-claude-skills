# Example run: Auth Guide

A recorded run of `/docs-auth-guide` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> People get 401s and do not know why. Write the auth guide for the Lattice Cloud API. The spec is api/openapi.yaml, tokens and scopes are in api/README.md, and tools/mock_cloud.py is a stand-in server you can call.

## The result

# Lattice Cloud API: authentication guide

> Lattice and all its data are made up (sample project). Examples were run against `tools/mock_cloud.py`, a stand-in server that mimics the status codes in `api/openapi.yaml`. Its response bodies are invented, and its behaviour is not proof of how a real Lattice Cloud behaves beyond what the spec states.

Sources: `api/openapi.yaml`, `api/README.md`, `docs/cloud/api.md`, `api/sdk-python/lattice_cloud.py`, `tools/mock_cloud.py`. No 401/403 support tickets exist in `data/support-tickets.csv`, so the failure causes below come from the spec and stand-in, not from reports.

## Overview

The Cloud API uses one credential type: a **bearer API token** created in Cloud settings (Settings, then API tokens). Send it on every request:

```
Authorization: Bearer <token>
```

Each token carries scopes: `plans:write`, `plans:approve`, `audit:read`. Limit: 60 requests per minute per token. No other method (OAuth, OIDC, SSO, basic auth) is in the source, so none is documented here.

Assumed callers (none were specified): scripts, CI jobs, and a server-side app. A user-facing/browser app is covered only as "do not put the token there".

Base URL: the spec says `https://api.lattice-demo.example`. Examples below use `$LATTICE_API`.

### Credential reference

| | API token |
|---|---|
| Who creates it | A user with access to Cloud settings (who exactly: to confirm) |
| Where | Settings, then API tokens (`docs/cloud/api.md`) |
| Lifetime | Not stated in the source (to confirm) |
| Who should use it | Server-side code: scripts, CI, backend services |
| Never use it for | Browser or mobile code, URLs, logs, committed files |

## Choose a credential

| Caller | Credential | Scopes to give it |
|---|---|---|
| Local script | API token in an env var | Only what the script calls |
| CI job | API token in the CI secret store, one per pipeline | e.g. `plans:write` for creating plans |
| Server app | API token in the server's secret manager | Least privilege per service |
| Approval bot | Separate API token | `plans:approve` (the approver must also be in the project policy, see 403 table) |
| Reporting / audit export | Read-only token | `audit:read` only |
| Browser or mobile app | **None available.** Call your own backend, which holds the token | n/a |

Whether OAuth or per-user tokens exist is not in the source (see confirmations).

## First authenticated call

1. In Cloud settings, open API tokens and create a token with `audit:read` (button names: to confirm).
2. Store it in an environment variable, never in the command history or a file in the repo:

```bash
export LATTICE_API="https://api.lattice-demo.example"   # or your stand-in, e.g. http://127.0.0.1:8900
read -rs LATTICE_TOKEN && export LATTICE_TOKEN             # paste the token; input is hidden
```

3. Call the audit events endpoint:

```bash
curl -i -H "Authorization: Bearer $LATTICE_TOKEN" "$LATTICE_API/v1/audit-events"
```

Expected on success (run against the stand-in on port 8969 with its demo writer token; body is the stand-in's invention, the spec gives no response schema):

```
HTTP/1.0 200 OK
Content-Type: application/json

{"events": []}
```

A create-plan call that needs `plans:write` (stand-in output, `id` and `status` are invented by the stand-in):

```bash
curl -i -X POST -H "Authorization: Bearer $LATTICE_TOKEN" -H "Content-Type: application/json" \
  -d '{"migration_sql":"select 1","target":"x"}' "$LATTICE_API/v1/projects/p1/plans"
# HTTP/1.0 201 Created
# {"id": "plan_822ae07d", "status": "pending"}
```

Python SDK (0.4.1) sends the same header: `Client(token, base_url=..., timeout=10.0)`, and raises `AuthenticationError` on 401 and `PermissionDeniedError` on 403.

## Scopes

The spec names three scopes and states the 403 reasons for two of the endpoints. Mapping:

| Scope | Unlocks | Source |
|---|---|---|
| `plans:write` | `POST /v1/projects/{project_id}/plans` | Spec: 403 "Token lacks plans:write" |
| `audit:read` | `GET /v1/audit-events` | Spec: 403 "Token lacks audit:read" |
| `plans:approve` | `POST /v1/plans/{plan_id}/approve` | **Inferred, to confirm.** The spec's 403 for this endpoint says "Approver not in project policy" and does not name the scope; the stand-in does require `plans:approve` |

Scopes do not stack beyond this table; no wildcard or admin scope is documented.

Note: `docs/cloud/api.md` lists `GET /migrations` and `POST /approvals/{id}`, which are not in the spec. Their auth requirements are unknown; the doc page needs reconciling with the spec.

## Troubleshooting 401 and 403

Rule of thumb: **401 = the server could not identify you (fix the credential or header). 403 = it identified you but you are not allowed (fix scopes or policy).**

Check first, which shows only the status code:

```bash
curl -s -o /dev/null -w "%{http_code}\n" -H "Authorization: Bearer $LATTICE_TOKEN" "$LATTICE_API/v1/audit-events"
```

| Symptom | Status | Likely cause | How to check |
|---|---|---|---|
| No header sent | 401 | Env var empty/unset, header dropped by proxy | `echo ${#LATTICE_TOKEN}` should be non-zero; `curl -v` and confirm the `Authorization:` line is sent |
| Header without `Bearer ` prefix | 401 | Token sent bare (verified on stand-in) | Header must be `Authorization: Bearer <token>` |
| Lowercase `bearer` | 401 on the stand-in | Scheme case. Real server behaviour: to confirm | Use `Bearer` exactly |
| Token in query string (`?access_token=`) | 401 | Only the header is accepted (verified on stand-in; do not do this anyway) | Move it to the header |
| Wrong or mistyped token | 401 | Stray newline/space/quotes when pasting; wrong value | `printf %s "$LATTICE_TOKEN" \| od -c \| tail -2` to spot trailing `\n` |
| Revoked or expired token | 401 (assumed, to confirm) | Token deleted or past expiry | Check the token in Settings, API tokens; create a new one |
| Wrong environment | 401 (assumed, to confirm) | Token from one environment used against another's base URL | Check `$LATTICE_API` matches where the token was created. The source describes one environment only |
| Clock skew | Not applicable as far as the source shows | Bearer tokens are not time-signed in the source | None needed; to confirm |
| Token lacks scope | 403 | Spec: "Token lacks plans:write" / "Token lacks audit:read" (verified on stand-in with a read-only token on create-plan and approve) | Compare the scope table above with the token's scopes in settings |
| Approver not in project policy | 403 on approve | Spec: "Approver not in project policy" | Check the project's approval policy (`docs/cloud/approvals.md`) |
| Too many requests | Status not in the spec | Limit is 60/min/token | Not documented; to confirm status code and headers |

Stand-in results for reference (read-only token: `audit:read` only): `GET /v1/audit-events` gave 200; `POST .../plans` gave 403; `POST /v1/plans/{id}/approve` gave 403.

## Rotation and revocation

Product mechanics are not in the source, so product-specific steps are marked.

**Rotate without downtime (general procedure)**
1. Create a second token with the same scopes (can a user hold several tokens at once? to confirm).
2. Deploy the new token to the secret store and roll out all callers.
3. Watch the audit log (below) until the old token stops being used.
4. Revoke the old token (revoke control in settings: to confirm).

Rotate on a schedule you choose and whenever someone with access leaves. Expiry and expiry warnings: not in the source (to confirm whether tokens expire and whether notice is sent). Limits are per token, so one token per caller also keeps rate limits separate.

**Revoke**: delete or revoke the token in Settings, API tokens (exact control: to confirm). Expect 401 afterwards (to confirm how quickly it takes effect).

**After a leak**
1. Revoke the token immediately (to confirm mechanics); do not wait to create the replacement.
2. Create a replacement and deploy it.
3. Review the audit log for activity you do not recognize: `GET /v1/audit-events` (needs `audit:read`), or the dashboard under Audit log (`docs/cloud/audit-log.md`). The source says the log records who planned, approved and applied each migration; whether it records the token used is not stated (to confirm).
4. Remove the secret from where it leaked (git history, logs, chat) and scan for other copies.
5. If a plan was created or approved by the leaked token, review and handle it per your approval policy.

## Security checklist

- [ ] Token only in an environment variable or secret manager, never in source control.
- [ ] Token only in the `Authorization` header, never in a URL (query strings land in logs and history).
- [ ] Never in browser, mobile or other client-side code; route through your backend.
- [ ] One token per caller, with only the scopes it needs (e.g. `audit:read` for reporting).
- [ ] Keep approval (`plans:approve`) tokens separate from plan-creation tokens (`plans:write`).
- [ ] Enable secret scanning on your repositories and CI logs (Lattice-side scanning: not in the source).
- [ ] Mask the token in CI output; do not run `curl -v` where logs are shared, as it prints the header.
- [ ] Review the audit log periodically (`GET /v1/audit-events?since=...` or dashboard).
- [ ] Respect the 60 requests/min/token limit; back off on errors.

## Facts needing confirmation

1. Who can create tokens and where exactly (button names, permissions).
2. Token lifetime, expiry behaviour and expiry warnings.
3. Whether multiple active tokens are allowed (needed for zero-downtime rotation) and how revocation works and how fast it takes effect.
4. Whether `plans:approve` is the scope for the approve endpoint (spec names only the policy in its 403).
5. Status code and headers when the rate limit is exceeded.
6. Whether `Bearer` is case-sensitive on the real server (stand-in rejects lowercase).
7. Status returned for expired/revoked tokens and for a token used against the wrong environment, and whether more than one environment exists.
8. Whether the audit log records which token performed an action.
9. Whether other auth methods (OAuth, OIDC, SSO, per-user tokens) exist.
10. Auth for `GET /migrations` and `POST /approvals/{id}` in `docs/cloud/api.md`, which are absent from the spec.
11. Real 401/403 ticket reports: none were provided.

## Limits of this run

Ran the stand-in on a random port (8969) and stopped it afterwards. The task text pointed at the default port 8791 in `api/README.md` and `examples/api-samples.md`; that was not used. The stand-in's demo tokens are not shown in the examples above except as stand-in context.
