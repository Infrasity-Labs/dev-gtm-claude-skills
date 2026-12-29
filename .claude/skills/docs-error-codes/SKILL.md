---
name: docs-error-codes
description: "Builds an error code reference where each code has cause, fix, example and link to the right page. Use when asked 'document our error codes', 'what does E1042 mean' or 'improve API and CLI error messages'."
---

# Error Codes

Role: The Claude Docs Lead. Folder: API Reference.

## When to use
Users hit errors that the docs do not explain, as seen in tickets or search logs. The owner has error definitions in code, an OpenAPI spec or logs.

## Inputs
- Error sources: source code error tables, OpenAPI responses, CLI output, tickets. If no code list exists, ask for the error enumeration file or sample logs.
- Product behaviour facts from maintainers. If the cause of a code is unknown, mark it 'cause to confirm' rather than guess.
- Existing troubleshooting pages.

## Steps
1. Collect every error code and message from sources and give each a source reference (file, line or URL). Note the HTTP or exit status where relevant.
2. Rank codes by evidence: searches, ticket mentions, frequency in logs. Document frequent ones first; keep a backlog for the rest.
3. For each code write: exact message string, what it means in plain language, the common causes ordered by likelihood, the fix as numbered steps, and when to contact support with what to include. A code whose exact message text appears in no source is not documented yet: move it to the 'lacking known causes' list with its evidence (tickets, searches) and the question to ask maintainers. Use the spec's own response descriptions as the message text for HTTP codes.
4. Add a minimal reproduction or example response for each documented code, labelled captured or constructed.
5. Classify each code: caller error, config error, service error, retryable or not. Give retry advice only if the source says so.
6. Propose message improvements: where the message itself should link to its docs page or name the fix.
7. Create the index table and make every code anchor stable for search and linking.

## Output
Write `api-reference/error-codes-<date>.md` with: index table (code, class, retryable, summary); one section per code with Message, Meaning, Causes, Fix, Example, Escalate; a list of codes lacking known causes; message improvement suggestions.

## Done when
- [ ] Each documented code has exact message text, a cause list and numbered fix steps.
- [ ] Codes are ordered or tagged by evidence of frequency, with sources named.
- [ ] Unknown causes are marked 'cause to confirm'.
- [ ] An index table gives each code a stable anchor and class.

## Do not
- Do not guess causes to fill a table cell.
- Do not invent retry behaviour.
- Do not change the code strings; copy them exactly.
