# Example run: Screenshot List

A recorded run of `/content-screenshot-list` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The tutorial draft is done. What screenshots do we need? Make a visual plan with exact capture instructions, alt text and captions so our designer can capture everything the same way. Do not add decorative images.

## The result

# Screenshot list: "Add an index to a busy Postgres table without blocking writes"

Date: 2026-12-29. Post slug: `postgres-add-index-without-blocking-writes`. Source draft: the six-step tutorial from the tutorial drafts test (an earlier sample run).

**Assumptions (no brand guide was supplied):** dark terminal theme, 1200 px final width, PNG, 14 pt monospace font, no window chrome shadow. UIs in this tutorial: terminal only (`psql` and bash). There is no dashboard or web console step, so none is planned. Stated assumptions must be confirmed by the designer or editor before capture.

## 1. Decision: what gets an image and what stays text

Terminal output is kept as copyable text in the post because readers search for error strings and copy commands. Only three items earn an image, each because text alone cannot show it.

| Step | Output | Medium | Reason |
| --- | --- | --- | --- |
| 1, 2, 3 | `CREATE DATABASE`, version string, `INSERT 0 2000000`, count | text | Short, linear, searchable. An image adds nothing. |
| 4 | Plain `CREATE INDEX` and the writer's lock timeout | annotated screenshot (SS-02) | The point is that two sessions run at the same time. A single text block hides the timing relationship. The text version stays in the post as well. |
| 5 | Concurrent build with writer loop | annotated screenshot (SS-03) | Same reason: build and writer run side by side. |
| 6 | `pg_index` check and `EXPLAIN` plan | text | Tabular output reads fine as text. |
| When it goes wrong 1 to 5 | Error messages | text | Readers paste these into search. Imaging them would hide them from search. |
| Overview of steps 4 and 5 | Lock behavior over time | diagram (SS-01) | An abstract concept with no terminal equivalent. |

Not planned on purpose: a cover image (decorative), a Lattice Cloud dashboard (no step uses it, and the Lattice UI could not be inspected: the product is fictional and has no reachable docs), a logo.

## 2. Shot table

| ID | Step | Medium | Setup | Crop | Annotations | Filename | Alt text | Caption |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SS-01 | Before step 4 | Diagram (draw in any vector tool, export PNG at 1200 x 560 px) | None. Dark background `#0f172a`, light text, two horizontal lanes. | Full canvas, 40 px padding. | Lane A "CREATE INDEX": a bar labelled "build holds lock that blocks writes" with a red segment from start to end; reads continue (thin green line). Lane B "CREATE INDEX CONCURRENTLY": a longer bar labelled "two table scans, writes continue" in green. A marker "writer INSERT" crosses both lanes: stops at lane A, passes at lane B. Callouts: 1 "blocked", 2 "keeps going". | `postgres-add-index-without-blocking-writes-01-lock-timeline.png` | Timeline: a plain index build holds a write-blocking lock to the end, while the concurrent build keeps inserts flowing | A plain index build blocks writes until it finishes. The concurrent build takes longer but lets writes through. |
| SS-02 | 4 | Annotated screenshot | PostgreSQL 17.11 on port 55432, database `shop` seeded with `seed.sql` (2,000,000 rows), no index on `orders`. Terminal window 1200 x 760 px, split vertically: left pane runs `psql "$DATABASE_URL" -f plain_lock.sql`, right pane runs `psql "$DATABASE_URL" -f writer_probe.sql` within about 2 seconds. Prompt set to `$ `. Capture after both commands finish; the left pane ends at `ROLLBACK`. | Both panes, from first command line to the last output line. Exclude the menu bar, dock and window title. | 1: the row showing mode `ShareLock` and granted `t` in the left pane, text "lock that blocks writers". 2: `ERROR: canceling statement due to lock timeout` in the right pane, text "the write is refused". | `postgres-add-index-without-blocking-writes-02-writer-blocked.png` | Two terminals side by side: the plain CREATE INDEX holds a ShareLock while the second session's INSERT fails on lock timeout | While the plain index build runs, the second session cannot insert and times out after one second. |
| SS-03 | 5 | Annotated screenshot | Same database, but `orders_customer_idx` dropped first (`DROP INDEX orders_customer_idx;`). Left pane runs `./writer_loop.sh`, right pane runs `CREATE INDEX CONCURRENTLY orders_customer_idx ON orders (customer_id);` about 1 second later. Capture when both have finished. Window 1200 x 600 px. | Both panes, command lines through the final output line. Exclude menu bar, dock, title bar. | 1: `CREATE INDEX` line in the right pane, text "index built while writes continue". 2: `blocked_over_1s=0` in the left pane, text "no write waited more than 1 second". Do not circle the `inserted=` count; it varies by machine. | `postgres-add-index-without-blocking-writes-03-concurrent-build.png` | Split terminal: CREATE INDEX CONCURRENTLY finishes in seconds while the insert loop reports zero writes blocked over 1 second | The index build and the insert loop run at the same time, and no insert is blocked for more than a second. |

If the numbers in the image differ from the numbers printed in the draft text (for example `inserted=146` or the 7.2 second build), update the text to match the image or keep the text generic. Never ship an image that contradicts the page.

## 3. Redaction checklist

Check every capture for these before export:

- [ ] Shell prompt: set `PS1='$ '` so the machine name, user name and home directory path are not visible.
- [ ] `DATABASE_URL` shows only `postgres://postgres@localhost:55432/shop`: no password, no real host name, no real database name.
- [ ] Terminal tab titles, window titles and the menu bar clock: closed or cropped out.
- [ ] Other open tabs, browser bookmarks, notification banners and the dock: cropped out.
- [ ] Customer names, emails, order data: none appear, because the table holds only random sample numbers from `seed.sql`.
- [ ] Any token, API key or cloud account id in environment output: do not run `env` or `printenv` in the capture.
- [ ] The version string shows OS build details (`aarch64-apple-darwin25.6.0`): this is not secret, but crop or keep it as text in the post instead of in an image.
- [ ] Real company hostnames or IP addresses from `\conninfo`, logs or history: do not run those commands in the capture.
- [ ] Billing data or account pages: none are part of this tutorial.

Use only the sample data created by `seed.sql`. Do not capture a real database.

## 4. Recapture triggers

| ID | Depends on | Recapture when |
| --- | --- | --- |
| SS-01 | The lock behavior of `CREATE INDEX` and `CREATE INDEX CONCURRENTLY`, as documented at https://www.postgresql.org/docs/current/sql-createindex.html and https://www.postgresql.org/docs/current/explicit-locking.html | the lock mode or write-blocking statement on either page changes, or the post changes which steps it explains |
| SS-02 | Exact text of the `lock timeout` error and the `pg_locks` output, which come from the PostgreSQL major version (17.11 here) | the post's tested version changes, a new PostgreSQL major release ships (released each autumn, see https://www.postgresql.org/support/versioning/), or `plain_lock.sql` or `writer_probe.sql` changes |
| SS-03 | Output format of `writer_loop.sh` and the PostgreSQL version | `writer_loop.sh` changes, the tested PostgreSQL version changes, or the draft's quoted numbers change |

No image depends on a Lattice version or UI.

## 5. Not verified

- The capture instructions were not executed to produce real image files in this sample run; this is a plan. The commands and outputs they rely on were run in the tutorial drafts test (PostgreSQL 17.11, local).
- The assumed brand style (dark theme, 1200 px) is a default, not a verified brand rule.

## Sources opened

- https://www.postgresql.org/docs/current/sql-createindex.html
- https://www.postgresql.org/docs/current/explicit-locking.html
- https://www.postgresql.org/support/versioning/
