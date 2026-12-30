---
title: Write a migration
url: /docs/write-migration
last_updated: 2026-06-30
---

# Write a migration

A migration is a `.sql` file in `migrations/`. Name it with a number prefix, for example `0001_users.sql`.

Keep migrations small.

    CREATE TABLE users (id serial primary key, email text);
