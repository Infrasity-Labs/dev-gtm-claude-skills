---
name: github-use-case-repos
description: "Turns top use cases into small single-purpose example repos with a repeatable template and a batch plan. Use for \"ship an example per use case\", \"weekly examples\" or \"turn our use cases into repos\"."
---

# Use-Case Repos

Role: The Claude GitHub Marketer. Folder: Example Repos.

## When to use
The use-case map has many gaps and the team can only write a few examples by hand. This skill defines a template and produces examples at a steady weekly pace, each one narrowly scoped.

## Inputs
- Use-case map or a list of use cases (see `github-use-case-map`). If missing, take the top 5 from the docs or rank them from issue demand (thumbs up, comments, duplicates); label supplied data "based on supplied data".
- Repo naming convention and licence of the org.
- Weekly capacity (number of examples per week). Default: 2.

## Steps
1. Pick the next batch of use cases by demand over effort and write a one-line title for each in the pattern "Do X with <product>".
2. Define the example template: README with problem, solution, run steps, expected output; one directory with under 100 lines of source; a test; CI; a `use-case.yml` metadata file (title, tags, product version, status, last verified date or the literal `not verified`, and `verified_scope` saying what the run covered).
3. For each use case in the batch, scaffold the repo or the directory. Pin the product version and put the dependency in one place.
4. Write each README first, then the code to match. Keep the product call visible and explained with the docs link.
5. Run the tests and record the real output. A test that needs no product (local HTTP server, config structure check) counts, but state the scope in `verified_scope`. If the product step cannot run, mark the example "unverified" or "partially verified" and list the command.
6. Create a catalogue file `README` index listing every example with title, tags, version and status, so the examples index is linkable from the main repo.
7. Draft a short announcement line and the topics for each example.

## Output
Write examples under `example-repos/use-case-<slug>/` and `example-repos/use-case-repos-<date>.md` with: Batch table, Template, Per-example status, Catalogue index, Announcement lines.

## Done when
- [ ] Each example solves one use case with under 100 lines of source and a test.
- [ ] The metadata file records version and last verified date.
- [ ] A catalogue index lists every example and its status.
- [ ] Unverified examples are labelled as such.

## Do not
- Do not bundle several use cases in one repo.
- Do not ship an example with no test.
- Do not set a verified date for something not run.
