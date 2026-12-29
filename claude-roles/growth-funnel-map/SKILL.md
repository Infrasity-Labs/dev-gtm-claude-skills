---
name: growth-funnel-map
description: "Produces a stage-by-stage funnel map from first visit to paying team, with conversion rates, the biggest leak and the data gap at each stage. Use when someone says \"map our funnel\", \"where do we lose people\" or \"what are our conversion rates\"."
---

# Funnel Map

Role: The Claude Head of Growth. Folder: Growth Model.

## When to use
A founder or growth lead wants one agreed picture of the product-led funnel before setting targets or running tests. They have some analytics counts, usually in a spreadsheet or dashboard export, and rough stage definitions at best.

## Inputs
- Stage counts for the last 3 to 6 months (visits, signups, install, first success, activated, team created, paid). Usually an analytics export or billing data. If missing, ask for the one export they can get fastest and mark other stages "not measured".
- The activation definition the team uses today. If none exists, state the assumption "first successful run of the core action within 7 days" and flag it.
- The product brief or site URL, to name the stages in the product's own words.
- Optional: the signup flow description.

## Steps
1. Read all inputs. List the funnel stages in order, using product events not marketing labels (visit, signup, verified, installed or connected, first value, activated, team or paid). Write one sentence defining each stage and the event that marks entry.
2. Build a table per month: count at each stage. Compute step conversion (stage N to N+1) and cumulative conversion from visit. Show the arithmetic in the file so a reader can check it. Do not round away more than one decimal.
3. Mark each stage as measured, partly measured or not measured. For partly measured stages, state what is missing (for example "install is anonymous until login").
4. Find the leak: rank steps by absolute users lost and by gap versus a plausible benchmark. If you quote any benchmark, open the source with web search, record the URL and the date, or write "no benchmark verified".
5. Separate three populations if the data allows: individual developers, teams, and companies with a buyer. Note where the funnel changes shape (for example free use never touches billing).
6. Add the lag: time between stages where known (signup to first success, first success to team created, trial to paid). If unknown, list it as a data gap.
7. Write the top 3 leaks with one hypothesis each and the evidence that would confirm or kill it. Name the single metric to watch for each.
8. Write the file and a 5 line summary in chat with the biggest leak first.

## Output
Write `growth-model/funnel-map-<date>.md` with sections: Stage definitions; Monthly table (counts, step %, cumulative %); Measurement status; Biggest leaks (top 3, each with hypothesis, evidence needed, metric); Data gaps to close; Sources (any URLs opened plus the input files used).

## Done when
- [ ] Every stage has a definition and an entry event.
- [ ] Step and cumulative conversions are shown with arithmetic that recomputes from the counts given.
- [ ] The top 3 leaks each carry a hypothesis and a confirming or killing test.
- [ ] Unmeasured stages are labelled, not filled with guesses.
- [ ] Any benchmark has a URL and date, or the file says none was verified.

## Do not
- Do not invent counts, benchmarks or conversion norms.
- Do not merge signups and activated users into one number.
- Do not choose a leak by gut feel; show the numbers that rank it.
