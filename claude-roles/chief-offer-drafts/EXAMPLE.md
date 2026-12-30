# Example run: Offer Drafts

A recorded run of `/chief-offer-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Assume Jordan Pike clears the extra interview. Draft the offer package and the call plan. Check what it does to our cash.

## The result

# Offer draft: Staff Engineer (Jordan Pike), 2027-02-01

DRAFT for founder review. Not a legally binding offer. The band, start date and equity policy were supplied by the user for this sample run (FICTIONAL numbers); candidate facts come from the FICTIONAL interview notes. No account was opened.

## Candidate summary
- Wants to remain remote (Founder screen, 2027-01-19).
- Wants a small team where their work counts: "I want a small team where my commits matter." (Raj, 2027-01-22).
- Six years in database tooling and an open source maintainer (said, Founder screen).
- Found a real bug in the lock estimator retry path (Dana).
- No signals provided on current pay, competing offers or concerns.

## Package options (all inside the 150,000 to 175,000 USD base and 0.5 to 1.0 percent equity bands)
Loading assumption (not provided by user): fully loaded annual cost = base x 1.25, covering payroll tax and benefits. This is an estimate.
| Option | Base | Equity | Monthly base | Loaded annual | Loaded monthly |
|---|---|---|---|---|---|
| A cash-forward | 175,000 | 0.5% | 14,583.33 | 218,750 | 18,229.17 |
| B balanced | 162,500 | 0.75% | 13,541.67 | 203,125 | 16,927.08 |
| C equity-forward | 150,000 | 1.0% | 12,500.00 | 187,500 | 15,625.00 |

## Affordability check (cash.csv, FICTIONAL)
- Burn definition used: net burn from the December columns. Gross spend = 64,000 + 6,900 + 4,300 + 6,000 + 5,400 = 86,600. Net = 86,600 - 13,500 revenue = 73,100 per month.
- Ledger gap: opening 369,900 + revenue 13,500 - spend 86,600 = 296,800, but the file's closing cash is 302,800, a 6,000 USD unexplained difference. The change in balance (369,900 to 302,800) is 67,100. I used 73,100 and 302,800 closing as given; this should be reconciled.
- Runway today: 302,800 / 73,100 = 4.14 months.
| Option | Extra monthly cost as % of 73,100 burn | New burn | New runway | Change |
|---|---|---|---|---|
| A | 18,229.17 / 73,100 = 24.9% | 91,329.17 | 3.32 months | -0.83 |
| B | 16,927.08 / 73,100 = 23.2% | 90,027.08 | 3.36 months | -0.78 |
| C | 15,625.00 / 73,100 = 21.4% | 88,725.00 | 3.41 months | -0.73 |

Static view only (revenue is held flat; hiring starts 2027-03-15). A hire at this level cuts runway to about 3.3 to 3.4 months at current burn. The founder should confirm funding before the call.

## Offer letter outline
- Role: Staff Engineer, remote. Start date: 2027-03-15 (proposed; confirm). Legal review required for employment terms and the notice period.
- Compensation: chosen option base. Legal review required.
- Equity: the stated percent, 4 year vest, 1 year cliff (from the user). Legal and tax review required (grant mechanics, valuation, exercise terms).
- Benefits: to be confirmed by the founder.
- Contingencies: references and right-to-work checks, if the company requires them (founder to confirm). Legal review required.
- Expiry: 2027-03-05 (proposed, see script).

## Call script
1. Opener: "Thank you for the time you put into our process. I would like to take you through an offer."
2. The offer in one sentence: "We would like you to join as Staff Engineer, remote, starting 15 March, with [base] and [equity] on a four year vest."
3. Pause: stop talking after the offer and let them respond.
4. Tie back to three motivations: a small team where their commits matter; working remotely; owning the lock estimator and release safety.
5. Request a decision date: "Could you let me know by Friday 5 March? If you need more time to talk to someone, tell me what would help." (proposed date, 7 days after a call on 2027-02-26, also proposed; adjust to the real call date.)

## Objection plan
| Objection | Prepared response | Flexibility authorised |
|---|---|---|
| Cash lower than expected | Offer the cash-forward option within the band | to be set by the founder |
| Equity value unclear | Explain percent, vest and cliff; point to legal and tax review for details | to be set by the founder |
| Title | Explain that the scope is staff level and owns the estimator | to be set by the founder |
| Remote | Role is remote as stated; confirm any location or time zone expectations | to be confirmed by the founder |
| Start timing | Start 2027-03-15 proposed; ask for their notice period | to be set by the founder |
| Company runway (likely question) | Answer honestly with the founder's own view; do not state numbers the founder has not approved | to be set by the founder |

## Follow-up email (after the call)
Subject: Lattice offer summary. Hi Jordan, thank you for talking today. In summary: Staff Engineer, remote, start 15 March 2027, [base] and [equity] on a four year vest with a one year cliff. This is a summary only; the formal offer letter will follow. Please let me know your decision by Friday 5 March 2027. If you have questions before then, reply here and I will answer within one working day. [Founder]

## Items needing legal or tax review
Employment contract terms, the notice period, equity grant and vesting terms, any right-to-work or background checks, and tax treatment of equity.
