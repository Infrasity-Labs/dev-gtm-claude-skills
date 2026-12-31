import json
import os
import sys
import urllib.error
import urllib.request

URL = os.environ.get("DOCS_GAP_URL", "https://app.infrasity.com/docs/api/docs-gap")

payload = {
    "question": "Can I schedule a GEO run for a single prompt?",
    "searched": ["https://app.infrasity.com/docs/geo-dashboard/clusters"],
    "agent": "Claude Desktop",
}

request = urllib.request.Request(
    URL,
    data=json.dumps(payload).encode("utf-8"),
    headers={"content-type": "application/json"},
    method="POST",
)

try:
    with urllib.request.urlopen(request, timeout=10) as response:
        status_code = response.status
        body = response.read().decode("utf-8")
except urllib.error.HTTPError as err:
    status_code = err.code
    body = err.read().decode("utf-8", errors="replace")
except (urllib.error.URLError, TimeoutError) as err:
    print(f"The docs do not cover it. The report was not sent ({err}).")
    sys.exit(1)

if status_code == 202:
    print(f"Reported: status={json.loads(body).get('status')}")
else:
    print(f"The docs do not cover it. The report was not sent (HTTP {status_code}).")
    sys.exit(1)
