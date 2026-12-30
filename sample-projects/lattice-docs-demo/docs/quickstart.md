---
title: Quickstart
url: /docs/quickstart
last_updated: 2026-08-14
---

# Quickstart

Version: 0.9.2

1. Install Lattice (see [Install](/docs/install)).
2. Create a project: `lattice init --driver postgres`. This creates `lattice.toml`.
3. Set your connection string in `lattice.toml` under `[db]`.
4. Write a migration (see [Write a migration](/docs/write-migration)).
5. Run `lattice apply`.

You should see "1 migration applied".
