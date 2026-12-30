# Example run: Review Profiles

A recorded run of `/ai-search-review-profiles` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> AI answers about migration tools quote review sites. Check where Flyway, Liquibase and Atlas show up on review and comparison sites, tell us what our own profiles say, and give us an honest plan and messages to get real reviews from our users. We will not buy or fake anything.

## The result

# Review profiles audit and plan: Lattice (FICTIONAL product, based on sample data)

Date: 2026-12-29. Competitor figures come from pages opened on this date. Lattice facts come from product-brief.md (fictional). No review, rating or testimonial for Lattice exists in this document, and none was written for anyone.

## 1. Audit table (6 sites opened and read; 8 pages blocked)

"Profile status" for Lattice is "not listed (fictional)" everywhere: the brand cannot be looked up for real, so there are no wrong fields to correct, and no fields were invented.

| Site | URL (opened) | Profile status | Errors | Policy URL | Reviews seen (as of 2026-12-29) |
|---|---|---|---|---|---|
| G2 (also runs Capterra, Software Advice, GetApp) | https://legal.g2.com/community-guidelines and https://sell.g2.com/create-a-profile (G2 product pages blocked, HTTP 403) | Lattice: not listed (fictional). Flyway and Liquibase product pages not opened | none | https://legal.g2.com/community-guidelines | Not seen: product pages blocked. Not verified |
| SourceForge | https://sourceforge.net/software/product/Flyway/ ; https://sourceforge.net/software/product/Liquibase/ | Lattice: not listed (fictional). Flyway page is by "Redgate Software", has "Claim this page" and "Starting Price: $3,000 per year" | none for Lattice | https://sourceforge.net/about/review-guidelines | Flyway: "This software hasn't been reviewed yet." 0.0 / 5. Liquibase: page opened, own rating not extracted (not verified) |
| PeerSpot | https://www.peerspot.com/products/liquibase-reviews | Lattice: not listed (fictional). The Flyway URL tried (https://www.peerspot.com/products/flyway-reviews) fell back to a generic "Popular Product Reviews" page, so Flyway's profile on PeerSpot is not verified | none | policy not found; tried https://www.peerspot.com/community-guidelines, https://www.peerspot.com/about-us/review-guidelines, https://www.peerspot.com/for-vendors (all 404) | Liquibase: "4.2 out of 5", "11 reviews, equivalent to 66 G2-length reviews" |
| SaaSHub | https://www.saashub.com/flyway ; https://www.saashub.com/liquibase-reviews ; https://www.saashub.com/atlas-1 | Lattice: not listed (fictional). Flyway has "Verify" and "Edit" buttons. Same-name trap: "atlas-1" is a fashion store, not the Atlas migration tool | none | policy not found; tried https://www.saashub.com/guidelines and https://www.saashub.com/terms (404); https://www.saashub.com/about opened, no review rules seen | Flyway: "Rating 0 reviews". Liquibase: "Rating 0 reviews" |
| StackShare | https://stackshare.io/flyway | Lattice: not listed (fictional). Flyway: "#57 in Databases", "Stacks 307", "Followers 563", "Discussions 5" | none | policy not found; the site opened without a review policy page; https://stackshare.io/ and https://stackshare.io/liquibase returned HTTP 429 | No star reviews; "Pros of Flyway" community lists and 5 discussions (latest dated Mar 10, 2021) |
| Techjockey | https://www.techjockey.com/detail/flyway | Lattice: not listed (fictional). Flyway: "4.3 Out of 5 Overall Rating Based on 6 Verified Ratings", "91% Recommend", "No reviews are currently available for Flyway" | none | policy not found; tried https://www.techjockey.com/review-policy and https://www.techjockey.com/terms-of-use (404); a terms link exists at https://www.techjockey.com/company/terms-condition (not opened) | 6 ratings, 0 written reviews |

Not opened (blocked by bot protection, count excluded): Capterra, TrustRadius, Gartner Peer Insights, AlternativeTo, Product Hunt, LibHunt, Software Advice, Slashdot, SaaSWorthy, Trustpilot, GetApp, G2 product pages. Counts for these sites are "not verified"; the team should check them by hand.

Atlas and Alembic: I did not find a trustworthy product page on the opened sites for either (the SaaSHub "atlas-1" hit is a different product). Their review counts are "not verified".

## 2. Policy quotes

- G2: "G2 will never require or ask that only positive reviews be submitted to its site. If a review is incentivized, G2 will clearly label the review as incentivized." Also: "G2 ratings only include data from verified reviewers and public sources." (https://legal.g2.com/community-guidelines). Vendor profile steps: submit a request form, "conditionally approved", then claim; claim review "within 1-3 business days" (https://sell.g2.com/create-a-profile).
- SourceForge: "Under no circumstances may any Reviewer accept, nor any Vendor offer, any incentive in exchange for any Review except as provided by the Incentive Program." Incentivised reviewers must state at the top: "This review was provided in exchange for compensation by the seller of this product" (https://sourceforge.net/about/review-guidelines). On the review form: "Reviews about your own product, or a competitors product, will not be published." and reviewers are asked for details "so that we can verify your identity" (https://sourceforge.net/software/product/Flyway/reviews/new). Consequence: maintainers and employees must not review Lattice themselves.
- PeerSpot, SaaSHub, StackShare, Techjockey: policy not found (URLs tried in the table). Until read by a human, treat them as "no incentive of any kind".

## 3. Where to spend effort (3 sites)

1. G2: policy is explicit about incentive labelling and about never requiring only positive reviews, and the guidelines cover G2, Capterra, Software Advice and GetApp together (whether one profile feeds all four is not verified). Citation evidence: not verified.
2. SourceForge: incentive policy quoted from the opened guidelines (not read to the last line), open-source audience, Flyway has 0 reviews, so a first genuine review stands out. Citation evidence: not verified.
3. SaaSHub: Flyway and Liquibase both show 0 reviews, so a few real reviews would be visible. Citation evidence: not verified.
4. (Optional) StackShare: community "stacks" are an adoption signal, but there is no review form and no policy found; use it for the "Stacks" count, not for reviews.
PeerSpot is skipped for now: its policy was not found and its review model targets enterprise buyers (the Liquibase page says 58% large-company segment), which does not match the seed-stage audience.

## 4. Profile copy (all from the brief; confirm marked)

- Short description: Lattice is an open-source command line tool that plans a database migration, tests it in a shadow copy, reports lock risk and estimated duration, and applies it with automatic rollback if checks fail.
- Categories: database migration, schema management, database DevOps (use the closest existing category on each site; confirm).
- Features: shadow-copy sample run; lock-risk report; estimated duration; automatic rollback on failed checks; PostgreSQL and MySQL; SQLite in beta (label as beta).
- Pricing statement: "Open source core (Apache-2.0), free. Lattice Cloud: 40 USD per seat per month; 3-month pilot at a flat 600 USD." Brief numbers are sample numbers: confirm.
- Links: repo (github.com/lattice-sample/lattice, fictional), docs (lattice-sample.example, fictional), pricing page URL (to fill).
- Disclosure line for the profile owner field: "Profile maintained by the Lattice team."
- Do not state star counts, customer names or quotes on the profile unless confirmed and supplied by the user.

## 5. Review request (105 words)

Send only to a real, current user the team knows, one at a time, from a person (not a bulk tool).

> Hi [first name],
>
> You have been running Lattice for [time], so your view matters to us. Would you share an honest review on G2 [profile link]? Any rating is welcome, including a critical one, and it takes about ten minutes. We are not offering anything in return and we will not ask you to change a review. I am one of the Lattice maintainers, so I have a stake in this. If you would rather not, just say so and I will not ask again. Thank you either way, and if something is not working, reply here and I will fix it first.
>
> [name], Lattice

Per-site note: on SourceForge, do not offer or accept incentives outside its program, and staff may not review their own product. If the team ever adds an incentive on G2, it must be disclosed and offered for any rating (G2 labels incentivised reviews), never only for positive ones. Today the message offers none.

## 6. Negative-review response template (96 words)

> Thanks for taking the time to write this, [first name]. You are right that [specific issue named in the review, restated in one line]. That should not have happened, and I am sorry. I want to look at it properly: please email [support address] with [the details we need, for example the command and the output] and I will reply within one working day. If it is a bug, we will log it publicly at [issue tracker link] and tell you when it ships. We will not ask you to change your review. [name], Lattice maintainer

Use "You are right that" only when it is true; otherwise write "Thanks for the feedback on [issue]" and ask for details. Never argue, never reply with marketing.

## 7. Cadence plan

- Trigger: ask each user once, after a successful activation (their first migration applied and rolled forward or back as expected) and at least 14 days of use. Sample numbers: 42 activated of 310 signups, so at most about 42 asks per month at the current rate.
- Ask everyone who activated, not only people who seem happy; log both outcomes.
- Log columns: date, user, site asked, ask sent, response (reviewed, declined, no reply), rating if public, follow-up needed. One reminder at most; no second ask after a decline.
- Review the log monthly; reply to every public review (positive and negative) within 2 working days.
- Recheck profiles on each release and when pricing changes; mark each site's policy page as "reread" quarterly.
- Sample cross-check: no real Lattice reviews exist, so nothing here claims any.
