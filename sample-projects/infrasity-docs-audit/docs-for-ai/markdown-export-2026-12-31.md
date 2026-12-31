# Markdown export audit and cleanup plan

Run on the public Infrasity Content Hub docs, https://app.infrasity.com/docs, on 2026-12-31. Request: the site already serves every page as Markdown (append `.md`) and publishes `llms-full.txt`; audit the Markdown in `docs/` for what AI tools trip on (JSX components, tables, images, links), propose the cleanup and a conversion script.

Everything below is computed from the 75 files in `docs/` and from public pages I opened on 2026-12-31. The docs repo and the site's build config were not provided, so the platform of the real source is not known. The class names in the rendered HTML (`--color-fd-*`, `fd-` prefixes) look like Fumadocs on Next.js, which is an [INFERENCE] and nothing below depends on it. The script therefore works on the Markdown as served today, not on MDX source. Fidelity is lower than a source-level plugin would give, and section 7 says exactly where.

## 1. Page construct findings

Sample: the skill asks for up to five complex pages. I read all 75 pages for constructs (counts below are over all 75) and ran before/after on six of the most complex ones (section 6).

What the served `.md` contains today, and what an AI tool sees:

| Construct | Count | Where | What trips a tool |
| --- | --- | --- | --- |
| JSX components left in the Markdown | 21 distinct component names (listed in the rows below) | 74 of 75 files contain at least one | A reader sees raw tags. Props are HTML-escaped (`&#x22;` for each quote), so the data inside is hard to read. |
| `<Callout type title>` | 133 (87 gotcha, 39 info, 5 idea, 2 warn); 22 have no title | most pages | Unlabelled block; the severity in `type` is lost to a plain-text reader. |
| `<Screenshot src alt caption>` | 95 (86 distinct files) | most pages | Image paths are `/images/x.png`, which does not exist under the site (404 at `/images/` and `/docs/images/`). The real URL is on `app-infrasity.b-cdn.net/docs/`. Alt text is present on all 95. |
| `<Steps>` / `<Step title>` | 20 / 85 | how-to pages | Numbering is implied by tags only. Code blocks sit indented inside them. |
| `<RelatedPages pages="[...]">` | 68 | nearly every page | A JavaScript-like array in an attribute, with 1370 `&#x22;` escapes across the docs. |
| `<SectionCards folder="...">` | 10 | section index pages | Carries no data in the Markdown at all; the list of child pages is only in the HTML. |
| Landing page components | PathCards 1, PathCard 2, BentoGrid 1, BentoCard 4, FeatureGrid 1, NextStep 1, LandingHeading 1 | `index.md` only | Link lists hidden in attributes. |
| Decorative widgets | PipelineChips, ModelBars, ShareBar, SourceChips (1 each) | `index.md` | No text in the Markdown. |
| Single-use components | EndpointCard 1, AlphaNotice 1, GlossaryTerm 1, MCPSetupGuide 1 | 3 pages | EndpointCard, AlphaNotice and GlossaryTerm hold data in props. MCPSetupGuide holds nothing in the Markdown and its content is missing (section 7). |
| Tabs, accordions, import statements, snippet includes | 0 | none | No `import` lines, no `Tabs`, no `Accordion` in the 75 files. The one real tab set (macOS/Windows/Linux) is hidden inside `MCPSetupGuide`. |
| Entity-escaped Markdown | 100 `&#x2A;` (the `*` of bold) in 40 files, 1 `&#x29;`, 1 `&#x60;` | 40 files | `&#x2A;*Disabled**` shows literal characters instead of bold. |
| Heading anchors | 420 headings end in `[#slug]` | 74 files | The suffix reads as part of the heading text. |
| H1 | 74 of 75 are `# Title (full URL)` (`changelog.md` is the exception) | all but one | The URL repeats the front matter and pollutes the title. |
| Blank-line runs | 5 empty lines after every H1 (checked on `index.md`) | all | Wasted tokens. |
| Tables | 53 files, 1039 rows | 53 files | Columns are space-padded. Table rows are 177,737 bytes in the served files and 87,251 after trimming. |
| Fenced code blocks | 2 in total (`ts` in `dev-intelligence/install-keys.md`, `bash` in `guides/when-the-docs-dont-have-the-answer.md`) | 2 files | Few, but one sits inside a Step, indented 4 spaces. |
| Links | 291 root-relative (`/content-planning/sprints`, 75 distinct targets, 40 of them with an `#anchor`), 1 absolute external (`https://modelcontextprotocol.io`), 13 same-page `#anchor` links | all | Root-relative links resolve against `https://app.infrasity.com/`, where the docs are not (`/changelog` returns 404; the page is `/docs/changelog`). They also point at the HTML page, not the `.md`. |
| Images | 0 Markdown images; all 95 are components | | A plain-Markdown reader sees no image and no alt text at all. |
| Emoji used as meaning | the warning-sign and lock emoji in 2 files (`available-tools.md`) | 2 | Kept; they mean "changes data" and "needs confirmation" and the text beside them explains it. |

Defects in the served Markdown that go beyond components (each one was found by the check, not assumed):

1. `content-planning/freshness.md` line 77: `[Sprints](/content-planning/sprints&#x29;` is a link whose closing parenthesis is an entity, so the link is broken in the served `.md`.
2. `geo-dashboard/aeo-audit.md` line 18: `` `{company}&#x60; `` ends a code span with an entity, so the code span never closes.
3. `guides/when-the-docs-dont-have-the-answer.md` links `[llms.txt](/llms.txt)`. That is `https://app.infrasity.com/llms.txt`; the real file is `/docs/llms.txt`. I did not open `/llms.txt` on the host root.
4. 70 of the 86 distinct screenshot files return 404 on the CDN URL that the rendered HTML points at (`https://app-infrasity.b-cdn.net/docs/<name>.png`), covering 78 of the 95 screenshots. For example `auth-sign-in.png` and `chat-page.png`. 16 files return 200. I checked with plain GET and HEAD requests, no sign-in, no Referer. This affects the HTML page too, not just the export. The export keeps the alt text and caption, so the text survives, but the image links are dead. List: `docs-for-ai/work/img-check.txt`.
5. `llms-full.txt` is 552,387 bytes and contains the same 401 `<Callout>/<Screenshot>/<Step(s)>/<RelatedPages>` tags as the pages (133 + 95 + 85 + 20 + 68 = 401), so the problems above are in the file that tools are told to read first.

## 2. Conversion rules

Input is the served `.md`; "includes are inlined" is already true there (no includes remain).

| Source construct | Output |
| --- | --- |
| Front matter `title`, `url` | New front matter (section 3). |
| `# Title (URL)` | `# Title`. |
| `## Heading [#id]` | `## Heading`; ids are kept in memory to check anchored links. |
| `<Callout type title>` body `</Callout>` | Blockquote `> **Note: title**`, a blank `>` line, then the body. Labels: `info` Note, `gotcha` Watch out, `idea` Tip, `warn` Warning. Unknown type falls back to Note with a warning. |
| `<AlphaNotice limitations>` | Blockquote `> **Alpha: ...**`. |
| `<Screenshot src alt caption>` | `![alt](absolute image URL)` plus the caption in italics on the next line. Empty alt fails the run. Image base is a setting (`--image-base`). |
| `<Steps><Step title>` | Numbered list, bold step title, body indented three spaces; fenced code inside stays fenced and keeps its language tag. |
| `<RelatedPages pages>` | `## Related pages` and a bullet list `- [title](abs.md): description`. Props are parsed as data, never evaluated. |
| `<SectionCards folder>` | `## In this section` and a list of child pages, built from `llms.txt` (direct children of the folder). Each child must be an exported page. |
| `PathCards/PathCard`, `FeatureGrid`, `BentoGrid/BentoCard`, `LandingHeading`, `NextStep` | Headings and link lists with titles and descriptions; icons dropped. |
| `<EndpointCard label url>` | `**label**: `url``. |
| `<GlossaryTerm href>text</GlossaryTerm>` | `[text](abs.md)`. The definition prop is dropped. |
| `Tabs/Tab`, `Accordions/Accordion` (none exist today) | One `###` section per tab or accordion item, so a future tab set cannot go missing. |
| Decorative widgets (PipelineChips, ModelBars, ShareBar, SourceChips) | Removed and counted in the report. They have no text in the Markdown, and the source of their data is unknown. |
| Any other component, or an expression prop `x={...}` | Visible marker `**[UNRESOLVED COMPONENT: Name]**` in the output, an error in the report, exit code 1. |
| Entities `&#x2A;`, `&#x29;`, `&#x60;`, `&#x22;` | Decoded to the character, outside code blocks. |
| Root-relative links | Absolute (`https://app.infrasity.com/docs/...`). Page links get `.md` so an agent that follows them stays in Markdown. File links (`/llms.txt`) get the base only. Anchors are kept. |
| Tables | Same table, cells trimmed and separator rows shortened. |
| Fenced code | Copied byte for byte with its info string; the check compares the count of fences before and after. |
| Blank-line runs and trailing spaces | Collapsed. |

## 3. Front matter spec

```yaml
---
title: "Quick Start Guide"          # from the source front matter
description: "Get up and running..." # from llms.txt (the source pages carry no description)
canonical: https://app.infrasity.com/docs/getting-started/quick-start-guide   # the HTML page
version: "<build id>"                # passed with --version; omitted if not given
last_updated: 2026-12-31             # passed with --lastmod <json url->date>; omitted if not given
---
```

Findings that shape this:

- The served pages carry only `title` and `url`. `description` has to come from somewhere; `llms.txt` has one for every page, so the script reads it from there and fails a page that has none.
- No page states a version, and `sitemap.xml` has no `<lastmod>` (0 occurrences in 75 entries; I read it on 2026-12-31). So `version` and `last_updated` are not invented. The two fields are written only when the build passes them, and `--strict-front-matter` (used in CI) fails when they are missing. The sample run below was done without them, so the sample outputs do not have these two fields. To fill them: pass the git commit date of each source file as a JSON map `{ "<page url>": "YYYY-MM-DD" }`.

## 4. Build code

`docs-for-ai/export/build-markdown-export.mjs`, Node 18 or later, no dependencies. It is the complete script, as run for section 6.

```js
#!/usr/bin/env node
// Clean Markdown export for AI tools. No dependencies. Node 18+.
//
// Input : the Markdown as served today (one .md per page, JSX components and
//         HTML-escaped props still in it). Platform of the real source repo is
//         unknown, so this works on the served Markdown, not on MDX.
// Output: one clean .md per page (front matter + plain Markdown, absolute
//         links), export-report.json, llms-md.txt, sitemap-md.xml.
// Exit  : 1 when any page has an unresolved component, a relative or broken
//         link, a leftover entity, a lost code fence or no description.
//
// Usage:
//   node build-markdown-export.mjs --src docs --out dist/md-export \
//     --llms llms.txt [--base https://app.infrasity.com/docs] \
//     [--image-base https://app-infrasity.b-cdn.net/docs] \
//     [--version 1.0] [--lastmod lastmod.json] [--strict-front-matter]
import fs from 'node:fs';
import path from 'node:path';

// ---------- arguments ----------
const argv = process.argv.slice(2);
const opt = { base: 'https://app.infrasity.com/docs', imageBase: 'https://app-infrasity.b-cdn.net/docs' };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--strict-front-matter') opt.strict = true;
  else if (a.startsWith('--')) opt[a.slice(2).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = argv[++i];
}
if (!opt.src || !opt.out) {
  console.error('usage: build-markdown-export.mjs --src <dir> --out <dir> [--llms file] [--base url] [--image-base url] [--version v] [--lastmod json] [--strict-front-matter]');
  process.exit(2);
}
opt.base = opt.base.replace(/\/$/, '');
opt.imageBase = opt.imageBase.replace(/\/$/, '');

// ---------- helpers ----------
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.md') ? [path.join(d, e.name)] : []);

const mdUrl = (pageUrl) => (pageUrl === opt.base ? `${opt.base}/index.md` : `${pageUrl}.md`);

// Root-relative or absolute link -> absolute URL. Pages get .md so agents stay in Markdown.
function absolute(href) {
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  if (!href.startsWith('/')) return href; // left alone on purpose; the checker flags it
  const [p, hash] = href.split('#');
  const tail = hash ? `#${hash}` : '';
  if (/\.[a-z0-9]+$/i.test(p)) return `${opt.base}${p}${tail}`; // llms.txt, sitemap.xml
  return `${opt.base}${p === '/' ? '/index' : p}.md${tail}`;
}

const decodeEntities = (s, keepQuote) => s.replace(/&#x([0-9a-f]+);|&#(\d+);/gi, (m, h, d) => {
  const code = h ? parseInt(h, 16) : parseInt(d, 10);
  if (keepQuote && code === 0x22) return m;
  return String.fromCodePoint(code);
});

const githubSlug = (t) => t.toLowerCase().replace(/[`*_~]/g, '').replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s/g, '-');

function dedent(s) {
  const lines = s.replace(/^\n+|\s+$/g, '').split('\n');
  const ind = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length), Infinity);
  return lines.map((l) => (Number.isFinite(ind) ? l.slice(ind) : l)).join('\n');
}
const prefixLines = (s, p, blankP = p.trimEnd()) => s.split('\n').map((l) => (l.trim() ? p + l : blankP)).join('\n');

// attribute parse: name="value" only. Expression props (name={...}) are unsupported on purpose.
function parseAttrs(raw, errors, tag) {
  const attrs = {};
  const re = /([A-Za-z_][\w-]*)="([^"]*)"/g;
  let m;
  while ((m = re.exec(raw))) attrs[m[1]] = m[2];
  if (tag !== 'Tabs' && /[A-Za-z_][\w-]*=\{/.test(raw)) errors.push(`${tag}: expression prop (name={...}) cannot be resolved`);
  return attrs;
}
// props like links="[ { title: &#x22;A&#x22;, href: &#x22;/x&#x22; }, ... ]" (read as data, never eval'd)
function parseItems(raw) {
  const items = [];
  for (const m of (raw || '').matchAll(/\{([^{}]*)\}/g)) {
    const it = {};
    for (const f of m[1].matchAll(/(\w+):\s*&#x22;(.*?)&#x22;/g)) it[f[1]] = decodeEntities(f[2]);
    items.push(it);
  }
  return items;
}
const attr = (v) => decodeEntities(v ?? '');

// ---------- element scanner ----------
// Finds <Name ...>...</Name> or <Name ... />. Skips anything inside inline code.
function scan(text, handlers, ctx) {
  const codeRanges = [...text.matchAll(/`[^`\n]*`/g)].map((m) => [m.index, m.index + m[0].length]);
  const inCode = (i) => codeRanges.some(([a, b]) => i >= a && i < b);
  const re = /<([A-Z][A-Za-z0-9]*)(?=[\s/>])/g;
  let out = '', idx = 0, m;
  while ((m = re.exec(text))) {
    if (inCode(m.index)) continue;
    const name = m[1];
    // end of opening tag, respecting quotes
    let i = m.index + m[0].length, q = false;
    for (; i < text.length; i++) {
      if (text[i] === '"') q = !q;
      else if (!q && text[i] === '>') break;
    }
    const open = text.slice(m.index + m[0].length, i);
    const selfClosing = open.trimEnd().endsWith('/');
    const rawAttrs = selfClosing ? open.replace(/\/\s*$/, '') : open;
    let inner = '', end = i + 1;
    if (!selfClosing) {
      let depth = 1;
      const tre = new RegExp(`<(/?)${name}(?=[\\s/>])`, 'g');
      tre.lastIndex = end;
      let t;
      while ((t = tre.exec(text))) {
        if (inCode(t.index)) continue;
        if (t[1]) depth--; else {
          // nested opening tag of same name; check it is not self-closing
          let j = t.index + t[0].length, qq = false;
          for (; j < text.length; j++) { if (text[j] === '"') qq = !qq; else if (!qq && text[j] === '>') break; }
          if (text[j - 1] !== '/') depth++;
        }
        if (depth === 0) { inner = text.slice(end, t.index); end = text.indexOf('>', t.index) + 1; break; }
      }
      if (depth !== 0) { ctx.errors.push(`${name}: no closing tag`); end = i + 1; }
    }
    const h = handlers[name];
    let rep;
    if (h) {
      ctx.stats[name] = (ctx.stats[name] || 0) + 1;
      rep = h(parseAttrs(rawAttrs, ctx.errors, name), inner, rawAttrs);
    } else {
      ctx.errors.push(`${name}: unknown component, no conversion rule`);
      rep = `\n\n**[UNRESOLVED COMPONENT: ${name}]**\n\n`;
    }
    out += text.slice(idx, m.index) + rep;
    idx = end;
    re.lastIndex = end;
  }
  return out + text.slice(idx);
}

// ---------- conversion ----------
const CALLOUT = { info: 'Note', gotcha: 'Watch out', idea: 'Tip', warn: 'Warning' };
const DECORATIVE = new Set(['PipelineChips', 'ModelBars', 'ShareBar', 'SourceChips']);

function convertBody(body, page, site) {
  const ctx = { errors: [], warnings: [], stats: {} };
  const blocks = [];
  const lines = body.split('\n');
  const kept = [];
  for (let i = 0; i < lines.length; i++) {
    const f = lines[i].match(/^(\s*)(`{3,}|~{3,})(.*)$/);
    if (!f) { kept.push(lines[i]); continue; }
    const [, indent, fence, info] = f;
    const code = [];
    for (i++; i < lines.length && !(lines[i].trim().startsWith(fence) && lines[i].trim() === fence); i++) code.push(lines[i].startsWith(indent) ? lines[i].slice(indent.length) : lines[i]);
    blocks.push({ fence, info: info.trim(), code });
    kept.push(`${indent}\u0001CODE${blocks.length - 1}\u0001`);
  }
  let text = kept.join('\n');

  text = text.replace(/^# (.+?) \(https?:\/\/[^)]*\)[ \t]*$/m, '# $1'); // H1 carried the URL
  text = decodeEntities(text, true); // everything except &#x22;, which prop parsing still needs

  const pad = (s) => `\n\n${s.trim()}\n\n`;
  const link = (t, h) => `[${t}](${absolute(h)})`;
  const list = (items) => items.map((it) => `- ${link(it.title, it.href)}${it.description ? `: ${it.description}` : ''}`).join('\n');
  const conv = (s) => scan(s, handlers, ctx);
  const children = (inner, name) => {
    const found = [];
    scan(inner, { [name]: (a, i) => { found.push([a, i]); return ''; } }, { errors: ctx.errors, stats: {} });
    return found;
  };

  const handlers = {
    Callout: (a, inner) => {
      const label = CALLOUT[a.type] || 'Note';
      if (!CALLOUT[a.type]) ctx.warnings.push(`Callout type "${a.type}" has no label, used Note`);
      const head = `**${label}${a.title ? `: ${attr(a.title)}` : ''}**`;
      return pad(prefixLines(`${head}\n\n${conv(dedent(inner))}`, '> '));
    },
    // Not present in the current pages; rules exist so a future page cannot silently regress.
    Tabs: (a, inner) => pad(conv(inner)),
    Tab: (a, inner) => pad(`### ${attr(a.value || a.title || a.label)}\n\n${conv(dedent(inner))}`),
    Accordions: (a, inner) => pad(conv(inner)),
    Accordion: (a, inner) => pad(`### ${attr(a.title)}\n\n${conv(dedent(inner))}`),
    AlphaNotice: (a) => pad(prefixLines(`**Alpha: ${attr(a.limitations)}**`, '> ')),
    Screenshot: (a) => {
      if (!a.alt) ctx.errors.push(`Screenshot ${a.src}: no alt text`);
      const src = /^https?:/.test(a.src) ? a.src : `${opt.imageBase}/${path.basename(a.src)}`;
      return pad(`![${attr(a.alt)}](${src})${a.caption ? `\n\n*${attr(a.caption)}*` : ''}`);
    },
    Steps: (a, inner) => pad(children(inner, 'Step').map(([sa, si], n) =>
      `${n + 1}. **${attr(sa.title)}**\n\n${prefixLines(conv(dedent(si)), '   ')}`).join('\n\n')),
    RelatedPages: (a) => pad(`## Related pages\n\n${list(parseItems(a.pages))}`),
    SectionCards: (a) => {
      const kids = site.llmsEntries.filter((e) => e.url.startsWith(`${opt.base}/${a.folder}/`) && !e.url.slice(opt.base.length + a.folder.length + 2).includes('/'));
      if (!kids.length) ctx.errors.push(`SectionCards folder="${a.folder}": no child pages found in llms.txt`);
      for (const k of kids) if (!site.pages.has(k.url)) ctx.errors.push(`SectionCards: ${k.url} is not an exported page`);
      return pad(`## In this section\n\n${kids.map((k) => `- [${k.title}](${mdUrl(k.url)})${k.description ? `: ${k.description}` : ''}`).join('\n')}`);
    },
    PathCards: (a, inner) => pad(conv(inner)),
    PathCard: (a) => pad(`## ${attr(a.badge)}\n\n${attr(a.tagline)}\n\n${list(parseItems(a.links))}`),
    FeatureGrid: (a) => pad(list(parseItems(a.features))),
    BentoGrid: (a, inner) => pad(conv(inner).split('\n').filter((l) => l.trim()).join('\n')),
    BentoCard: (a, inner) => {
      conv(inner); // widgets are handled (dropped) and counted
      return `\n- ${link(`**${attr(a.title)}**`, a.href)}: ${attr(a.description)}\n`;
    },
    LandingHeading: (a, inner) => pad(`## ${dedent(inner)}`),
    NextStep: (a, inner) => pad(`**Next step: ${link(attr(a.label), a.href)}**\n\n${dedent(inner)}`),
    EndpointCard: (a) => pad(`**${attr(a.label)}**: \`${a.url}\``),
    GlossaryTerm: (a, inner) => (a.href ? link(inner.trim(), a.href) : inner.trim()),
    MCPSetupGuide: () => {
      ctx.errors.push('MCPSetupGuide: OS tabs, config file path and JSON config block exist only in the rendered component; the served Markdown carries no content for them');
      return pad('**[UNRESOLVED COMPONENT: MCPSetupGuide]**');
    },
  };
  for (const d of DECORATIVE) handlers[d] = () => '';

  text = conv(text);
  text = decodeEntities(text); // the &#x22; that were held back

  // headings: drop explicit [#id] suffixes, remember the ids
  const ids = new Map();
  text = text.replace(/^(#{1,6}) (.*?) \[#([^\]]+)\][ \t]*$/gm, (m, h, t, id) => { ids.set(id, t); return `${h} ${t}`; });

  // links: root-relative -> absolute .md; relative leftovers are left for the checker
  text = text.replace(/\]\((\/[^)\s]*)\)/g, (m, h) => `](${absolute(h)})`);

  // tables: trim cell padding (saves tokens, keeps content)
  text = text.split('\n').map((l) => (/^\s*\|.*\|\s*$/.test(l) ? tidyRow(l) : l)).join('\n');

  text = text.replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim() + '\n';

  // restore code, re-indented to wherever its placeholder ended up
  text = text.replace(/^(.*)\u0001CODE(\d+)\u0001$/gm, (m, pre, n) => {
    const b = blocks[+n];
    return [`${pre}${b.fence}${b.info}`, ...b.code, b.fence].map((l, i) => (i && !l ? pre.trimEnd() : (i ? pre : '') + l)).join('\n');
  });
  return { text, ctx, ids, blocks };
}

function tidyRow(line) {
  const cells = [];
  let cur = '', tick = false;
  const s = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\\' && s[i + 1] === '|') { cur += '\\|'; i++; continue; }
    if (c === '`') tick = !tick;
    if (c === '|' && !tick) { cells.push(cur); cur = ''; continue; }
    cur += c;
  }
  cells.push(cur);
  return `| ${cells.map((c) => c.trim()).map((c) => (/^:?-{3,}:?$/.test(c) ? c.replace(/-+/, '---') : c)).join(' | ')} |`;
}

// ---------- site data ----------
const files = walk(opt.src).sort();
const pages = new Map(); // canonical url -> {file, title, raw}
for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);
  const meta = {};
  if (fm) for (const l of fm[1].split('\n')) { const k = l.match(/^(\w+):\s*(.*)$/); if (k) meta[k[1]] = k[2].trim(); }
  if (!meta.url) { console.error(`no url in front matter: ${file}`); process.exit(2); }
  pages.set(meta.url, { file, rel: path.relative(opt.src, file), title: meta.title, body: raw.slice(fm ? fm[0].length : 0) });
}
const llmsEntries = [];
if (opt.llms) {
  for (const l of fs.readFileSync(opt.llms, 'utf8').split('\n')) {
    const m = l.match(/^\s*- \[([^\]]+)\]\((https?:\/\/[^)]+)\)(?::\s*(.*))?$/);
    if (m && m[2].startsWith(opt.base) && !m[2].endsWith('.md')) llmsEntries.push({ title: m[1], url: m[2], description: m[3] });
  }
}
const describe = new Map(llmsEntries.map((e) => [e.url, e.description]));
const lastmod = opt.lastmod ? JSON.parse(fs.readFileSync(opt.lastmod, 'utf8')) : {};
const site = { pages, llmsEntries };

// ---------- run ----------
const report = { pages: 0, bytesIn: 0, bytesOut: 0, components: {}, errors: [], warnings: [] };
const results = new Map();
for (const [url, p] of pages) {
  const { text, ctx, ids, blocks } = convertBody(p.body, p, site);
  results.set(url, { text, ids, blocks, ctx, p });
}
for (const [url, r] of results) {
  const { p, ctx } = r;
  const errs = ctx.errors.map((e) => `${p.rel}: ${e}`);
  const warns = ctx.warnings.map((e) => `${p.rel}: ${e}`);
  // front matter
  const desc = describe.get(url);
  if (!desc) errs.push(`${p.rel}: no description (not in llms.txt)`);
  const fmLines = ['---', `title: ${JSON.stringify(p.title)}`, `description: ${JSON.stringify(desc || '')}`, `canonical: ${url}`];
  if (opt.version) fmLines.push(`version: ${JSON.stringify(opt.version)}`); else if (opt.strict) errs.push(`${p.rel}: no version (pass --version)`);
  if (lastmod[url]) fmLines.push(`last_updated: ${lastmod[url]}`); else if (opt.strict) errs.push(`${p.rel}: no last_updated (pass --lastmod)`);
  fmLines.push('---', '');
  const out = fmLines.join('\n') + '\n' + r.text;
  // checks
  const stripped = out.replace(/^---[\s\S]*?\n---\n/, '').replace(/^(\s*)(`{3,}|~{3,}).*\n[\s\S]*?\n\1?\s*\2\s*$/gm, '').replace(/`[^`\n]*`/g, '');
  if (/<\/?[A-Z][A-Za-z]*[\s/>]/.test(stripped)) errs.push(`${p.rel}: JSX tag left in output`);
  if (/&#x?[0-9a-f]+;/i.test(stripped)) errs.push(`${p.rel}: HTML entity left in output`);
  if (out.includes('UNRESOLVED COMPONENT')) errs.push(`${p.rel}: visible UNRESOLVED marker in output`);
  const fences = [...out.matchAll(/^\s*(?:`{3,}|~{3,})(\S*)/gm)].length / 2;
  if (fences !== r.blocks.length) errs.push(`${p.rel}: code fences ${r.blocks.length} in, ${fences} out`);
  for (const m of stripped.matchAll(/(!?)\[([^\]]*)\]\(([^)\s]*)\)/g)) {
    const [, bang, label, href] = m;
    if (bang && !label.trim()) errs.push(`${p.rel}: image with empty alt (${href})`);
    if (!/^(https?:|mailto:|#)/.test(href)) { errs.push(`${p.rel}: relative link ${href}`); continue; }
    if (href.startsWith('#')) { if (!r.ids.has(href.slice(1))) errs.push(`${p.rel}: anchor ${href} not on this page`); continue; }
    if (!href.startsWith(`${opt.base}/`) || /\.(png|jpe?g|svg|webp|txt|xml|json)$/i.test(href.split('#')[0])) continue;
    const [target, hash] = href.split('#');
    const tUrl = target.replace(/\/index\.md$/, '').replace(/\.md$/, '');
    const t = results.get(tUrl);
    if (!t) { errs.push(`${p.rel}: broken internal link ${href}`); continue; }
    if (hash) {
      if (!t.ids.has(hash)) errs.push(`${p.rel}: anchor #${hash} not found on ${tUrl}`);
      else if (githubSlug(t.ids.get(hash)) !== hash) warns.push(`${p.rel}: anchor #${hash} is a custom id; a GitHub-style renderer would use #${githubSlug(t.ids.get(hash))}`);
    }
  }
  const dest = path.join(opt.out, p.rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, out); // written even on failure so the diff can be read
  report.pages++;
  report.bytesIn += Buffer.byteLength(p.body);
  report.bytesOut += Buffer.byteLength(r.text);
  for (const [k, v] of Object.entries(ctx.stats)) report.components[k] = (report.components[k] || 0) + v;
  report.errors.push(...errs);
  report.warnings.push(...warns);
}

// ---------- discovery files ----------
if (llmsEntries.length) {
  const src = fs.readFileSync(opt.llms, 'utf8');
  const rewritten = src.replace(/\]\((https?:\/\/[^)]+)\)/g, (m, u) => (pages.has(u) ? `](${mdUrl(u)})` : m));
  fs.writeFileSync(path.join(opt.out, 'llms-md.txt'), rewritten);
}
fs.writeFileSync(path.join(opt.out, 'sitemap-md.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  [...pages.keys()].sort().map((u) => `<url><loc>${mdUrl(u)}</loc>${lastmod[u] ? `<lastmod>${lastmod[u]}</lastmod>` : ''}</url>`).join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(opt.out, 'export-report.json'), JSON.stringify(report, null, 2));

console.log(`pages ${report.pages}, bytes in ${report.bytesIn}, out ${report.bytesOut}`);
console.log('components resolved:', JSON.stringify(report.components));
for (const w of report.warnings.slice(0, 20)) console.log('WARN ', w);
if (report.warnings.length > 20) console.log(`WARN  ... ${report.warnings.length - 20} more (see export-report.json)`);
for (const e of report.errors) console.error('ERROR', e);
if (report.errors.length) { console.error(`FAILED: ${report.errors.length} error(s)`); process.exit(1); }
console.log('OK');
```

Setup per platform is not needed: the script reads files, so it runs in any CI. The caveat is the input: it reads the Markdown the site already serves. If the repo has MDX source, the better long-term fix is the same rules as a remark plugin run before the site serves `.md`, so the served file and `llms-full.txt` are clean without a second step. I could not write that plugin against the real source, so I did not.

## 5. Run on the whole site

Command: `node docs-for-ai/export/build-markdown-export.mjs --src docs --out docs-for-ai/export-out --llms docs-for-ai/work/llms.txt`

- Pages: 75. Bytes of body in: 550,627. Bytes out: 450,038 (18.3% smaller, from table padding, blank runs, escapes and tag overhead; `available-tools.md` goes from 20,845 to 11,929 bytes).
- Components resolved: {"SectionCards": 10, "Callout": 133, "Screenshot": 95, "RelatedPages": 68, "AlphaNotice": 1, "GlossaryTerm": 1, "Steps": 20, "PathCards": 1, "PathCard": 2, "LandingHeading": 1, "BentoGrid": 1, "BentoCard": 4, "PipelineChips": 1, "ModelBars": 1, "ShareBar": 1, "SourceChips": 1, "FeatureGrid": 1, "NextStep": 1, "EndpointCard": 1, "MCPSetupGuide": 1}.
- Result: exit code 1, 2 errors, both on `mcp-integrations/connecting-claude-desktop.md` (`MCPSetupGuide`, and the visible marker that follows from it). Every other page passed all checks (no JSX, no entities, no relative links, no broken internal link or anchor, same number of code fences, every page has a description).
- Warnings: 0. The 420 custom heading ids all equal the GitHub-style slug of the heading text, so anchored links stay valid after the `[#id]` suffix is removed. The check keeps running for future pages.
- Outputs written even on failure so they can be diffed: `docs-for-ai/export-out/**` (75 pages), `export-report.json`, `llms-md.txt`, `sitemap-md.xml`.

The checker was also tried on a deliberately broken page (not part of the audit): unknown component, relative link, link to a missing page, missing anchor, empty alt. All five were reported and the run failed. A Tabs page converted to headed sections.

## 6. Sample before and after

Six pages were run. Sizes in bytes, body only (before / after): `index.md` 4,725 / 3,841; `dev-intelligence/install-keys.md` 6,381 / 5,642; `content-planning/sprints.md` 29,135 / 21,961; `mcp-integrations/available-tools.md` 20,845 / 11,929; `geo-dashboard/overview.md` 17,815 / 15,608; `mcp-integrations/connecting-claude-desktop.md` 3,885 / 2,769. The after sizes include the new front matter.

### Sample 1: landing page (PathCards, BentoGrid, FeatureGrid, NextStep)

Page: `index.md`. Four decorative widgets (PipelineChips, ModelBars, ShareBar, SourceChips) are dropped on purpose.

Before (served Markdown, lines 6-57):

~~~~markdown
# Infrasity Content Hub (https://app.infrasity.com/docs)





Content Hub is a content operations platform. You plan work in **sprints**, publish it, and then measure what happened, in Google Search, in GA4, and in the answers AI models give. Everything stays connected, from the first outline to the citation.

<PathCards>
  <PathCard
    badge="Content Hub"
    tagline="Run your content pipeline and AI visibility program in the app."
    links="[
    { title: &#x22;Sign up and onboarding&#x22;, description: &#x22;Create an account with a work email and run the nine-step setup wizard for your first clusters.&#x22;, href: &#x22;/getting-started/onboarding&#x22; },
    { title: &#x22;Quickstart&#x22;, description: &#x22;Create a sprint, add topics, and read your first dashboards in about ten minutes.&#x22;, href: &#x22;/getting-started/quick-start-guide&#x22; },
    { title: &#x22;Core concepts&#x22;, description: &#x22;Sprints, topics, clusters, citation rate, share of voice. The vocabulary the rest of the docs use.&#x22;, href: &#x22;/getting-started/core-concepts-glossary&#x22; },
    { title: &#x22;Connect your data&#x22;, description: &#x22;Link Google Search Console, GA4, and your blog so dashboards fill with real numbers.&#x22;, href: &#x22;/integrations/connect-google-search-console&#x22; },
  ]"
  />

  <PathCard
    badge="MCP"
    tagline="Use Content Hub from Claude and other MCP clients."
    links="[
    { title: &#x22;MCP overview&#x22;, description: &#x22;What the Content Hub MCP server exposes and how access is scoped to your company.&#x22;, href: &#x22;/mcp-integrations/overview&#x22; },
    { title: &#x22;Connect Claude Desktop&#x22;, description: &#x22;Authorize with OAuth and start asking questions about your sprints and citations.&#x22;, href: &#x22;/mcp-integrations/connecting-claude-desktop&#x22; },
    { title: &#x22;Available tools&#x22;, description: &#x22;Every read and write tool, including which actions need explicit confirmation.&#x22;, href: &#x22;/mcp-integrations/available-tools&#x22; },
  ]"
  />
</PathCards>

<LandingHeading>
  Everything you need to win AI search.
</LandingHeading>

<BentoGrid>
  <BentoCard icon="Rocket" title="Plan in sprints." description="Time-boxed cycles that group topics and track every one from outline to publish." href="/content-planning/sprints">
    <PipelineChips />
  </BentoCard>

  <BentoCard icon="Radar" title="See who AI cites." description="Citation rate by model, trend over time, and the cluster where you are missing." href="/geo-dashboard/overview">
    <ModelBars />
  </BentoCard>

  <BentoCard icon="Swords" title="Benchmark competitors." description="Your share of citations against rivals and the rest of the web, per cluster." href="/geo-dashboard/citation-domains">
    <ShareBar />
  </BentoCard>

  <BentoCard icon="TrendingUp" title="One view of traffic." description="Search clicks, GA4 sessions, and AI crawler visits compared against prior periods." href="/performance-reporting/referrals">
    <SourceChips />
  </BentoCard>
</BentoGrid>
~~~~

After (export, lines 6-36):

~~~~markdown

# Infrasity Content Hub

Content Hub is a content operations platform. You plan work in **sprints**, publish it, and then measure what happened, in Google Search, in GA4, and in the answers AI models give. Everything stays connected, from the first outline to the citation.

## Content Hub

Run your content pipeline and AI visibility program in the app.

- [Sign up and onboarding](https://app.infrasity.com/docs/getting-started/onboarding.md): Create an account with a work email and run the nine-step setup wizard for your first clusters.
- [Quickstart](https://app.infrasity.com/docs/getting-started/quick-start-guide.md): Create a sprint, add topics, and read your first dashboards in about ten minutes.
- [Core concepts](https://app.infrasity.com/docs/getting-started/core-concepts-glossary.md): Sprints, topics, clusters, citation rate, share of voice. The vocabulary the rest of the docs use.
- [Connect your data](https://app.infrasity.com/docs/integrations/connect-google-search-console.md): Link Google Search Console, GA4, and your blog so dashboards fill with real numbers.

## MCP

Use Content Hub from Claude and other MCP clients.

- [MCP overview](https://app.infrasity.com/docs/mcp-integrations/overview.md): What the Content Hub MCP server exposes and how access is scoped to your company.
- [Connect Claude Desktop](https://app.infrasity.com/docs/mcp-integrations/connecting-claude-desktop.md): Authorize with OAuth and start asking questions about your sprints and citations.
- [Available tools](https://app.infrasity.com/docs/mcp-integrations/available-tools.md): Every read and write tool, including which actions need explicit confirmation.

## Everything you need to win AI search.

- [**Plan in sprints.**](https://app.infrasity.com/docs/content-planning/sprints.md): Time-boxed cycles that group topics and track every one from outline to publish.
- [**See who AI cites.**](https://app.infrasity.com/docs/geo-dashboard/overview.md): Citation rate by model, trend over time, and the cluster where you are missing.
- [**Benchmark competitors.**](https://app.infrasity.com/docs/geo-dashboard/citation-domains.md): Your share of citations against rivals and the rest of the web, per cluster.
- [**One view of traffic.**](https://app.infrasity.com/docs/performance-reporting/referrals.md): Search clicks, GA4 sessions, and AI crawler visits compared against prior periods.

## Explore by job
~~~~

### Sample 2: Steps with a code block, callout, image

Page: `dev-intelligence/install-keys.md`. The fenced `ts` block keeps its language tag.

Before (served Markdown, lines 10-60):

~~~~markdown


The **Install & Keys** tab connects your docs site to Dev Intelligence. You generate an API key, install a small tracker that reports visits from AI agents, and the traffic appears on this tab and in [Agent Analytics](/dev-intelligence/agent-analytics) within about a minute.

<Screenshot src="/images/dev-intel-install-keys.png" alt="Install and Keys tab with an API keys list showing two masked keys that start with infra_live_, copy and revoke buttons, a Generate key button, a Code and No-code (Cloudflare) toggle, and the first install steps" caption="Install & Keys: your API keys (masked), then the install steps for the method you choose." />

## API keys [#api-keys]

With no key yet, the tab says "No API key yet. Give your docs site a name then generate a key to start tracking agent traffic." Enter a **Site name** (placeholder `e.g. Acme Docs`) and click **Generate API key**. This creates the key and a tracking site with that name.

Once you have a key, the **API keys** list shows each key with its name (the first is **Default**, later ones **Key 2**, **Key 3**), the date it was last used, and the key itself.

* Keys start with `infra_live_` and are shown masked, for example `infra_live_••••••••••••••••••••abcd`. This page never shows a full key except when you've just generated it.
* A new key is shown in full once, with the warning "Copy this now - you won't see the full key again." Copy it before you leave the tab.
* The copy button copies the key. The trash button revokes it, after the confirmation "Revoke this key? Sites using it will stop tracking."
* **Generate key** adds another key. An organization can hold several.

<Callout type="gotcha" title="Treat the key like a password">
  Anyone with the key can send tracking events to your site. Keep it in an environment variable or a Cloudflare secret, never in client-side code or a repository. Revoking a key stops every site that uses it.
</Callout>

## Install method [#install-method]

Use the **Install method** toggle to choose **Code** or &#x2A;*No-code (Cloudflare)**.

### Code [#code]

For Next.js, Express, or any Node framework you control.

<Steps>
  <Step title="Install the package">
    Run `npm install @infrasity/agent-tracker`.
  </Step>

  <Step title="Add middleware.ts">
    Create `middleware.ts` at your project root with the snippet shown on the tab (Next.js). It exports `withAgentTracking` configured with your key:

    ```ts
    import { withAgentTracking } from '@infrasity/agent-tracker/next';

    export default withAgentTracking({
      apiKey: process.env.INFRASITY_API_KEY!,
    });

    export const config = {
      matcher: ['/((?!api|_next|admin|favicon.ico).*)'],
    };
    ```
  </Step>

  <Step title="Add the key to .env.local">
~~~~

After (export, lines 10-52):

~~~~markdown

![Install and Keys tab with an API keys list showing two masked keys that start with infra_live_, copy and revoke buttons, a Generate key button, a Code and No-code (Cloudflare) toggle, and the first install steps](https://app-infrasity.b-cdn.net/docs/dev-intel-install-keys.png)

*Install & Keys: your API keys (masked), then the install steps for the method you choose.*

## API keys

With no key yet, the tab says "No API key yet. Give your docs site a name then generate a key to start tracking agent traffic." Enter a **Site name** (placeholder `e.g. Acme Docs`) and click **Generate API key**. This creates the key and a tracking site with that name.

Once you have a key, the **API keys** list shows each key with its name (the first is **Default**, later ones **Key 2**, **Key 3**), the date it was last used, and the key itself.

* Keys start with `infra_live_` and are shown masked, for example `infra_live_••••••••••••••••••••abcd`. This page never shows a full key except when you've just generated it.
* A new key is shown in full once, with the warning "Copy this now - you won't see the full key again." Copy it before you leave the tab.
* The copy button copies the key. The trash button revokes it, after the confirmation "Revoke this key? Sites using it will stop tracking."
* **Generate key** adds another key. An organization can hold several.

> **Watch out: Treat the key like a password**
>
> Anyone with the key can send tracking events to your site. Keep it in an environment variable or a Cloudflare secret, never in client-side code or a repository. Revoking a key stops every site that uses it.

## Install method

Use the **Install method** toggle to choose **Code** or **No-code (Cloudflare)**.

### Code

For Next.js, Express, or any Node framework you control.

1. **Install the package**

   Run `npm install @infrasity/agent-tracker`.

2. **Add middleware.ts**

   Create `middleware.ts` at your project root with the snippet shown on the tab (Next.js). It exports `withAgentTracking` configured with your key:

   ```ts
   import { withAgentTracking } from '@infrasity/agent-tracker/next';

   export default withAgentTracking({
     apiKey: process.env.INFRASITY_API_KEY!,
   });
~~~~

### Sample 3: unresolved component (the run fails here)

Page: `mcp-integrations/connecting-claude-desktop.md`. The tail of the page, source lines 33-37 before, export lines 22-46 after.

Before:

~~~~markdown
| **Your connections**       | A table of connected apps: **App**, **Connected** date, **Active tokens**, **24h calls**, **Last used**, and a **Revoke** button per row                                                                                                              |

## Setup [#setup]

<MCPSetupGuide />
~~~~

After:

~~~~markdown

![Settings Integrations tab with the AI Connections (MCP) card showing Claude AI Agents (MCP), an Online status pill with latency, a Re-check button, a collapsed Connect Claude Desktop section, and Your connections with 0 connected](https://app-infrasity.b-cdn.net/docs/settings-integrations.png)

*The AI Connections (MCP) card under Settings → Integrations.*

| Element | What it shows |
| --- | --- |
| Status pill | **Online** with the response time in milliseconds when the health check passes, **Offline** if the server is unreachable or returns an error, **Disabled** if the server returns 404 because MCP is turned off, **Checking…** while a check runs |
| **Re-check** | Runs the health check again. When the status is Offline or Disabled, the card also shows **Retry** and **Open health URL** |
| **Connect Claude Desktop** | Collapsible guide (about 2 minutes) with macOS, Windows, and Linux tabs, the config file path, and the config block to paste |
| **Your connections** | A table of connected apps: **App**, **Connected** date, **Active tokens**, **24h calls**, **Last used**, and a **Revoke** button per row |

## Setup

**[UNRESOLVED COMPONENT: MCPSetupGuide]**

## Using a different client

Any MCP client that supports remote HTTP servers with OAuth can connect the same way: point it at the endpoint above and complete the sign-in/consent flow when prompted. The exact config screen varies by client, but the steps map directly to what's shown above: add the server, let it open your browser to sign in, and approve access.

## Related pages

- [Available Tools](https://app.infrasity.com/docs/mcp-integrations/available-tools.md): The full catalog of what the assistant can read and do.
- [Security & Access](https://app.infrasity.com/docs/mcp-integrations/security-and-access.md): How authentication, scoping, and confirmation work.
- [FAQ & Troubleshooting](https://app.infrasity.com/docs/mcp-integrations/faq-and-troubleshooting.md): Common setup issues and how to resolve them.
~~~~

The marker is visible in the output and `node build-markdown-export.mjs` exits with code 1. On the live page the component renders macOS, Windows and Linux tabs, the config file path and a JSON config block (checked in the rendered HTML on 2026-12-31). None of that is in the served `.md`. It cannot be resolved from the Markdown alone, so it is a known loss (see section 7).

Table padding, `mcp-integrations/available-tools.md` rows 3 and 4 of the first table:

Before:

~~~~markdown
22:| `list_companies` | List companies you can access. Regular users see only their own company; Infrasity admins see every company. Optional name/domain search |
23:| `get_company`    | Get one company by id, exact name, or domain. Regular users can only look up their own company                                           |
~~~~

After:

~~~~markdown
19:| `list_companies` | List companies you can access. Regular users see only their own company; Infrasity admins see every company. Optional name/domain search |
20:| `get_company` | Get one company by id, exact name, or domain. Regular users can only look up their own company |
~~~~

`content-planning/calendar.md` (callouts, images, entity-escaped bold) was also converted; see `docs-for-ai/export-out/content-planning/calendar.md`. In it `&#x2A;*‹*&#x2A;` became `**‹**`.

## 7. Discovery layer and CI

What exists today (opened 2026-12-31):

- Every one of the 75 pages answers `.md` with HTTP 200 and `content-type: text/markdown; charset=utf-8`. `Accept: text/markdown` on the HTML URL also returns Markdown (tested on one page).
- HTML pages carry `<link rel="alternate" type="text/markdown" href="...md">`: yes on 70 pages, **missing on the 5 pages in `/mcp-integrations/`** (`overview`, `connecting-claude-desktop`, `available-tools`, `faq-and-troubleshooting`, `security-and-access`; checked in the HTML each returned). Fix: whatever template emits the link skips that section; make it unconditional.
- HTTP `Link` headers advertise `llms.txt`, `llms-full.txt`, `sitemap.xml`, the MCP server card, the agent card and the agent-skills index.
- `llms.txt` mentions `.md` only in two prose lines (append `.md`, and the changelog). Its 75 page links point at the HTML pages. `llms-md.txt` (generated) is the same file with every page link rewritten to its `.md` twin.
- `sitemap.xml` lists 75 HTML URLs, no `.md` URLs, no `lastmod`. `sitemap-md.xml` (generated) lists the 75 `.md` URLs. Add it to a sitemap index, or publish it next to `sitemap.xml` and point `robots.txt` at it. I did not check `robots.txt`.

Steps to ship:

1. Run the script on release and publish `dist/md-export/` so `https://app.infrasity.com/docs/<page>.md` serves the clean file (same URL as today, so nothing else changes), and `llms-full.txt` is built by concatenating the clean files instead of the raw ones.
2. Replace `llms.txt` page links with the `.md` links from `llms-md.txt`.
3. Publish `sitemap-md.xml` and reference it from the sitemap index.
4. Make the `rel="alternate"` link unconditional.
5. Fix the screenshot hosting (item 4 in section 1) and the three markup defects, in the source.

CI: `docs-for-ai/export/markdown-export.yml`, not executed here (no repo or CI access). It builds the site, downloads each page's served `.md` using the sitemap, runs the script with `--strict-front-matter`, and then checks that each HTML page advertises its Markdown twin. The script already fails for: unresolved or unknown components, JSX or entities left, relative links, internal links to a page or anchor that does not exist, empty image alt, code fence count changed, missing description. Not covered: external link liveness (there is 1 external link, `modelcontextprotocol.io`; add lychee or similar) and image URL liveness (add a HEAD request per image URL, which would have caught item 4 in section 1).

```yaml
# Not executed in this audit (no repo, no CI access). Adapt paths to the docs repo.
name: markdown-export
on:
  pull_request:
  push:
    branches: [main]
jobs:
  export:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci && npm run build
      - name: Serve the built site
        run: |
          npm run start -- -p 3000 &
          npx --yes wait-on http://localhost:3000/docs/llms.txt
      - name: Download the served Markdown of every page in the sitemap
        run: |
          mkdir -p tmp/served
          curl -s http://localhost:3000/docs/sitemap.xml | grep -o '<loc>[^<]*</loc>' | sed 's/<[^>]*>//g' |
          while read -r url; do
            rel="${url#https://app.infrasity.com/docs}"; [ -z "$rel" ] && rel=/index
            mkdir -p "tmp/served$(dirname "$rel")"
            curl -sf "http://localhost:3000/docs${rel}.md" -o "tmp/served${rel}.md"
          done
          curl -s http://localhost:3000/docs/llms.txt -o tmp/llms.txt
      - name: Convert and check (fails on unresolved components, broken or relative links, entities, lost code fences, missing description)
        run: node scripts/build-markdown-export.mjs --src tmp/served --out dist/md-export --llms tmp/llms.txt --version "${{ github.sha }}" --lastmod tmp/lastmod.json --strict-front-matter
      - name: Every HTML page advertises its Markdown twin
        run: |
          fail=0
          for url in $(grep -o '<loc>[^<]*</loc>' dist/md-export/sitemap-md.xml | sed 's/<[^>]*>//g;s/\.md$//;s#/index$##'); do
            local="http://localhost:3000/docs${url#https://app.infrasity.com/docs}"
            curl -s "$local" | grep -q 'rel="alternate" type="text/markdown"' || { echo "no alternate link: $url"; fail=1; }
          done
          exit $fail
      - uses: actions/upload-artifact@v4
        with: { name: md-export, path: dist/md-export }
```

## 8. Known losses

- `MCPSetupGuide` on `mcp-integrations/connecting-claude-desktop.md`: the macOS, Windows and Linux tabs, the config file path and the JSON config block are in the rendered HTML but not in the served `.md`. The export marks it `[UNRESOLVED COMPONENT: MCPSetupGuide]` and fails. It is the only page where tabs exist. Fix in the source: render the tab content as headed sections (macOS, Windows, Linux) with the JSON in a fenced block. I did not copy the content from the HTML, because that would make the export differ from the docs source.
- Four decorative widgets on the landing page are dropped. I could not tell if they hold real numbers or illustration. If they hold numbers, those numbers are lost.
- `GlossaryTerm` `definition` text is dropped (one use, `content-planning/sprints.md`).
- Icons in `BentoCard` and `FeatureGrid` are dropped.
- `SectionCards` is rebuilt from `llms.txt`, not from the component. I compared the `getting-started` list with the rendered HTML (same four pages); I did not compare the other nine.
- Images stay external links; their pixels are not part of the export, and 78 of 95 are dead on the CDN today (section 1).
- `version` and `last_updated` are absent from the sample output (section 3).
- Screenshots are mapped to the CDN by file name (`/images/x.png` to `<image-base>/x.png`). That rule is read off the rendered HTML of several pages; it matches for all the pages I looked at, not proven for all 95.
- The checks run on the Markdown as served. If the served file differs from the MDX source (for example in how `&#x2A;` is produced), a fix here will not fix the source.

## 9. Done-when check

- Conversion rules cover tabs, callouts, includes, images and links: yes (tabs and accordions have rules with no current use; includes are already resolved in the served output).
- Build code complete for the named platform: platform unknown, generic script given and run.
- At least three sample pages before and after: three shown in full, six run, sizes above.
- Known losses listed: yes.
