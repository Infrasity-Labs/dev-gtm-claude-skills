# Example run: Swag Plan

A recorded run of `/devrel-swag-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We want to thank our first champions and have something for two events. What should we buy and what will it cost? Keep it useful, no junk.

## The result

# Swag plan for Lattice champions and events (sample run)

Lattice is FICTIONAL (product-brief.md). No budget ceiling or regions were supplied, so I used the skill defaults: 10 champions and 2 events with 300 contacts each, shipping region not stated (assume US and Europe; to confirm). Prices below are only those shown on pages I opened; everything else says "quote needed".

## Purposes and counts
| purpose | audience | target count |
|---|---|---|
| Thank-you for a champion | 10 champions | 10 packs (stickers, notebook, keycap) |
| Contributor milestone (first merged PR) | new contributors | 10 sticker packs held in reserve |
| Giveaway for event conversation | 2 events x 300 contacts | 600 stickers, plus 100 utility items for people who talk to us at the booth (assumption: about 1 in 6 contacts) |
| Speaker gift | up to 4 speakers | 4 notebooks from the champion count, plus thank-you note |

## Items with rationale
| item | why it is useful | used for |
|---|---|---|
| Die-cut or kiss-cut laptop stickers | devs put them on laptops, cheap, light to ship | all four purposes |
| Notebook | for planning and review notes in design reviews | champion thank-you, speaker gift |
| Single keycap (for example an Enter key) | developers use keyboards daily; Goblintechkeys FAQ says single keycaps work as event giveaways | champion thank-you |
| Utility item such as a cable pouch (product to be chosen from a vendor catalog) | used daily in a laptop bag | event conversation giveaway |

Dropped as novelty: inflatable items, stress toys with no developer link.

## Vendors (pages opened)
| vendor | URL | minimum order | lead time shown | price shown |
|---|---|---|---|---|
| Swagprint | https://www.swagprint.com/category/custom-stickers (the /custom-stickers URL redirected here) | 10 stickers ("Our minimum order requirement is 10 stickers") | not stated; FAQ says a few days to over a week depending on factors and to check the supplier | "As low as $0.07/unit" on kiss cut and die cut stickers with Min Qty 10 (listing shows a floor, not a quote for our size) |
| Goblintechkeys | https://www.goblintechkeys.com/faq | 5 units on most products | standard 3 weeks production plus about 1 week delivery; mockup in 1 to 2 days; expedited 2 weeks with a rush fee | no price list; quote per project, reply within one business day, so quote needed |
| Swag.com | https://send.swag.com/branded-swag-merchandise | varies by product, many items start at 25 pieces | 7 to 14 business days after mockup approval; rush options offered | no prices on this page, so quote needed |

## Budget table and scenarios
Fill the unit cost cells from quotes; totals are formulas the user can complete.
| item | qty | unit cost | total | purpose |
|---|---|---|---|---|
| Stickers | 700 (600 event, 100 champion packs and reserve) | listed "as low as $0.07" at min qty 10; real price at 700 and chosen finish: quote needed | =700 x unit; floor if the listed $0.07 held would be 49 USD (not a quote) | all |
| Notebook | 14 | quote needed | =14 x unit | thank-you, speakers |
| Keycap | 10 | quote needed | =10 x unit | champion thank-you |
| Utility item | 100 | quote needed | =100 x unit | event |
| Shipping | n/a | quote needed | per recipient (Goblintechkeys says shipping is charged per recipient) | champions |

Scenarios (options, not recommendations until a ceiling is given): Lean: stickers only for events and champions (covers giveaways and contributor milestones). Core: Lean plus notebooks and keycaps (covers champion thank-you and speaker gifts). Plus: Core plus the utility item and a second sticker run (covers the booth conversation goal at both events). The user must provide the ceiling.

## Logistics timeline (relative to an event date T)
- T minus 8 weeks: design approved (Goblintechkeys: production starts only after approval, late approval moves delivery).
- T minus 7 weeks: order keycaps (about 3 weeks production plus 1 week delivery per Goblintechkeys FAQ, so 4 weeks, one spare week).
- T minus 4 weeks: order stickers and notebooks (Swag.com says 7 to 14 business days after mockup approval; Swagprint lead time not stated, so ask).
- T minus 2 weeks: stock arrives, count and record in the inventory sheet, pack champion parcels.
- Storage: office shelf; Goblintechkeys also offers warehouse storage (shown in FAQ), not needed at this size.
- Customs: Goblintechkeys says it handles customs and duties in the US under DDP pricing; for other vendors and countries, ask before ordering and keep parcels small and labelled.
- Inventory owner: the DevRel lead keeps the sheet (item, qty in, qty out, recipient, date); name to be confirmed by the user.

## Compliance and fairness notes
Company employees at customers may be bound by gift policies: ask a recipient to confirm theirs and keep gifts modest. Publish simple giveaway rules (who is eligible, how winners are chosen, date, where it is posted). Do not require a social post as a condition; if a post is invited, ask the person to say they received swag. Collect shipping addresses only with consent, use them only to ship, and delete them within 30 days after shipment. Check local rules for the countries you ship to; not verified here.

## Success checks
- Items given out against the named goals: 10 champion packs, 600 event stickers, 100 utility items.
- A one-question champion satisfaction check after 30 days ("Was this useful, would you use it?").
- Leftover stock reviewed after each event and reorder only the items that ran out.
