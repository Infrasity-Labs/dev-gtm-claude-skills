# Example run: Welcome Flow

A recorded run of `/devrel-welcome-flow` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> New people join our Discord and either get ignored or ask 'how do I install' with no answer. Design the welcome flow. I only have about 5 hours a week for the community.

## The result

# Welcome flow: Lattice Discord (based on sample data, all fictional)

Date: 2026-12-29. Evidence: community-export.md (DC, with day and time) and devrel-metrics.csv (M). Counts are from one sample week, not a trend.

## Findings from the export

| Observation | Evidence |
|---|---|
| First questions from newcomers are setup problems: init fails with "config not found"; "how do I install"; "is SQLite production ready?" | DC Mon 09:40 kai_dev, DC Fri 10:02 newuser99, DC Wed 17:01 kai_dev |
| Questions in the week: 9 (Mon 09:40, Mon 14:22, Tue 08:30, Tue 11:03, Tue 11:20, Wed 17:01, Thu 09:15, Thu 13:10, Fri 10:02). Only 1 got a visible reply: kai_dev's config question was answered in 25 minutes by a community member (ruth_ops, 10:05). The other 8 show no reply in the export. | DC |
| Unanswered for more than a day within the export: newuser99 "how do I install" (Fri 10:02, still no reply at the last export line Sat 12:00, about 26 hours); li_wen rollback (Tue 11:03); sam_b 90 GB shadow run (Mon 14:22, he later solved it himself on Fri 15:48) | DC |
| The new introduction (kai_dev Mon 09:12) has no visible reply | DC |
| No staff-labelled handle appears in the export, so the replies the team gave, if any, cannot be told apart | DC |
| Caveat: threads (for example dana_k's post "link in thread") may not be in the export, so some replies may be missing. Treat the "no reply" counts as upper bounds. | DC Wed 16:45 |
| Scale: 74 new members and 38 weekly active members in the month; Discord produced 18 signups and 4 activations (sample) | M |

## Join goal

Single 7-day goal: a new member gets a first successful migration run within 7 days of joining.
Measure: share of joiners who report a first success within 7 days (a pinned "I did it" thread, or a tagged quickstart link). Baseline: unknown (not tracked). Do not set a numeric target until two weeks of data exist.

## Channel map (6 channels; merged to match about 38 weekly active members)

| Channel | Purpose | Posting rule |
|---|---|---|
| #start-here (read-only) | Welcome, rules, quickstart link, how to ask (merges the rules and a pinned post) | Staff only; edited monthly |
| #announcements (read-only) | Releases and the 1.0 launch | Staff only; no discussion, replies in #general |
| #introductions | Say hello in one or two lines | One post per person; staff reply within 24 hours |
| #help | Questions about installing and running | Include version, OS, command and full error; one issue per thread |
| #showcase | Things you built, blog posts, talks | Disclose affiliation if it is your own product or employer |
| #general (also absorbs off-topic and feedback) | Everything else: ideas, feature requests, tool talk | Tag feature requests with "feedback"; off-topic is fine when short |

Dropped or merged: a separate #rules and #feedback and #off-topic would stay near-empty (the export shows off-topic got 1 message in the week).

## Rules (8 lines)

1. Be kind and assume good intent.
2. No spam and no unsolicited promotion.
3. Disclose affiliation: if you work for or are paid by a product you mention, say so, and staff always say they work at Lattice.
4. No private-message sales pitches. Do not DM members to sell.
5. When asking for help, include version, OS, the command and the full error text.
6. Keep topics in the right channel.
7. Never post secrets or credentials; if you do, we delete the message and ask you to rotate them.
8. Consequence ladder: friendly reminder, then a formal warning, then a timeout, then a ban. Spam bots, harassment and posted secrets skip straight to removal.

## Welcome message (80 words) and start-here post

Welcome message (posted by a named human):

> Welcome, and thanks for joining! I'm [staff name] and I work at Lattice, the company behind this tool. Your first step: run the quickstart on a practice database. It takes about 25 minutes today, and the config file lives at ./config/lattice.yaml. If you get stuck, post in #help with your version, OS, the command and the full error text. Links: the quickstart (placeholder, this sample has no real URL) and the #start-here post. Say hello in #introductions if you like.

Start-here pinned post: the 8 rules above; the quickstart link; the sentence "Staff are employees of Lattice and will say so when they talk about the product"; how to ask a good question; where bugs go (GitHub issues); the join goal in one line: "Get your first migration running in 7 days and tell us how it went."

Bot or form option: skip a bot at first. A manual welcome by a named person takes about 10 minutes a day at this volume and avoids collecting extra data. If a platform onboarding form is added later, collect no more than the handle and one optional question, and say how it is used; whether the platform supports this was not checked here.

## 7-day sequence (every message sent by [staff name] by hand, or by a bot labelled "Lattice team bot"; every message ends with "Reply STOP and I will not message you again")

| Day | Message |
|---|---|
| 0 | The welcome message above, in the channel and, if the member allows DMs, a one-line DM |
| 1 | If they asked a question, a reply from a human with one pointer (for example config path for init errors); if not, nothing |
| 3 | One link that fits their question or stack, for example the migration lock explainer (an existing post per sample metrics) |
| 7 | Check-in: "Did you get a first run working? Tell us what got in the way." Invite them to share in #showcase |

No messages are sent to members who opt out, and no DMs go to people who disabled them.

## Measures and weekly review

| Measure | Data source | Sample baseline |
|---|---|---|
| First-reply time in #help | Discord message timestamps | 25 minutes for 1 of 9 questions in the export; others no visible reply |
| Share of joiners who post within 7 days | Discord member and message export | unknown |
| Share who report a first success | "I did it" thread or tagged quickstart link | unknown |
| Questions with no reply after 24 hours | Weekly Discord export | 8 of 9 (upper bound, caveat above) |

Review routine: every Monday, 20 minutes: read last week's unanswered questions, assign each to a person, and update the pinned post if the same question appeared three times.
