# Example run: Language Ports

A recorded run of `/github-language-ports` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Port our Go embed example (Snippet 2) to Python and TypeScript, with tests and a coverage matrix. Django users keep asking for it.

## The result

# Language ports, Lattice plan example (code-samples/language-ports-2026-12-29.md)

Everything about Lattice is based on sample data (FICTIONAL product, repo https://github.com/lattice-sample/lattice returned 404). Ports were created under `ports/python/` and `ports/typescript/` next to this file and actually run.

## Contract (from Snippet 2, Go, lines 15-23 of sample-snippets.md)
1. Input: a database URL (source passes `postgres://localhost:5432/app` to `client.New`) and a migration file path (`migrations/001_users.sql`).
2. Calls: create a client, then `Plan(file)`.
3. Output: the plan's `LockRisk` is printed to stdout.
4. Error behaviour: the Go source discards the error from `Plan` (`plan, _ :=`), so a failure would hit a nil plan. The ports deliberately raise or throw instead, and this is a documented deviation from the source.
5. Product surface: no Python or TypeScript SDK is documented anywhere in the sample files, and the `LockRisk` field has no documented CLI equivalent. The ports therefore wrap only the documented command `lattice plan --shadow <file>` and return its raw text as `report`; they do not parse a lock risk value because its format is unknown (not verified). The DB URL comes from `lattice.yaml` (Snippet 3 key `db_url`; renamed `database.url` in 1.0.0-rc1 per sample), not from a constructor argument, because no `--db` flag is documented for `plan`.

## Language selection evidence
- Python: sample issue 450, "Add an example for Django projects", 8 thumbs up, 2 comments, user wants Alembic-style flows (based on sample data, `sample-issues.md`). Real-world context: the GitHub Octoverse 2025 post says Python remains dominant for AI and data science workloads and TypeScript overtook Python and JavaScript in August 2025: https://blog.github.com/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/ (opened).
- TypeScript: same Octoverse page (opened): TypeScript became the most used language on GitHub in August 2025. No sample issue asks for it, so the evidence is market-level only, not Lattice-specific demand.
- Skipped: Java, C#, Rust, Terraform (issue 440 asks for a Terraform provider; that is a provider, not a code example port) and CockroachDB (issue 412, a database not a language). No evidence in the sample files for the others.
- SDK pages: none exist for Lattice. Interfaces used instead: Python `subprocess.run` https://docs.python.org/3/library/subprocess.html (opened) and Node `child_process` https://nodejs.org/api/child_process.html (opened). Both pages are for newer versions than the local toolchain (docs show Python 3.15.3 and Node v26.15.1; run locally was Python 3.12.7 and Node 23.6.0), so only features common to both were used.

## Ports
- `ports/python/`: `pyproject.toml` (pytest and ruff config), `lattice_example/plan.py` (dataclass `Plan`, class `Client`, exception `PlanError`, injectable `runner`, `subprocess.run` with `capture_output=True, text=True`), an earlier sample run.
- `ports/typescript/`: `package.json` (ESM, `node --test`), `tsconfig.json` (strict), `.prettierrc.json`, `src/plan.ts` (class `Client`, `PlanError` with `cause`, `spawnSync`), `test/plan.test.ts`.
Idioms: Python uses a dataclass, a typing `Callable` alias, `raise ... from exc`, snake_case and pytest `raises`/`monkeypatch`. TypeScript uses an exported interface, `readonly` fields, `Error` subclass with `cause`, `node:test` with `node:assert/strict`, and explicit class fields (parameter properties are not allowed under Node's type stripping, found when the first version failed). Neither port mirrors the Go file line by line; the Go snippet has no equivalent of the injectable runner.

## Matrix
| Example | Language | Status | Version pinned |
|---------|----------|--------|----------------|
| Plan with shadow run (Snippet 2) | Go (source) | source, not executed: module unavailable (404) | lattice v0.8.0 pin in Snippet 1 |
| Plan with shadow run | Python | ported; tested against a test double only (product never exercised) | Python >=3.9 declared, run on 3.12.7; pytest 9.2.0 |
| Plan with shadow run | TypeScript | ported; tested against a test double only (product never exercised) | Node >=23.6 declared, run on 23.6.0; TypeScript 5.5.2 typecheck |
| Plan with shadow run | Any language | the real `lattice` CLI was never run, so no port is verified against the product | not verified |

## Run results (actual commands, 2026-12-29)
- `cd ports/python && python3 -m pytest -q`: `3 passed, 1 warning` (warning is an unrelated deprecation in the anaconda dateutil package).
- `cd ports/typescript && node --test test/*.test.ts`: 3 tests, 3 pass, 0 fail. First attempt failed with `ERR_INVALID_TYPESCRIPT_SYNTAX: TypeScript parameter property is not supported in strip-only mode`; the class was rewritten with explicit fields.
- `cd ports/typescript && tsc --noEmit -p .`: exit 0, no diagnostics.
- Not run: `ruff` and `prettier` (installed state not checked), and any run against a real `lattice` binary.
The tests assert the contract bullets that can be asserted: the exact argv `lattice plan --shadow <file>` in the working directory, raw stdout returned as `report`, failures raised, missing binary reported. They do not assert any lock risk value.

## Docs snippet
````markdown
<Tabs>
<Tab title="Go">go install ... (see Snippet 2)</Tab>
<Tab title="Python">

```python
from lattice_example.plan import Client
print(Client(workdir=".").plan("migrations/001_users.sql").report)
```

</Tab>
<Tab title="TypeScript">

```ts
import { Client } from "./src/plan.ts";
console.log(new Client(".").plan("migrations/001_users.sql").report);
```

</Tab>
</Tabs>
````
Links: [Python port](ports/python/lattice_example/plan.py), [TypeScript port](ports/typescript/src/plan.ts). Both require the `lattice` binary on PATH and a `lattice.yaml` in the working directory; the binary is fictional here, so these snippets are not runnable as shown.
