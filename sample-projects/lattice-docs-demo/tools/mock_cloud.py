# A stand-in server for the made-up Lattice Cloud API in api/openapi.yaml, so examples can be run.
# It mimics the status codes and auth the spec states. Response bodies are invented by this stand-in
# ("id" and "status" are not in the spec). Usage: python3 tools/mock_cloud.py 8791
import hashlib, json, sys
from http.server import BaseHTTPRequestHandler, HTTPServer

TOKENS = {"demo-writer-token": {"plans:write", "plans:approve", "audit:read"},
          "demo-readonly-token": {"audit:read"}}
PLANS = {}
EVENTS = []

class H(BaseHTTPRequestHandler):
    def _send(self, code, body=None):
        data = json.dumps(body if body is not None else {}).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def _scopes(self):
        auth = self.headers.get("Authorization", "")
        return TOKENS.get(auth[7:]) if auth.startswith("Bearer ") else None

    def do_POST(self):
        scopes = self._scopes()
        if scopes is None:
            return self._send(401, {"error": "unauthorized"})
        n = int(self.headers.get("Content-Length", 0))
        body = json.loads(self.rfile.read(n) or b"{}")
        parts = self.path.strip("/").split("/")
        if len(parts) == 4 and parts[:2] == ["v1", "projects"] and parts[3] == "plans":
            if "plans:write" not in scopes:
                return self._send(403, {"error": "forbidden"})
            sql = body.get("migration_sql", "")
            if "SYNTAX ERROR" in sql:
                return self._send(422, {"error": "sql could not be parsed"})
            h = hashlib.sha256(sql.encode()).hexdigest()[:8]
            if h in PLANS:
                return self._send(409, {"error": "plan exists"})
            pid = "plan_" + h
            PLANS[h] = pid
            EVENTS.append({"event": "plan.created", "plan": pid})
            return self._send(201, {"id": pid, "status": "pending"})
        if len(parts) == 4 and parts[:2] == ["v1", "plans"] and parts[3] == "approve":
            if "plans:approve" not in scopes:
                return self._send(403, {"error": "forbidden"})
            EVENTS.append({"event": "plan.approved", "plan": parts[2]})
            return self._send(200, {"id": parts[2], "status": "approved"})
        self._send(404)

    def do_GET(self):
        scopes = self._scopes()
        if scopes is None:
            return self._send(401, {"error": "unauthorized"})
        if self.path.startswith("/v1/audit-events"):
            if "audit:read" not in scopes:
                return self._send(403, {"error": "forbidden"})
            return self._send(200, {"events": EVENTS})
        self._send(404)

    def log_message(self, *a):
        pass

HTTPServer(("127.0.0.1", int(sys.argv[1]) if len(sys.argv) > 1 else 8791), H).serve_forever()
