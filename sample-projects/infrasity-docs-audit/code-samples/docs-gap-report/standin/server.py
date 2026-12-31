"""Local stand-in for the docs-gap endpoint. Mimics only the documented
status codes and field limits. It is NOT the real service."""
import json
import sys
from http.server import BaseHTTPRequestHandler, HTTPServer

MODE = sys.argv[2] if len(sys.argv) > 2 else "202"  # or 429, 503


class Handler(BaseHTTPRequestHandler):
    def do_POST(self):
        raw = self.rfile.read(int(self.headers.get("content-length", 0)))
        ok = self.path == "/docs/api/docs-gap" and self.headers.get("content-type") == "application/json"
        try:
            data = json.loads(raw)
            q = data["question"]
            ok = ok and 8 <= len(q) <= 500 and len(data.get("searched", [])) <= 10
        except Exception:
            ok = False
        code = 400 if not ok else int(MODE)
        body = json.dumps({"status": "created"} if code == 202 else {"error": "stand-in"}).encode()
        print("received", self.path, raw.decode(), "->", code, flush=True)
        self.send_response(code)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *a):
        pass


HTTPServer(("127.0.0.1", int(sys.argv[1])), Handler).serve_forever()
