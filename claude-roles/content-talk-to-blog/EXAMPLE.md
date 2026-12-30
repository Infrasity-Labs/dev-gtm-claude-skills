# Example run: Talk to Blog

A recorded run of `/content-talk-to-blog` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Turn our founder's conference talk into a blog post. Here is the transcript. The speaker has agreed to us republishing it.

## The result

# Talk to blog package (sample-based)

Based on sample data: the talk, speaker, event, video URL and slides are FICTIONAL. Video and slide links could not be opened (placeholder hosts), so timestamp links are marked "not checked". Date of conversion: 2026-12-29.

## Post draft

# A migration that passed on an empty table has told you nothing

**Takeaway:** test every migration on production-sized data, read the lock type it takes, and run your down migration in CI. (Based on a talk by the Lattice founder, SampleConf Backend Day, 2025-03-18. See credits.)

### Why an empty table proves nothing
[Watch this part at 02:10 (link not checked)](https://video-sample.example/sampleconf/migration-empty-table?t=130)

A lock is held for as long as the work takes, and the work grows with the table. On an empty table every statement finishes in milliseconds, so every migration passes. The speaker's own cautionary case: an ALTER that looked harmless took a lock for eleven minutes on a table with 80 million rows ([00:45](https://video-sample.example/sampleconf/migration-empty-table?t=45), link not checked). That figure is the speaker's account and is not independently verified.

### The approach: check lock type, duration and rollback on a shadow copy
[Watch at 05:40 (link not checked)](https://video-sample.example/sampleconf/migration-empty-table?t=340)

The speaker's approach is a shadow run: copy the schema and a sample of the data into a shadow database, run the migration there, and look at three things: lock type, estimated duration, and whether the rollback works.

### The proof: three million rows, one statement
[Watch at 03:20 (link not checked)](https://video-sample.example/sampleconf/migration-empty-table?t=200)

The speaker showed a volatile default added to a column. In Postgres that rewrites the whole table and blocks it meanwhile. The talk reported about thirty seconds on a laptop with 3,000,000 rows, against about twenty milliseconds on an empty table (04:05).

```sql
ALTER TABLE events ADD COLUMN seen_at text DEFAULT clock_timestamp()::text;
```

*Code status: run. We ran this on PostgreSQL 14.19 locally: 136 ms on an empty table (first run; the same statement on a second empty table in an earlier session took 19.7 ms) and 32.6 seconds on a 3,000,000 row table.*

### The commands
[Watch at 07:15 (link not checked)](https://video-sample.example/sampleconf/migration-empty-table?t=435)

As shown in the talk (stale, see Updates below):

```bash
go get lattice
lattice plan add_index.sql
lattice apply add_index.sql --safe
```

*Code status: reconstructed from slide 12, not run. Lattice is fictional and the commands could not be executed. They no longer match Lattice 1.0 (planned release notes); see Updates.*

### Use CREATE INDEX CONCURRENTLY on big tables
[Watch at 08:30 (link not checked)](https://video-sample.example/sampleconf/migration-empty-table?t=510)

A plain CREATE INDEX blocks writes, so on a big table use CREATE INDEX CONCURRENTLY. This matches the PostgreSQL docs, which say the lock taken by CREATE INDEX (without CONCURRENTLY) "protects a table against concurrent data changes" (https://www.postgresql.org/docs/current/explicit-locking.html).

```sql
CREATE INDEX CONCURRENTLY idx_events_payload ON events(payload);
```

*Code status: run on local PostgreSQL 14.19 against the 3,000,000 row table (29.9 s; the plain CREATE INDEX took 16.6 s in the same session; concurrent builds are slower but do not block writes, per the docs, which we did not test).*

### Run your down migration in CI
[Watch at 11:20 (link not checked)](https://video-sample.example/sampleconf/migration-empty-table?t=680)

The speaker's opinion: rollback scripts that are never executed are fiction. Run the down migration in CI.

## Timestamp map

| Time | Idea | Used in section |
|---|---|---|
| 00:00 | Housekeeping | cut |
| 00:45 | Outage story, 11 minutes, 80 million rows | Why an empty table proves nothing |
| 01:30 | The one sentence takeaway | Title and takeaway |
| 02:10 | Lock held as long as the work takes | Why an empty table proves nothing |
| 03:20 | Slide 9 demo, 3M rows | The proof: three million rows, one statement |
| 05:40 | Shadow run approach | The approach: check lock type, duration and rollback on a shadow copy |
| 07:15 | Slide 12 commands | The commands |
| 08:30 | CREATE INDEX CONCURRENTLY | Use CREATE INDEX CONCURRENTLY |
| 10:00 | Postgres 14 supported "for years" | Dropped as stale, see Updates |
| 11:20 | Down migration in CI | Run your down migration in CI |
| 12:40 | Demo gods joke, skipped live demo | cut |
| 13:30 | Summary | Takeaway |

## Code verification table

| Block | Source | Status | Evidence |
|---|---|---|---|
| ALTER TABLE events ADD COLUMN seen_at ... clock_timestamp() | Slide 9 | RUN | PostgreSQL 14.19 local, 32.6 s on 3M rows; docs say a volatile DEFAULT rewrites the table: https://www.postgresql.org/docs/current/sql-altertable.html |
| go get lattice / lattice plan / lattice apply --safe | Slide 12 | Reconstructed from slide, not run | Fictional CLI; `go get lattice` and `--safe` removed in 1.0 per sample release notes |
| CREATE INDEX CONCURRENTLY idx_events_payload ... | Spoken at 08:30, SQL written by us | RUN | PostgreSQL 14.19 local, 3M rows; syntax confirmed to exist in https://www.postgresql.org/docs/current/explicit-locking.html and strong_migrations https://github.com/ankane/strong_migrations |

## Updates since the talk (2025-03-18)

1. STALE, claim removed from the post: "Postgres 14 is the version we test against today, and the community supports it for years" (10:00). PostgreSQL 14 final release date is November 12, 2026, and it is marked "Supported: No" on https://www.postgresql.org/support/versioning/ (opened 2026-12-29). The sample release notes (planned 2027-01-12, fictional) list PostgreSQL 15 to 19 as supported.
2. STALE install command: `go get lattice` is removed in 1.0; use `go install github.com/lattice-sample/lattice/cmd/lattice@v1.0.0` or the release binary (sample release notes, fictional).
3. STALE flag: `lattice apply --safe` is no longer accepted; safe mode is the default and `--unsafe-skip-checks` turns it off (sample release notes).
4. CHANGED: `lattice plan` now takes `--db <url>`: `lattice plan --db <url> add_index.sql`.
5. NEW, labelled as an update and not from the talk: `lattice shadow-run <file>` exists in 1.0 (sample release notes). The talk said the shadow run happens in the plan step.
6. NOT a stale claim: the lock behaviour of a volatile default and plain CREATE INDEX is still documented in the current PostgreSQL docs (opened above).

## Credits

- Speaker: the Lattice founder (fictional, unnamed). Event: SampleConf Backend Day (fictional). Date: 2025-03-18.
- Original talk video: https://video-sample.example/sampleconf/migration-empty-table (fictional, not checked). Slides: https://slides-sample.example/migration-empty-table.pdf (fictional, not checked).
- Republishing permission: granted by the speaker (sample assumption).
- Updated after the talk: the Updates list above. Items 1 to 5 are not in the original talk.

## Sources opened

- https://www.postgresql.org/docs/current/explicit-locking.html
- https://www.postgresql.org/docs/current/sql-altertable.html
- https://www.postgresql.org/support/versioning/
- https://github.com/ankane/strong_migrations
- Sample: lattice-release-notes.md (FICTIONAL)

Structure note: sections are ordered by idea (takeaway, problem, approach, proof, commands, indexes, rollback), not by talk order. The talk presented the demo (03:20) before the approach (05:40); the post swaps them.
