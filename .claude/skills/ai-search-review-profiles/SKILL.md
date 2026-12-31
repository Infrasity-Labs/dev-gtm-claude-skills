---
name: ai-search-review-profiles
description: "Audits the product's profiles on review and comparison sites and writes an honest plan to collect genuine user reviews. Use when asked about \"review sites\", \"get reviews on G2 or similar\", \"our profile has wrong info\" or \"ask users for reviews\"."
---

# Review Profiles

Role: The Claude AI Search Lead. Folder: Third-Party Sites.

## When to use
AI answers about tools often draw on review and comparison sites for sentiment and feature lists. The team must claim and complete its profiles and request reviews from real users, ethically. Fake or incentivised-without-disclosure reviews are never part of this.

## Inputs
- Brief with facts and the list of real users or design partners who might review (names only if the user provides them; never invent). If none, plan the programme without names.
- Review sites to check; if unspecified, find those that appear for "<category> reviews" and "<competitor> reviews" in a web search.
- Competitor names.

## Steps
1. Search the web for reviews of the category and of each competitor. Open at least 6 review or comparison sites (page loaded with content, not blocked by bot protection) and record URLs and the date. Blocked sites do not count; list them as "not opened" and replace them.
2. For each, check whether the brand's profile exists, is claimed, and is accurate. Record each wrong or missing field with the correct fact. If the brand is unreachable, write "not listed" and do not invent fields.
3. Note on each site: number of reviews for competitors and the brand (as seen), the review policy, whether reviewers must verify, and any rules about incentives. Quote the policy line briefly and add its URL. If no policy page can be opened, write "policy not found" and list the URLs tried; never paraphrase a policy from memory.
4. Choose 3 to 4 sites worth the effort, by audience fit and citation evidence.
5. Write the profile copy for each: short description, categories, features, pricing statement, links.
6. Write a review request: a message that asks a real, current user for honest feedback, states that any rating is welcome, links to the profile, discloses any incentive per site policy (or offers none), and makes it easy to decline. Keep to 70 to 110 words.
7. Write a response template for negative reviews: acknowledge, no argument, a fix or a route to support, within a stated time.
8. Set a cadence: for example request from users after a successful activation, with a log of asks and responses.

## Output
Write `third-party-sites/review-profiles-<date>.md` with the audit table `Site`, `URL`, `Profile status`, `Errors`, `Policy URL`, `Reviews seen`, profile copy, the review request, the negative-review template and the cadence plan.

## Done when
- [ ] At least 6 sites were opened and each has a profile status.
- [ ] Each site's review or incentive policy is quoted with its URL, or marked "policy not found" with the URLs tried.
- [ ] The review request discloses incentives and invites any rating.
- [ ] A negative-review response template is included.
- [ ] No invented reviews or testimonials appear.

## Do not
- Write or suggest writing reviews on behalf of users.
- Offer incentives only for positive reviews.
- Gate reviews to satisfied users only.
