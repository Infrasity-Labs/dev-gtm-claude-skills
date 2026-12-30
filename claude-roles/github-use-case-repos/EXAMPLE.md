# Example run: Use-Case Repos

A recorded run of `/github-use-case-repos` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We keep getting the same questions in issues. Turn our top use cases into small example repos, two this week.

## The result

# Use-case repos summary (sample run, 2026-12-29)

Examples are in `example-repos/`. Lattice is fictional: demand data is "based on sample data" (sample-issues.md), not real GitHub demand.

## Batch table
Ranked by demand over effort (thumbs up plus comments from the sample issue export):
| Use case | Evidence (sample) | Effort | Picked |
|---|---|---|---|
| Notify Slack after a migration is applied | #433, 11 thumbs up, 5 comments | low | yes |
| Run a shadow run in CI (GitHub Actions) | #421 and duplicate #441, 1 thumb, 2 comments | low | yes |
| Django example | #450, 8 thumbs up | medium (needs Alembic-style flow, not in sample docs) | next batch |
| CockroachDB support | #412, 14 thumbs up | product work, not an example | no |
| Terraform provider | #440, 6 thumbs up | product work | no |

Titles: "Notify Slack after a Lattice apply"; "Run a shadow migration plan in GitHub Actions with Lattice".

## Template
Each example: README (problem, solution, run, expected output labelled observed or not), one directory, source under 100 lines, one test, `.github/workflows/ci.yml`, `use-case.yml` (title, tags, product_version, status, last_verified, verified_scope). Product version pinned in one place (`product_version` in use-case.yml and the Lattice step or call).

## Per-example status
| Example | Source lines | Test | Real result |
|---|---|---|---|
| use-case-slack-after-apply | notify.go 39 lines | notify_test.go, 2 tests | `go test -v ./...`: `--- PASS: TestPostSendsTextJSON`, `--- PASS: TestPostFailsOnNon200`, `ok ... 0.524s`. `gofmt -l .` clean. Status: partially verified (Lattice `apply` and a real Slack webhook not run). |
| use-case-shadow-plan-in-ci | plan.yml 17 lines, check_workflow.py 11 lines | check_workflow.py | `python3 check_workflow.py`: `workflow structure ok`. Status: unverified, because the Lattice step never ran; the test only checks that the workflow has pinned actions and runs `lattice plan --shadow`. last_verified is "not verified". |

Slack payload: JSON POST with `Content-type: application/json` and `{"text": ...}`, and the warning that the webhook URL is a secret, from https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks/ (opened). Rename `run` to `apply` and shadow run availability from the sample release diff (based on sample data). GitHub Action versions from https://github.com/actions/checkout/releases/latest (v7.0.1) and https://github.com/actions/setup-go/releases/latest (v7.1.0). Postgres tag 18.7 from https://hub.docker.com/_/postgres.

## Catalogue index
`example-repos/README.md` lists both examples with title, tags, version, status and last verified (copy for the main repo docs):
| Example | Status | Last verified |
|---|---|---|
| use-case-shadow-plan-in-ci | unverified | not verified |
| use-case-slack-after-apply | partially verified | 2026-12-29 (notify code only) |

## Announcement lines
- "New example: get a Slack message every time Lattice applies a migration. 40 lines of Go. Repo: use-case-slack-after-apply" Topics: lattice, slack, webhook, golang, example.
- "New example: plan every migration in a shadow copy on each pull request with GitHub Actions. Repo: use-case-shadow-plan-in-ci" Topics: lattice, github-actions, database-migrations, ci, example. (Post only after the Lattice step is verified.)
