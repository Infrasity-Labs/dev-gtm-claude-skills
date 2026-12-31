---
name: gtm-update-writer
description: "Writes a monthly investor and advisor update with metrics, wins, misses, asks and next month's focus, in a format investors read in two minutes. Use when a founder says \"write the investor update\", \"monthly update for my investors\" or \"turn these numbers into an update\"."
---

# Update Writer

Role: The Claude GTM Co-founder. Folder: Fundraising.

## When to use
The founder has investors, advisors or prospective investors to keep warm. A consistent update builds trust, generates intros and makes the next raise easier. It needs honest numbers, including bad ones.

## Inputs
- This month's numbers and events (: visits, signups, activated, paying), and last month's numbers. If missing, ask for the key metrics for both months. If last month is still unavailable, put "not tracked" in that column and keep going; never estimate it.
- The previous update, if any. If missing, state that this is the first and use a baseline format.
- Asks: introductions or hires or advice the founder needs. If missing, ask for 3.

## Steps
1. Build the metrics table: this month, last month, change, and a one line note for each. Use only the numbers provided; compute changes and conversion rates (for example visit to signup, signup to activated, activated to paying) and show the arithmetic as "42 / 310 = 13.5%". Mark any missing metric, including last month on a first update, as not tracked and the change as n/a. Never turn a missing month into a growth claim.
2. Write the headline: one sentence on the state of the business and one on the main thing that changed, whether good or bad.
3. Write wins (3), with a number or a named, permitted customer each, and misses (2 to 3) with the cause and what is changing. Do not hide the bad month.
4. Write the focus for next month: 3 goals with numbers, an owner and a date. Take goals, owners and dates from what the founder committed to; if none were given, propose three clearly labelled as proposals for the founder to accept.
5. Write the asks section: specific and easy to do (an intro to a named kind of person, a hire referral, feedback on pricing), each with a one line context so that an investor can act without a call.
6. Write the runway and cash line if the data was provided; if not, put a flag to add it. Write the product and team notes in under 5 lines.
7. Format: subject line of the form "Company update, Month: headline", a body under 350 words (the subject and the data gaps list do not count), tables in plain text, scannable, and a final line of thanks that does not beg.
8. Run a check: every number traces to the input; the asks are specific; no jargon; the bad news is not buried.

## Output
Write `fundraising/investor-update-<date>.md` with the subject, the body (headline, metrics table, wins, misses, focus, asks, runway, team) and a short list of data gaps to fill before sending.

## Done when
- [ ] Metrics table shows this month, last month (or "not tracked"), change (or n/a) and the arithmetic for conversion rates.
- [ ] Wins and misses are both present and each has a cause or a number.
- [ ] The next month focus has 3 numeric goals with dates.
- [ ] Asks are specific and each has context.
- [ ] Body is under 350 words and every number traces to the input.

## Do not
- Invent or round up metrics, runway or customer names.
- Bury a miss in the middle of the update.
- Send marketing language to investors.
- Promise outcomes that the founder did not commit to.
