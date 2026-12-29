---
name: launch-risk-list
description: "Produces a ranked launch risk register with early warnings, mitigations, owners and a go or no-go checklist. Use when the user asks \"what could go wrong with the launch\", \"pre-mortem\" or \"do we have a plan if the site goes down\"."
---

# Risk List

Role: The Claude Launch Lead. Folder: Launch Plan.

## When to use
The plan exists and the team wants to find failure modes while there is still time to fix them. Developer launches fail in predictable ways: the quickstart breaks, the site falls over, a thread turns hostile, a claim is wrong, the key person is asleep.

## Inputs
- The launch brief or plan, and the asset list. If missing, ask the user for the date, channels and the product facts.
- Technical context: hosting, signup flow, docs, install path.
- Past incidents or complaints from users, support, GitHub issues. If none, state that the register uses general patterns only.

## Steps
1. List every dependency of launch day: the install command, the signup, the docs, pricing page, the video link, the listing, the status of third-party services, and each person who must be online.
2. Run a pre-mortem: assume the launch failed in 30 days and write the ten most likely reasons in four groups: product (install fails on a platform, quickstart too slow), infrastructure (traffic spike, rate limits, email deliverability), message (claim challenged, competitor comparison wrong, confusing name), people (founder unavailable, one person owns everything).
3. Test at least three risks for real instead of guessing: run the install path on a clean machine or container if possible, load the signup page and note response time (use curl with -w timings, three loads), search the competitor pages that your comparison cites to confirm claims. If the product or page does not exist yet, write "not tested" for it; a public page may be timed only as a method demonstration and must be labelled a stand-in that says nothing about the product. Record what you saw and the URL.
4. Score each risk for likelihood and impact from 1 to 3 and rank by the product. Keep the top eight.
5. For each top risk write an early-warning signal (a visible sign within the first hours), a mitigation done before launch, a fallback during launch, and an owner.
6. Add platform-specific risks: Hacker News flagging or title rules, Product Hunt vote-ring detection, subreddit self-promotion rules. Read the current rules page of each channel you use and cite the URL. If a rules page is blocked, use the platform's help center or write "not verified"; never state a rule from memory.
7. Write a go or no-go checklist of 8 to 12 yes/no items to run at launch minus 24 hours and name who decides.

## Output
One file `launch-plan/risk-list-<date>.md` with: Dependency list, Ranked risk register (table: risk, likelihood, impact, early warning, mitigation, fallback, owner), Tests run and what they showed, Go or no-go checklist, Rule pages consulted with URLs.

## Done when
- [ ] At least eight risks are ranked with scores and each has an owner.
- [ ] Each top risk has an early-warning signal, a mitigation and a fallback.
- [ ] At least three risks were checked with an actual test or page and the evidence is recorded.
- [ ] The go or no-go checklist has 8 or more yes/no items and a named decider.
- [ ] Platform rule claims cite an opened URL.

## Do not
- Do not write generic risks such as "bad marketing".
- Do not claim a test passed if you could not run it; write "not tested".
- Do not suggest buying votes, rings or fake accounts as a fallback.
- Do not leave a risk without an owner.
