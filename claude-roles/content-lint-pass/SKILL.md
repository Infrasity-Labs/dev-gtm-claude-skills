---
name: content-lint-pass
description: "Lints and formats the code blocks in a post with the language-appropriate tools and reviews them for security, readability and consistency, returning a cleaned version. Use when asked \"lint the snippets\", \"clean up the code in this article\" or \"style check our examples\"."
---

# Lint Pass

Role: The Claude Content Engineer. Folder: Code Quality.

## When to use
Snippets run but look inconsistent: mixed quotes, long lines, hard-coded passwords, unused imports. The reader copies code from the page, so it should model good practice.

## Inputs
- The post or code files. If missing, ask for them.
- House style or the project formatter config if present (for example gofmt, ruff, prettier, shellcheck). If absent, use each language standard tool.
- Max line width for the page. Assume 80 characters for code blocks.

## Steps
1. List the languages in the post and choose a linter or formatter for each: Go with gofmt and go vet, Python with ruff or black, shell with shellcheck, SQL with sqlfluff, YAML with yamllint, JSON with jq.
2. Run each tool on each block saved to a temp file when tools are installed; otherwise state "tool not available" and perform a manual review against the named rules. In the after-lint report, name those blocks as manually reviewed only.
3. Record findings with block, line, rule and message. Separate auto-fixed formatting changes from manual issues.
4. Review security: hard-coded credentials, `curl | sh` patterns, disabled TLS verification, wildcard grants, destructive commands without a warning. Replace secrets with environment variables and `.env.example` names.
5. Check consistency across blocks: variable names, database name, port, file names, prompt style, line wrapping for the page width.
6. Apply fixes without changing behaviour. Where a fix could change behaviour, list it for the author instead. Fixes needed to make a snippet compile or parse (unused variable, trailing comma) count as behaviour-affecting: apply them in the cleaned block but list them separately.
7. Rerun the linters on the cleaned blocks and report the result.

## Output
Write `code-quality/lint-pass-<date>.md` with: tools and versions used, a findings table (block, line, rule, severity, status fixed or open), a security review list, the cleaned code blocks, and a before and after lint result.

## Done when
- [ ] Each language in the post has a named tool and a real run result, or an explicit "tool not available" with a manual review.
- [ ] Findings are listed with block, rule and status.
- [ ] Secrets and unsafe patterns are replaced or flagged.
- [ ] Cleaned blocks are provided and were re-linted.
- [ ] Behaviour-changing fixes are separated from formatting fixes.

## Do not
- Do not reformat in ways that break copy-paste, such as smart quotes.
- Do not silence lint rules to get a clean result.
- Do not change snippet behaviour without flagging it.
- Do not claim a tool ran if it did not.
