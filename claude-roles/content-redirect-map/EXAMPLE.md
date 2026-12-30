# Example run: Redirect Map

A recorded run of `/content-redirect-map` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are merging two thin rollback posts into one, renaming the Flyway vs Liquibase post to include Atlas, folding a MySQL notes post into the schema change post and removing a 2023 roundup. Make the redirect map so we do not lose links or rankings.

## The result

# Redirect map: Lattice blog refresh

Date: 2026-12-29. All URLs are on lattice-sample.example, a FICTIONAL host (based on sample data). Nothing here was fetched from a live site.

## Question to the user
Which platform serves the blog (Nginx, Netlify, Vercel, Cloudflare, WordPress)? Not stated. Assumption used below: Nginx, plus the platform-neutral CSV. Syntax for other platforms is a rewrite of the same CSV.

## 1. Decision table
Status and canonical columns: "not checked" because the host does not exist (never filled with invented codes). Priority uses clicks from `search-console-export.csv` (last 90 days); no backlink export was supplied, so the 14-inbound-links figure on the basics post comes from the decisions sample.

| Priority | Old URL | Current status / canonical | Decision | Target or code | Reason |
|---|---|---|---|---|---|
| 1 | /blog/flyway-vs-liquibase | not checked | rename | 301 -> /blog/flyway-vs-liquibase-vs-atlas | Same topic and intent, plus Atlas. 260 clicks (last 90d), the highest. |
| 2 | /blog/flyway-liquibase-comparison | not checked; sample says it already redirects to /blog/flyway-vs-liquibase | rename (older duplicate) | 301 -> /blog/flyway-vs-liquibase-vs-atlas | Existing redirect would form a chain; point straight at the final page. |
| 3 | /blog/migration-rollback-guide | not checked | merge | 301 -> /blog/database-migration-rollback-strategies | 120 clicks. Closest equivalent is the new combined post. |
| 4 | /blog/migration-rollback-basics | not checked | merge | 301 -> /blog/database-migration-rollback-strategies | 14 inbound links per the sample; must not 404. |
| 5 | /blog/mysql-ghost-notes | not checked | merge | 301 -> /blog/mysql-online-schema-change | Closest topic match. No traffic data. |
| 6 | /blog/2023-release-roundup | not checked | remove | 410 | Content gone; no equivalent page; no inbound links per the sample. Not sent to the home page. |
| - | /blog/postgres-zero-downtime-migrations | not checked | keep | no rule | Refreshed in place, same URL. |
| - | /blog/mysql-online-schema-change | not checked | keep | no rule | Unchanged; is a redirect target. |
| - | /blog/alembic-autogenerate-pitfalls | not checked | keep | no rule | Unchanged. |

New targets /blog/flyway-vs-liquibase-vs-atlas and /blog/database-migration-rollback-strategies do not exist yet: publish them BEFORE enabling the rules.

## 2. CSV
```csv
old_path,new_path,status,reason
/blog/flyway-vs-liquibase,/blog/flyway-vs-liquibase-vs-atlas,301,renamed; highest traffic (260 clicks last 90d)
/blog/flyway-liquibase-comparison,/blog/flyway-vs-liquibase-vs-atlas,301,old duplicate; was redirected to /blog/flyway-vs-liquibase (chain flattened to one hop)
/blog/migration-rollback-guide,/blog/database-migration-rollback-strategies,301,merged into the combined rollback post (120 clicks last 90d)
/blog/migration-rollback-basics,/blog/database-migration-rollback-strategies,301,merged; thin post with 14 inbound links
/blog/mysql-ghost-notes,/blog/mysql-online-schema-change,301,merged into the closest topic match
/blog/2023-release-roundup,,410,content gone; no equivalent page and no inbound links
```

## 3. Nginx syntax (assumed platform; not tested on a real nginx, none installed)
```nginx
# http {} context
map $uri $lattice_redirect {
    default "";
    ~^/blog/flyway-vs-liquibase/?$ /blog/flyway-vs-liquibase-vs-atlas;
    ~^/blog/flyway-liquibase-comparison/?$ /blog/flyway-vs-liquibase-vs-atlas;
    ~^/blog/migration-rollback-guide/?$ /blog/database-migration-rollback-strategies;
    ~^/blog/migration-rollback-basics/?$ /blog/database-migration-rollback-strategies;
    ~^/blog/mysql-ghost-notes/?$ /blog/mysql-online-schema-change;
}
# server {} context
if ($lattice_redirect) { return 301 $lattice_redirect; }
location = /blog/2023-release-roundup { return 410; }
location = /blog/2023-release-roundup/ { return 410; }
```
Variants: the `/?` handles a trailing slash. Nginx matches paths case-sensitively, so `/blog/Flyway-vs-Liquibase` is a 404, not a redirect; add rules only if such links are known to exist. The query string is dropped (these are plain article URLs). A www host should 301 to the canonical host first, in its own server block, so that www URLs do not chain: www -> non-www -> new page would be two hops, so redirect www straight to the new path using the same map.

## 4. Chain and loop check (script run, real output)
Method: a Python script follows each new_path through the old_path column and reports any chain, loop or self-redirect.

Naive map (using the sample's existing redirect as given):
```
CHAIN /blog/flyway-liquibase-comparison -> /blog/flyway-vs-liquibase -> /blog/flyway-vs-liquibase-vs-atlas
rules 5 problems 1
```
Final map (section 2): `rules 5 problems 0`. A second check confirmed no target is itself an old URL. Every 301 is a single hop. No loops.

## 5. Internal link and sitemap updates
- Internal links: the supplied post `draft-post.md` links only to a docs page, not to any old blog URL (read, 1 link). All other posts were not supplied: grep the repository content for the six old paths and rewrite each hit to the new target directly. Result of that grep: not run.
- Add links from the refreshed zero-downtime post to /blog/database-migration-rollback-strategies once published.
- Sitemap: remove the six old URLs; add /blog/flyway-vs-liquibase-vs-atlas and /blog/database-migration-rollback-strategies with `lastmod`; keep the three keep-URLs.
- Canonical tags: each new page self-canonical; no page canonicalises to a redirected URL.
- Analytics: signups s002, s007 (first touch /blog/flyway-vs-liquibase) and s004 (/blog/migration-rollback-guide) will appear under new paths in future reports; map them when comparing periods.

## 6. Verification table (post-deploy procedure)
Command per URL: `curl -sI https://lattice-sample.example<path>` (add `-L` with `-w '%{num_redirects}'` to count hops). Pass = expected status and Location, and exactly 1 redirect.

| Old URL | Expected status | Expected Location | Actual (live) |
|---|---|---|---|
| /blog/flyway-vs-liquibase and with trailing slash | 301 | /blog/flyway-vs-liquibase-vs-atlas | not run (not deployed) |
| /blog/flyway-liquibase-comparison | 301 | /blog/flyway-vs-liquibase-vs-atlas | not run |
| /blog/migration-rollback-guide | 301 | /blog/database-migration-rollback-strategies | not run |
| /blog/migration-rollback-basics | 301 | /blog/database-migration-rollback-strategies | not run |
| /blog/mysql-ghost-notes | 301 | /blog/mysql-online-schema-change | not run |
| /blog/2023-release-roundup | 410 | none | not run |

After deploy: re-submit the sitemap in Search Console and re-check the table after a week.

### Stand-in test (rule logic only, NOT the live site and NOT Nginx)
A local Python server on 127.0.0.1 implemented the CSV rules; `curl -sI` against it returned:
```
/blog/flyway-vs-liquibase | 301 | /blog/flyway-vs-liquibase-vs-atlas | 1 hop
/blog/flyway-vs-liquibase/ | 301 | /blog/flyway-vs-liquibase-vs-atlas | 1 hop
/blog/flyway-liquibase-comparison | 301 | /blog/flyway-vs-liquibase-vs-atlas | 1 hop
/blog/migration-rollback-guide | 301 | /blog/database-migration-rollback-strategies | 1 hop
/blog/migration-rollback-basics | 301 | /blog/database-migration-rollback-strategies | 1 hop
/blog/mysql-ghost-notes | 301 | /blog/mysql-online-schema-change | 1 hop
/blog/2023-release-roundup | 410 | - | 0 hops
/blog/postgres-zero-downtime-migrations | 200 (keep; no rule)
```
The stand-in treats target pages and unknown paths as 200 (it also returned 200 for the upper-case path, which real Nginx would not). It shows the map logic is single-hop, nothing more.
