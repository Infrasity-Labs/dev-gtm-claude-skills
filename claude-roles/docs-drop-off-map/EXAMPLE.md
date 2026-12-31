# Example run: Drop-off Map

A recorded run of `/docs-drop-off-map` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our quickstart takes 25 minutes and people vanish. Map the docs funnel and tell me which page loses readers. Page analytics are in data/docs-analytics.csv, product funnel numbers in signals/funnel.csv, the intended path is quickstart, install, init, write-migration, run, and the page text is in docs/.

## The result

# Docs drop-off map: quickstart to first run

Lattice and all its data are made up (sample project). Figures come only from `data/docs-analytics.csv`, `signals/funnel.csv` and the page text in `docs/`. No live pages were opened (the site is a fictional host); quotes come from the repo files `docs/*.md`.

## Assumptions
- Intended path (given by the user): quickstart > install > init > write-migration > run. "First successful run" = reading `/docs/run`. Analytics has no event for "run succeeded".
- The analytics CSV has no date range; I assume it covers the same 30 days as the last funnel row (Oct 20 to Nov 18). Not verified.
- Carry-over = views of next step / views of this step. Views are page views, not unique users, and include readers who enter a page from search or links, so carry-over is only a proxy for people continuing.
- Medians over all 17 pages in the CSV: time on page 88 s, exit rate 44%.
- The "25 minutes" is the user's statement. No file measures it. One feedback comment says "took 30 minutes, got lost at connection string" (2026-11-18, /docs/quickstart).

## Path table
| Step | Page | Views | Carry-over from previous | Exit rate | Avg time | Top next page |
|---|---|---|---|---|---|---|
| 1 | /docs/quickstart | 3100 | (start) | 38% | 214 s | /docs/install |
| 2 | /docs/install | 2400 | 2400/3100 = 77.4% | 12% | 95 s | /docs/init |
| 3 | /docs/init | 1650 | 1650/2400 = 68.8% | 31% | 70 s | /docs/write-migration |
| 4 | /docs/write-migration | 1180 | 1180/1650 = 71.5% | 44% | 310 s | /docs/run |
| 5 | /docs/run | 760 | 760/1180 = 64.4% | 29% | 120 s | /docs/rollback |

End to end: 760/3100 = 24.5% of quickstart views reach /docs/run.

Pages in the data that are not on the path: reference/config (640, links back to quickstart), rollback (402), concepts/shadow-copy (330), lock-risk (205), mysql (210), sqlite (150), cloud/approvals (180), cloud/audit-log (95), changelog (210), migrating (48), faq (260), reference/exit-codes (120).

Product funnel (signals/funnel.csv), last 30 days: 5200 docs visits, 310 signups (6.0%), 42 activated (0.8% of visits, 13.5% of signups), 6 paying teams. Previous 30 days: 4700 / 270 / 35 / 5 (activated 0.74% of visits). Visits are sessions and activation is defined elsewhere, so I did not join 42 activated to the 760 `/docs/run` views.

## Text funnel (share of quickstart views)
```
quickstart        3100 100.0% |##############################
   -> 77.4%
install           2400  77.4% |#######################
   -> 68.8%
init              1650  53.2% |################
   -> 71.5%
write-migration   1180  38.1% |###########          exit 44%, 310 s  <== RED ZONE
   -> 64.4%       <== RED ZONE (lowest carry-over)
run                760  24.5% |#######
```
No step is below 60%, so per the skill's rule the suspects are the two lowest carry-over steps (init to write-migration entry at 68.8%, and write-migration to run at 64.4%, i.e. the pages init and write-migration, plus run as the destination of the lowest step) and any step with exit rate above 40% (write-migration, 44%, equal to the median 44%, so not unusual by that measure alone). Read carefully: the loss is spread (every step loses 23 to 36%), with the single steepest drop between write-migration and run.

Suspects, in order of evidence: 1. write-migration, 2. run, 3. init. Quickstart itself (38% exit, 214 s) is the longest page except write-migration and has the most negative feedback; it is flagged under data gaps and fix list rather than as a loss between steps.

## Suspects and hypotheses

### 1. /docs/write-migration (exit 44%, 310 s vs median 88 s; run carry-over 64.4%)
- Reading (docs/write-migration.md, "last_updated: 2026-06-30"): the whole page is "A migration is a `.sql` file in `migrations/`. Name it with a number prefix, for example `0001_users.sql`." then "Keep migrations small." and one `CREATE TABLE users (...)` line. A new user would stop at: no instruction on how to create the file, no database the SQL targets (it uses `serial`, Postgres only, while MySQL users follow the same path), no statement of what `lattice apply` will do next, and no link to Run. The page has no "Next" link.
- Cause hypothesis: very high time plus high exit means confusion. Readers spend 3.5x the median time and 44% leave; the page does not tell them how to connect the file to a run or where the connection string goes.
- Numbers: 310 s vs 88 s median; exit 44%; carry-over to run 64.4% (lowest).
- Test: add the exact steps (create file, set `DATABASE_URL`, run `lattice apply`, expected output) and a Next link; compare exit rate and time on page for 2 to 4 weeks against the current baseline. Also add a page event/scroll depth and check where readers stop, and read 5 session recordings if available.

### 2. /docs/run (carry-over 64.4%, exit 29%, 120 s; top next page is rollback)
- Reading (docs/run.md): "Run `lattice apply` to apply pending migrations. Lattice uses a transaction where the database allows it." and "If a check fails, Lattice rolls back (see Rollback)." No expected output, no success message, no mention of the connection string. The quickstart promises `You should see "1 migration applied"`, but the run page never shows it, so a reader cannot tell if the run worked. The most common next page is Rollback, which fits readers hitting a failure or unsure of the result.
- Cause hypothesis: the page does not confirm success, so "first success" is not recognisable; the connection step the quickstart's feedback names is missing here too.
- Numbers: 760 views of 1180; exit 29% is below the median, time 120 s is moderately above median. Exit rate alone does not show a problem here; the evidence is the lowest carry-over and rollback as the top next page.
- Test: add expected output and a "common failures" block with exit codes; track clicks from run to rollback and the share of run views followed by a `lattice apply` success event (needs a CLI telemetry event, not in the data).

### 3. /docs/init (carry-over from install 68.8%, exit 31%, 70 s)
- Reading (docs/init.md): "It writes `lattice.yaml` and an empty `migrations/` folder. Set `DATABASE_URL` or edit `db` in `lattice.yaml`." The quickstart (docs/quickstart.md) says "Create a project: `lattice init --driver postgres`. This creates `lattice.toml`." and "Set your connection string in `lattice.toml` under `[db]`." The two pages disagree (toml vs yaml; `--driver` flag). Feedback on quickstart: "step 2 flag does not exist" (2026-11-02) and "lattice.toml never created, it made a yaml" (2026-11-05). The product brief says 1.0 will rename toml to yaml and remove `--driver`, so the init page appears to describe 1.0 while the quickstart says 0.9.2; I cannot tell from the files which one matches the shipped binary.
- Cause hypothesis: readers copy the quickstart command, see a different result than described, and leave or bounce back. Short time (70 s) with 31% exit suggests wrong or dead-end instructions rather than reading difficulty.
- Test: run the quickstart commands on the current release in a clean container and record the result; then align both pages and compare quickstart-to-install and init-to-write-migration carry-over. Check install/init feedback after the fix.

## Other checks
- Install (docs/install.md): "Supported: macOS (Intel), Linux (x86_64), Windows." The brief lists Apple silicon, Linux arm64 and a Docker image. Feedback: "no arm64 mac instructions" (2026-11-10). Install exit is only 12%, so this is a correctness gap for a segment, not a measured loss point.
- Quickstart (38% exit, 214 s): feedback "took 30 minutes, got lost at connection string" (2026-11-18). Step 3 says "Set your connection string in `lattice.toml` under `[db]`" with no example string.  The page is 5 lines long yet readers spend 214 s, which suggests they leave to look elsewhere. 640 views of /docs/reference/config feed back to quickstart (top next page), so some readers go to config and return.
- Orphans/linking: `/docs/migrating` (48 views, exit 58%) is linked only from the FAQ (docs-site.md/_sidebar note) and not on the path. Pages in the sidebar and not in analytics: postgres, tips, concepts index, cloud index, internal-notes, roadmap, community, reference index, index (/docs). Zero rows may mean no export row (top-pages cut), not zero views; unverified. `/docs/internal-notes` is in the public sidebar (page named "Team structure notes"), which I did not read.
- /docs/sqlite: 150 views, 25 s, 66% exit: very low time plus high exit, a dead end for SQLite readers (feedback: "what does beta mean for production?"). Off the path, not a funnel loss.
- /docs/reference/exit-codes: 30 s, 70% exit: lookup page, expected.

## Fix list (impact order; effects are hypotheses, not forecasts)
1. Rewrite write-migration as a complete step: create file, set connection string, expected next command, Next link to Run. Hypothesis: lower exit and time on page; carry-over to run goes up. Size unknown.
2. Make quickstart, init and the shipped binary agree (toml vs yaml, `--driver`). Add an example connection string. Hypothesis: fewer "step 2 flag does not exist" reports and higher init carry-over.
3. Add expected output and failure guidance to run; show `1 migration applied`. Hypothesis: readers recognise first success and fewer go to rollback.
4. Add Apple silicon, Linux arm64 and Docker to install. Hypothesis: fewer install complaints; measurable through feedback only.
5. Add a Next link at the end of every path page and link `/docs/migrating` from the sidebar or index.
6. Add a success event and per-page step markers to analytics so the next map can use unique users.

## Data gaps
- No date range, no unique users, no entry-page or session-level paths in the CSV; carry-over from page views is not a user-level conversion.
- Only 17 pages exported (skill asks for the top 50); missing pages cannot be told apart from zero views.
- No telemetry on whether `lattice apply` succeeded; 42 activated users cannot be tied to page views.
- Live site not opened (fictional host); text quotes are from repo files. Page `last_updated` dates (quickstart 2026-08-14, write-migration 2026-06-30) may not match what is live.
- I did not verify the quickstart's 25 minutes or the 30 minute comment beyond one feedback entry; only 12 feedback rows exist.
- I did not run the stand-in CLI to confirm the toml/yaml behaviour.
