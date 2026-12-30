# Example run: Disclosure Lines

A recorded run of `/reddit-disclosure-lines` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Everyone on the team will be mentioning Lattice on Reddit soon. Write our disclosure lines and the policy for where they go, for r/PostgreSQL, r/devops, r/golang, r/Backend and r/mysql.

## The result

# Disclosure lines for Lattice (2026-12-29)

Lattice is FICTIONAL (test product). Rules were read from public pages opened 2026-12-29. A disclosure never makes a post allowed: the subreddit's rules decide.

## Sources opened
- Reddit Rules, rule 5: "Be authentic. You don't have to use your real name, but do not intentionally mislead others or impersonate an individual or entity in a deceptive manner." https://redditinc.com/policies/reddit-rules (opened 2026-12-29). Rule 2 asks users to abide by community rules and not to spam.
- Reddit Help, Spam: spam is "repeated or unsolicited actions"; if your contributions "consist primarily of links to a business that you run, own, or otherwise benefit from", be thoughtful about frequency; moderators adjudicate what is spam in their community. https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam (opened 2026-12-29).
- Reddiquette: own-content links are fine "within reason"; the 9:1 ratio is cited as "a widely used rule of thumb". https://support.reddithelp.com/hc/en-us/articles/205926439-Reddiquette (opened 2026-12-29).
- Subreddit rules: https://www.reddit.com/r/devops/ (rule 5: "Any personal affiliation with a product or tool must be fully disclosed at the top of a post or comment."), https://www.reddit.com/r/golang/ and its wiki https://www.reddit.com/r/golang/wiki/project_requirements , https://www.reddit.com/r/mysql/ (rule 2 "No Self Promotion"), https://www.reddit.com/r/PostgreSQL/ (rules "Be nice", "Be helpful", no disclosure rule shown), https://www.reddit.com/r/Backend/ (no rules shown logged out). All opened 2026-12-29.

## Line bank (every line states the affiliation plainly; none uses "full transparency", "friendly note" or similar)
**(a) Reply disclosure, one sentence**
1. Plain: "Disclosure: I work on Lattice, so weigh my view accordingly."
2. Casual: "Heads up, I work on Lattice, the tool I mention here, so I am biased."
3. Formal: "Disclosure: I am an employee of Lattice, the product mentioned in this reply."

**(b) Post disclosure for original content**
1. Plain: "Disclosure: I am a founder of Lattice, an open-source (Apache-2.0) database migration tool with a paid hosted tier. The tool appears only in the last section."
2. Casual: "I build Lattice, which comes up near the end. Everything before that stands without it."
3. Formal: "Affiliation: the author is an employee of Lattice, the database migration tool referenced in this post. The core is open source; a paid hosted tier exists."

**(c) AMA header** (check the sub's AMA rule and ask the mods first; no sub read above states an AMA rule, so this is not verified)
1. Plain: "I am Mara, a founding engineer at Lattice. Ask me about database migrations; I work for Lattice and will say so wherever the product is relevant."
2. Casual: "Mara here, I work on Lattice. Ask away about lock risk, rollbacks and migrations; yes, I am biased about our tool."
3. Formal: "This AMA is hosted by an employee of Lattice, a database migration tool. Questions about migrations in general and about Lattice are welcome."

**(d) Profile bio line**
1. Plain: "I work on Lattice (database migration tool). Opinions are mine."
2. Casual: "Founding engineer at Lattice. Posting about databases as myself."
3. Formal: "Employee of Lattice, a database migration tool. Views expressed are my own."

**(e) Edit-in line for an older comment that missed the disclosure**
1. Plain: "Edit: I should have said at the start that I work on Lattice, the tool mentioned above."
2. Casual: "Edit: forgot to say I work on Lattice, the tool I mention here."
3. Formal: "Edit: this comment refers to Lattice. I am an employee of Lattice; the disclosure was omitted in error."

**(f) When someone asks "are you affiliated?"**
1. Plain: "Yes. I work on Lattice, as my profile says. I am happy to remove the mention if the mods prefer."
2. Casual: "Yep, I work there, which is why I flagged it. If it reads as an ad, tell me and I will cut it."
3. Formal: "Yes, I am an employee of Lattice. I disclosed this in my reply and in my profile, and I will follow the moderators' direction on the mention."

## Placement rules
- Posts: first line (variants b). Replies: first line where the sub requires it (r/devops: "at the top"), otherwise the last line, and the reply still opens with the answer. It is always plain text at normal size, never tiny or hidden in a long block.
- An edit may add a missed disclosure (line e) and must say "Edit:". It must not be used only after downvotes to soften a reply, and nothing is deleted.
- The profile bio line (d) is on every team account.
- A series of replies in one thread: disclose in the first reply; repeat the short line in each later reply that names the product.

## Subreddit to line table
| Subreddit | Compliant line | Situations covered | Note |
|---|---|---|---|
| r/devops | (a) as the first line; (b) as the first line of a post | one mention, a series, a post | Rule 5 requires disclosure "at the top" and sends self-promotion to the weekly thread, so a mention outside that thread is not assured by the line alone |
| r/golang | (b) for a project post, honest about authorship; (a) in replies | project post, a reply | Rule 9 allows open-source Go tools but not closed or paid software not aimed at Go developers: describe only the open-source CLI; wiki warns against pretending to "stumble upon" your own project |
| r/PostgreSQL | (a) last line, (b) for posts | one mention, a post | No promotion or disclosure rule shown; ask the mods before link posts |
| r/Backend | (a) or (b) only after the mods confirm rules | pending | Rules not verified |
| r/mysql | NO PROMOTION ALLOWED: no mention, so no line | none | Rule 2 "No Self Promotion"; help only |

## Incentive rule
Any gift, payment, free access or other benefit given to someone who then posts about Lattice must be disclosed by that person in the post, in plain words, and Lattice never asks anyone to post without it. At present no outside person is paid or affiliated (stated by the user); if that changes, rerun this skill.

## Six examples of wrong disclosure and the fix
1. "Full transparency: we have been building something in this space." Euphemism that does not name the product or the relationship. Fix: line (a) variant 1.
2. "Not affiliated, but I use Lattice a lot." Said by an employee: false and against Reddit rule 5. Fix: say you work on it.
3. A one-line disclosure at the end of a 600-word reply in small superscript. Hidden. Fix: first line, or last line at normal size.
4. A teammate or friend replying "Lattice solved this for us" as an independent user. Concealed relationship. Fix: they either disclose their own relationship or do not comment; the team never coordinates this.
5. Adding "(I work there)" after being downvoted, without marking it as an edit. Looks like a cover-up. Fix: line (e) with "Edit:" and apologise briefly.
6. "Friendly note: I'm on the Lattice team :)" Softened with tone. Fix: line (a) variant 1.

## Sources
The Reddit pages and help articles listed at the top (all opened 2026-12-29).
