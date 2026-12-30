# Lattice product brief (sample data)

Lattice is a made-up open-source command line tool that runs database migrations safely. It is a sample product used to show a skill run. Nothing here describes a real company.

- Category: database schema migration tooling for backend teams
- Language: Go, one binary
- Databases: PostgreSQL 12 to 16 and MySQL 5.7 and 8.0 (8.0 added in 0.9). SQLite is in beta.
- What it does: plans a migration, runs it on a shadow copy of the schema, shows lock risk and estimated duration, then applies it. A failed migration rolls back.
- Platforms: macOS (Intel and Apple silicon), Linux (x86_64 and arm64), Windows. A Docker image `ghcr.io/lattice-demo/lattice` is published.
- CI: runs in any CI. A GitHub Actions setup step, `lattice-demo/setup-lattice@v1`, exists.
- Who uses it: backend engineers and platform leads at companies with 20 to 300 engineers.
- Release: Lattice 1.0 ships in six weeks. 1.0 renames `lattice.toml` to `lattice.yaml`, removes the `--driver` flag from `init`, and adds "shadow run".
- Error codes: E1042 means a migration needs a lock that is already held by another session.
- Timeout: `apply.timeout` in `lattice.yaml`, default 30s, in seconds.
- Config source of truth: the `DATABASE_URL` environment variable works for every driver. `LATTICE_DB` is deprecated and `MYSQL_URL` was removed in 0.9.
- Cloud: hosted dashboards, approvals (approvers get an email and a Slack message) and an audit log with CSV export.
