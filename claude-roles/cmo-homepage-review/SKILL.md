---
name: cmo-homepage-review
description: "Reviews a developer tool homepage in the first 10 seconds as a visitor would, scores clarity, proof and call to action, and returns a prioritised fix list with rewritten hero copy. Use when someone says 'review our homepage', 'why do visitors not sign up' or 'critique our landing page'."
---

# Homepage Review

Role: The Claude Devtool CMO. Folder: Website.

## When to use
The site gets visits but few signups, and the team cannot see what a first-time developer sees. The user has a homepage URL or copy. The review must be evidence-based, covering mobile and desktop.

## Inputs
- Homepage URL, or pasted copy plus screenshot descriptions for desktop and mobile. If the site is not public or cannot be opened, review the pasted copy and say so at the top of the report. If both are missing, ask for the URL.
- ICP and messaging (from `cmo-developer-icp`, `cmo-messaging-doc`). If missing, state the assumed audience.
- Funnel numbers if any.

## Steps
1. Open the page, or the pasted copy if the page cannot be opened. Record the first screen on desktop (about 1440 px wide) and mobile (about 390 px wide): headline, sub-headline, primary call to action, visuals and navigation items. Use a real narrow viewport when you have a browser; otherwise use the supplied mobile description. Write load time only if it was measured, else write 'not measured'. State the source of each capture (live page, screenshot, pasted copy).
2. Run the 5 second test on yourself: write what the product does, for whom, and what to do next, using only the first screen. Mark any answer you could not give.
3. Score the page 1 to 5 on each: clarity of the claim, specificity (named databases, languages, numbers), proof (logos with permission, quotes, benchmarks, GitHub activity), time to try (install command or demo visible), call to action clarity, technical credibility (docs link, code visible, pricing link), trust (security, licence, status) and mobile. Give a reason for each score.
4. Open 2 comparable tool homepages (for example Atlas and Flyway) with web search or the read tool. Compare their first screen with ours: record each URL, the date opened, and what they make obvious that we do not. Quote only short phrases that you actually read.
5. Check each claim on the page (numbers, 'trusted by', testimonials, superlatives) for support on the page or in a source you can open, and list the ones with no proof. Logos and quotes with unknown permission go on this list.
6. Write the prioritised fix list with effort (hours) and expected effect; top 5 only, one change each.
7. Write a new hero: 3 headline options, a sub-headline, a primary call to action such as copying the install command, and a secondary one. Plan one test with a metric, such as install command copy rate, and a minimum run period.

## Output
Write `website/homepage-review-<date>.md` with a one-line header naming the page source and the date, then sections: First screen capture notes, 5 second test, Scorecard with reasons, Peer comparison (URLs), Unsupported claims, Top 5 fixes, Hero rewrite, A/B test plan.

## Done when
- [ ] The first screen is described for desktop and mobile.
- [ ] Every score from the 8 categories has a reason.
- [ ] Peer homepages are opened and linked.
- [ ] Unsupported claims are listed.
- [ ] The report contains 3 hero headlines and a test with a metric.

## Do not
- Do not rate without opening the page or the pasted copy, and do not claim to have seen a live page you did not open.
- Do not invent conversion benchmarks.
- Do not recommend fake logos or testimonials.
- Do not redesign the site; keep to the top fixes.
