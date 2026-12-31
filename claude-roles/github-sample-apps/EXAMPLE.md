# Example run: Sample Apps

A recorded run of `/github-sample-apps` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Build a sample app we can fork that shows Lattice in a real application. An orders API with safe schema changes. Docker Compose is fine.

## The result

# Sample apps summary: sample-app-orders-api (sample run, 2026-12-29)

App is in `example-repos/sample-app-orders-api/` (14 files). Lattice facts are "based on sample data"; Lattice is fictional.

## Spec
Who uses it: a backend team running an orders service on Postgres that ships schema changes weekly and cannot afford table locks (an ICP with real stakes, not a todo list).
Three features:
1. `POST /orders` creates an order (validates customer_id and positive total_cents).
2. `GET /orders/{id}` returns one order or 404.
3. `GET /orders?status=` lists orders, optionally filtered by status.
Where the product appears: before serving, every file in `migrations/` is planned by Lattice and its lock risk is printed (`internal/schema`). Migration 002 adds an index with `CREATE INDEX CONCURRENTLY` so the "try breaking it" step can remove the keyword.

## Docs URLs consulted
- Go ServeMux method and path patterns: https://pkg.go.dev/net/http (confirms "Patterns can match the method, host and path of a request"; used for `POST /orders` and `GET /orders/{id}`).
- pgx driver, version pinned from https://github.com/jackc/pgx/releases/latest which resolved to v5.11.0; README at https://github.com/jackc/pgx (pure Go PostgreSQL driver).
- Compose startup order with healthcheck: https://docs.docker.com/compose/how-tos/startup-order/ (`condition: service_healthy`, used for api waiting on db).
- Postgres image tag 18.7: https://hub.docker.com/_/postgres
- Go releases (1.27.x current): https://go.dev/doc/devel/release
- Actions versions: https://github.com/actions/checkout/releases/latest (v7.0.1), https://github.com/actions/setup-go/releases/latest (v7.1.0)
- Lattice docs https://lattice-sample.example/docs: not verified (fictional).

## Structure
```
Dockerfile  docker-compose.yml  go.mod  go.sum  README.md
cmd/api/main.go
internal/orders/{orders.go, pgstore.go, orders_test.go}
internal/schema/lattice.go         <- the only product module, commented, docs link
migrations/{001_orders.sql, 002_add_status_index.sql}
seed/seed.sql  docs/walkthrough.md  .github/workflows/ci.yml
```

## Product usage table
| File | Lines | Purpose |
|---|---|---|
| internal/schema/lattice.go | 13-19 | `client.New(url).Plan(file)`, print plan.LockRisk (sample API) |
| cmd/api/main.go | 17-20 | run the gate on both migrations before ListenAndServe |

## Verification results
Executed, real output:
- `go test -v ./internal/orders/`: `--- PASS: TestCreateGetList`, `--- PASS: TestValidationAndNotFound`, `ok example.com/sample-app-orders-api/internal/orders 0.539s`. The tests use an in-memory Store owned by the app; nothing stands in for Lattice.
- `gofmt -l .`: no output. `docker compose config -q`: exit 0.
- `go vet ./...`: fails only on `internal/schema/lattice.go:8:2: missing go.sum entry for module providing package github.com/lattice-sample/lattice/pkg/client`.
Not executed: `docker compose up` (daemon not started, and the api image cannot build without the Lattice module), the Lattice gate, the "Try breaking it" step. Consequence: CI `go test ./...` would fail in this sample for the same reason; with the real module it would pass. The Lattice calls were not mocked.

## Walkthrough outline
1. Why order services need safe schema changes. 2. The app in five lines. 3. Running it in three commands. 4. Where Lattice plans each migration (internal/schema). 5. Try breaking it: remove CONCURRENTLY. 6. What to adapt for your service.

## Maintenance owner
Platform-docs team (sample). Re-verify when Lattice 1.0 ships in six weeks: the `lattice run` to `lattice apply` rename and `database.url` config key change in the release diff (sample) do not affect the embed client call, but confirm.
