---
name: creators-red-flags
description: "Screens a creator for risk: inflated views, suspicious comments, undisclosed ads, hostile history, brand-safety issues and unreliable delivery. Use when someone asks 'any red flags on this creator', 'is it safe to sponsor them', or 'do a risk check before we pay'."
---

# Red Flags

Role: The Claude Creator Manager. Folder: Vetting.

## When to use
A creator is shortlisted or about to be paid. The manager must confirm nothing damages the product's reputation or wastes the budget. This is a risk screen with evidence, not an accusation.

## Inputs
- Creator channels, handles and any previous vetting notes. Required.
- Brand-safety rules from the user (topics to avoid). If missing, assume: harassment, hate, scams, adult content, undisclosed promotion.
- Contract or deal status, so the findings can be tied to terms.

## Steps
1. Check engagement quality: open three recent videos and read 40 comments each. Page readers usually do not render YouTube comments. Use a browser tool or the public comment feed if you have one, otherwise ask the user to paste 40 comments per video. If you cannot get them, write 'comments not read' and give no counts. Look for repeated generic comments, many posts within seconds of upload, or comments unrelated to the content. Report counts, then label as signals, not proof.
2. Compare views, likes and comments across the last 10 videos. Big gaps with no explanation should be asked about, for example a request for analytics screenshots.
3. Search the creator name plus 'sponsor', 'scam', 'controversy', 'apology', and 'removed'. Open the top results, record the URL, and separate verified facts from forum opinions.
4. Check disclosure habits: do sponsored videos carry the platform paid-promotion label and a spoken disclosure? Missing disclosure is a red flag since it exposes us as well.
5. Check reliability: upload cadence gaps over 30 days, deleted videos, stale links in descriptions.
6. Check content fit risks: crude language, political content, or past promotion of competitors with misleading claims.
7. Rate each risk low, medium or high and write what mitigation would resolve it, such as paid-promotion label required in contract, or a request for 90 day analytics.

## Output
File `vetting/red-flags-<creator>-<date>.md`: risk table (risk, evidence URL, severity, mitigation), a go, go with conditions, or no-go recommendation, and URLs opened.

## Done when
- [ ] Each risk has evidence with a URL, or says no evidence found after a stated check.
- [ ] Signals are separated from proof and nothing is stated as fact without a source.
- [ ] A go, conditional go or no-go recommendation is given.
- [ ] Mitigations are written as contract or process terms.
- [ ] The file records the comment counts actually read.

## Do not
- Do not accuse a creator of fraud without evidence.
- Do not use leaked, private or paywalled material.
- Do not copy forum rumours as facts.
