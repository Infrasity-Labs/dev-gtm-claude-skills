# API samples (docs snippets under test, not published)

```python
import json, os, urllib.request
req = urllib.request.Request("http://127.0.0.1:8791/v1/audit-events",
    headers={"Authorization": "Bearer " + os.environ["LATTICE_TOKEN"]})
print(json.load(urllib.request.urlopen(req))["events"] == [])
```

```javascript
const res = await fetch("http://127.0.0.1:8791/v1/audit-events", {
  headers: { Authorization: `Bearer ${process.env.LATTICE_TOKEN}` },
});
console.log(res.status);
```

```bash
curl -s -o /dev/null -w "%{http_code}\n" -H "Authorization: Bearer demo-writer-token" "http://127.0.0.1:8791/v1/audit-events"
```

Expected output:

```text
200
```

```bash
lattice init --driver postgres
```

```bash
lattice apply --db "$PRODUCTION_DATABASE_URL"
```

```bash
$ lattice plan
```

```text
plan: 1 migration(s), 1 statement(s), lock risk low (6/100), estimated 1s
```
