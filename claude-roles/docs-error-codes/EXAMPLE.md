# Example run: Error Codes

A recorded run of `/docs-error-codes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> What does E1042 mean? Document our error codes and improve the error messages. Evidence is in data/support-tickets.csv, data/docs-search-queries.csv, api/openapi.yaml and docs/reference/exit-codes.md. tools/lattice reproduces E1042 when LATTICE_LOCK_HELD=1 is set. product-brief.md states what E1042 means.

## The result

# Lattice error codes

> Lattice and all its data are made up (sample project). CLI examples were produced by `tools/lattice`, a stand-in CLI (version string `1.0.0-rc1 (stand-in)`), not a real product. Do not read them as real product behaviour beyond what the cited files state.

Sources: `tools/lattice` (CLI source, line numbers cited), `api/openapi.yaml`, `docs/reference/exit-codes.md`, `product-brief.md`, `data/support-tickets.csv`, `data/docs-search-queries.csv`, plus `raw-exports-example/zendesk-tickets.csv`, `signals/github-issues.csv`, `signals/ai-questions.md`.

## Short answer: what does E1042 mean?
E1042 means a migration needs a lock that is already held by another session (`product-brief.md` line 13). See [E1042](#e1042).

## Index

Ordered by evidence of demand (E1042 first). Evidence counts are from the files listed.

| Code | Anchor | Class | Retryable | Exit / HTTP | Evidence | Summary |
| --- | --- | --- | --- | --- | --- | --- |
| E1042 | [#e1042](#e1042) | service/environment error (lock contention) | Yes, per the message ("then retry") | CLI exit 3 | 2 tickets (ids 5, 17), 33 searches (0 results, 0 clicks), +1 Zendesk ticket (102), 1 GitHub issue (#425), 1 AI question | Migration lock held by another session |
| E1001 | [#e1001](#e1001) | config error | Not stated in source | CLI exit 2 | none found | No database configured |
| E1002 | [#e1002](#e1002) | config error | Not stated in source | CLI exit 2 | none found | Unsupported database URL scheme |
| E2001 | [#e2001](#e2001) | caller error (migration SQL) / failed migration | Not stated in source | CLI exit 1 | none found | Migration failed and was rolled back |
| HTTP 401 | [#http-401](#http-401) | caller error (auth) | Not stated in spec | 401 | none found | Unauthorized |
| HTTP 403 | [#http-403](#http-403) | caller error (permission) | Not stated in spec | 403 | none found | Token or approver lacks permission |
| HTTP 409 | [#http-409](#http-409) | caller error (conflict) | Not stated in spec | 409 | none found | A plan for this migration hash exists |
| HTTP 422 | [#http-422](#http-422) | caller error (input) | Not stated in spec | 422 | none found | SQL could not be parsed |

Backlog rule: only E1042 has any ticket or search evidence. The others are documented because their exact message text exists in a source, and are listed after it in source order.

## E1042

- **Message:** `error E1042: the migration lock is held by another session. Wait for it to finish or end that session, then retry.` (`tools/lattice` line 86)
- **Meaning:** Lattice needs the migration lock to apply, and another session already holds it. Meaning confirmed by `product-brief.md` line 13.
- **Causes (ordered by likelihood):** the source confirms only one cause: another session holds the lock. Which sessions typically hold it (a second `lattice apply`, a CI job, a long-running apply) is **cause to confirm** with maintainers; the files do not say.
- **Fix:**
  1. Find the other session that is running a migration against the same database.
  2. Wait for it to finish, or end that session (both options come from the message).
  3. Run `lattice apply` again.
- **Example (captured, stand-in CLI):**
  ```
  $ LATTICE_LOCK_HELD=1 lattice apply
  error E1042: the migration lock is held by another session. Wait for it to finish or end that session, then retry.
  $ echo $?
  3
  ```
  `LATTICE_LOCK_HELD=1` is a switch of the stand-in CLI that forces this error; it is not a documented product setting.
- **Exit status:** the stand-in exits 3. `docs/reference/exit-codes.md` lists only 0, 1 and 2, so exit 3 is undocumented (see suggestions).
- **Escalate:** if the error repeats and you are sure no other session is running, contact support with: the full error line, `lattice version`, the database type and version, and what else (CI jobs, other terminals) touches the database. Whether stale locks can exist and how to clear them is **cause to confirm** (question 1 below).
- **Where users looked:** both tickets came from `/docs/reference/exit-codes`, which does not mention E1042. Link the message to this page.

## E1001

- **Message:** `error: no database. Set DATABASE_URL or db in lattice.yaml (E1001)` (`tools/lattice` line 39)
- **Meaning:** Lattice found no database URL.
- **Causes:** neither `DATABASE_URL` is set nor `db` in `lattice.yaml`. (`db: ${DATABASE_URL}` with the variable unset resolves to empty in the stand-in, line 36.) Likelihood order: cause to confirm.
- **Fix:** 1. Export `DATABASE_URL`. `DATABASE_URL` works for every driver (`product-brief.md`). 2. Or set `db` in `lattice.yaml`. 3. Re-run the command.
- **Example (captured, stand-in):** `$ lattice apply` with `DATABASE_URL` unset prints the message above, exit 2.
- **Escalate:** if `DATABASE_URL` is set and the error persists, send the output of `env | grep DATABASE`, with the password removed, and your `lattice.yaml`.

## E1002

- **Message:** `error: unsupported database URL scheme in '<url>' (E1002)` (`tools/lattice` line 42)
- **Meaning:** the URL scheme is not one the CLI accepts. The stand-in accepts `sqlite:///`, `postgres://`, `postgresql://` and `mysql://`; for the real product, supported databases are PostgreSQL 12 to 16, MySQL 5.7/8.0, and SQLite (beta) (`product-brief.md`).
- **Causes:** a typo in the scheme or a database type not supported. Order: cause to confirm.
- **Fix:** 1. Check the scheme at the start of `DATABASE_URL`. 2. Use one of the supported schemes. 3. Re-run.
- **Example (captured, stand-in):** `DATABASE_URL=foo://x lattice apply` gives `error: unsupported database URL scheme in 'foo://x' (E1002)`, exit 2.
- **Escalate:** include the URL scheme only (not credentials) and the database product and version.

## E2001

- **Message:** `error E2001: <file> failed and was rolled back: <database error>` (`tools/lattice` line 102)
- **Meaning:** a migration file failed. Its changes were rolled back (the product brief: "A failed migration rolls back").
- **Causes:** whatever the database error after the colon says; in the captured example, a SQL syntax error. Other causes: cause to confirm.
- **Fix:** 1. Read the file name and database error in the message. 2. Fix the SQL in that file. 3. Run `lattice plan`, then `lattice apply`.
- **Example (captured, stand-in):** a file `001.sql` containing `bad sql;` gives `error E2001: 001.sql failed and was rolled back: near "bad": syntax error`, exit 1 (matches "1: A migration failed" in `exit-codes.md`).
- **Escalate:** include the full message, the migration file (sanitised) and the database version. Note ticket 10 reports a partial index left after rollback; that is not tied to E2001 in any source.

## HTTP codes (Lattice Cloud API)

Message text is the spec's own response description (`api/openapi.yaml`). The spec has no response bodies or schemas, so all examples are **constructed**; the body shape is not defined. `$LATTICE_API` stands for the API base URL (spec server: `https://api.lattice-demo.example`). The spec gives no retry guidance for any of these.

### HTTP 401
- **Message:** `Unauthorized` (all three endpoints, lines 11, 16, 21)
- **Meaning:** the bearer API token is missing or not accepted. Auth is a bearer token created in Cloud settings (line 22).
- **Causes:** order to confirm: missing token, wrong token. 
- **Fix:** 1. Create an API token in Cloud settings. 2. Send it as `Authorization: Bearer <token>`. 3. Retry.
- **Example (constructed):** `curl -i -X POST $LATTICE_API/v1/projects/p1/plans` without a header, expected `HTTP/1.1 401`.
- **Escalate:** send the request path, time and token id (not the token).

### HTTP 403
- **Messages:** `Token lacks plans:write` (create plan), `Approver not in project policy` (approve plan), `Token lacks audit:read` (list audit events).
- **Meaning:** the caller is authenticated but lacks permission. Scopes: plans:write, plans:approve, audit:read (line 22).
- **Fix:** 1. Match the message to the scope or policy. 2. Create a token with the missing scope, or ask a project admin to add the approver to the project policy. 3. Retry.
- **Example (constructed):** `POST $LATTICE_API/v1/projects/p1/plans` with a token without plans:write, expected 403.
- **Escalate:** send the endpoint, the token's scopes, and the project id.

### HTTP 409
- **Message:** `A plan for this migration hash exists` (create plan)
- **Meaning:** a plan for the same migration already exists. How to fetch the existing plan is **cause to confirm** (the spec has no get-plan endpoint).
- **Fix:** 1. Do not resubmit the same migration. 2. Use the existing plan, or change the migration SQL if you need a new one.
- **Example (constructed):** a repeated `POST $LATTICE_API/v1/projects/p1/plans` with identical `migration_sql`, expected 409.
- **Escalate:** send the project id and migration hash if you cannot find the existing plan.

### HTTP 422
- **Message:** `SQL could not be parsed` (create plan)
- **Meaning:** `migration_sql` in the request was not valid for the parser. Which dialects it parses is **cause to confirm**.
- **Fix:** 1. Check the `migration_sql` value for syntax errors. 2. Test it locally with `lattice plan`. 3. Resubmit.
- **Example (constructed):** `POST` with `{"migration_sql": "bad sql;", "target": "postgres"}`, expected 422.
- **Escalate:** send the SQL (sanitised) and `target`.

## Codes lacking known causes (not documented yet)

| Item | Evidence | Why not documented | Question for maintainers |
| --- | --- | --- | --- |
| Apply timeout message | Ticket 4: "Migration timed out after 30s, where do I change the timeout?"; 31 searches for "timeout" | No source gives the exact message or a code. Only known fact: `apply.timeout` in `lattice.yaml`, default 30s (`product-brief.md`). `docs/reference/config.md` describes it as only "How long to wait". | What is the exact timeout message and code, and its exit status? |
| Rate limit (429) | `api/openapi.yaml` line 23: 60 requests per minute per token | No 429 response is in the spec, so no message text | What status and body come back, and is there a retry-after header? |
| Rollback leaving partial index | Ticket 10, 14 searches "partial index rollback" (0 results) | No error message in any source | Is it an error or expected behaviour? Which message appears? |
| Exit code 3 | CLI source line 86 | `exit-codes.md` omits it | Is exit 3 final for 1.0, and what else uses it? |
| E1042 causes | Tickets 5, 17 | Only the one cause is known | Which sessions hold the lock, can a lock go stale, and how to clear one? |

## Message improvement suggestions

1. **E1042:** add the docs URL and name the fix: `error E1042: the migration lock is held by another session. Wait for it to finish or end that session, then run lattice apply again. Details: https://<docs-site>/docs/reference/error-codes#e1042`. Add the holder's identity (session id or start time) only if the product can supply it, which is to confirm.
2. **E1001:** the message already names the fix; add the docs link and the same `error E1001:` prefix. It currently reads `error: ... (E1001)`, unlike E1042 and E2001 which use `error E####:`. Same for E1002. Make all four use one format with the code first.
3. **E1002:** list the accepted schemes in the message.
4. **E2001:** end with `Run lattice plan to check the SQL` and a docs link.
5. **Timeout:** once the message is known, name `apply.timeout` in `lattice.yaml` and its default of 30s.
6. **Exit codes page:** add E-code lookup, exit 3 (once confirmed), and a link to this page. Tickets 5 and 17 and the 33 zero-result searches for "error E1042" came from or targeted that page and found nothing; add `E1042` as searchable text.
7. **HTTP errors:** the spec only has one-line descriptions and no body. Add a JSON error body with a stable code and a link to the right anchor here.

## Limits and not verified
- Lattice, its CLI, tickets and data are made up. The CLI is a stand-in; examples marked captured were run against it on 2026-12-30.
- The Cloud API was not called (no server started); HTTP examples are constructed.
- The text of stand-in messages is the only "source" for E1001, E1002 and E2001; there is no ticket or search evidence for them.
- The anchors `#e1042` etc. are stable only if headings are kept unchanged.
