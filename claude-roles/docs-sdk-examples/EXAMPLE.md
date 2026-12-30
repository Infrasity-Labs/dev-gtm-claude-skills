# Example run: SDK Examples

A recorded run of `/docs-sdk-examples` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our SDK reference lists signatures with no examples. Add examples for each method. The SDK is in api/sdk-python/, the spec is api/openapi.yaml, and the stand-in server is tools/mock_cloud.py.

## The result

# Lattice Cloud Python SDK: method examples

> Lattice, its Cloud API, the SDK and all data here are **made up** (sample data). Examples were run only against the stand-in server `tools/mock_cloud.py`, not a real service. Response bodies (`id`, `status`, `events`) come from the stand-in; `api/openapi.yaml` defines no response schemas, so treat those fields as unverified for a real API.

**SDK:** `lattice_cloud` (`api/sdk-python/lattice_cloud.py`), pinned at **0.4.1** (`__version__`, matches `CHANGELOG.md`). All examples use 0.4.1 only. Python standard library only, no install step: put `api/sdk-python` on `PYTHONPATH`.

In every example the base URL comes from `$LATTICE_API` (default `http://127.0.0.1:8900`; the stand-in is started with `python3 tools/mock_cloud.py 8900`). Tokens: `demo-writer-token` (plans:write, plans:approve, audit:read) and `demo-readonly-token` (audit:read only).

## Method table

Ordered by usage: construct client, then common tasks, then rare ones.

| Order | Method | Returns | Endpoint | Since | Status |
|---|---|---|---|---|---|
| 1 | `Client(token, base_url="https://api.lattice-demo.example", timeout=10.0)` | `Client` | none (no request at construction) | 0.3.0 (inferred, see note) | documented here |
| 2 | `Client.create_plan(project_id, migration_sql, target=None)` | `dict` (parsed JSON) | `POST /v1/projects/{project_id}/plans` | 0.3.0 as `make_plan`; `create_plan` since 0.4.0 | renamed |
| 3 | `Client.approve_plan(plan_id)` | `dict` | `POST /v1/plans/{plan_id}/approve` | 0.3.0 | ok |
| 4 | `Client.list_audit_events(since=None)` | `dict` | `GET /v1/audit-events` | 0.4.0 | ok |

Notes:
- The SDK has no type annotations; return type is whatever `json.loads` gives (a `dict` for the stand-in). Signatures above are copied from the source.
- `Client` has no changelog entry of its own; it must exist from the first release listed (0.3.0). Marked inferred.
- No method has a docstring beyond the endpoint line, so all four are **undocumented in the SDK** (see list at the end).
- The authenticate step is the `token` argument: the SDK sends `Authorization: Bearer <token>`. There is no separate login method.

## Client configuration (only what the 0.4.1 source supports)

| Setting | Supported? | How |
|---|---|---|
| Base URL | Yes | `Client(base_url=...)`; trailing `/` is stripped. Default `https://api.lattice-demo.example`. |
| Timeout | Yes | `Client(timeout=seconds)`, default `10.0`, applied to every request (fixed in 0.4.1). |
| Retries | **No** | No retry logic. Wrap calls yourself. |
| Logging | **No** | The SDK does not log. |
| Proxies | **No** option | No proxy argument. It uses `urllib.request.urlopen`, which by Python's default may read proxy environment variables; not tested here. |
| Pagination | **No** | `list_audit_events` takes only `since`; no cursor or page arguments. |

### Create a client with a real configuration
```python
import os
from lattice_cloud import Client

client = Client(
    token=os.environ["LATTICE_TOKEN"],
    base_url=os.environ.get("LATTICE_API", "http://127.0.0.1:8900"),
    timeout=5.0,  # seconds, applied to every request since 0.4.1
)
```
Run status: **run, passed** (constructed; no request is made).

### Timeouts are not `LatticeError`
A request that exceeds `timeout` is not converted by the SDK. Only `urllib.error.HTTPError` is wrapped, so a timeout or connection failure escapes as the standard library exception. Observed against a socket that never answers:
```python
from lattice_cloud import Client

client = Client("demo-writer-token", base_url=os.environ["LATTICE_API"], timeout=0.5)
try:
    client.list_audit_events()
except TimeoutError:          # observed: builtins.TimeoutError, not a LatticeError
    print("timed out")
except OSError:               # connection refused etc. (urllib.error.URLError is an OSError); not run
    print("could not connect")
```
Run status: timeout case **run** (raised `TimeoutError`, `isinstance(e, LatticeError)` was `False`); the `OSError` connection branch is **not run**.

## Errors (shared by all methods)

All inherit `LatticeError`, which has `.status` (int). Any other HTTP status raises plain `LatticeError`.

| Exception | HTTP | Raised by (per `api/openapi.yaml`) |
|---|---|---|
| `AuthenticationError` | 401 | all three methods |
| `PermissionDeniedError` | 403 | all three methods |
| `PlanExistsError` | 409 | `create_plan` only |
| `InvalidSQLError` | 422 | `create_plan` only |
| `LatticeError` | other | any |

Observed on the stand-in: 401, 403, 422 from `create_plan`, 409 from a repeated `create_plan`, 403 from `approve_plan` with a read-only token, 401 from `approve_plan` and `list_audit_events` with a bad token. The spec's 403 for `approve_plan` means "Approver not in project policy"; the stand-in only checks the `plans:approve` scope, so the policy case is **unverified**.

---

## 1. `Client.create_plan`

**Signature:** `create_plan(self, project_id, migration_sql, target=None)`
**Endpoint:** `POST /v1/projects/{project_id}/plans`
**What it does:** Creates a plan for a migration in a project. `target` is sent in the body only when not `None`. Returns the parsed JSON response. Needs scope `plans:write`. The server rejects a migration whose hash already has a plan.

**Minimal example**
```python
import os
from lattice_cloud import Client

client = Client("demo-writer-token", base_url=os.environ.get("LATTICE_API", "http://127.0.0.1:8900"))
plan = client.create_plan("proj_1", "ALTER TABLE users ADD COLUMN plan_tier text;")
print(plan)
```
Output on the stand-in: `{'id': 'plan_f87153c2', 'status': 'pending'}`. Run status: **run, passed**.

**Realistic example** (target option, every documented failure)
```python
import os
from lattice_cloud import (Client, AuthenticationError, PermissionDeniedError,
                           PlanExistsError, InvalidSQLError, LatticeError)

client = Client("demo-writer-token", base_url=os.environ.get("LATTICE_API", "http://127.0.0.1:8900"))
sql = "ALTER TABLE orders ADD COLUMN shipped_at timestamptz;"
for attempt in (1, 2):  # the second call repeats the same SQL on purpose
    try:
        plan = client.create_plan("proj_1", sql, target="staging")
        print("created", plan["id"])
    except PlanExistsError:
        print("a plan for this migration already exists; reuse it")
    except InvalidSQLError as e:
        print("fix the SQL:", e)
    except PermissionDeniedError:
        print("token needs the plans:write scope")
    except AuthenticationError:
        print("token is missing or invalid")
    except LatticeError as e:  # any other HTTP status
        print("unexpected:", e.status)
```
Output: `created plan_37522c8e` then `a plan for this migration already exists; reuse it`. Run status: **run, passed**. The 422, 403 and 401 branches were exercised separately (`InvalidSQLError 422`, `PermissionDeniedError 403`, `AuthenticationError 401`); the generic `LatticeError` branch is **not run**. The stand-in only rejects SQL containing `SYNTAX ERROR`, so real parser behavior is unverified. The `target` value `"staging"` is accepted but not validated by the stand-in.

**Errors:** `InvalidSQLError` (422), `PlanExistsError` (409), `PermissionDeniedError` (403), `AuthenticationError` (401).
**Since:** 0.3.0 as `make_plan`. **Renamed** to `create_plan` in 0.4.0; `make_plan` was removed in 0.4.0 with no alias (confirmed: `hasattr(client, "make_plan")` is `False` on 0.4.1). Code written for 0.3.x must change the name.

## 2. `Client.approve_plan`

**Signature:** `approve_plan(self, plan_id)`
**Endpoint:** `POST /v1/plans/{plan_id}/approve`
**What it does:** Approves a plan. Sends an empty JSON body. Needs scope `plans:approve` and, per the spec, an approver listed in the project policy.

**Minimal example**
```python
import os
from lattice_cloud import Client

client = Client("demo-writer-token", base_url=os.environ.get("LATTICE_API", "http://127.0.0.1:8900"))
print(client.approve_plan("plan_abc12345"))
```
Output on the stand-in: `{'id': 'plan_abc12345', 'status': 'approved'}`. The stand-in approves any id, even one never created. Run status: **run, passed**.

**Realistic example** (create, then approve; catch a denied approver)
```python
import os
from lattice_cloud import Client, PermissionDeniedError, AuthenticationError

client = Client("demo-writer-token", base_url=os.environ.get("LATTICE_API", "http://127.0.0.1:8900"))
plan = client.create_plan("proj_1", "CREATE INDEX idx_orders_user ON orders (user_id);")
try:
    approved = client.approve_plan(plan["id"])
    print("approved:", approved)
except PermissionDeniedError:
    print("this token's user is not an approver in the project policy")
except AuthenticationError:
    print("token is missing or invalid")

# Same call with a token that lacks plans:approve
try:
    Client("demo-readonly-token", base_url=os.environ.get("LATTICE_API", "http://127.0.0.1:8900")).approve_plan(plan["id"])
except PermissionDeniedError as e:
    print("caught:", e, "status", e.status)
```
Output: `approved: {'id': 'plan_ef2fc0a8', 'status': 'approved'}` then `caught: HTTP 403: Forbidden status 403`. Run status: **run, passed**. 401 from `approve_plan` was run separately (`AuthenticationError`).

**Errors:** `PermissionDeniedError` (403), `AuthenticationError` (401). `PlanExistsError` and `InvalidSQLError` are not documented for this endpoint.
**Since:** 0.3.0.

## 3. `Client.list_audit_events`

**Signature:** `list_audit_events(self, since=None)`
**Endpoint:** `GET /v1/audit-events`
**What it does:** Lists audit events, optionally with `?since=<value>`. Needs scope `audit:read`. The `since` value is put in the query string as-is, with no URL encoding, so a value with `+` or spaces may not survive; the example uses a `Z` timestamp. The accepted format is not defined in the spec.

**Minimal example**
```python
import os
from lattice_cloud import Client

client = Client("demo-readonly-token", base_url=os.environ.get("LATTICE_API", "http://127.0.0.1:8900"))
print(client.list_audit_events())
```
Output on the stand-in: `{'events': [{'event': 'plan.created', 'plan': 'plan_f87153c2'}, ...]}`. Run status: **run, passed**.

**Realistic example** (`since` filter, per-status handling)
```python
import os
from lattice_cloud import Client, PermissionDeniedError, AuthenticationError

base = os.environ.get("LATTICE_API", "http://127.0.0.1:8900")
client = Client("demo-readonly-token", base_url=base, timeout=5.0)
try:
    result = client.list_audit_events(since="2026-01-01T00:00:00Z")
    for event in result["events"]:
        print(event["event"], event["plan"])
except PermissionDeniedError:
    print("token needs the audit:read scope")
except AuthenticationError:
    print("token is missing or invalid")

try:
    Client("not-a-token", base_url=base).list_audit_events()
except AuthenticationError as e:
    print("caught:", e)
```
Output: five `plan.created` / `plan.approved` lines, then `caught: HTTP 401: Unauthorized`. Run status: **run, passed**. Caveats: the stand-in **ignores `since`** (a call with `since="2999-01-01"` still returned events), so filtering is unverified. There is no pagination, so large result sets cannot be paged with this SDK. The 403 branch for this method was not run.

**Errors:** `AuthenticationError` (401), `PermissionDeniedError` (403).
**Since:** 0.4.0.

---

## Version history that affects examples

| Version | Change | Effect on examples |
|---|---|---|
| 0.4.1 | `Client(timeout=)` honoured for every request | Pinned version; timeout example valid |
| 0.4.0 | Added `list_audit_events(since=None)`; **breaking:** `make_plan()` renamed `create_plan()`, old name removed | Do not use `make_plan` |
| 0.3.0 | Added `make_plan`, `approve_plan` | `create_plan` examples do not work on 0.3.x |

Before 0.4.1 the `timeout` argument was not applied to every request, so timeout behavior above is 0.4.1 only.

## Not-run list

- `LatticeError` generic fallback branch (unexpected status, e.g. 404/500) in the `create_plan` example.
- `except OSError` (connection failure) in the timeout snippet.
- 403 on `list_audit_events` (readonly token has `audit:read`; a token without it does not exist in the stand-in).
- Per-project approver policy (spec's 403 meaning for `approve_plan`); stand-in checks scope only.
- `since` filtering and any pagination; proxy behavior; retries.
- Behavior against the real API at `https://api.lattice-demo.example` (made up, never contacted).

To reproduce the run:
```bash
python3 tools/mock_cloud.py 8900 &
export LATTICE_API=http://127.0.0.1:8900 LATTICE_TOKEN=demo-writer-token PYTHONPATH=api/sdk-python
python3 your_example.py
kill %1
```
Run on Python 3 with SDK 0.4.1. The server state persists between runs, so a repeated `create_plan` with the same SQL returns 409; restart the server to reset.

## Undocumented public methods

No docstring beyond the endpoint line (no parameter, return or error description): `Client.create_plan`, `Client.approve_plan`, `Client.list_audit_events`, and the `Client` constructor (only a signature string). Private `_request` is excluded. No public method is missing from the spec, and no spec endpoint lacks an SDK method (3 endpoints, 3 methods).
