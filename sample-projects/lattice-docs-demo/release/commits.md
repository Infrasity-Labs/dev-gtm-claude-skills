# Commits and pull requests, v0.9.2 to v1.0.0-rc1 (sample data)

- feat: add "lattice shadow run" command (runs a migration on a copy of the schema, reports lock risk) (#512)
- feat: MySQL 8.0 support moves from experimental to stable (#498)
- fix: rollback now drops partially created indexes (#505)
- BREAKING: config file format changes from lattice.toml to lattice.yaml; run "lattice config migrate" (#490)
- BREAKING: flag --driver removed from "lattice init"; the driver is read from the DATABASE_URL scheme (#491)
- deprecate: "lattice dry-run" will be removed in 1.2, use "lattice plan" (#502)
- feat: official docker image ghcr.io/lattice-demo/lattice (#515)
- fix: apply.timeout is now honoured for every statement (default stays 30s) (#509)
- fix: MYSQL_URL and LATTICE_DB are no longer read; use DATABASE_URL (#507)
- chore: bump go to 1.23
- perf: plan is 3x faster on schemas over 2,000 tables (benchmark in #511)
- docs: fix typos
- feat(cloud): audit log export as CSV and JSON (#518)
- feat(cloud): approvers are notified by email and Slack (#520)
