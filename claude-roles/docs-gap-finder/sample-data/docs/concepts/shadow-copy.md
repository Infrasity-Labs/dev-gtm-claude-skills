---
title: Shadow copy
url: /docs/concepts/shadow-copy
last_updated: 2026-10-05
---

# Shadow copy

Before applying, Lattice can copy your schema into a temporary database, run the migration there and report what it did: statements run, locks taken, and how long it took.

Shadow copy needs a database user that can create databases. It does not copy your data, only the schema.
