---
name: docs-auth-guide
description: "Writes an authentication guide covering credential types, scopes, a working first authenticated call, rotation and security notes. Use when asked 'document API auth', 'auth guide for developers' or 'people get 401 and do not know why'."
---

# Auth Guide

Role: The Claude Docs Lead. Folder: API Reference.

## When to use
Developers fail at the first authenticated call or do not know which credential to use. The owner has the auth design (API tokens, OAuth, OIDC, SSO) and wants a guide that gets a request through.

## Inputs
- Auth facts: credential types, how they are created, scopes, expiry, rate limits. If missing, ask for the auth design doc or the settings page.
- Typical callers: scripts, CI, a server app, a user-facing app. If unknown, state the assumed ones.
- 401 and 403 reports from tickets, if any.

## Steps
1. List every credential type and answer for each: who creates it, where, how long it lives, who should use it, and what it must never be used for.
2. Write the decision table 'which credential should I use' by caller type.
3. Write the shortest path to a first authenticated call: create credential, store it in an environment variable, make a call, expected success output.
4. Document scopes or roles in a table, with the endpoints each unlocks, taken from the spec. If the spec lists scopes but does not map them to endpoints, write the likely mapping and mark it 'inferred, to confirm'.
5. Write the failure table: 401 versus 403, expired, wrong scope, wrong environment, clock skew, header format. Give the diagnosis command or check for each.
6. Cover lifecycle: rotation without downtime, revocation, expiry warnings, and what to do after a leak. Where the product mechanics (second token, revoke button, expiry) are not in the source, write the general procedure and mark each product-specific step 'to confirm'.
7. Add security notes: never in URLs or client-side code, secret scanning, least privilege, audit log lookup. Cite only behaviour confirmed by the source.

## Output
Write `api-reference/auth-guide-<date>.md` with sections Overview, Choose a credential, First authenticated call, Scopes, Troubleshooting 401 and 403, Rotation and revocation, Security checklist; plus a list of facts needing confirmation.

## Done when
- [ ] A decision table maps caller types to credential types.
- [ ] The first call example uses a placeholder token and an environment variable, with expected output.
- [ ] The 401 versus 403 diagnosis table is present.
- [ ] Rotation, revocation and leak response sections exist, with product-specific mechanics that were not confirmed marked as such.
- [ ] Unconfirmed facts are listed separately.

## Do not
- Do not show real or realistic-looking secrets.
- Do not invent scope names or token lifetimes.
- Do not recommend patterns that put tokens in client-side code.
