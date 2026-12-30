# Example run: SDK Examples

A recorded run of `/docs-sdk-examples` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our SDK reference lists signatures with no examples. Add examples for each method.

## The result

# SDK examples: Lattice Cloud Python SDK (code-samples/sdk-examples-2026-12-29.md)

Based on sample data (FICTIONAL). The SDK is a **stand-in written for this sample run** (`lattice-sdk-py/lattice_cloud.py`), not a shipped product. Examples were run against a local stand-in server whose response bodies are invented; real API behaviour is not verified.

## SDK version
`lattice_cloud` **0.4.1** (`__version__` in the source and top entry of `CHANGELOG.md`). All examples use this one version. Python 3.12.7 was used to run them; standard library only, no install step (put the folder on `PYTHONPATH`). Examples read the API host and token from environment variables: `LATTICE_API_URL`, `LATTICE_TOKEN`.

## Method table
| Method | Signature | Returns | Endpoint | Documented in source |
|---|---|---|---|---|
| `Client` | `Client(token, base_url="https://api.lattice-sample.example", timeout=10.0)` | client | n/a | docstring |
| `create_plan` | `create_plan(project_id, migration_sql, target=None)` | decoded JSON `dict` | `POST /v1/projects/{project_id}/plans` | docstring |
| `approve_plan` | `approve_plan(plan_id)` | decoded JSON `dict` | `POST /v1/plans/{plan_id}/approve` | docstring |
| `list_audit_events` | `list_audit_events(since=None)` | decoded JSON `dict` | `GET /v1/audit-events` | docstring |

Return types are plain dicts: the source has no typed response classes, and the spec has no response schema, so the fields inside are not documented.

## Client: setup and configuration
Order of use: construct the client, then call methods.
```python
import os
from lattice_cloud import Client

client = Client(os.environ["LATTICE_TOKEN"], base_url=os.environ["LATTICE_API_URL"])
print(type(client).__name__)
```
Run result (stand-in run): `Client`.
Configuration supported by the source: `token`, `base_url`, `timeout` (seconds; honoured for every request since 0.4.1 per the changelog). **Retries, logging and proxy settings are not in the SDK source**, so none are documented. The SDK does not wrap network errors: a connection failure raises `urllib.error.URLError` (only HTTP error statuses are converted; from reading `_request`).

Error types raised for HTTP statuses (source `_ERRORS`): 401 `AuthenticationError`, 403 `PermissionDeniedError`, 409 `PlanExistsError`, 422 `InvalidSQLError`, any other status `LatticeError`. All subclass `LatticeError`, which has a `.status` attribute.

## create_plan
**Signature:** `create_plan(project_id, migration_sql, target=None)`
**What it does:** submits migration SQL and returns the API's JSON response.
**Minimal example:**
```python
import os
from lattice_cloud import Client

client = Client(os.environ["LATTICE_TOKEN"], base_url=os.environ["LATTICE_API_URL"])
plan = client.create_plan("proj_sdk", "ALTER TABLE a ADD COLUMN b int;")
print(plan)
```
Stand-in run: printed `{'id': 'plan_95512441', 'status': 'pending'}` (body invented by the stand-in).
**Realistic example** (option, error handling):
```python
import os
from lattice_cloud import Client, InvalidSQLError, PlanExistsError, AuthenticationError

client = Client(os.environ["LATTICE_TOKEN"], base_url=os.environ["LATTICE_API_URL"], timeout=5.0)
try:
    plan = client.create_plan("proj_sdk", "ALTER TABLE a ADD COLUMN c int;", target="staging")
    print("created", plan)
except PlanExistsError:
    print("a plan for this migration already exists")
except InvalidSQLError as err:
    print("SQL rejected:", err.status)
except AuthenticationError:
    print("check LATTICE_TOKEN")
```
Stand-in run: first run `created {...}`; second run printed `a plan for this migration already exists`; with a bad token it printed `check LATTICE_TOKEN`; with SQL `SYNTAX ERROR` the `InvalidSQLError` branch ran (status 422).
**Errors:** `PlanExistsError` (409), `InvalidSQLError` (422), `AuthenticationError` (401), `PermissionDeniedError` (403, raised by the stand-in only; the 403 is not in the spec for this endpoint), `URLError` for network failures.
**Since:** 0.3.0 as `make_plan`; renamed `create_plan` in 0.4.0 (changelog marks it breaking and the old name was removed). Use `create_plan` on 0.4.0 or later.

## approve_plan
**Signature:** `approve_plan(plan_id)`
**What it does:** approves a plan.
**Minimal example:**
```python
import os
from lattice_cloud import Client

client = Client(os.environ["LATTICE_TOKEN"], base_url=os.environ["LATTICE_API_URL"])
print(client.approve_plan(os.environ["LATTICE_PLAN_ID"]))
```
Stand-in run: `{'id': 'plan_x', 'status': 'approved'}` (invented body; plan id `plan_x` is not a real plan, the stand-in does not check).
**Realistic example:**
```python
import os
from lattice_cloud import Client, PermissionDeniedError

client = Client(os.environ["LATTICE_TOKEN"], base_url=os.environ["LATTICE_API_URL"])
try:
    client.approve_plan(os.environ["LATTICE_PLAN_ID"])
    print("approved")
except PermissionDeniedError as err:
    print("not an approver (HTTP %d)" % err.status)
```
Stand-in run: `approved` with a writer token; `not an approver (HTTP 403)` with a read-only token.
**Errors:** `PermissionDeniedError` (403, "Approver not in project policy" per spec), `AuthenticationError` (401, not in spec for this endpoint), `URLError`.
**Since:** 0.3.0 (changelog).

## list_audit_events
**Signature:** `list_audit_events(since=None)`
**What it does:** lists audit events, optionally from a time.
**Minimal example:**
```python
import os
from lattice_cloud import Client

client = Client(os.environ["LATTICE_TOKEN"], base_url=os.environ["LATTICE_API_URL"])
print(client.list_audit_events())
```
Stand-in run: printed a dict with an `events` list (invented shape).
**Realistic example:**
```python
import os
from lattice_cloud import Client, LatticeError

client = Client(os.environ["LATTICE_TOKEN"], base_url=os.environ["LATTICE_API_URL"])
try:
    events = client.list_audit_events(since="2026-12-01T00:00:00Z")
    print(len(events["events"]), "events")
except LatticeError as err:
    print("audit request failed:", err.status)
```
Stand-in run: `4 events`. The stand-in ignores `since`, so filtering was not tested. The format of `since` is not in the spec.
**Errors:** `AuthenticationError` and `PermissionDeniedError` are mapped by the SDK, though neither is in the spec for this endpoint; `LatticeError` for other statuses.
**Since:** 0.4.0 (changelog).

## Not-run list
- Nothing was run against a real Lattice service or a published SDK: neither exists.
- The default `base_url` (`https://api.lattice-sample.example`) was never contacted; examples set `base_url` to the stand-in.
- Retry, logging and proxy behaviour: not in the source, not tested.
- Timeout behaviour (the 0.4.1 fix) was not tested.
- Only Python on macOS arm64.

## Undocumented methods
None: all three public methods and the client class have docstrings. The SDK has no README or generated reference; the private `_request` is excluded. Renamed or deprecated: `make_plan` (removed, now `create_plan`).
