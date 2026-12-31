---
name: github-sample-apps
description: "Plans and builds small realistic sample apps that show the product inside a working application. Use when someone asks for \"a sample app for our SDK\", \"build a demo application\" or \"an example people can fork\"."
---

# Sample Apps

Role: The Claude GitHub Marketer. Folder: Example Repos.

## When to use
Developers learn faster from a runnable app than from reference docs. A sample app shows the integration in context (auth, database, deploy) and is longer than a starter kit.

## Inputs
- Product brief and the app idea. Ask for an app domain if none; pick one that fits the ICP.
- Target stack and deploy target (for example Docker Compose, Fly.io, Render). Default: Docker Compose so it runs locally.
- The use-case map if available.

## Steps
1. Choose an app with real stakes for the ICP, not a toy list app, unless the audience is beginners. Write a one-paragraph spec: who uses it, 3 features, where the product appears.
2. Open the official docs of the stack and the product and record the URLs of the pages used to avoid wrong patterns.
3. Design the repo structure: app code, product integration isolated in one clearly commented module, tests, seed data, Docker Compose, CI and a docs folder for the walkthrough.
4. Build or specify the code. Every file that touches the product has a comment explaining the call and linking its docs page. Keep the app compiling without the product outside that module, so the app's own tests can run. Test doubles are allowed only for the app's own interfaces, never for product calls.
5. Write a README with: demo screenshot slot, architecture in 5 lines, run in 3 commands, a "Where the product is used" table (file, line range, purpose), and a "Try breaking it" section.
6. Write a walkthrough article outline of 6 sections that can become a blog post.
7. Run formatter, tests and `docker compose config`, plus `docker compose up` if possible, and paste the real output. List everything not run (for example the product gate when its package is unavailable) with the exact command and say what that means for CI.

## Output
Create the app in `example-repos/sample-app-<name>/` and write `example-repos/sample-apps-<date>.md`: Spec, Structure, Product usage table, Verification results, Walkthrough outline, Maintenance owner.

## Done when
- [ ] A spec with 3 features and the product usage table exists.
- [ ] The product is used in one isolated, commented module.
- [ ] The README has a three-command run path and a verification record.
- [ ] Docs URLs consulted are listed.

## Do not
- Do not mock the product calls with fake output.
- Do not bundle unrelated frameworks.
- Do not leave the app without tests or CI.
