# Example run: Support Handoff

A recorded run of `/reddit-support-handoff` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Someone on Reddit reported our rollback not firing on MySQL 5.7, another asked if our CLI is really free, and a third comment looks like it might describe a security hole in Lattice Cloud. Route them: I want public holding replies and internal tickets. (Lattice is a FICTIONAL product; do not post anything.)

## The result

# Support handoff packet (date: 2026-12-29)

All three items are FICTIONAL pasted text (no URL, thread not opened, other replies unknown). Product facts come from product-brief.md, so every statement is "based on sample data". No docs or changelog exist for Lattice: "docs not checked, none available". Replies below are drafts, not posted. Assumed support route (labelled assumption): issue tracker github.com/lattice-sample/lattice/issues (fictional); security goes to a private maintainer contact (name unknown, assumption).

---

## Item 1: M2, rollback did not fire on MySQL 5.7

Source: M2, r/sample_postgres post (pasted, read at 2026-12-29, no URL). Poster's details: "Lattice rollback did not fire on my MySQL 5.7 test, is that supported?" Given: database MySQL 5.7, feature rollback. Missing: Lattice version, OS, exact command, what check failed, logs. Nobody else is known to have replied (pasted text shows no replies; verify in the real thread before posting).

Classification: Bug (possible; not yet reproducible) combined with a docs gap on supported MySQL versions. Security screen: no, a functional failure with no sign of data exposure or access bypass.

Docs check: product-brief.md says Lattice "applies it with automatic rollback if checks fail" and supports "PostgreSQL and MySQL". No MySQL versions are listed. So the question "is 5.7 supported?" cannot be answered from sources; needs engineering.

Public holding reply (draft, not posted):
> Thanks for testing this and for reporting it. I'm Sam, I work on Lattice (disclosure: I'm on the Lattice team). To make sure I understand: on MySQL 5.7 a migration failed its checks and the automatic rollback did not run, is that right? Could you share your Lattice version, OS, the exact command you ran, and a minimal migration that reproduces it, with any logs redacted? Please don't paste passwords, connection strings or production data. The best place to follow this is the issue tracker at github.com/lattice-sample/lattice/issues, and I'm happy to open the issue for you from what you share here. I can't say yet whether 5.7 is supported or when a fix could land, but I'll post an update here once the team has looked.

Internal ticket:
- Title: Automatic rollback not triggered on MySQL 5.7 (reported on Reddit)
- Source: M2, r/sample_postgres (sample id; real URL to be added when real)
- Classification: Bug (suspected) plus docs gap (MySQL version matrix)
- Severity guess: High. Reason: rollback is the core safety promise, and a failed rollback can leave a production schema half applied. Downgrade if 5.7 is outside the supported range.
- Reproduction as given: MySQL 5.7, rollback did not fire. Version, command and logs missing; requested publicly.
- Docs gaps: no list of supported MySQL versions in the brief.
- Said publicly: thanks, disclosure, request for details, no promise of a fix or date.
- Owner: engineering lead (triage); docs lead (version matrix). Acknowledge within one working day.

---

## Item 2: M5, "is the CLI really free?"

Source: M5, r/sample_golang comment (pasted, no URL). Poster's details: saw "40 per seat" on the pricing page and asks whether the CLI is free. No version or error; this is a licence and pricing question.

Classification: Billing or licence (also a docs gap). Security screen: no.

Docs check: product-brief.md: "open source core (Apache-2.0). Lattice Cloud (hosted dashboards, approvals, audit log) at 40 USD per seat per month, pilot of 3 months at a flat 600 USD." This is a known answer. The pricing page itself does not exist for this sample run, so "the page is confusing" cannot be verified.

Public reply (draft, not posted):
> Good question. I'm Sam from the Lattice team (disclosure: I work on Lattice). The CLI is open source under Apache-2.0 and free to use. The 40 USD per seat per month price is for Lattice Cloud, the hosted add-on with dashboards, approvals and an audit log. If anything on the pricing page made that unclear, tell me and I'll pass it to the team. Anything about pricing beyond this I'd rather leave to the pricing page than guess.

This reply asks for no missing details because none are needed, and promises no dates or discounts. Do not mention the 600 USD pilot unless the poster asks.

Internal ticket:
- Title: Pricing page ambiguity: free CLI vs paid Cloud
- Source: M5, r/sample_golang (sample id)
- Classification: Billing or licence, docs gap
- Severity guess: Low. Reason: no blocked user, but a wrong impression of the CLI being paid costs signups.
- Reproduction: not applicable.
- Docs gap: pricing page should say plainly that the CLI is free.
- Said publicly: CLI free under Apache-2.0, Cloud is per seat.
- Owner: docs lead with the founder. Acknowledge within one working day.

---

## Item 3: S1, possible approval bypass in Lattice Cloud (security screen: YES)

Source: S1, r/sample_devops comment (pasted, no URL). Poster's details: claims one can approve one's own migration by editing the approval id in the request URL, and offers to "share the exact request here". No version given.

Classification: Security (possible vulnerability: authorisation bypass). Security screen: yes, because it describes access control being bypassed in a hosted product.

Handling: private. Do not discuss technical detail publicly, do not ask for the request, steps or logs in the thread, and do not confirm or deny the claim. Notify the owner immediately, not after one working day.

Public reply (draft, not posted): short, no details.
> Thanks for flagging this. I'm Sam, I work on Lattice (disclosure: I'm on the Lattice team). Please don't post the exact request or any steps publicly. Could you send the details privately to our security contact instead? I'm sending your note to the team right now, and I'll confirm here once they've acknowledged it. I can't say yet what we'll find or when.

Why this still gives "private" routing: details go to a private channel (assumed: a security mailbox or private maintainer contact; the real address must be confirmed by the owner, none exists in the sample files). Also ask the poster, via a Reddit private message only if the owner agrees, never in the thread.

Internal ticket (private channel, not the public tracker):
- Title: Possible authorisation bypass in Lattice Cloud approvals (public Reddit comment)
- Source: S1, r/sample_devops (sample id; real URL to be added)
- Classification: Security
- Severity guess: Critical until triaged. Reason: a self-approval bypass undermines the approval feature that Lattice Cloud sells, and the poster offered to publish the request.
- Reproduction as given: edit the approval id in the request URL. Nothing else known; not tested.
- Docs gaps: none relevant.
- Said publicly: acknowledgement and request to move details to a private channel; nothing on cause or fix.
- Owner: head of platform or the security owner, notified at once. Service level: acknowledge the same day; the public comment cannot be deleted by us and we will not ask mods to remove it.

---

## Follow-up plan (closing the loop)

- M2: when engineering confirms or closes the issue, the engineering lead tells the marketer; Sam posts a short update in the thread: reproduced and fixed in version X, or "5.7 is not supported, here is the version matrix link". Edit the draft with the real outcome only.
- M5: after the pricing page is updated, post "I've clarified this on the pricing page, thanks for asking" with the link.
- S1: after the owner confirms the status, post a one-line public closure: "the report was triaged and addressed, thanks" with no detail until a coordinated disclosure is decided by the owner.
- If the poster does not respond to the information request within 7 days, post one polite reminder with the tracker link and then stop.

## Log rows

| date | id | class | severity | owner | status | public reply | next step |
|------|----|-------|----------|-------|--------|--------------|-----------|
| 2026-12-29 | M2 | Bug + docs gap | High | engineering lead | open | holding reply drafted | ask for details, reproduce |
| 2026-12-29 | M5 | Billing or licence | Low | docs lead + founder | open | answer drafted | update pricing page |
| 2026-12-29 | S1 | Security | Critical until triaged | security owner | escalated | private-routing reply drafted | owner confirms private channel |

Recurring theme for docs: supported versions and what is free (two of three items).
