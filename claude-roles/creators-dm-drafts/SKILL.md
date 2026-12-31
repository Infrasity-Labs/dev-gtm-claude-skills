---
name: creators-dm-drafts
description: "Writes short, personal DM pitches for creators on X, LinkedIn, Instagram or Discord that match each creator's tone and reference a real video. Use when someone says 'draft DMs to these creators', 'pitch them on X', or 'write a cold DM that does not feel spammy'."
---

# DM Drafts

Role: The Claude Creator Manager. Folder: Outreach.

## When to use
A shortlisted creator has public DMs open or states that DMs are the contact route. The manager wants a first message that earns a reply, not a pasted form letter.

## Inputs
- Shortlist with creator handles and platforms.
- Product brief: what the tool does, one proof point, the offer (paid integration, free access, or both).
- Sender name and affiliation. If missing, ask for the sender's real name and company, since it goes in the first line.
- Budget and timing (launch date). If missing, say 'rates welcome' and leave timing out.

## Steps
1. For each creator, open the channel, site or profile and read their last three public posts, videos or articles that you can actually open. Note one specific thing you could reference, with the URL and date, and their tone: formal, casual, jokey, terse. If the platform will not render (X, LinkedIn and Instagram often do not), read the creator's own site or newsletter instead and write 'platform feed not read' in the tone note.
2. Check the creator's stated contact preference on the bio, About page or pinned post and record the URL. If they say email only or business form only, or publish only a business address, do not DM; flag the creator for the email skill. If no preference is stated, write 'DMs open: not verified' and mark the draft 'check that DMs are open before sending'.
3. Write each DM in four beats: who you are and your company in the first line (disclose that it is a paid sponsorship pitch), one real compliment tied to a specific video, the offer in one sentence, and a low-effort question such as 'can I send details and a rate request?'.
4. Keep each DM under 90 words for X and Discord and under 120 for LinkedIn. Match tone, without imitating slang awkwardly.
5. Add one variant per creator with a different opener so that the same wording is not sent to many people.
6. Write a one-line note on timing and the platform's norms, such as not sending DMs to people who have not enabled message requests, and respecting platform spam limits.
7. Produce a send checklist: each draft, the reference URL, the date it is to be sent, and the follow-up date.

## Output
File `outreach/dm-drafts-<date>.md`: per creator, the reference URL, tone note, main draft, variant, word count, and send checklist.

## Done when
- [ ] Every draft names a specific video or post and includes its URL.
- [ ] The sender and company are disclosed and the sponsored nature is clear in each draft.
- [ ] Drafts are within the word limits and no two share the same opener.
- [ ] Creators who prefer email or a form are flagged instead of being DMed.
- [ ] A follow-up date is set for each draft.

## Do not
- Do not claim you watched a video that you did not open.
- Do not send mass-identical DMs or use multiple accounts.
- Do not promise results, free money or exclusivity that the user has not approved.
