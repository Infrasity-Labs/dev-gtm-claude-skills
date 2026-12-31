# Example run: Ban Watch

A recorded run of `/reddit-ban-watch` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Mara's Reddit replies get no engagement and one disappeared. Are we shadowbanned? Set up ban monitoring too.

## The result

# Ban watch report, 2026-12-29

Account u/mara_lattice_sample and items I1 to I3 are FICTIONAL (ban-watch-notices.md). Checks were run logged out in a browser tab; times are the browser clock (UTC).

## 1. Account and item checks
| Target | URL opened | Time (UTC) | Result seen | Class |
|---|---|---|---|---|
| Profile u/mara_lattice_sample | https://www.reddit.com/user/mara_lattice_sample/ | 2026-12-28 21:37 | Page text: "Sorry, nobody on Reddit goes by that name. This account may have been banned or the username is incorrect." | Cannot classify from this page alone: ambiguous between wrong or nonexistent username and suspension. The account is fictional, so this is the expected outcome. |
| Control profile (loads) | https://www.reddit.com/user/AutoModerator/ | 2026-12-28 21:38 | Profile loaded with Overview, Posts, Comments tabs | Shows the check can tell a visible profile apart |
| Item I1 | /r/sample_golang/comments/aaaaaa/comment/i1/ (placeholder, not opened as the thread is fictional) | n/a | Not openable | Provisional (e) no problem found, based on the owner saying it shows for them and got 2 replies. Logged-out check NOT run. |
| Item I2 | /r/sample_backend/comments/bbbbbb/comment/i2/ (placeholder) | n/a | Not openable. The same shape of fictional permalink on https://www.reddit.com/r/sample_backend/comments/zzzzzz/comment/sample1/ returned "Page not found" at 2026-12-28 21:40 | Provisional (d) content issue: pasted modmail says "removed under rule 4: no self-promotion", a rule is cited. |
| Item I3 | /r/sample_postgres/comments/cccccc/comment/i3/ (placeholder) | n/a | Not openable | Provisional (c) suspected spam filtering of one account: no replies or votes, and no notice. Not provable without the logged-out view of the real permalink. |

Stand-in controls for the item check procedure (real public comments, opened logged out, not related to the team):
- https://www.reddit.com/r/PostgreSQL/comments/1yssbtv/comment/19umacinqbe90/ at 2026-12-28 21:40 UTC: loads, comment text visible, so "visible" looks like this.
- https://www.reddit.com/r/PostgreSQL/comments/1yssbtv/comment/19umbdwdorlr5/ at 2026-12-28 21:40 UTC: loads, but the comment body is empty and its score is -10. This is a collapsed low-score comment, NOT a removal (no removed label was present in the page), so a hidden body alone is not proof of removal.
What was NOT run: logged-out opens of the real Mara permalinks (they do not exist). A real run must open each permalink and record whether the body shows text, "[removed]" or "[deleted]".

## 2. Classification of the situation (with the limits stated)
- Sitewide suspension (a): not supported. No suspension banner was seen on any real page.
- Subreddit ban (b): not supported. The modmail for I2 is a removal, not a ban message.
- Spam filtering (c): possible for I3 only; one item is not enough. Do not declare a shadowban from one invisible item.
- Content issue (d): supported for I2 by the pasted modmail citing rule 4 (self-promotion).
- No problem (e): provisional for I1.
Verdict: no shadowban is established. One content removal (I2) and one unexplained quiet comment (I3).

## 3. Next actions (official routes only)
- I2: log it in the Removal Log skill. Read the sub's self-promotion rule; do not resubmit; reply to the modmail politely only if a question remains (Reddit help: https://support.reddithelp.com/hc/en-us/articles/360043043792-How-do-I-contact-the-moderators-of-a-community , opened 2026-12-29).
- I3: first run the logged-out permalink check. If the item is invisible in several subs, pause promotion and, if the account is flagged, use Reddit's route: "If you believe your account was flagged by mistake" it directs the owner to log in and submit the appeals form (https://support.reddithelp.com/hc/en-us/articles/360045309012-My-account-was-flagged-for-spam-or-inauthentic-activity , opened 2026-12-29).
- If a profile ever shows a sitewide ban: appeal through Reddit (https://support.reddithelp.com/hc/en-us/articles/360045734911-My-account-was-banned-for-spam-inauthentic-activity-or-ban-evasion , opened 2026-12-29) and stop. A sub ban: use the Ban Recovery skill. Creating another account to continue is ban evasion (https://support.reddithelp.com/hc/en-us/articles/360043504811-What-is-ban-evasion , opened 2026-12-29); never do it.

## 4. Weekly watch routine
Every Monday, logged out: open each team profile URL and the last 5 item permalinks; record date, time, result and action. Log before any deletion; do not delete evidence.
| Date | Account | Item URL | Visible? | Class | Action |
|---|---|---|---|---|---|

## 5. Thresholds that pause promotion
Two removals in one week; any unexplained invisible item; any modmail warning. Current status: I2 is one removal and I3 is unexplained, so promotion stays paused until I3 is checked logged out.

## 6. Escalation
Account owner (Mara) owns the account and reads modmail; one named teammate writes to mods on her request with verified facts only; nobody creates another account or uses tricks to get around a block.

## Sources
https://www.reddit.com/user/mara_lattice_sample/ ; https://www.reddit.com/user/AutoModerator/ ; the two PostgreSQL control comment permalinks above; the Reddit Help pages listed in section 3 (opened 2026-12-29).
