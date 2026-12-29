---
name: creators-do-and-don-t
description: "Writes a clear do and don't sheet for a creator: legal, disclosure, claims, tone and brand rules in plain language. Use when someone asks 'what can creators not say', 'write the sponsor rules', or 'guardrails for our creator campaign'."
---

# Do and Don't

Role: The Claude Creator Manager. Folder: Briefs.

## When to use
The manager must give creators a one-page rule sheet without strangling their voice. It serves as an attachment to the brief and the contract, and as the reference when reviewing scripts.

## Inputs
- Product brief and approved claims. Required.
- Company policies the user has: brand name usage, logo files, competitor mentions, security claims. Ask once if unknown.
- Jurisdiction or platform notes the user cares about. Default to platform paid-promotion rules plus the FTC endorsement guidance and the local equivalent, which you must check.

## Steps
1. Open the current platform rules for paid promotion on the platforms in play (for example YouTube's branded content policy) and the FTC endorsement guidance page or the local regulator's. Record the URLs and the date opened. If a page will not open, write 'not verified' for it and do not paraphrase it.
2. Write the disclosure rules in plain words: use the platform label, say it is sponsored early in the video and in text, and do not hide it in a link dump. Quote nothing you did not read.
3. Write must-say and must-show items from the brief, for example the product name spelled correctly and a working link.
4. Write claim rules: only approved facts, no invented performance numbers, show product behavior as it truly is, state beta features as beta, and no guarantee language.
5. Write tone rules: the creator's own voice is welcome, no disparaging of competitors or individuals, no harmful or misleading content, and no claims about security or compliance unless approved.
6. Write process rules: script and cut review, what changes may be requested (accuracy, legal) and what may not (opinion), turnaround times, and how corrections after publishing are handled.
7. Format it as two columns of Do and Don't, then add three worked examples of a good and a bad sentence.

## Output
File `briefs/do-and-dont-<date>.md`: source list with URLs, Do list, Don't list, process rules, three example sentence pairs, and a note that legal should review.

## Done when
- [ ] Disclosure rules cite platform or regulator pages that were opened, with URLs.
- [ ] Claim rules mention approved facts only and beta status.
- [ ] Includes three good and bad sentence pairs related to the product.
- [ ] Process rules state review turnaround and what can be edited.
- [ ] The sheet fits one page of plain language.

## Do not
- Do not quote legal rules from memory.
- Do not present this as legal advice.
- Do not forbid the creator from mentioning honest weaknesses.
