# Example run: Ask Messages

A recorded run of `/launch-ask-messages` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Draft the asks for launch day. Lattice 1.0 ships 2027-03-10. Write messages to our supporters. I am Sam, the founder.

## The result

# Lattice 1.0 ask messages (community/ask-messages-2026-12-29.md)

Based on sample data (FICTIONAL people). Launch 2027-03-10. Messages are written only for the three people with confirmed consent in the supporter list. Tomasz Wrobel and Ayesha Khan have unknown consent, so no message is written for them. Links are not live; `<repo link>` and `<launch link>` are placeholders. Nothing was sent.

## Message purposes
| Group | Channel | Purpose of message |
|---|---|---|
| Design partners Dana, Marcus | Email | Heads-up with early access to the release candidate and a request for honest feedback |
| Contributor Priya | Gophers Slack DM | Heads-up with early access and technical feedback request |
| All three | Email or DM | Launch-day note: where to try 1.0 |
| All three | Email or DM | Thank you after launch |

## Templates
### Heads-up (L-7), 78 words (counted)
Hi {first name}, it's {sender} from Lattice. {personal first line}. Lattice 1.0 ships on 2027-03-10 with the new shadow run feature. I would value your honest read before then: a release candidate is ready at <repo link> if you want to try it, and tell me what is confusing or broken. If you like it and want to mention it publicly, that is entirely your call. No worries at all if the timing does not work for you.

### Launch day (L-0), 62 words (counted)
Hi {first name}, Lattice 1.0 is out today: <repo link>. The thing that would help most is trying shadow run on one of your own migrations and telling me what you find, including criticism. If you decide to post about it, use your own words and say how you know us. Please skip anything you do not mean. No pressure either way.

### Thank you (L+1)
Hi {first name}, thank you. {specific thing they did, e.g. the issue they filed or the feedback they sent} is already in our notes for 1.0.1. If you are happy to be named in the release thanks, say so and I will add you; otherwise I will leave it out.

## Personalised messages (one per ranked person; 3 of 3 written in full)
### 1. Dana Okoye (email, from Sam, sample facts)
Hi Dana, it's Sam from Lattice. You asked for the shadow run feature, and it is the headline of 1.0, which ships on 2027-03-10. I would value your honest read before then: a release candidate is at <repo link>, and I would like to know where it falls short of what you asked for. If you like it and want to say so publicly, that is your call. No worries if the timing does not work.

### 2. Priya Raman (Gophers Slack DM, from Jo, sample facts)
Hi Priya, Jo from Lattice. Your three merged pull requests to Lattice are part of the codebase that ships as 1.0 on 2027-03-10, and you know the codebase better than most. A release candidate is at <repo link>; I would value your critique of the shadow run code path. You also maintain a migration library, so honest comparisons are welcome. If you ever mention Lattice publicly, say you contribute. No worries if the timing does not work.

### 3. Marcus Lind (email, from Sam, sample facts)
Hi Marcus, it's Sam. On our call you said you would happily tell people about Lattice, and I am grateful. Version 1.0 ships on 2027-03-10; I would value your feedback on the release candidate at <repo link> first, especially lock risk reports on your logistics schema. If you want to mention it to peers, please say you are a design partner. No worries if the timing does not work.

(Word counts by script: Dana 76, Priya 77, Marcus 69; all under the 90-word heads-up limit.)

## Disclosure phrase
"I use this at work and know the team." Variants: "I contribute to the project" (Priya), "I am a design partner" (Dana, Marcus). Anyone compensated in any way (none currently) must say so. Applies to every public post.

## Non-response rule
One reminder at most, 3 days after the heads-up (2027-03-06), one line, same channel: "Floating this once in case it got buried, no reply needed." After that, stop. Do not message on launch day if the person declined or did not reply twice (heads-up plus reminder); the launch-day note goes only to people who replied yes or maybe.

## Send schedule and tracker
| Date | Relative | Action | Owner |
|---|---|---|---|
| 2027-03-03 | L-7 | Send heads-up to Dana, Priya, Marcus | Sam (Dana, Marcus), Jo (Priya) |
| 2027-03-06 | L-4 | One reminder to non-responders | same |
| 2027-03-10 | L-0 | Launch-day note to those who agreed | same |
| 2027-03-11 | L+1 | Thank you messages | same |

| Person | Channel | Heads-up sent | Reply | Reminder sent | Launch-day sent | Thanks sent | Notes |
|---|---|---|---|---|---|---|---|
| Dana Okoye | Email | | | | | | |
| Priya Raman | Slack DM | | | | | | |
| Marcus Lind | Email | | | | | | |

## Rules URLs
- Product Hunt, How to promote your launch (opened): https://help.producthunt.com/en/articles/17734384-5-how-to-promote-your-launch-and-what-to-avoid . Says never ask for upvotes, ask people to "try it, comment, and share feedback", no mass DMs or fake accounts.
- Hacker News, Show HN guidelines (opened): https://news.ycombinator.com/showhn.html . Says "Please don't ask friends to upvote or comment." Consequence: the launch-day note above points to the repo, not to the Show HN thread, and does not ask for HN comments. Also note it says "New features and upgrades ... generally aren't substantive enough to be Show HNs. A major overhaul is probably ok", so framing 1.0 as a major overhaul is a decision for the founder.
- X, LinkedIn, Gophers Slack rules: not verified (not opened); no public asks are planned there, only private messages.
