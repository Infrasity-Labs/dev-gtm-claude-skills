---
name: reddit-mod-outreach
description: "Produces a respectful modmail message and follow-up plan asking subreddit moderators for permission before an AMA, launch post or announcement. Use when someone says \"ask the mods first\", \"write a modmail\" or \"get permission to post our launch\"."
---

# Mod Outreach

Role: The Claude Reddit Marketer. Folder: AMAs + Launches.

## When to use
Before posting anything promotional-adjacent in a subreddit: an AMA, a launch thread, a free tool, or a project post. Mods are volunteers; a short, honest, specific request gets answers and builds the relationship, while a pitch gets ignored.

## Inputs
- What you want to post and why it benefits the community (draft or summary). If missing, ask for a one-paragraph description.
- The subreddit, its rules and its modmail URL (from the Rules Digest). If missing, open the rules page (try old.reddit.com, then the Wayback Machine, and put the snapshot date in the output) and find the modmail link. Reddit often blocks scripts; if the rules cannot be opened, write "not verified" and do not draft claims about them.
- The sender's real account, its history and affiliation. If the account has no history in the sub, say so; that changes the advice.

## Steps
1. Check whether the rules already answer the question (a self-promotion thread, a monthly showcase, or required flair). If they do, follow the rule and maybe skip modmail. Record the URL.
2. Read the sub's recent mod announcements and up to 3 public mod comments on similar requests (stickied comments, removal reasons, replies marked as moderator), to learn the tone and which route they prefer (modmail, a form, a pinned thread). Modmail replies are private, so never claim to have read them. If fewer than 3 public mod comments exist, say how many you found and where else you looked; a mod comment from a neighbouring subreddit is allowed if labelled as such. Record URLs.
3. Write the modmail: subject line stating the ask plainly; the sender's name, role, affiliation and account history in the first lines; what you want to post (with a draft link or text); the benefit to members; how you will follow the rules and disclose; what you will not do (no vote asks); and an offer to change or drop the plan. Keep it under 200 words.
4. Write two alternative asks of smaller scope, such as "may we post in the weekly self-promotion thread" or "may we share a post-mortem without a product link".
5. Set the follow-up: wait at least 7 days before one polite nudge; never message mods individually in private chat or on other platforms to get around silence.
6. Prepare the handling rules for each outcome: approved (record the message and permalink in a log and follow any conditions to the letter), declined (accept, thank them, do not repost), no reply (do not post).
7. Log the exchange in the Removal Log skill's format if it affects a later post.

## Output
`amas-launches/mod-outreach-<subreddit>-<date>.md`: rules evidence, the modmail text, two smaller-scope alternatives, the follow-up timing, an outcome handling table, and the log entry.

## Done when
- [ ] The modmail names the sender's affiliation and account history in the first lines.
- [ ] It states the benefit to the community and the rule compliance plan.
- [ ] Two smaller alternatives and a follow-up timing are included.
- [ ] Rules and public mod comments on similar posts were opened and cited, or their absence is stated.
- [ ] The no-reply and declined outcomes are both defined as "do not post".

## Do not
- Offer gifts, payment or incentives to mods.
- Pressure mods or contact them outside the sanctioned route.
- Treat silence as consent.
- Use a different or new account to post after a no.
