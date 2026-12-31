# Example run: Naming Check

A recorded run of `/github-naming-check` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are about to create four new repos and name the CLI binary for Lattice. Can you check these names for clashes and tell us which to use? Candidates: `lattice` (the current binary and repo name), `lattice-examples` (replace the unmaintained examples repo), `latticectl`, `lattice-shadow-run-action` (a GitHub Action for the shadow run feature), `lattice-migrate`, and `example-django` (Django example, requested in issue 450).

## The result

# Naming check: Lattice repos and CLI (run date 2026-12-29)

Not legal advice. The product is fictional; the clash searches are real, so the results show what a real team using the word "lattice" would face. Sample-derived facts are labelled "based on sample data".

## Convention found
Based on sample data (`product-brief.md`): the org `lattice-sample` has a repo `lattice` and an unmaintained examples repo whose exact name is not given. The org page https://github.com/lattice-sample could not be confirmed (the API call https://api.github.com/users/lattice-sample returned HTTP 403, a rate limit, so: not verified). Inferred convention: `<product>` for the core repo, `<product>-<noun>` for satellites. No `example-` or `starter-` prefix is evidenced. Source: the brief only.

## Candidate table
Searches run: GitHub repo name search (api.github.com/search/repositories), npm, PyPI, crates.io, Homebrew, Debian, a web search for "lattice" database migration tool, and lattice.com. "Exact" means an identical repo, package or formula name.

| Name | Fit (pattern, length, says what it does) | Clash evidence | Rating |
|---|---|---|---|
| `lattice` (binary and core repo) | Matches pattern, 7 chars, short but says nothing about migrations | GitHub: 10,591 repos with "lattice" in the name; top hits tensorflow/lattice (523 stars), lattice-writer/lattice, jiesutd/LatticeLSTM, https://api.github.com/search/repositories?q=lattice+in:name . npm `lattice` exists (OpenLattice JS SDK, Apache-2.0) https://registry.npmjs.org/lattice . PyPI `lattice` exists (data-model framework, v0.1.4) https://pypi.org/pypi/lattice/json . crates.io `lattice` exists (markdown linter, v0.7.0) https://crates.io/api/v1/crates/lattice . Homebrew: no formula, HTTP 404 https://formulae.brew.sh/api/formula/lattice.json . Debian: no exact package; 3 packages contain the word (libcasa-lattices8, r-cran-lattice, r-cran-latticeextra) https://packages.debian.org/search?keywords=lattice&searchon=names&suite=stable&section=all . A company named Lattice sells an HR platform https://lattice.com (a trademark signal for software, not proof of a conflict). Web search on "lattice database migration tool" surfaced Lattice as a data source in the ingestr tool, not a migration tool (summary only, cited pages https://getbruin.com/ingestion/platforms/copy-data-from-lattice-to-sqlite/ not opened by me) | Yellow: GitHub URL is namespaced so the repo name is safe, but npm, PyPI and crates.io names are taken and "lattice" search results are dominated by math and ML |
| `lattice-examples` | Matches `lattice-<noun>`, 16 chars, clear | GitHub: 2 repos with that name, neither related (hilder-vitor/sage_lattice_examples, rohan-karunaratne/Lattice-Semi-Ice40-Examples) https://api.github.com/search/repositories?q=lattice-examples+in:name . npm, PyPI, crates.io, Homebrew all 404 (URLs of the same form as above with the name swapped) | Green |
| `latticectl` | Short, 10 chars, `ctl` suffix signals a control CLI, pronounceable | GitHub: 0 repos https://api.github.com/search/repositories?q=latticectl+in:name . npm, PyPI, crates.io, Homebrew all 404. Debian: not searched separately (the "lattice" substring search above lists only 3 packages, none named latticectl) | Green |
| `lattice-shadow-run-action` | Matches pattern, 25 chars (under 30), says exactly what it does | GitHub: 0 repos https://api.github.com/search/repositories?q=lattice-shadow-run-action+in:name . npm, PyPI, crates.io, Homebrew 404. GitHub Actions Marketplace: not verified | Green |
| `lattice-migrate` | Matches pattern, 15 chars, but redundant (the product is already a migration tool) and echoes the real tool `migrate` | GitHub: 0 repos https://api.github.com/search/repositories?q=lattice-migrate+in:name . Registries and Homebrew 404. Confusable with golang-migrate/migrate (its README describes a CLI called `migrate`, https://github.com/golang-migrate/migrate) | Yellow |
| `example-django` | Breaks the `lattice-` pattern, generic, does not name the product | GitHub: 9,758 repos with the string, exact name used by pantsbuild/example-django (41 stars), koyeb/example-django and others https://api.github.com/search/repositories?q=example-django+in:name . Unsearchable and unbranded | Red |

Alternates for the Red:
1. `lattice-example-django`
2. `lattice-django-quickstart`
3. `lattice-examples-django` (use only if kept as a subfolder of `lattice-examples` instead of a repo; then no new repo is needed)

## Recommendation
- Core repo and binary: keep `lattice` (docs and the quickstart already say `lattice init`). Add `latticectl` only if a package registry listing is needed, since `lattice` is taken on npm, PyPI and crates.io.
- Examples repo: `lattice-examples`.
- GitHub Action: `lattice-shadow-run-action`.
- Django example: `lattice-example-django` (Red alternate 1).
- Drop `lattice-migrate`.

## Naming rule
Every new repo is `lattice-<what-it-is>` in lowercase kebab-case, under 30 characters, with the stack last for examples (`lattice-example-<stack>`).

## Not verified
- Trademark: USPTO (https://tmsearch.uspto.gov/search/search-information) loaded as a script-driven page with no results I could read. EUIPO was not queried. A human should search the word "lattice" in classes 9 and 42. This is a signal, not legal advice, and lattice.com above is a reason to take it seriously before spending on a brand.
- GitHub org or user `lattice-sample` and the user `lattice` (HTTP 403, rate limit).
- GitHub Actions Marketplace for `lattice-shadow-run-action`.
- apt: only a Debian "names contain lattice" search was done; Ubuntu and Alpine not checked.
- Go module path availability is not applicable: the fictional org does not exist (proxy.golang.org returned 404 for all candidate paths, which proves nothing).
- A search that returns nothing does not prove a name is safe; searches run are listed above.
