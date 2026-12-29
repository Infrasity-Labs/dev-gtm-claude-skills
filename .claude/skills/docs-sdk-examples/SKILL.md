---
name: docs-sdk-examples
description: "Produces SDK reference examples for each method with idiomatic usage, error handling and a version-pinned changelog note. Use when asked 'document our SDK', 'SDK method examples' or 'add examples to the generated SDK docs'."
---

# SDK Examples

Role: The Claude Docs Lead. Folder: Code Samples.

## When to use
An SDK exists (hand written or generated) and its reference lists signatures without use. The owner wants examples per method that a developer can copy.

## Inputs
- SDK source or generated reference and package version. If missing, ask for the repository or the package name and read it. If no SDK exists or none can be reached, stop and report that; do not invent a client. A small stand-in SDK supplied for testing may be used if it is labelled as a stand-in.
- The API spec behind the SDK. If missing, work from the SDK types only.
- Language idioms the SDK targets.

## Steps
1. List public SDK methods or classes with signature, return type and the API endpoint they call. Mark undocumented ones.
2. Order them by usage: construct client, authenticate, then common tasks, then rare ones.
3. Write for each method one minimal example and one realistic example showing options, pagination or retries as relevant. Use the types exactly as they appear in the SDK.
4. Show error handling: the specific exception or error type raised for each documented failure and how to catch it.
5. Document client configuration: timeouts, base URL, retries, logging and proxies, only where the SDK source supports them.
6. Compile or run examples with the pinned SDK version where possible. Where not, mark not run and list the commands.
7. Add a 'since version' note per method from the SDK changelog or tags, and flag methods that were renamed or deprecated.

## Output
Write `code-samples/sdk-examples-<date>.md` with: SDK version, method table, then per method: Signature, What it does, Minimal example, Realistic example, Errors, Since; plus a not-run list and undocumented method list.

## Done when
- [ ] Each public method in scope has a minimal and a realistic example.
- [ ] Error types in examples match the SDK source or are flagged unverified.
- [ ] The SDK version is pinned and the since-version is stated or marked unknown.
- [ ] Run status is recorded per example.

## Do not
- Do not invent method names, options or error classes.
- Do not mix SDK versions in one example.
- Do not skip client setup.
