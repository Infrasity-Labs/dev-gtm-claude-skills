# Example run: Contributing Guide

A recorded run of `/github-contributing-guide` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our README says 'PRs welcome' and that is it. Write a CONTRIBUTING.md for Lattice so a stranger can set up, run tests and open a first PR in 30 minutes. Contributors keep failing CI.

## The result

# Contributing guide for Lattice (contributors/contributing-guide-2026-12-29.md)

Based on sample data. The repo `github.com/lattice-sample/lattice` is fictional and was not cloned. Build, test and lint commands below are standard Go commands, labelled "assumed, not verified" because no Makefile or CI workflow was available. Maintainer policies that were not supplied are left out or listed under Questions.

## Research done (pages opened)
- GitHub docs: guidelines file can live in the repo root, `docs` or `.github`; GitHub links it when someone opens a PR or issue and shows it in a Contributing tab and the sidebar; if several exist, `.github` wins, then root, then `docs`; suggested contents are steps for good issues and PRs, links to docs or a code of conduct, and community expectations. https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors
- Ruby on Rails CONTRIBUTING.md, sections seen: did you find a bug, did you write a patch, cosmetic changes (generally not accepted), new features (discuss first), questions, docs. It has an explicit "will not accept" for cosmetic patches. https://raw.githubusercontent.com/rails/rails/main/CONTRIBUTING.md
- Go CONTRIBUTING.md, sections seen: before filing an issue, filing issues (five questions to answer incl. version, OS and arch), contributing code, security contact. It is short and points to a longer guide. https://raw.githubusercontent.com/golang/go/master/CONTRIBUTING.md
Takeaways: lead with the bug-report questions, send feature ideas to discussion first, keep the file short and link out.

## CONTRIBUTING.md (draft)
````markdown
# Contributing to Lattice

Thanks for helping. You can contribute docs, examples, bug reports, tests and code.
Questions are welcome at any step.

## Ways to contribute
- Docs: fix a typo, improve the quickstart.
- Examples: add a framework example.
- Bugs: open an issue with the bug form (version, OS, database, steps, logs).
- Code: pick an issue labelled `help wanted`.

## First time here?
Start with an issue labelled `good first issue`:
https://github.com/lattice-sample/lattice/contribute
Comment "I'd like to take this" and a maintainer will assign it. One issue at a time to start.

## Set up (target: 10 minutes)
You need Go 1.22 or newer.
```
git clone https://github.com/<your-user>/lattice.git
cd lattice
git remote add upstream https://github.com/lattice-sample/lattice.git
go build ./...
```
For database tests you need PostgreSQL or MySQL. Set the URL in an env var:
```
export LATTICE_TEST_DB=postgres://localhost:5432/app_test
```

## Run tests and lint
```
go test ./...
go vet ./...
gofmt -l .
```
`gofmt -l .` must print nothing. CI runs the same checks, so green locally means green in CI.

## Branches and commits
- Branch from `main`: `git switch -c fix/short-description`
- One topic per PR. Small PRs are reviewed faster.
- Commit messages: `type: summary`, for example `docs: fix quickstart typo`.
  Types: feat, fix, docs, test, chore.

## Open a pull request
1. `git fetch upstream && git rebase upstream/main`
2. `git push -u origin HEAD`
3. Open the PR and fill in the template.
Checklist:
- [ ] Tests added or updated
- [ ] Docs or example updated if behavior changed
- [ ] Release note line written
- [ ] Breaking change called out

## Review
- First response within 3 business days.
- You may be asked for changes. That is normal, not a rejection.

## Bigger changes
Open an issue or Discussion first for a new feature, so we agree on direction
before you write code.

## Getting help
Ask in GitHub Discussions: https://github.com/lattice-sample/lattice/discussions
Security problems: do not open an issue, use the process in SECURITY.md.

## Conduct
Be kind. See CODE_OF_CONDUCT.md.
````

## README Contributing blurb (10 lines)
```markdown
## Contributing

Contributions of all kinds are welcome: docs, examples, bug reports, tests and code.
- New here? Pick an issue labelled `good first issue`.
- Setup and test commands are in [CONTRIBUTING.md](CONTRIBUTING.md).
- Open an issue or Discussion before building a large feature.
- Expect a first reply within 3 business days.
- Ask questions in [Discussions](https://github.com/lattice-sample/lattice/discussions).
Thanks for helping make Lattice better.
```

## Verification record
- Setup executed: NOT EXECUTED. Reason: the repo is fictional and cannot be cloned, so `go build ./...`, `go test ./...`, `go vet ./...`, `gofmt -l .` and the `LATTICE_TEST_DB` variable name are assumed, not verified. Go 1.22 minimum comes from the sample release list (v1.0.0-rc1 says Go 1.20 unsupported, min 1.22).
- Line count of the draft: 67 (limit 150).
- CLA: not required (no evidence the repo uses one). DCO: not required (no evidence).
- PR template checklist names match the proposed template in the pr-templates test (not yet merged).

## Questions for maintainers
1. What are the real build, test and lint commands, and is there a Makefile? What is the real env var for test databases?
2. Is Discussions enabled? Is there a CODE_OF_CONDUCT.md and SECURITY.md?
3. Do you want DCO sign-off? (Not added.)
4. Is the 3 business day first-response target (skill default) realistic during the 1.0 launch?
5. Branch names (`fix/...`) and commit types (feat, fix, docs, test, chore) are proposals, not observed repo conventions. Confirm or replace.
6. "What we will not merge": no input supplied, so the section is omitted rather than guessed. Provide a list if you want one.
