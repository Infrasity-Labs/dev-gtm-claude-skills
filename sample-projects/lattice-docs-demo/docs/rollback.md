---
title: Rollback
url: /docs/rollback
last_updated: 2026-05-11
---

# Rollback

When a migration fails, Lattice rolls the transaction back and exits with a non-zero code.

To undo a migration that already succeeded, write a new migration that reverses it.
