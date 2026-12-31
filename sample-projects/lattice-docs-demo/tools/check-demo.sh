#!/usr/bin/env bash
# Checks that the stand-ins and the data tool in this sample project work on your machine.
# Needs python3 and node. Run from anywhere: bash tools/check-demo.sh
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"; trap 'kill $SRV 2>/dev/null; rm -rf "$TMP"' EXIT
fail=0
ok()   { echo "  ok    $1"; }
bad()  { echo "  FAIL  $1"; fail=1; }
check() { if eval "$2" >/dev/null 2>&1; then ok "$1"; else bad "$1"; fi; }

echo "CLI stand-in (tools/lattice)"
cd "$TMP" && mkdir cli && cd cli
L="$ROOT/tools/lattice"
check "version prints" "$L version | grep -q 1.0.0-rc1"
check "init --driver is rejected (removed in 1.0)" "! $L init --driver postgres"
check "init writes lattice.yaml" "$L init && test -f lattice.yaml"
export DATABASE_URL="sqlite:///$TMP/cli/demo.db"
echo "CREATE TABLE users (id integer primary key, email text);" > migrations/0001_users.sql
check "plan reports lock risk" "$L plan | grep -q 'lock risk'"
check "apply applies one migration" "$L apply | grep -q '1 migration applied'"
check "second apply does nothing" "$L apply | grep -q 'nothing to apply'"
check "E1042 when the lock is held" "LATTICE_LOCK_HELD=1 $L apply 2>&1 | grep -q E1042"
unset DATABASE_URL

echo "Cloud API stand-in (tools/mock_cloud.py)"
PORT=$((8900 + RANDOM % 90))
python3 "$ROOT/tools/mock_cloud.py" "$PORT" & SRV=$!
sleep 1
code() { curl -s -o /dev/null -w "%{http_code}" "$@"; }
B="http://127.0.0.1:$PORT"
check "no token gives 401" "[ \$(code $B/v1/audit-events) = 401 ]"
check "read-only token can read audit events (200)" "[ \$(code -H 'Authorization: Bearer demo-readonly-token' $B/v1/audit-events) = 200 ]"
check "read-only token cannot create a plan (403)" "[ \$(code -X POST -H 'Authorization: Bearer demo-readonly-token' -d '{}' $B/v1/projects/p/plans) = 403 ]"
check "writer token creates a plan (201)" "[ \$(code -X POST -H 'Authorization: Bearer demo-writer-token' -d '{\"migration_sql\":\"select 1\"}' $B/v1/projects/p/plans) = 201 ]"
check "same plan again gives 409" "[ \$(code -X POST -H 'Authorization: Bearer demo-writer-token' -d '{\"migration_sql\":\"select 1\"}' $B/v1/projects/p/plans) = 409 ]"
kill $SRV 2>/dev/null

echo "Data tool (tools/prepare-data.mjs)"
mkdir -p "$TMP/p/tools" && cp "$ROOT/tools/prepare-data.mjs" "$TMP/p/tools/" && cp -R "$ROOT/raw-exports-example" "$TMP/p/"
cd "$TMP/p"
check "recognises the four example exports" "node tools/prepare-data.mjs raw-exports-example | grep -c 'rows' | grep -q 4"
check "writes the four data files" "test -f data/docs-search-queries.csv && test -f data/docs-analytics.csv && test -f data/support-tickets.csv && test -f data/page-feedback.csv"

echo
if [ $fail = 0 ]; then echo "All checks passed."; else echo "Some checks failed."; exit 1; fi
