---
name: github-integration-demos
description: "Plans and builds integration demos that show the product working with a named third-party tool, with partner and licence checks. Use for \"demo with Stripe\", \"integration example for X\" or \"co-marketing demo\"."
---

# Integration Demos

Role: The Claude GitHub Marketer. Folder: Example Repos.

## When to use
Developers search for "<tool A> with <tool B>". A working integration demo catches that search and can be shared with the partner. The skill picks partners honestly and builds from their own docs.

## Inputs
- Product brief and a shortlist of integrations (ask for 3; otherwise propose from the use-case map or docs integrations page).
- Whether a partner contact exists. If not, plan the demo with no partner claims.
- Stack constraints and the repo naming pattern.

## Steps
1. Rank integration candidates by search demand signals (query suggestions, GitHub search for "<A> <B>", docs requests) and by fit with the ICP. Record URLs and what you saw, including empty results, and state that counts are weak proxies for demand.
2. For the top candidate, open the partner official docs, SDK page, licence and brand guidelines. Check the licence of the exact repo you depend on, not the org. Record URLs and note rules for using their name and logo. If no official brand page exists (list the URLs you tried), write "not verified" and use the name only to describe the library, with no logo.
3. Define the demo: the user story, the data flow in 5 lines, the minimum version of each tool and what is out of scope.
4. Build or specify the repo: `integration-<partner>`, README with architecture, setup requiring only free tiers when possible, env example, tests using the partner sandbox or recorded responses, CI.
5. Write the README with a clear statement of what the demo does, and add a "Not affiliated" or partnership note matching the truth.
6. Run the tests and paste real output, including failures such as a stopped Docker daemon. For anything not run, list the exact command and the credentials needed (or "none"). If your own product cannot be installed, keep its tests behind a build tag or flag so the partner side still runs.
7. Draft the partner outreach as an offer to review and link the demo, disclosing who you are and not claiming an endorsement.

## Output
Create `example-repos/integration-<partner>/` plus `example-repos/integration-demos-<date>.md`: Candidate ranking with evidence, Demo spec, Rules for partner branding (with URLs), Verification record, Outreach draft.

## Done when
- [ ] Candidate ranking cites what was seen with URLs.
- [ ] The partner docs, licence and brand rules pages are cited.
- [ ] The demo README states affiliation honestly.
- [ ] Verification result or exact steps and needed credentials are recorded.

## Do not
- Do not use partner logos beyond their guidelines.
- Do not claim a partnership or endorsement that does not exist.
- Do not commit API keys.
