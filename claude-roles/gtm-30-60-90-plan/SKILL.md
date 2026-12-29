---
name: gtm-30-60-90-plan
description: "Writes a 30-60-90 day onboarding and performance plan for a first GTM hire, with goals, weekly rhythm, access, metrics and check-in agendas. Use when a founder says \"plan the new hire's first 90 days\", \"onboard our first salesperson\" or \"what should they do in month one\"."
---

# 30-60-90 Plan

Role: The Claude GTM Co-founder. Folder: First Hires.

## When to use
A hire has accepted or just started. Founder-led startups often skip onboarding, and the first hire floats. The plan makes outcomes, support and review points explicit for both sides.

## Inputs
- The scorecard and offer (for example gtm-role-scorecard output). If missing, ask for the role and the 12 month outcomes.
- Current assets: ICP, positioning, account list, pricing, call recordings (for example gtm-buyer-profile output). If missing, list which must be created in the first 30 days.
- The founder's weekly time for the hire. If missing, assume 5 hours.

## Steps
1. Write the purpose in one sentence and translate the 12 month outcomes to 90 day outcomes with numbers derived from the current baseline (for example calls held, pipeline created, first deals) and mark any guessed baseline as an assumption.
2. Plan the pre-start checklist: accounts and tool access, a welcome pack (company story, product brief, ICP, pricing, the competitor sheet, the last 10 call notes), a buddy, and the first week agenda. For each welcome pack item that does not exist yet (for example fewer than 10 call notes), mark it "to create" with an owner and a date; never fabricate it.
3. Write days 1 to 30, Learn: product mastery (run the quickstart from scratch and write down the friction), listen to 10 recorded calls or sit in on live ones, interview 3 customers, learn the ICP, shadow founder sales calls. Deliverables: a written view of what is working and what is not, and a first list of 50 target accounts.
4. Write days 31 to 60, Do with support: run calls with the founder observing, own the outbound sequence for a named segment, create or improve 2 assets, set up the weekly pipeline review. Deliverables with numbers.
5. Write days 61 to 90, Own: own the full cycle for a segment, hit the targets, present the plan for the next quarter and a proposal for the resources needed. Deliverables with numbers.
6. Define the weekly rhythm: a Monday goal setting of 15 min, a mid-week call review, a Friday written update, a monthly one to one that covers feedback both ways, and the dashboard of 5 metrics, split into activity, quality and outcome.
7. Write the check-in agendas for days 30, 60 and 90: scoring against the outcomes, feedback, blockers, a decision to continue, adjust or end the engagement, with the evidence.
8. List the 6 risks (unclear ICP, slow tool access, founder not stepping back, unrealistic targets, wrong early customers, isolation) and the mitigation for each.

## Output
Write `first-hires/30-60-90-plan-<date>.md` with the purpose, targets and assumptions, pre-start checklist, the three phases with deliverables, the weekly rhythm and dashboard, the check-in agendas and the risks.

## Done when
- [ ] The 90 day outcomes have numbers and any assumed baseline is marked.
- [ ] A pre-start checklist and welcome pack list exist.
- [ ] Each phase has deliverables and observable evidence.
- [ ] The weekly rhythm and a dashboard of 5 metrics are defined.
- [ ] The day 30, 60 and 90 check-ins have agendas with a continue, adjust or end decision.

## Do not
- Set quotas with no baseline.
- Make the new hire sell before learning the product.
- Invent performance data.
- Leave the founder's own tasks and time commitment out.
