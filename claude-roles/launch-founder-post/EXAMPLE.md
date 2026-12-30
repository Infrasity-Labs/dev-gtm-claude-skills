# Example run: Founder Post

A recorded run of `/launch-founder-post` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> I'm the founder of Lattice. Write my personal launch story for the day Lattice 1.0 ships (2027-03-10). I answered the interview questions already. Keep it true and plain.

## The result

# Founder post: Lattice 1.0

Date: 2026-12-29 (sample run). The founder, the incident and all events are FICTIONAL, taken from `founder-interview-answers.md`; product facts are from `product-brief.md`. Nothing here is a real person's account. The file is draft, pending the founder's review.

## Interview questions (asked first)
1. What was the specific incident that made you start this? Date, what happened, what broke, how long.
2. What did the first version look like and who used it?
3. What decision did you get wrong?
4. Tell me about one customer moment that stuck. What exactly did they say?
5. When did you almost quit and why?
6. What does the product not do?
7. What do you want readers to do after reading?
8. What data does the shadow copy hold when shadow run starts?
9. Who, besides you, shaped 1.0, and who may we name?
10. What would you say to a skeptical platform lead in one sentence?

Answers available: 1 to 7 and part of 9 (team of three, 11 design partners). Questions 8 and 10 were not answered: see Open questions.

## Evidence list (founder quotes; "stated" means the founder said it)
| ID | Fact | Founder quote | Status |
|---|---|---|---|
| E1 | A Tuesday afternoon deploy at a previous job; an index migration on a big table looked harmless in review; it held a lock for 11 minutes and checkout was down for 11 minutes | "A Tuesday afternoon deploy at my previous job. An index migration on a big table looked harmless in review. It held a lock for 11 minutes and checkout was down for 11 minutes." | stated |
| E2 | The first version was a shell script that diffed two schemas and printed warnings; two colleagues used it for a month | "A shell script that diffed two schemas and printed warnings. It was ugly. Two colleagues used it for a month." | stated |
| E3 | Wrong decision: six months building a web dashboard before the command line worked well; nobody used it; most was deleted | "For the first six months I built a web dashboard before the command line worked well. Nobody used the dashboard. I deleted most of it." | stated |
| E4 | A design partner said the dry run was the only reason their platform lead would approve migrations on Fridays | "...the dry run was the only reason their platform lead would approve migrations on Fridays." | stated (partner not named) |
| E5 | In the spring the quickstart took 25 minutes to a first successful run; three early users gave up; the founder nearly stopped | "...the quickstart took people 25 minutes to get a first successful run and three early users told me they gave up. I nearly stopped." | stated |
| E6 | It does not make a bad migration good, does not support SQL Server or Oracle; SQLite is beta | "It does not make a bad migration good. It does not support SQL Server or Oracle. SQLite is still beta." | stated |
| E7 | Ask of readers: run the shadow run on a staging migration and report where it is wrong | "Run the shadow run on a staging migration and tell me where it is wrong." | stated |
| E8 | Team of three; 11 design partners | "Three of us. 11 design partners." | stated |
| B1 | Lattice is open source (Apache-2.0), single Go binary, PostgreSQL and MySQL, SQLite beta; shadow run plans a migration, runs it in a shadow copy, shows lock risk and estimated duration, applies with automatic rollback if checks fail | not a founder quote | product brief (sample) |

## Draft long post (about 720 words)

**The migration that took checkout down for 11 minutes**

It was a Tuesday afternoon. The deploy included one migration: an index on a big table. In review it looked harmless. Nobody asked for changes, and it went out.

The migration held a lock for 11 minutes. For those 11 minutes, checkout was down.

I am not going to name the company I worked at then. The company is not the point. The point is that the review did what reviews do. People read the SQL, decided it looked fine, and approved it. The SQL was not wrong. What nobody could see from the diff was how long that lock would last on that table. A review can check the syntax, the naming and the intent of a change. It cannot run the change for you. That gap, between a change that reads well and a change that behaves well, is what I have been working on since.

After that Tuesday I wrote a shell script. It diffed two schemas and printed warnings. It was ugly. Two colleagues used it for a month. That script was the first version of Lattice.

Then I made a wrong decision, and I want to say it plainly. For the first six months I built a web dashboard before the command line worked well. Nobody used the dashboard. I deleted most of it. Six months went to the part nobody asked for, while the part people needed stayed rough. I am telling you this because a launch post that only lists wins would be a post I would not trust either.

It stayed rough in a way I can put a number on. In the spring, the quickstart took people 25 minutes to get a first successful run. Three early users told me they gave up. I nearly stopped. I have not turned that into a promise for 1.0: I do not have a new number to give you, and I will not make one up for a launch post.

One call is worth repeating here. One design partner told me on a call that the dry run was the only reason their platform lead would approve migrations on Fridays. That sentence is short, and it says what a head of platform is paying for: a reason to say yes. The question every migration review ends with is "will this lock?", and an answer that comes from a run is different from an answer that comes from a reviewer's confidence.

Here is the product, in three sentences. Lattice is an open source command line tool, a single Go binary, that runs database migrations safely. Lattice 1.0 adds shadow run: it plans your migration, runs it in a copy of the database, shows lock risk and estimated duration, and then applies it with automatic rollback if checks fail. It supports PostgreSQL and MySQL, and SQLite is in beta.

I want to be clear about what it does not do. It does not make a bad migration good. It tells you what the migration will do before you apply it, and the decision is still yours. It does not support SQL Server or Oracle. SQLite is still beta, which means it can surprise you.

There are three of us. We have worked with 11 design partners, and their questions shaped what is in 1.0. The core is open source under the Apache-2.0 license, so you can read exactly what it does. If you would rather not take my word for any sentence in this post, the code is the better witness.

I would rather hear where it is wrong than hear it is good. So here is what I am asking. Take one migration from your staging environment. Run the shadow run on it. Compare what Lattice reports with what you expected, and tell me where it is wrong: what it missed, what it got wrong, what confused you. If the install or the first run takes you longer than you think it should, tell me that too. The first run is the part three early users gave up on in the spring, and I want to hear about it before anyone else gives up.

If you own migrations at your company, or you are the person who gets paged when one goes badly, I would like to hear from you.

Lattice 1.0 is out today: https://lattice-sample.example/

## Short LinkedIn version (about 200 words)
A migration that looked harmless in review took checkout down for 11 minutes.

It was a Tuesday afternoon at a previous job. An index on a big table. The SQL looked fine, so it shipped. The lock lasted 11 minutes, and nobody could have known from the diff.

I wrote a shell script that diffed two schemas and printed warnings. Two colleagues used it for a month. It was the first version of Lattice.

Then I made a mistake: I spent six months building a web dashboard before the command line worked well. Nobody used it. I deleted most of it.

Lattice 1.0 adds shadow run. It plans your migration, runs it in a copy of the database, shows lock risk and estimated duration, then applies it with automatic rollback if checks fail. It supports PostgreSQL and MySQL; SQLite is in beta. It does not support SQL Server or Oracle, and it does not make a bad migration good.

We are three people with 11 design partners. The core is open source under Apache-2.0.

If you own migrations, run shadow run on one staging migration and tell me where it is wrong: https://lattice-sample.example/?utm_source=linkedin

## Three-post X version
1/3: "A migration that looked harmless in review took checkout down for 11 minutes. A Tuesday afternoon, an index on a big table. The SQL looked fine. Nobody could see the lock from the diff."

2/3: "I wrote a script that diffed two schemas and warned. Two colleagues used it for a month. That was the first version of Lattice. Then I spent six months on a dashboard nobody used and deleted most of it."

3/3: "Lattice 1.0 adds shadow run: your migration runs in a copy, you see lock risk and estimated duration, then apply with automatic rollback if checks fail. PostgreSQL and MySQL; SQLite beta. Try it on a staging migration and tell me where it is wrong: https://lattice-sample.example/?utm_source=x"

## Fact-check table
| Claim in the draft | Source | Needs |
|---|---|---|
| Tuesday deploy, index migration, lock for 11 minutes, checkout down 11 minutes | E1 stated by founder | Founder to confirm they are comfortable with the story given it happened at an unnamed employer; no employer named |
| First version was a shell script, two colleagues, one month | E2 stated | none |
| Six months building a dashboard, nobody used it, most deleted | E3 stated | none |
| A design partner said the dry run was the only reason their platform lead would approve migrations on Fridays | E4 stated | Partner is not named; naming them or their company needs their written permission. Also confirm "dry run" means shadow run |
| Quickstart took 25 minutes, three early users gave up | E5 stated; 25 minutes also in the brief | Source for the figure if challenged: user reports, not a measured benchmark |
| 11 design partners, team of three | E8 and the brief (sample numbers) | none; naming any partner needs permission |
| Apache-2.0, single Go binary, PostgreSQL and MySQL, SQLite beta | brief (sample) | check against the repo at publish time |
| Shadow run behavior (plan, copy, lock risk, estimated duration, automatic rollback) | brief (sample) | confirm wording with the 1.0 docs |
| Does not support SQL Server or Oracle | E6 stated | confirm against the docs |
| 1,900 stars, pricing, competitors | deliberately not used | none |

## Read-aloud test and open questions for the founder
Read aloud, these sentences are logic or tone that the founder did not state. Each is marked for the founder to keep, rewrite or delete:
- "A review can check the syntax, the naming and the intent of a change. It cannot run the change for you." (reasoning built on E1; keep only if it sounds like you)
- "That gap... is what I have been working on since." (inferred from E2; not stated)
- "while the part people needed stayed rough" and "a launch post that only lists wins would be a post I would not trust either" (inferred from E3 and E5; the second is an opinion the founder has not given)
- "That sentence is short, and it says what a head of platform is paying for: a reason to say yes." (interpretation of E4)
- "the first run is the part three early users gave up on" (E5 says they gave up and the quickstart took 25 minutes; the link between the two is implied, so keep only if true)
No emotion or scene detail beyond the founder's words was added (no weather, no names, no feelings).

Questions where the draft is thin:
1. What made you continue after nearly quitting in the spring? The draft does not give a reason because none was stated; supply the real one.
2. Is the design partner's "dry run" the shadow run? May we name the partner or company?
3. What data does the shadow copy hold? (Question 8, unanswered.)
4. Has the 25 minute quickstart changed for 1.0? If yes, by how much and measured how?
5. Do you want the previous employer story kept at all, and is 11 minutes accurate?
6. Your one-sentence answer to a skeptical platform lead (Question 10).
