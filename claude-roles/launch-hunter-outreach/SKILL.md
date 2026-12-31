---
name: launch-hunter-outreach
description: "Finds real potential hunters and supporters on Product Hunt and drafts honest, personalised outreach with a decision on whether a hunter is needed at all. Use when the user says \"find a hunter\", \"who should hunt us\" or \"write outreach to hunters\"."
---

# Hunter Outreach

Role: The Claude Launch Lead. Folder: Product Hunt.

## When to use
The team is deciding whether to self-hunt or ask an experienced hunter, and wants a researched shortlist. Hunters are not required and an unrelated hunter adds little. The skill finds people with relevant launch history and writes a respectful, non-pushy ask.

## Inputs
- Product category and launch date. If missing, assume developer tools and a date in the next six weeks.
- The maker profile on Product Hunt, and the existing relationships. If no profile exists, add a prerequisite step: create a real profile and use it in honest ways first.
- Launch brief and listing draft to attach.

## Steps
1. Open the Product Hunt Help Center FAQ ("Launch FAQ and myths", help.producthunt.com) and the "How Product Hunt works" article, and read what they say about hunters. Record the URLs and summarise in two sentences whether a hunter is needed; present the decision criteria (the maker has an audience and a profile, or not). If the answer is "no hunter needed", still build the shortlist, but frame it as optional supporters.
2. Build a candidate list of 10 to 15 real hunters from public pages. The `producthunt.com` site often answers 403 to automated reads, so use sources you can open: the Product Hunt public Atom feed for a category (for example `producthunt.com/feed?category=developer-tools`, whose entries show the poster name), hunter pages on hunted.space, and archive.org copies of Product Hunt profiles. For each candidate note the recent products they posted, the URL of the page that shows it, and what the source does not say (the feed does not label hunter versus maker, so confirm on the hunter's profile page).
3. Shortlist 5 to 8 using fit signals: posted similar products in the last year, public way to reach them (their site, X or LinkedIn bio, a booking link they publish). Record an evidence URL you opened for each; never collect private data or log in to scrape. Skip Product Hunt staff. If honest evidence supports fewer than 5, list only those, write "found N of 5, not padded", and say what else to try (comment on others' launches for weeks first).
4. Rank by fit and by existing relationship. Mark which are warm (shared community or prior contact) and which are cold.
5. Write one outreach message per shortlisted person, each 90 words or fewer including a personal line about one specific recent launch of theirs, who you are, what the product is in a sentence, the date, a link to a preview or demo, and an easy way to say no. State that no payment or exchange is offered unless it is real and disclosed. Product Hunt warns against copy-paste messages to strangers, so never send one text to all; send to a handful at a time.
6. Write a follow-up (one only, 4 days later, 50 words or fewer) and a decline-gracefully reply. Never send more than two messages to a person.
7. Add a tracker table with name, link, evidence, warm or cold, status, date contacted.

## Output
One file `product-hunt/hunter-outreach-<date>.md` with: Decision on need for a hunter with the page URL, Shortlist table (person, evidence URL, fit, warm or cold), Outreach message, Follow-up, Decline reply, Tracker.

## Done when
- [ ] A need-for-a-hunter decision cites an opened Product Hunt page.
- [ ] The shortlist has 5 or more people each with an evidence URL.
- [ ] The outreach message is 90 words or fewer and has a personalised line per person.
- [ ] At most one follow-up exists and the messages disclose the maker relationship and any exchange.
- [ ] A tracker table is included.

## Do not
- Do not offer or ask for money for upvotes.
- Do not scrape private data or log in to harvest contacts.
- Do not mass-send the same message.
- Do not invent a hunter follower count.
