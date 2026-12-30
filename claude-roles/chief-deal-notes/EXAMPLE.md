# Example run: Deal Notes

A recorded run of `/chief-deal-notes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write up the deal notes for the Northwind call this morning and qualify the deal.

## The result

# Deal notes: Northwind Data, 2027-02-01 (based on sample call notes)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or any account was opened. All data is FICTIONAL sample data for Lattice and its fictional buyers.

Entry dated 2027-02-01. No earlier entries were provided; later calls must be appended as new dated entries, not replace this one.

## 1. Metadata
Company: Northwind Data. People: Priya Raman (Head of Platform), Tom Weller (Staff engineer); Lattice: founder, Dana. Date: 2027-02-01, 10:00 to 11:00, length 60 minutes. Stage before: Verbal yes. Stage after: Verbal yes (unchanged). Pipeline row: Shadow run pilot, 600 USD, close target 2027-02-10.

## 2. Situation and pain
Priya: "Our last schema change locked the orders table for 11 minutes and we had a partial outage. Nobody wants to run that again." Cost of the pain as a number: not given (only the 11 minutes lock). Priya on fit: "The shadow run is exactly what we asked for. If it works on our staging copy we roll it out to all four platform squads." Tom on trust: "I need the MySQL lock estimates to be right. If it says 2 seconds and it takes 2 minutes, I lose the room."

## 3. Qualification (0 = absent, 1 = partial, 2 = clear; scored for the 600 USD pilot, with rollout noted)
| Factor | Score | Evidence |
|---|---|---|
| Budget | 2 | Priya: the 600 USD pilot is "already approved, I just need the order form." Rollout budget: unknown (not discussed) |
| Authority | 2 | Priya signs pilots under 5,000 USD. Rollout needs the VP Engineering: name unknown |
| Need | 2 | "Our last schema change locked the orders table for 11 minutes and we had a partial outage." |
| Timeline | 2 | pilot "starts next week once the order form is signed"; review meeting 2027-03-01 |
| Competition | 1 | Tom: "We have Flyway everywhere today. Switching is a hard sell unless Lattice sits on top of it." Only competitor named: Flyway |
| Success criteria | 2 | three migrations run in shadow mode on staging, lock estimates within 20 percent of actual |

Total 11 of 12 for the pilot. The rollout is less certain: rollout budget unknown, VP sign-off and security questionnaire pending.

## 4. Stakeholders
| Person | Role | Said | Stance |
|---|---|---|---|
| Priya Raman | champion and pilot decision maker | pilot approved, wants all four squads if it works | supportive |
| Tom Weller | technical evaluator, owns the security questionnaire | wants accurate MySQL lock estimates; wary of switching from Flyway | cautious, potential blocker |
| VP Engineering (name unknown) | rollout sign-off | nothing said | unknown |

## 5. Decision process
Pilot: Priya signs the order form; start next week. Rollout: VP Engineering sign-off and a security questionnaire (owner Tom); dates unknown. Open: pilot scope (MySQL only or also PostgreSQL) not confirmed.

## 6. Risks and objections
- Lock estimate accuracy on MySQL (Tom). Response given on the call: not recorded.
- Incumbent Flyway (Tom's objection). Response given: not recorded. I make no comparison claims from memory.
- Rollout requires VP and security steps with no dates.
Competitors named by the buyer: Flyway only.

## 7. Next step
Owner: founder. Date: 2027-02-02 (pipeline next_step_date): send the order form. Question that most reduces uncertainty: "Is the pilot scope MySQL only, or MySQL and PostgreSQL?"
Follow-up email (under 100 words):
Subject: Shadow run pilot, order form
Hi Priya, thank you for the call today. I will send the order form for the 600 USD pilot tomorrow, 2027-02-02. One question so the scope is right: should the pilot cover MySQL only, or PostgreSQL as well? We will run three migrations in shadow mode on your staging copy, with lock estimates checked against actual within 20 percent, and review on 2027-03-01. Could Tom share the security questionnaire so we can start on it? Thanks, [founder]
