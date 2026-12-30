# Example run: Interview Kit

A recorded run of `/gtm-interview-kit` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Candidates will start arriving for our founding solutions engineer role. I've never interviewed for sales or pre-sales. Give me an interview kit and a rubric.

## The result

# Interview kit: Founding Solutions Engineer at Lattice (2026-12-29)

Lattice, Northwind Freight and all people are FICTIONAL (test sample files). Legal note: this kit is not legal advice; check local law. Source opened for the legal baseline: https://www.eeoc.gov/prohibited-employment-policiespractices (US federal rules; says pre-employment questions should be limited to what is essential to judge whether a person is qualified, and bars pre-offer disability inquiries).

Stages (assumed, not given): S1 intro call 30 min, S2 paid work sample 2 hours, S3 founder deep dive 90 min with an advisor or engineer present as second scorer, S4 references. Interviewers: Maya (founder) plus one advisor or engineer.

## 1. Stage map (every competency assessed by two different methods)

| Competency (from scorecard) | Method A | Method B |
|---|---|---|
| C1 Technical credibility | S2 work sample (run Lattice on a PostgreSQL schema) | S3 behaviour questions with an engineer scorer |
| C2 Discovery and evaluation design | S3 role play | S1 behaviour questions |
| C3 Writing | S2 written reply in the work sample | S4 reference on writing |
| C4 Comfort with ambiguity | S1 behaviour questions | S4 reference |
| C5 Pipeline and follow-up discipline | S1 behaviour questions | S2 work sample (follow-up plan with dates) |
| C6 Customer empathy and support | S3 role play (quiet champion branch) | S3 behaviour questions |
| C7 Coachability | S3 debrief of the role play (give feedback, rerun 5 minutes) | S4 reference |

## 2. Intro call script (30 min, S1)

Opener (3 min): "Lattice is a small open source tool that runs database migrations safely. We are 3 people, with 6 paying teams. I am looking for the first person to run technical evaluations with me. I will ask structured questions, take notes, and you can ask me anything at the end."
Questions (15 min): 1) What made you look at this role? 2) Walk me through your last role and what you owned. 3) Describe a database change you have personally run or helped run. 4) What kind of founder or manager helps you do your best work? 5) What do you want to be doing in 2 years?
Candidate questions (7 min). Next step (3 min): explain S2, pay for the work sample, and the timeline of about 3 weeks.

## 3. Question bank and rubrics

Each question is asked as "Tell me about a time...". Every question carries the same three probes: P1 "What exactly did you do, personally?" P2 "What was the result, in numbers?" P3 "What would you change?" Extra probes are listed per question. One 1 to 4 rubric per competency applies to its 3 questions.

**C1 Technical credibility.** Q1 you explained a database or infrastructure problem to a skeptical engineer (probe: what did they push back on). Q2 you debugged a failed migration or deploy (probe: how did you find the cause). Q3 you learned a technical product quickly (probe: how long, what did you build).
Rubric: 1 = vague, cannot name tools or steps. 2 = describes steps but only at a high level; a teammate did the hard part. 3 = names specific commands, failure modes and fixes; accurate. 4 = also anticipates risks (locks, rollbacks) unprompted and teaches the interviewer something.

**C2 Discovery and evaluation design.** Q1 a discovery call that changed what you proposed (probe: what question unlocked it). Q2 you agreed success criteria for a trial or pilot (probe: who signed them). Q3 you disqualified a deal (probe: what evidence).
Rubric: 1 = pitches before asking, no criteria. 2 = asks questions but from a script, criteria vague. 3 = asks about the current process, last incident, decision maker and budget, and writes measurable criteria. 4 = also finds the political and security path (who signs, what review) and sets a dated next step.

**C3 Writing.** Q1 a written explanation that unblocked a customer or team (probe: can you share it). Q2 a security or technical questionnaire you answered (probe: how you handled an answer you did not know). Q3 a time you rewrote documentation (probe: what changed in outcomes).
Rubric: 1 = cannot show writing, rambling. 2 = clear but generic. 3 = clear, specific, with an action for the reader. 4 = also adapts tone to an audience and removes work for the reader.

**C4 Comfort with ambiguity.** Q1 you built a process with no playbook (probe: first week). Q2 priorities changed mid-quarter (probe: what you dropped). Q3 you were wrong in public (probe: how you recovered).
Rubric: 1 = needs a defined process, blames lack of structure. 2 = copes but waits for direction. 3 = makes a plan, ships a first version, iterates. 4 = also documents it so others can reuse it and names the trade-offs.

**C5 Pipeline and follow-up discipline.** Q1 you recovered a stalled deal (probe: what was the next step you created). Q2 you managed many open threads (probe: tools and cadence). Q3 you missed a follow-up (probe: what system changed).
Rubric: 1 = no system, relies on memory. 2 = uses a CRM but cannot cite response times. 3 = states cadence, response time and conversion numbers. 4 = also reviews lost deals for patterns and changes the process.

**C6 Customer empathy and support.** Q1 you rescued a quiet or unhappy customer (probe: first message). Q2 you told a customer no (probe: wording). Q3 a customer found a product flaw in front of you (probe: what you did that day).
Rubric: 1 = defensive or blames the customer. 2 = polite but passive. 3 = acknowledges, investigates, and follows up with a date. 4 = also turns it into a fix or doc for other customers.

**C7 Coachability.** Q1 feedback that stung (probe: what you changed). Q2 you disagreed with a manager (probe: how it ended). Q3 a skill you improved by practice (probe: how you measured it).
Rubric: 1 = defends, no change. 2 = accepts but cannot name a change. 3 = names a concrete change and result. 4 = also asks for feedback regularly and gives it upward.

## 4. Work sample (S2, paid, 2 hour cap)

Brief: "Run Lattice on the sample PostgreSQL schema we send. Write down every friction point (what was unclear, time per step). Then draft the first reply to the platform lead in the role play persona below, who asked for a security note. Stop at 2 hours; do not polish."
Time cap 2 hours. Deliverables: (a) friction list with timings; (b) a reply email of at most 200 words; (c) a follow-up plan with dates for 3 open leads from a fake list we provide.
Fairness: candidates are paid 300 USD (amount to confirm) whether or not we continue. The inputs are a public sample schema and fictional leads, not real customers; we do not use the output in the product or with customers.
Rubric (score each 1 to 4, weights in brackets): technical accuracy of the run and friction list [C1, 30%]; clarity and fit of the reply [C3, 30%]; follow-up plan has dates and priority logic [C5, 20%]; honesty about what was not completed [C4, 20%]. 1 = wrong or missing; 2 = partial; 3 = correct and clear; 4 = correct, clear and prioritised with reasons.

## 5. Founder deep dive role play (S3, 30 of the 90 minutes)

Buyer persona (based on the fictional Northwind call): Dev Rao, Head of Platform at a 140-engineer freight company on PostgreSQL. Uses Flyway today. Six weeks ago an index build locked the orders table for 11 minutes. The CTO told Dev one more incident means a platform freeze. Budget: Dev can approve up to 10,000 USD; the VP of Engineering signs more. Security must review anything touching the production database.
Objections the role player raises, in order: 1) "We looked at Atlas and did not want another schema language." 2) "You are three people; why would I trust you with migrations?" 3) "We cannot share production data." 4) "I cannot promise anything before the 15th." 5) "Send me a one page security note."
Ending conditions: the call ends at 25 minutes, or when the candidate gets a dated next step, whichever is first.
Scoring grid (1 to 4 each): asks about the last incident and its cost before demoing; handles each objection without bluffing and says "I will check" when unsure; finds the decision path (Dev, VP, security); proposes a measurable success criterion; ends with a dated next step. Then feedback, then a 5 minute rerun (C7 evidence).

## 6. Reference questions (S4)

1) How did you work with them, and for how long? 2) What did they own and what was the result? 3) What are they best at? 4) Where did they need the most support? 5) What would you want me to know to manage them well? 6) Would you work with them again, and in what role?
Rules: contact only the references the candidate offers, unless they give written consent for others. Take notes and share them with the second scorer only.

## 7. Scoring sheet and decision process

Scoring sheet columns: competency | weight | method A score | method B score | evidence quote | average. Weights (must-haves from the scorecard): C1 20%, C2 20%, C3 15%, C5 15%, C6 10%, C4 10%, C7 10%.
Process: (1) each interviewer submits scores and evidence before any discussion; (2) debrief compares gaps larger than 1 point and asks for the evidence; (3) apply weights; (4) write "Hire" or "No hire" with 3 evidence points, naming any red flag from the scorecard; (5) the founder decides after reading scores; "culture fit" is not a criterion unless defined by observable behaviour; do not rank by similarity to the founder.
Not allowed topics (check against local law): family or marital status and plans for children, age, health or disability (pre-offer), religion, race, national origin and citizenship beyond the legal right to work, pregnancy, sexual orientation, gender identity. If a candidate volunteers it, do not record or use it.

## 8. Candidate templates

Scheduling: "Hi [name], thanks for applying to Lattice. The next step is [stage], [length] minutes, on [date options]. It is structured: I ask the same questions of every candidate. Reply with a time and tell me if you need an accommodation."
Rejection with feedback: "Hi [name], thank you for your time. We are not moving forward. Strongest: [one specific]. Gap against what we need: [one specific, from the scoring sheet]. Your work sample payment goes out within 5 working days regardless."
Offer call outline: 1) say the offer first; 2) base, variable, equity, start date; 3) role and 90 day plan; 4) answer questions; 5) deadline for decision and who to call; 6) written offer within 1 working day.
