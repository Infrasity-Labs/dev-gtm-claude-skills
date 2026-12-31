# A small Python SDK for the made-up Lattice Cloud API (sample data), version 0.4.1.
# Standard library only. Talks to the stand-in server in ../../tools/mock_cloud.py.
import json
import urllib.error
import urllib.request

__version__ = "0.4.1"


class LatticeError(Exception):
    """Base class for all SDK errors."""

    def __init__(self, status, message=""):
        super().__init__(f"HTTP {status}: {message}")
        self.status = status


class AuthenticationError(LatticeError):
    """HTTP 401."""


class PermissionDeniedError(LatticeError):
    """HTTP 403."""


class PlanExistsError(LatticeError):
    """HTTP 409."""


class InvalidSQLError(LatticeError):
    """HTTP 422."""


_ERRORS = {401: AuthenticationError, 403: PermissionDeniedError, 409: PlanExistsError, 422: InvalidSQLError}


class Client:
    """Client(token, base_url="https://api.lattice-demo.example", timeout=10.0)"""

    def __init__(self, token, base_url="https://api.lattice-demo.example", timeout=10.0):
        self._token = token
        self._base = base_url.rstrip("/")
        self._timeout = timeout

    def _request(self, method, path, body=None):
        data = json.dumps(body).encode() if body is not None else None
        req = urllib.request.Request(self._base + path, data=data, method=method)
        req.add_header("Authorization", "Bearer " + self._token)
        req.add_header("Content-Type", "application/json")
        try:
            with urllib.request.urlopen(req, timeout=self._timeout) as resp:
                return json.loads(resp.read() or b"{}")
        except urllib.error.HTTPError as e:
            raise _ERRORS.get(e.code, LatticeError)(e.code, e.reason) from None

    def create_plan(self, project_id, migration_sql, target=None):
        """POST /v1/projects/{project_id}/plans. Added in 0.3.0 as make_plan, renamed in 0.4.0."""
        body = {"migration_sql": migration_sql}
        if target is not None:
            body["target"] = target
        return self._request("POST", f"/v1/projects/{project_id}/plans", body)

    def approve_plan(self, plan_id):
        """POST /v1/plans/{plan_id}/approve. Added in 0.3.0."""
        return self._request("POST", f"/v1/plans/{plan_id}/approve", {})

    def list_audit_events(self, since=None):
        """GET /v1/audit-events. Added in 0.4.0."""
        q = f"?since={since}" if since else ""
        return self._request("GET", "/v1/audit-events" + q)
