---
name: docs-markdown-export
description: "Plans and writes a clean Markdown export of docs pages so AI tools and agents can read them, with a cleanup checklist and a build script. Use when asked 'serve docs as markdown', 'export docs for LLMs' or 'add .md versions'."
---

# Markdown Export

Role: The Claude Docs Lead. Folder: Docs for AI.

## When to use
Docs are rendered with components and tabs that confuse crawlers and models. The owner wants a Markdown version of each page, ideally at the same URL plus .md, built on release.

## Inputs
- Docs source (MDX, Markdown, Docusaurus, Mintlify, Starlight) or live URL. If source is missing, work from rendered pages and say fidelity will be lower.
- A sample of up to 5 complex pages (tabs, callouts, code groups). If none given, pick the most visited ones. If fewer than 5 exist, use all and say how many.
- Where the export can be hosted.

## Steps
1. Inspect up to five pages (as many as exist) for constructs that break plain Markdown: tabs, accordions, import statements, JSX components, snippets includes, images with only visual meaning, and relative links.
2. Define the conversion rules: tabs become headed sections, callouts become blockquotes with a label, includes are inlined, components with data are resolved, and images get alt text or a text description.
3. Write front matter for each exported page: title, description, canonical URL, version, last updated.
4. Write the build script or plugin configuration for the platform, covering link rewriting to absolute URLs and removing navigation chrome. Show the actual code.
5. Run the script on the sample pages (with Node if the code is JavaScript), diff the output against the source, and list what was lost. A component that carries data and cannot be resolved must appear as a visible marker in the output and make the run fail; report it as a known loss.
6. Add the discovery layer: a link from each HTML page to its Markdown version, a sitemap entry, and a reference in llms.txt.
7. Add a CI check that fails when a page exports with unresolved components or broken links.

## Output
Write `docs-for-ai/markdown-export-<date>.md` with: page construct findings; conversion rules; front matter spec; build code; sample before and after outputs; discovery and CI steps; known losses.

## Done when
- [ ] Conversion rules cover tabs, callouts, includes, images and links.
- [ ] The build code is complete for the named platform, or the platform is named as unknown with a generic script.
- [ ] At least three sample pages show before and after, or are labelled not run.
- [ ] Known losses are listed.

## Do not
- Do not export gated or private pages.
- Do not drop code blocks or their language tags.
- Do not leave relative links in the export.
