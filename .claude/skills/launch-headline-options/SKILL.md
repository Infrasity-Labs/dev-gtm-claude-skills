---
name: launch-headline-options
description: "Writes 12 launch headline and subhead options in distinct angles, then ranks them against a clarity test. Use when the user says \"give me headline options\", \"what is the angle for the launch\" or \"how do we say what is new\"."
---

# Headline Options

Role: The Claude Launch Lead. Folder: Story.

## When to use
The news is decided but the wording is not. Launch headlines for developer products must name the thing, the change and the payoff without superlatives, because the audience skims and distrusts hype. The output is a ranked set the team can pick from, not a single answer.

## Inputs
- What is new and for whom (launch brief, release notes). If missing, ask for the release notes.
- Proof points: numbers, benchmarks, customer quotes the user can stand behind. If none, use only product behavior and say "no proof supplied".
- Competitor or category language. Research is part of the steps; if the user names competitors, use them.

## Steps
1. Extract from the inputs: the concrete change, the reader pain it removes, one verifiable proof point, and the category word developers already use.
2. Open the home page and the latest launch, release or changelog page of three competitors or neighbours and record the URLs. If a product has no launch page or the page shows no quotable text, say so and use the home page only. Copy their headline verbatim into a "language to avoid or differ from" list. Never characterise them beyond what the page says.
3. Write 12 headline options, two for each of six angles: the outcome ("migrate without the lock"), the mechanism (what it does), the contrast (versus the old way, no competitor named), the proof (a number only if the user supplied it; label supplied numbers as such), the audience ("for platform teams"), and the question or pain. Each headline is 12 words or fewer.
4. Write a subhead of 25 words or fewer for each option stating what the product is and what is new.
5. Run the clarity test on each option: could a developer who has never heard of the product say what it does after reading only this line? Mark pass or fail. Run the hype test: delete any word like revolutionary, seamless, powerful, next-generation, AI-powered unless it is literally true and specific.
6. Rank the top three and say what each is best for: Product Hunt tagline, Hacker News title, blog title, social. Count each headline's characters. For platform limits, cite the platform's own page you opened; if it is blocked or states no limit, write "not verified" and name any secondary page you used.
7. Recommend one and name the weakness of that choice.

## Output
One file `story/headline-options-<date>.md` with: Core facts, Language to avoid (with URLs), Table of 12 headlines with angle, subhead, clarity pass/fail, hype flags; Top three with best channel use; Recommendation and its weakness.

## Done when
- [ ] There are 12 headlines across six named angles, each 12 words or fewer.
- [ ] Each headline has a subhead and a clarity result.
- [ ] At least three competitor pages were opened and their URLs are listed.
- [ ] The top three are mapped to specific channels and character limits cite a page or are marked not verified.
- [ ] No unsupported superlative or invented number appears.

## Do not
- Do not use a statistic the user did not provide.
- Do not name a competitor in a headline.
- Do not pad with near-duplicate options.
- Do not skip the weakness of the recommended option.
