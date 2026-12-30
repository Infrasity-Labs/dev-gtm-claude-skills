# Example run: Auth Guide

A recorded run of `/docs-auth-guide` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> People get 401s and do not know why. Write the auth guide for the Lattice Cloud API.

## The result

# Auth guide: Lattice Cloud API (api-reference/auth-guide-2026-12-29.md)

Based on sample data (FICTIONAL). Facts come from one line in `openapi-snippet.yaml`. Anything beyond that line is marked **to confirm**. Calls were checked only against a local stand-in server (statuses 200, 401, 403 matched what the stand-in was built to return); that is not evidence about the real API.

## Overview
The Lattice Cloud API accepts one kind of credential: a bearer API token created in Cloud settings. Each token has scopes (`plans:write`, `plans:approve`, `audit:read`) and is limited to 60 requests per minute (sample value). OAuth, OIDC and SSO for API calls are not documented in the source: to confirm. Token lifetime: unknown, to confirm.

## Choose a credential
Assumed callers (stated by us, not by the user): a script, CI, a server application, a user-facing application.
| Caller | Credential | Notes |
|---|---|---|
| Script run by a person | API token | Give it only the scopes the script needs |
| CI job | API token stored as a CI secret | One token per pipeline, so one can be revoked alone (revocation mechanics to confirm) |
| Your server application | API token in the server's environment | Never expose it to users |
| User-facing app (browser or mobile) | none directly | Call your own backend, which holds the token. Per-user credentials for this API: not documented, to confirm |

Credential details:
| Credential | Created by | Where | Lifetime | Use for | Never use for |
|---|---|---|---|---|---|
| API token | a Cloud user | Cloud settings (the exact menu is not in the source) | unknown, to confirm | server-side and CI calls | client-side code, URLs, logs, chat |

## First authenticated call
1. Create a token in Cloud settings with the `audit:read` scope (read-only, the safest first call).
2. Store it in an environment variable. Replace the placeholder; do not paste a real token into a shared document.
```bash
export LATTICE_TOKEN="<YOUR_API_TOKEN>"
```
3. Call the audit events endpoint.
```bash
curl -i "https://<API_HOST>/v1/audit-events" -H "Authorization: Bearer $LATTICE_TOKEN"
```
`<API_HOST>` is not in the source: to confirm.
4. Expected output: `HTTP/1.1 200 OK` followed by a JSON body. The body schema is not in the spec; constructed example: `{"events": []}`. Stand-in check: 200 with a valid test token.

## Scopes
| Scope | Likely unlocks | Status |
|---|---|---|
| `plans:write` | `POST /v1/projects/{project_id}/plans` (create plan) | inferred, to confirm |
| `plans:approve` | `POST /v1/plans/{plan_id}/approve` (approve plan) | inferred, to confirm |
| `audit:read` | `GET /v1/audit-events` (list audit events) | inferred, to confirm |

The spec lists the three scope names but does not map them to endpoints. Approving also requires the caller to be in the project policy (403 text: "Approver not in project policy").

## Troubleshooting 401 and 403
401 means the API did not accept who you are. 403 means it knows who you are and says no. The spec lists 401 only on create plan (`Unauthorized`) and 403 on approve (`Approver not in project policy`); other combinations are to confirm.
| Symptom | Likely meaning | Check (command) |
|---|---|---|
| 401 on any call | token missing, malformed, wrong or revoked | `curl -i <URL> -H "Authorization: Bearer $LATTICE_TOKEN"` and confirm the header starts with `Bearer ` and that `echo ${#LATTICE_TOKEN}` is not 0 |
| 401 with the right token | wrong environment or API host (production versus a test host) | confirm `<API_HOST>`; environments are not described in the source: to confirm |
| 401 after it worked earlier | expired or revoked token | create a new token; expiry rules unknown: to confirm |
| 403 on approve | caller not in the project policy (spec text) or missing `plans:approve` (inferred) | ask a project admin to check the policy; check scopes in Cloud settings |
| 403 on create plan or audit events | missing scope (inferred; these 403s are not in the spec) | compare the token's scopes with the table above |
| 429 | rate limit of 60 per minute per token | status code not in spec: to confirm; slow down |
| Clock skew | not applicable to opaque bearer tokens in general; whether Lattice signs tokens is unknown | to confirm |

## Rotation and revocation
General procedure, with product-specific steps marked:
1. Rotate: create a second token with the same scopes (can a project hold two? to confirm), deploy it to the secret store, switch callers, watch for 401 from old callers, then revoke the old token.
2. Revoke: delete or disable the token in Cloud settings (the control and its name are to confirm).
3. Expiry warnings: not described in the source: to confirm.
4. After a leak: revoke the token immediately, create a replacement, search the audit log with `GET /v1/audit-events` for activity by that token (whether events record the token used is to confirm), review plans created or approved in that window, and tell your security contact.

## Security checklist
- [ ] Token only in server-side code or a CI secret store, never in URLs, front-end bundles, logs or chat.
- [ ] One token per caller, with only the scopes it needs (least privilege).
- [ ] Secret scanning enabled on the repositories that deploy with the token (general practice, not product behaviour).
- [ ] Rotation schedule agreed with the owner of each caller.
- [ ] Audit log checked after any suspected leak.

## Facts needing confirmation
1. Token lifetime and expiry behaviour.
2. API host and environments.
3. The scope-to-endpoint mapping and which scope errors return 403 versus 401.
4. Whether multiple tokens can exist, and the revoke control.
5. Whether OAuth, OIDC or SSO exist for API access.
6. The status code returned at the rate limit.
