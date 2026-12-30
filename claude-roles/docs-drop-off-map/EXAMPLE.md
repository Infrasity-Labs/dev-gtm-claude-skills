# Example run: Drop-off Map

A recorded run of `/docs-drop-off-map` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our quickstart takes 25 minutes and people vanish. Map the docs funnel and tell me which page loses readers. Analytics export is attached.

## The result

# Drop-off map: Lattice docs reading path (docs-audit/drop-off-map-2026-12-29.md)

Based on sample data (FICTIONAL, last 30 days). No live site was opened; page text comes from `quickstart-current.md` only.

## Assumptions
- Intended path, derived from the quickstart (install, init, write migration, run): `/docs/quickstart` > `/docs/install` > `/docs/init` > `/docs/write-migration` > `/docs/run`. Success = first `lattice apply`.
- The quickstart sample is one page; its sections 1, 2, 4, 6 are assumed to be the text behind the pages `/docs/install`, `/docs/init`, `/docs/write-migration`, `/docs/run`. This is an assumption, not observed.
- Carry-over uses page views, not sessions, so it is a rough guide (returning readers, direct landings and side trips distort it).
- Off-path pages in the data: `/docs/rollback`, `/docs/concepts/shadow-copy`, `/docs/lock-risk`, `/docs/reference/config`, `/docs/cloud/approvals`, `/docs/changelog`, and `/docs/ci/github-actions` (0 views, "page does not exist").
- Docs medians (11 pages with views): time on page 120 s, exit rate 36 percent.

## Path table
| Step | Page | Views | Carry-over from previous step | Exit rate | Avg time |
|---|---|---|---|---|---|
| 1 | /docs/quickstart | 3,100 | n/a (entry) | 38% | 214 s |
| 2 | /docs/install | 2,400 | 2,400 / 3,100 = 77.4% | 12% | 95 s |
| 3 | /docs/init | 1,650 | 1,650 / 2,400 = 68.8% | 31% | 70 s |
| 4 | /docs/write-migration | 1,180 | 1,180 / 1,650 = 71.5% | 44% | 310 s |
| 5 | /docs/run | 760 | 760 / 1,180 = 64.4% | 29% | 120 s |

End to end: 760 / 3,100 = 24.5% of quickstart views reach the run page. Funnel anchor from the brief (sample): 310 signups / 5,200 visits = 6.0%; 42 activated / 310 signups = 13.5%.

## Text funnel (share of quickstart views)
```
quickstart        3100 |####################| 100.0%
install           2400 |###############     |  77.4%
init              1650 |##########          |  53.2%
write-migration   1180 |#######             |  38.1%
run                760 |####                |  24.5%   <== RED ZONE: steps 3 to 5
```
Red zone: init, write-migration and run, where each step loses 28 to 36 percent of the previous step and the exit rate climbs to 44 percent.

## Suspects
No step is below the 60 percent guide (lowest is 64.4%), so per the skill the suspects are the two lowest carry-over steps plus any on-path page with exit above 40 percent.

### Suspect 1: /docs/write-migration (exit 44%, 310 s, highest time on the path)
- Numbers: highest exit and 2.6x the 120 s median time. High time plus high exit points to confusion.
- Page text (from quickstart-current.md, step 4): "Create migrations/001_users.sql: CREATE TABLE users (id serial primary key, email text);" The text names no directory to create it in, no connection setup, and no expected result.
- Feedback (page-feedback.csv, quickstart page, 2026-11-18): "took 30 minutes, got lost at connection string".
- Hypothesis: readers stall because the connection string is never defined before they write and plan the migration. Evidence: step 3 says only "Set your connection string. See the configuration page." Test: add the exact variable and a copy-paste command before step 4, then compare exit rate and time on `/docs/write-migration` for two weeks, and watch `/docs/reference/config` views (640 now) fall.

### Suspect 2: /docs/init (carry-over from install 68.8%, 31% exit)
- Numbers: second-lowest carry-over. Only 12% exit on `/docs/install` yet 31.2% fewer views on init, so readers leave through some other route (top_next_page shows only the single top route, so where they go is a data gap).
- Page text (step 2): "Run lattice init --driver postgres. This creates lattice.toml." with a note in the same file: "(Real behaviour in 0.9.x: the file is lattice.yaml and the flag is --db.)"
- Feedback: 2026-11-02 "step 2 flag does not exist"; 2026-11-05 "lattice.toml never created, it made a yaml".
- Hypothesis: the documented flag and file name are wrong for the released binary, so the command errors and readers stop. Test: run the quickstart on the current release in a clean container and record the error; after the page fix, check carry-over install to init rises above 77 percent.

### Suspect 3: /docs/quickstart itself (exit 38%, 214 s, 1.8x median)
- Numbers: exit above median 36% and nearly double the median time on the page that should be the shortest.
- Page text: "Download the binary from the releases page and put it on your path. (No checksum, no OS list.)"
- Feedback: /docs/install 2026-11-10 "no arm64 mac instructions".
- Hypothesis: readers cannot tell which binary to download. Test: add an OS and architecture table and watch exit rate on `/docs/quickstart` and the install to init carry-over.

### Missing-page signal
`/docs/ci/github-actions` has 0 views because the page does not exist, yet the docs search export (sample) shows 77 searches for "github actions" with 0 results. Linked from nowhere on the path.

## Fix list (impact order, effects are hypotheses)
1. Correct step 2 to the real flag and file name (confirm against the release first). Hypothesis: raises carry-over install to init.
2. Define the connection string once, with a copy-paste command, before the migration step. Hypothesis: lowers exit on write-migration.
3. Add OS and architecture instructions to install. Hypothesis: lowers confusion time on quickstart.
4. Publish a GitHub Actions page. Hypothesis: captures the 77 failed searches. No activation lift is claimed.

## Data gaps
- No session-level funnel; carry-over is a view ratio.
- `top_next_page` gives only one next page per row; the destinations of the missing 31% before init are unknown.
- No page text for `/docs/install`, `/docs/init`, `/docs/write-migration`, `/docs/run` as separate pages; the quickstart sample was used (assumption above).
- No device or OS split, so the Apple silicon complaint cannot be sized.
- Page text not available for `/docs/run` beyond step 6: "Run lattice apply."
