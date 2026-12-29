---
name: launch-launch-blog
description: "Drafts the launch announcement blog post for a developer product: story, proof, how to try it, and links, with title options and SEO basics. Use when the user says \"write the launch blog post\", \"announcement post for 1.0\" or \"draft the release blog\"."
---

# Launch Blog

Role: The Claude Launch Lead. Folder: Assets.

## When to use
The release is defined and the website needs a canonical post that every other channel links to. Developers read quickly and distrust hype, so the post leads with what changed, shows a working example and is honest about limits. The draft should be publishable after fact-checking.

## Inputs
- Release notes, product facts and the headline chosen (headline options). If no headline exists, propose three.
- Proof the user can stand behind: benchmarks, usage numbers, customer quotes with permission. If none, use a reproducible example instead.
- Existing blog posts for tone, structure and internal links. If the blog is accessible, open three recent posts. If it does not exist or cannot be opened, say so, assume plain first person plural, or use three posts from a named real blog clearly labelled as a stand-in.
- The call to action and links: install command, docs, repo, pricing.

## Steps
1. Read the inputs and write the post promise: in one sentence, what the reader will be able to do after reading. Choose a title that states the change and the benefit in 60 characters or fewer; write three alternatives.
2. Open three recent posts on the company blog (or the labelled stand-in), and two competitor launch posts, recording URLs. Note length, headings and tone so this draft fits the blog and does not copy competitors.
3. Write the structure: opening in 3 sentences that name the news and who it is for; the problem with a specific scenario; what is new with a working code block or command and real output (labelled illustrative if not run); how it works in short technical detail; what it does not do yet; how to try it in under five minutes; what is next, only if the roadmap is confirmed; thanks to contributors by name with permission.
4. Write the code and commands so they run. Test them if the product is available. If it is not, mark every product block "needs a verified run" and put the real, sourced example (for example the documented behavior of the underlying system) in the problem section.
5. Add a short, honest limitations section and a compare-with-alternatives paragraph limited to facts verified on the competitor pages.
6. Add the metadata: slug, meta description of 155 characters or fewer, Open Graph title, one primary keyword the audience searches (checked with a real search; state what the search showed and say "demand not measured" when it gives no volume data), internal links to docs and the earlier posts.
7. Fact-check list: every number, name and claim with its source or owner, ready for sign-off.

## Output
One file `assets/launch-blog-<date>.md` with: Title options, Metadata (slug, description, keyword), the full draft post in markdown (900 to 1,400 words), Fact-check table, List of code blocks and their verification status, Sources with URLs.

## Done when
- [ ] The post leads with the news in the first three sentences and states who it is for.
- [ ] It contains at least one code or command example, each with a verification status (run, sourced, or needs a verified run), and a how-to-try section of five steps or fewer.
- [ ] A limitations section and a sourced alternatives paragraph are present.
- [ ] Metadata fields exist and the description is 155 characters or fewer.
- [ ] A fact-check table lists every number or claim with a source or an owner.

## Do not
- Do not invent quotes, metrics or customers.
- Do not bury the news below company history.
- Do not use hype words with no proof.
- Do not claim a feature ships if it is in beta; label beta.
