# Example run: Mod Outreach

A recorded run of `/reddit-mod-outreach` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We want to run an AMA in r/devops after Lattice 1.0 (FICTIONAL product, see `product-brief.md`). Priya Raman, our co-founder and lead maintainer, will send the request. Write the modmail and the follow-up plan so we ask the mods properly before posting anything. Do not send anything.

## The result

# Mod outreach: r/devops, AMA request (2026-12-29)

Based on sample data for the sender and product (FICTIONAL: Lattice, Priya Raman) and on real public pages read as Wayback Machine snapshots, because direct reddit.com fetches were blocked. Nothing has been sent.

## 1. Rules evidence (step 1)
Source: https://web.archive.org/web/20260716085836/https://old.reddit.com/r/devops/about/rules (snapshot 2026-07-16)
- Rule 4, "Self Promotion / Vendors / Personal Affiliation Disclaimer": self promotion goes in the weekly self promotion thread; any personal affiliation with a product must be fully disclosed at the top of a post or comment; posts should be self-contained and not funnel traffic to external blogs.
- Rule 5: stealth marketing and mass-generated content are removed at mod discretion. Rule 6: surveys, polls and product validation requests need prior moderator approval.
- The rules do not mention AMAs, so they do not answer the question. A standalone AMA is not allowed by default under rule 4, so the correct route is to ask. The rules page shows a "message the mods" link; its target was not opened, so the modmail address is **not verified** beyond that link.
- Related: the r/devops weekly self promotion thread exists (thread titles "weekly_self_promotion_thread" appear in the Wayback index, listing opened 2026-12-29: https://web.archive.org/cdx/search/cdx?url=reddit.com/r/devops/comments/&matchType=prefix&filter=original:.*promotion.*). Its page content could not be read in the archive, so its pinned text is **not verified**.

## 2. Mod tone and route (step 2)
Public mod comments found: **1**. Modmail replies are private and were not read.
- r/golang (a neighbouring subreddit, not r/devops), comment by an account marked "moderator" in the page data, on a post by a tool's maintainers about their migration tool, dated 2024-04-01: https://web.archive.org/web/20241208121912/https://www.reddit.com/r/golang/comments/1btda6q/the_myth_of_down_migrations_introducing_atlas/ . The mod says they will leave the thread up since it sparked discussion, but "generally I'd remove this as Not Related to Go", and explains the sub does not accept posts that are only about using a tool that happens to be written in Go. Takeaways: mods judge on whether the conversation is about the community's topic, and they are open to explaining the reasoning in public.
- r/devops wiki welcome page (archive snapshot of 2025-01-08; the text is old wiki copy, not a recent announcement): https://web.archive.org/web/2025/https://old.reddit.com/r/devops/wiki/index . It says vendor spam is not wanted, that promoting projects you are part of is tolerated, and that it is unwelcome when promotion is the only purpose of the account. Tone: not hostile to project owners, hostile to drive-by promotion.
- Searched but not found: a stickied r/devops announcement about AMAs, or a public mod reply to an AMA request. The r/devops AMA threads that exist (see the AMA plan) show no mod comments in their snapshots.
- Consequence for the sender: u/priya_lattice_sample has no history in r/devops (sample). That weakens the ask, so the plan below starts with participation in the sub for at least a few weeks before sending, and the modmail says the account is new to the sub.

## 3. Modmail (step 3, about 190 words)

Subject: Request: may two open-source maintainers run an AMA on schema migrations?

> Hi mods. I am Priya Raman, co-founder and lead maintainer of Lattice, an open-source (Apache-2.0) migration tool that also has a paid hosted product, so I have a commercial interest. My account is u/priya_lattice_sample, 14 months old, mostly Postgres comments. I have no posting history in r/devops yet and have not posted about Lattice anywhere on Reddit.
>
> Request: with my co-maintainer Tomas Eklund, we would like to host an AMA, in comments, on how schema changes take production down and what actually makes them safe. Draft opening post: <link or text>.
>
> Benefit: your members ask about zero-downtime migrations often. Two maintainers answering in the open would give them real detail, including where our tool does not help.
>
> We would follow rule 4: disclosure at the top of the post and every reply, a self-contained thread with no blog funnel, no survey, no vote requests, answers only from our own named accounts, no pre-seeded questions. Proof of identity: <blog URL>. We will not announce or post until you approve, and we will accept any conditions, a different date, or a no.
>
> Thank you for your time.

## 4. Two smaller alternatives (step 4)
1. "May I add one disclosed comment in the weekly self promotion thread, with the release notes and honest limitations, and answer replies there?"
2. "May we share a technical post-mortem on lock behaviour during schema changes, with no product link in the post, and answer comments with disclosure?"

## 5. Follow-up timing (step 5)
- Send date: after a few weeks of ordinary participation from this account (helpful replies, no product mention). Planned send: 2027-02-11 (day minus 21 before an AMA on 2027-03-04).
- Wait at least 7 days, then send one polite nudge in the same modmail thread on 2027-02-18.
- After the nudge, wait until 2027-02-25. No reply means no.
- Never message individual mods in private chat, Discord or other platforms, and never offer gifts, payment or incentives.

## 6. Outcome handling (step 6)
| Outcome | Action |
|---------|--------|
| Approved | Save the modmail text and permalink in the log, follow every condition to the letter, then post only at the agreed time. |
| Approved with conditions (different format, date or thread) | Take the conditions, confirm back in modmail in one line, record them in the log. |
| Declined | Accept, thank them, **do not post**, do not ask again for at least the period they name, do not repost from another account. |
| No reply by 2027-02-25 | **Do not post.** Silence is not consent. Move or drop the plan. |
| Asked to use the weekly thread instead | Use alternative 1 only, with disclosure at the top. |

## 7. Log entry (step 7, Removal Log format)
| date | subreddit | type | url_placeholder | upvotes | comments | clicks_utm | signups | notes |
|------|-----------|------|-----------------|---------|----------|------------|---------|-------|
| 2027-02-11 | r/devops | modmail | modmail-thread-ama-1 | 0 | 0 | 0 | 0 | AMA request sent by Priya Raman (disclosed affiliation); nudge due 2027-02-18; decision date 2027-02-25; outcome pending |

## Not run, not verified
- The modmail is a draft, not sent. Account details are sample data.
- Only one public mod comment was found (a neighbouring subreddit); no private modmail was read.
- Rules are from a 2026-07-16 snapshot and may have changed.
