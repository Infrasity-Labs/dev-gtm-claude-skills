# Example run: Embargo Notes

A recorded run of `/launch-embargo-notes` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Set the embargo for the Lattice 1.0 launch. Some reporters, newsletter writers and creators will get early access. Write the terms, who gets what and when, the approvals log, the lift plan and what we do if someone breaks it.

## The result

# Embargo notes: Lattice 1.0 "shadow run" (2026-12-29)

**Status: NOT READY TO SEND.** The user gave a launch date (2027-03-10) but no time or time zone, and nobody could be asked in this run. The lift time below is **proposed, needs user confirmation**. Lattice facts are sample data (Lattice is fictional). Recipients are real outlets and creators from the sibling test outputs; nobody has been contacted.

## Need decision (with source)

An embargo makes sense only when the news is time-sensitive and early access gives recipients something to gain, such as time to test a build, record a video or prepare an interview. It is overused when a reporter "would roll their eyes at the restriction", and an open-source release whose code is already public may not be embargo-able at all.

Decision for Lattice 1.0: **embargo for a subset, no embargo for the rest.**
- Embargo: reviewers and creators who need hands-on time (Console, Changelog, the three blog writers and the five creators below). They gain 7 days to run a migration through the shadow run and write or record something real.
- No embargo: Go Weekly and Postgres Weekly (one editor, Cooperpress; link-driven newsletters, they only need a public link on launch day) and SRE Weekly, which states it does not accept embargoed content.
- Repo status: the sample brief gives a repo, github.com/lattice-sample/lattice, with 1,900 stars, so the open source core is **already public**. The embargo therefore covers the announcement, the 1.0 version and the shadow run, and it holds only if the shadow run code stays on an unpublished branch or private fork until the lift. If that code is already public, drop the embargo for the feature and keep it only for the launch announcement. Where the code lives is not known from the inputs: **not verified**.

Guidance opened in this run:
- PR Newswire, "How to Use Embargoes and Exclusives in PR": an embargo is a deal where a journalist gets the news early but promises to wait; share the full story only after they accept. https://www.prnewswire.com/resources/articles/embargoes-exclusives-in-pr/
- PRLab, "What Is an Embargoed Press Release": decide whether the news needs one, set a specific lift date with exact time zone, get written consent before sending, have a contingency plan for early leaks. https://prlab.co/blog/embargoed-press-release-meaning-examples-and-how-to-use/
- ContentGrip, embargoed press release guide: put the embargo line at the top with full date, time and time zone, confirm questions quickly, send a reminder before the lift, monitor coverage after. https://www.contentgrip.com/embargoed-press-release/
- Wikipedia, "News embargo": review embargoes and press embargoes explained. https://en.wikipedia.org/wiki/News_embargo
- SRE Weekly about page, which says it does not accept embargoed or pre-release content: https://sreweekly.com/about-sre-weekly-2/

## Embargo terms (to paste into the embargo request; 110 words)

EMBARGOED UNTIL Wednesday 10 March 2027, 00:01 PST (UTC-8), which is 08:01 UTC (proposed time, to be confirmed).

Covered: the Lattice 1.0 release, its new "shadow run" feature, and anything in the preview build, blog draft, screenshots and fact sheet that is not already public.

Not covered: anything already public, such as the existing repository, current features and the current docs.

Before the lift you may install and test the preview build, prepare your piece, ask us questions and interview our founder. Please do not publish, post or share a link before the time above. If you cannot meet it, tell us and we will not send you the material.

## Acceptance rule

1. The embargo request goes out first and contains the terms, with **no embargoed material attached**. It asks for a written reply: "I agree to the embargo terms above."
2. Material goes only to people who have replied in writing with agreement. Silence is never consent. A "maybe" is a no until a clear yes arrives.
3. The embargo is never introduced in a message sent after the material. If material was sent by mistake before agreement, say so at once, ask the recipient to delete it, and treat the recipient as not embargoed (the information is then public in practice).
4. Record the date of each written yes in the approvals log below.

## Early-access package and briefing schedule

Package (all assets `[to be supplied]`): preview build of Lattice 1.0 with shadow run, a sample project and install steps, blog draft, screenshots of the shadow run report, one-page fact sheet, founder contact. No approved quote exists, so none is included.

Spokesperson: `[Founder name]`, founder (name not supplied). All slots are proposed in UTC; recipients may choose another slot.

| When | Who | What |
|---|---|---|
| Wed 2027-02-24 | All embargo candidates (see log) | Embargo request sent, with the pitch (see the Pitch Emails send plan). No material. |
| Mon 2027-03-01 | Everyone who has not answered | One reminder, then stop |
| Wed 2027-03-03 (7 days before) | Only those who replied "agree" | Preview package sent. Briefing calls, 30 minutes each: 15:00 UTC Console, 15:45 UTC Changelog, 16:30 UTC Jeremy Schneider, 17:15 UTC Sean Lobjoit, 18:00 UTC Kousigan A. Creators get the build and a written brief (see Creator Briefs), no call needed |
| Mon 2027-03-08 (2 days before) | All who agreed | 30 minute open Q&A at 16:00 UTC, confirmation of the lift time, a "final facts check" message limited to versions and feature names |
| Tue 2027-03-09 | All who agreed | Short reminder of the exact lift time in UTC and their own zone |

## Approvals log

Nothing has been offered yet, so every status is "planned". One row per recipient. "Planned publish time" is the earliest allowed, not a promise of coverage.

| Recipient | Route (from sibling tests) | Date offered | Terms accepted (yes or no, date) | Assets sent | Planned publish time | Quote approval | Status |
|---|---|---|---|---|---|---|---|
| David Mytton, Console | hello@console.dev | 2027-02-24 (planned) | pending | none | not before 2027-03-10 08:01 UTC | none | planned |
| Adam Stacoviak, Changelog | contact page | 2027-02-24 (planned) | pending | none | not before 2027-03-10 08:01 UTC | none | planned |
| Jeremy Schneider, Ardent Performance Computing | public email on his about page | 2027-02-24 (planned) | pending | none | not before 2027-03-10 08:01 UTC | none | planned |
| Sean Lobjoit | email on his contact page | 2027-02-24 (planned) | pending | none | not before 2027-03-10 08:01 UTC | none | planned |
| Kousigan A | contact@kousigan.com | 2027-02-24 (planned) | pending | none | not before 2027-03-10 08:01 UTC | none | planned |
| Visualcoders | contact form | 2027-02-24 (planned) | pending | none | not before 2027-03-10 08:01 UTC | none | planned |
| Prateek Goel (GrowAsEngineers) | public social profile | 2027-02-24 (planned) | pending | none | not before 2027-03-10 08:01 UTC | none | planned |
| Anas Anjaria | public LinkedIn | 2027-02-24 (planned) | pending | none | not before 2027-03-10 08:01 UTC | none | planned |
| Hussein Nasser | email listed on his channel | 2027-02-24 (planned) | pending | none | not before 2027-03-10 08:01 UTC | none | planned |
| Born To Code | links page | 2027-02-24 (planned) | pending | none | not before 2027-03-10 08:01 UTC | none | planned |
| Peter Cooper, Go Weekly and Postgres Weekly | editor@cooperpress.com | not embargoed | n/a | public link only, on launch day | next issues on or after 2027-03-10 (their schedule, not ours) | none | not embargoed |
| SRE Weekly | editor email per its about page | not embargoed | n/a | public link only, on launch day | its choice | none | not embargoed (it declines embargoes, see source above) |

## Lift checklist (the minute of publish, owner `[to be supplied]`)

T minus 60 minutes
- [ ] Site and docs for 1.0 deployed to a hidden or ready state; blog post staged
- [ ] Repo release tag 1.0 prepared; shadow run code merged to the public branch only at lift time
- [ ] All links tested, including tracking links with `utm_source` per creator
- [ ] Social posts and community posts scheduled (accounts not supplied: `[to be supplied]`)

T zero (2027-03-10 08:01 UTC)
- [ ] Blog live, site live, repo public with 1.0 tag
- [ ] Launch listings live if used (the signups sample shows a Product Hunt source on launch day)
- [ ] Send the lifted notice to all recipients who agreed
- [ ] Open URLs to watch: each recipient's channel or blog, the repo, the signup dashboard

T plus 60 minutes
- [ ] Check which pieces are live, thank those who published, log any factual errors for correction

## Lifted notice text

Subject: Lattice 1.0 embargo lifted

Hi [name], the embargo on Lattice 1.0 and the shadow run has now lifted (10 March 2027, 08:01 UTC). You are free to publish. The blog post and repo are live at [links to be supplied]. If you spot a factual error in our material, tell us and we will fix it. Thank you for the time you gave this.

[Founder name], founder, Lattice

## Breach plan

1. **Check.** If a piece appears before 08:01 UTC on 2027-03-10, confirm it is live and note its URL, time and which recipient or other source it came from. It may have come from someone not under embargo.
2. **Contact.** The founder, not a bot, writes a short, polite message to the recipient: "We noticed [URL] went live before the agreed time. Can you tell us what happened?" Ask for an explanation. Do not accuse before hearing back.
3. **Decide.** If the piece is small or the recipient corrects the timing quickly, do nothing more. If the leak is public and widely visible, move the launch forward: lift the embargo for everyone at once, send the lifted notice, and flip the site and repo live.
4. **No retaliation.** Do not threaten, publicly shame or blacklist anyone. Document what happened and adjust future early access, for example shorter windows or smaller material, and say so only if asked.
5. **Learn.** Add the case to the launch lessons document.

## Open items

1. Launch time and time zone are proposed, not given; confirm before sending (the whole file is "not ready to send").
2. Where the shadow run code lives (public or not) is unknown.
3. Owner for the lift checklist, spokesperson name and all assets are unsupplied.
4. Sibling outputs disagree on the launch date (date picker suggests 2027-02-17, the signups CSV shows 2027-03-10); this file follows the CSV as assigned.
