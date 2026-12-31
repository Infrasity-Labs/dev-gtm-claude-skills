---
name: growth-handoff-notes
description: "Writes a self-serve to sales handoff note per account: usage story, people, evidence of need, risks and suggested first call plan, from product data and public information. Use when asked for \"handoff notes\", \"account brief for sales\" or \"prep for a call with this account\"."
---

# Handoff Notes

Role: The Claude Head of Growth. Folder: Product-Led Sales.

## When to use
A product-qualified account is passed to a sales or founder-led conversation. The seller needs a tight brief so the first conversation helps the user, rather than starting with generic discovery.

## Inputs
- The account usage data and score. Missing: ask which account and for the usage export.
- Public information about the company: open its site and careers or engineering blog only. Record the URLs. Missing: skip and say so. Never log in or scrape private data.
- The offer and pricing.

## Steps
1. Write the account header: name, size range, products used, plan, owner, date, and the trigger that created the handoff.
2. Write the usage story in 5 lines using counts and dates: who used what, how deeply, what failed, and what changed recently. Every number must come from the data row.
3. Open the public company pages and note facts relevant to the product (database stack mentioned in job posts, engineering size, compliance claims). Record URLs. Mark each fact as public and verified, or not verified. If the account has no known domain or no page can be opened, do not search for a similarly named company; write not verified with the reason.
4. Identify the likely roles: user champion (the power user), economic buyer (head of platform or VP engineering as in the ICP), blocker (security). Do not guess names; give the titles to look for and how the team could find them via the customer's own disclosed information.
5. Write the hypothesis of need and the evidence for it, then the risks (a small team, a competitor in use, a compliance need we do not cover). Mark unknowns as questions to ask.
6. Write the first call plan: opener that discloses who you are and refers to their use, 5 discovery questions, the one demo moment to show (for example the shadow run lock risk report), the next step to propose (a 3 month pilot at the stated price) and objections with honest answers.
7. Write the follow-up email draft and the CRM fields to update.
8. Return the brief.

## Output
Write `product-led-sales/handoff-notes-<date>.md` with: Account header; Usage story; Public facts with URLs; Roles to find; Need hypothesis and risks; First call plan; Follow-up draft; CRM fields.

## Done when
- [ ] The usage story uses only numbers from the data provided.
- [ ] Public facts carry URLs and a verified flag, or are marked not verified with a reason when no public page exists for the account.
- [ ] Roles are titles, not invented named people.
- [ ] The call plan includes a disclosure opener, 5 discovery questions and a proposed next step.
- [ ] Unknowns are listed as questions.

## Do not
- Do not scrape or log in to find contacts.
- Do not invent names, emails or company facts.
- Do not pitch before understanding the use.
- Do not hide that you are from the vendor.
