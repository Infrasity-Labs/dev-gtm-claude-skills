# Example run: UTM Links

A recorded run of `/creators-utm-links` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We are signing three creators for the Lattice 1.0 launch. Make tracking links for every placement and tell me if signups will carry the source.

## The result

# UTM links for the Lattice 1.0 creator campaign (2026-12-28)

Lattice, its site and the creators are FICTIONAL sample data. The links below are built for the fictional domain lattice-sample.example and therefore cannot be loaded.

## 1. Naming standard
- utm_source: platform or publisher (youtube, dbweekly-dev for the newsletter).
- utm_medium: always creator.
- utm_campaign: the launch, lattice-1-0.
- utm_content: placement (desc, pinned, slot1).
- utm_term: creator handle without the at sign.
- Lowercase only, hyphens instead of underscores or spaces (the handle dbweekly_dev becomes dbweekly-dev). No personal data in any value.

## 2. Link table (one row per placement)
| Creator | Placement | Full URL | Short version |
|---|---|---|---|
| @pipelinepete | description first line | https://lattice-sample.example/?utm_source=youtube&utm_medium=creator&utm_campaign=lattice-1-0&utm_content=desc&utm_term=pipelinepete | none: no company shortener known; no anonymous service used |
| @pipelinepete | pinned comment | https://lattice-sample.example/?utm_source=youtube&utm_medium=creator&utm_campaign=lattice-1-0&utm_content=pinned&utm_term=pipelinepete | none |
| @dbweekly_dev | newsletter slot 1 | https://lattice-sample.example/?utm_source=dbweekly-dev&utm_medium=creator&utm_campaign=lattice-1-0&utm_content=slot1&utm_term=dbweekly-dev | none |
| @gophercode | description first line | https://lattice-sample.example/?utm_source=youtube&utm_medium=creator&utm_campaign=lattice-1-0&utm_content=desc&utm_term=gophercode | none |
| @gophercode | pinned comment | https://lattice-sample.example/?utm_source=youtube&utm_medium=creator&utm_campaign=lattice-1-0&utm_content=pinned&utm_term=gophercode | none |

Five rows, five unique links, none shared between creators.

## 3. Redirect test results (curl -sIL, run 2026-12-28)
| Link | Result | Final URL |
|---|---|---|
| Any link above, e.g. .../?utm_source=youtube (lattice-sample.example) | UNTESTED: domain does not resolve (curl exit 6, status 000) because it is a fictional sample | not available |
| Stand-in A: http://atlasgo.io/?utm_source=youtube&utm_medium=creator&utm_campaign=lattice-1-0&utm_content=desc&utm_term=pipelinepete | 200 after 1 redirect (http to https) | https://atlasgo.io/?utm_source=youtube&utm_medium=creator&utm_campaign=lattice-1-0&utm_content=desc&utm_term=pipelinepete (all 5 parameters kept) |
| Stand-in B: https://flywaydb.org/?utm_source=newsletter&utm_medium=creator | 200 after 2 redirects | https://www.red-gate.com/products/flyway/community/ (parameters DROPPED) |

Stand-in B shows the failure this step exists to catch: a redirect can strip the parameters, so the real landing page must be re-tested once it is live. The stand-in sites were only probed with HTTP requests; they are not part of this campaign.

## 4. Analytics verification
Untested. The analytics tool was not named, and the landing page does not exist. Action for the user: after the page is live, open one link in a clean browser and confirm the parameters appear in real-time or event data, then report back.

## 5. Signup-level storage
Unknown for the fictional product. If the signup form does not already store them, it must save first-touch utm_source, utm_campaign, utm_content and utm_term (and the promo code) on the user record at signup, before any redirect or login step can drop them. Otherwise credit for signups (see the signup credit skill) will rest on page-view data only.

## 6. Instructions for creators
Use exactly the link for each placement shown in your row. One link per placement. Do not edit, shorten or add parameters. Put the description link in the first line, and paste the pinned link as the first pinned comment. Ask us before changing anything.

## 7. Change log
| Date | Creator and placement | Old link | New link | Reason |
|---|---|---|---|---|
| (empty) | | | | Log every change with the date and both versions. |
