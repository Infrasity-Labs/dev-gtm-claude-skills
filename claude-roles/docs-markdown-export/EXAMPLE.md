# Example run: Markdown Export

A recorded run of `/docs-markdown-export` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Make our docs available as clean Markdown for AI tools. MDX sources are in mdx/ and snippets/, plain pages in docs/. The site base is https://docs.lattice-demo.example.

## The result

# Markdown export plan and build (Lattice, sample data)

Lattice and all its data are made up. Base URL: https://docs.lattice-demo.example (not a real site). Platform per `docs-site.md`: Docusaurus-style Markdown with MDX pages. The script below is a dependency-free Node script, not a Docusaurus plugin; it was run only against the sample files, never inside a real Docusaurus build.

## 1. Page construct findings

Source count (from files): 3 MDX pages in `mdx/` (quickstart, lock-risk, rollback), 1 snippet in `snippets/`, 31 plain pages in `docs/`. Fewer than 5 complex pages exist, so all 3 MDX pages were inspected.

| Page | Constructs that break plain Markdown |
| --- | --- |
| `mdx/quickstart.mdx` | 3 `import` lines; `<Callout type="warning">`; `<Tabs>`/`<TabItem>` (2 tabs, macOS and Linux); snippet include `<InstallSnippet />` (from `snippets/install.mdx`); image `./img/shadow.png`; relative link `./reference/config` and absolute-path link `/docs/concepts/shadow-copy` |
| `mdx/lock-risk.mdx` | `import { RiskTable }`; `<RiskTable engine="postgres" />` (a data component whose output is not in the source); image `./img/lock-risk.png`; path link |
| `mdx/rollback.mdx` | `<Callout type="info">`; `<details>`/`<summary>` accordion; SQL code block; relative link `./run` |

Other findings:
- `docs/internal-notes.md` ("Team structure notes", says "Do not share outside the company") is internal. It is excluded by a deny list in the script (`PRIVATE`) and is not exported. Its title is also in `docs/_sidebar.md`; remove it from public navigation and `llms.txt`.
- `docs/` twins of the MDX pages carry `last_updated`; the MDX files carry only `title`, so dates come from the twin page.
- The twins disagree with the MDX pages on content (the `docs/quickstart.md` twin says version 0.9.2 and `lattice.toml`; the MDX says config is `lattice.yaml` since 1.0.0-rc1). The export uses the MDX source. Which one is live is not known from the files.
- `./img/*.png` files are not in the project, so image targets could not be checked.

## 2. Conversion rules

| Construct | Rule |
| --- | --- |
| `import` lines | Removed. Snippet imports (`.mdx`) are remembered for inlining. |
| Snippet include `<Name />` | Inlined: the snippet body replaces the tag. |
| `<Tabs>`/`<TabItem label="X">` | Each tab becomes a `### X` section, in order, with its code blocks untouched. |
| `<Callout type="t">` | Blockquote with a bold label: `> **Warning:** text`. |
| `<details><summary>Q</summary>…` | `#### Q` heading followed by the body. |
| Any other capitalised JSX component | Replaced by a visible marker `**[UNRESOLVED COMPONENT: Name attrs]**`, recorded as a failure. The run exits 1. |
| Images | Keep alt text, absolute URL. Empty alt is a failure. Images whose meaning is visual only still need a written description (see known losses). |
| Links | Resolved against the page URL to absolute `https://docs.lattice-demo.example/...`; `#anchors` and external links kept. Internal links to URLs not found in `docs/*.md` front matter are failures. |
| Code blocks | Never touched; language tags stay. |
| Private pages | Skipped via deny list. |

## 3. Front matter spec

```yaml
---
title: <from source>
description: <first prose paragraph, links and emphasis stripped, max 160 chars>
canonical_url: https://docs.lattice-demo.example/docs/<slug>
markdown_url: https://docs.lattice-demo.example/docs/<slug>.md
version: <--version flag, default 1.0.0-rc1 from release/commits.md>
last_updated: <last_updated of the docs/<slug>.md twin; "unknown" with a warning if none>
---
```

## 4. Build code

File: `docs-for-ai/build/export-markdown.mjs`. Usage: `node docs-for-ai/build/export-markdown.mjs <projectRoot> <outDir> [--base URL] [--version V]`. Writes `<outDir>/docs/<slug>.md`, `llms-section.txt`, `sitemap-md.xml`. Exit code 1 if any unresolved component, broken link or empty alt text.

```js
#!/usr/bin/env node
// Usage: node export-markdown.mjs <projectRoot> <outDir> [--base URL] [--version V]
// Exports mdx/*.mdx to <outDir>/docs/<slug>.md. No dependencies.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const [root, outDir] = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
const BASE = flag('--base', 'https://docs.lattice-demo.example').replace(/\/$/, '');
const VERSION = flag('--version', '1.0.0-rc1');
const PRIVATE = new Set(['internal-notes']);           // never exported
const problems = [];                                    // {page, kind, detail}
const problem = (page, kind, detail) => problems.push({ page, kind, detail });

// Known pages (for link checking): every docs/*.md and docs/**/index.md URL.
const known = new Map();
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.md') && !e.name.startsWith('_')) {
      const fm = parseFront(fs.readFileSync(p, 'utf8')).meta;
      if (fm.url) known.set(fm.url, fm);
    }
  }
})(path.join(root, "docs"));

function parseFront(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  const meta = {};
  if (m) for (const l of m[1].split('\n')) { const k = l.match(/^(\w+):\s*(.*)$/); if (k) meta[k[1]] = k[2].replace(/^["']|["']$/g, ''); }
  return { meta, body: m ? src.slice(m[0].length) : src };
}

function abs(href, pageUrl, page) {
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  const [p, hash = ''] = href.split('#');
  const u = new URL(p, BASE + pageUrl);                 // resolves ./ ../ and /
  return u.href.replace(/\/$/, '') + (hash ? '#' + hash : '');
}

function convert(body, page, pageUrl, srcDir) {
  let t = body;
  // 1. imports (remember snippet imports by component name)
  const snippets = {};
  t = t.replace(/^import\s+(\w+)\s+from\s+'([^']+)';?\n/gm, (_, name, from) => {
    if (from.endsWith('.mdx')) snippets[name] = path.resolve(srcDir, from);
    return '';
  });
  t = t.replace(/^import\s+\{[^}]*\}\s+from\s+'[^']+';?\n/gm, (m) => {
    problem(page, 'import-dropped', m.trim()); return '';   // only data components matter; flagged when used
  });
  // 2. snippet includes: inline
  t = t.replace(/<(\w+)\s*\/>/g, (m, name) => {
    if (snippets[name]) return parseFront(fs.readFileSync(snippets[name], 'utf8')).body.trim();
    return m;
  });
  // 3. tabs -> headed sections
  t = t.replace(/<Tabs>([\s\S]*?)<\/Tabs>/g, (_, inner) =>
    [...inner.matchAll(/<TabItem[^>]*label="([^"]+)"[^>]*>([\s\S]*?)<\/TabItem>/g)]
      .map(([, label, c]) => `### ${label}\n\n${c.trim()}`).join('\n\n'));
  // 4. callouts -> labelled blockquotes
  t = t.replace(/<Callout type="(\w+)">([\s\S]*?)<\/Callout>/g, (_, type, c) =>
    `> **${type[0].toUpperCase() + type.slice(1)}:** ${c.trim()}`);
  // 5. details -> heading + body
  t = t.replace(/<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g, (_, s, c) =>
    `#### ${s.trim()}\n\n${c.trim()}`);
  // 6. anything JSX left is an unresolved component: visible marker
  t = t.replace(/<([A-Z]\w*)([^>]*?)\/?>(?:[\s\S]*?<\/\1>)?/g, (m, name, attrs) => {
    problem(page, 'unresolved-component', `${name}${attrs}`);
    return `**[UNRESOLVED COMPONENT: ${name}${attrs.trimEnd()}]**`;
  });
  // 7. links and images -> absolute; check internal targets
  t = t.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (m, bang, text, href) => {
    const a = abs(href, pageUrl, page);
    if (bang) {
      if (!text.trim()) problem(page, 'image-no-alt', href);
      return `![${text}](${a})`;
    }
    if (a.startsWith(BASE)) {
      const url = a.slice(BASE.length).split('#')[0];
      if (!known.has(url)) problem(page, 'broken-link', `${href} -> ${url}`);
    }
    return `[${text}](${a})`;
  });
  return t.replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

fs.mkdirSync(path.join(outDir, 'docs'), { recursive: true });
const mdxDir = path.join(root, 'mdx');
const index = [];
for (const f of fs.readdirSync(mdxDir).filter((f) => f.endsWith('.mdx'))) {
  const slug = f.replace(/\.mdx$/, '');
  if (PRIVATE.has(slug)) continue;
  const { meta, body } = parseFront(fs.readFileSync(path.join(mdxDir, f), 'utf8'));
  const pageUrl = `/docs/${slug}`;
  const twin = known.get(pageUrl) || {};
  if (!twin.last_updated) problem(slug, 'no-last-updated', 'no docs/ twin with last_updated');
  const md = convert(body, slug, pageUrl, mdxDir);
  const prose = md.replace(/```[\s\S]*?```/g, '').split('\n')
    .find((l) => l.trim() && !/^(#|>|\*\*\[|!\[)/.test(l.trim())) || '';
  const desc = prose.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '').trim().slice(0, 160);
  const front = ['---', `title: ${meta.title}`, `description: "${desc.replace(/"/g, '\\"')}"`,
    `canonical_url: ${BASE}${pageUrl}`, `markdown_url: ${BASE}${pageUrl}.md`,
    `version: ${VERSION}`, `last_updated: ${twin.last_updated || 'unknown'}`, '---', ''].join('\n');
  fs.writeFileSync(path.join(outDir, 'docs', `${slug}.md`), front + '\n' + md);
  index.push({ title: meta.title, url: `${BASE}${pageUrl}.md`, desc });
}
fs.writeFileSync(path.join(outDir, 'llms-section.txt'),
  index.map((p) => `- [${p.title}](${p.url}): ${p.desc}`).join('\n') + '\n');
fs.writeFileSync(path.join(outDir, 'sitemap-md.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  index.map((p) => `  <url><loc>${p.url}</loc></url>`).join('\n') + '\n</urlset>\n');

const fatal = problems.filter((p) => ['unresolved-component', 'broken-link', 'image-no-alt'].includes(p.kind));
for (const p of problems) console.log(`${fatal.includes(p) ? 'FAIL' : 'warn'} ${p.page}: ${p.kind}: ${p.detail}`);
console.log(`exported ${index.length} page(s), ${fatal.length} failure(s)`);
process.exit(fatal.length ? 1 : 0);
```

## 5. Sample before and after

Run from a scratch folder inside the project: `node ../docs-for-ai/build/export-markdown.mjs .. out`. Console output:

```text
warn lock-risk: import-dropped: import { RiskTable } from '../components/RiskTable';
FAIL lock-risk: unresolved-component: RiskTable engine="postgres"
exported 3 page(s), 1 failure(s)
```
Exit code: 1.

### quickstart

Before (`mdx/quickstart.mdx`):

````markdown
---
title: Quickstart
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import InstallSnippet from '../snippets/install.mdx';

# Quickstart

<Callout type="warning">Since 1.0.0-rc1, Lattice writes lattice.yaml, not lattice.toml.</Callout>

<Tabs>
  <TabItem value="mac" label="macOS (Apple silicon)">

```bash
curl -L https://lattice-demo.example/dl/darwin-arm64 -o lattice
```

  </TabItem>
  <TabItem value="linux" label="Linux">

```bash
curl -L https://lattice-demo.example/dl/linux-amd64 -o lattice
```

  </TabItem>
</Tabs>

<InstallSnippet />

![Shadow copy diagram](./img/shadow.png)

See the [configuration page](./reference/config) and the [shadow copy concept](/docs/concepts/shadow-copy).
````

After (`docs/{s}.md` in the export):

````markdown
---
title: Quickstart
description: "Check the install with lattice version."
canonical_url: https://docs.lattice-demo.example/docs/quickstart
markdown_url: https://docs.lattice-demo.example/docs/quickstart.md
version: 1.0.0-rc1
last_updated: 2026-08-14
---

# Quickstart

> **Warning:** Since 1.0.0-rc1, Lattice writes lattice.yaml, not lattice.toml.

### macOS (Apple silicon)

```bash
curl -L https://lattice-demo.example/dl/darwin-arm64 -o lattice
```

### Linux

```bash
curl -L https://lattice-demo.example/dl/linux-amd64 -o lattice
```

Check the install with `lattice version`.

![Shadow copy diagram](https://docs.lattice-demo.example/docs/img/shadow.png)

See the [configuration page](https://docs.lattice-demo.example/docs/reference/config) and the [shadow copy concept](https://docs.lattice-demo.example/docs/concepts/shadow-copy).
````

### rollback

Before (`mdx/rollback.mdx`):

````markdown
---
title: Rollback
---
# Rollback

<Callout type="info">Since 1.0.0-rc1, rollback drops partially created indexes.</Callout>

<details>
<summary>Why did my index stay behind?</summary>

On 0.9.x a failed `CREATE INDEX` could leave a partial index.

</details>

```sql
DROP INDEX IF EXISTS idx_users_email;
```

Back to [Run](./run).
````

After (`docs/{s}.md` in the export):

````markdown
---
title: Rollback
description: "On 0.9.x a failed CREATE INDEX could leave a partial index."
canonical_url: https://docs.lattice-demo.example/docs/rollback
markdown_url: https://docs.lattice-demo.example/docs/rollback.md
version: 1.0.0-rc1
last_updated: 2026-05-11
---

# Rollback

> **Info:** Since 1.0.0-rc1, rollback drops partially created indexes.

#### Why did my index stay behind?

On 0.9.x a failed `CREATE INDEX` could leave a partial index.

```sql
DROP INDEX IF EXISTS idx_users_email;
```

Back to [Run](https://docs.lattice-demo.example/docs/run).
````

### lock-risk

Before (`mdx/lock-risk.mdx`):

````markdown
---
title: Lock risk
---
import { RiskTable } from '../components/RiskTable';

# Lock risk

<RiskTable engine="postgres" />

Lock risk is reported by `lattice shadow run`. See [Shadow copy](/docs/concepts/shadow-copy).

![Lock risk screenshot](./img/lock-risk.png)
````

After (`docs/{s}.md` in the export):

````markdown
---
title: Lock risk
description: "Lock risk is reported by lattice shadow run. See Shadow copy."
canonical_url: https://docs.lattice-demo.example/docs/lock-risk
markdown_url: https://docs.lattice-demo.example/docs/lock-risk.md
version: 1.0.0-rc1
last_updated: 2026-10-05
---

# Lock risk

**[UNRESOLVED COMPONENT: RiskTable engine="postgres"]**

Lock risk is reported by `lattice shadow run`. See [Shadow copy](https://docs.lattice-demo.example/docs/concepts/shadow-copy).

![Lock risk screenshot](https://docs.lattice-demo.example/docs/img/lock-risk.png)
````

Diff summary: front matter added; imports removed; Callouts and the accordion became blockquote/heading; tabs became `###` sections; the snippet was inlined; all 4 links and 2 images are absolute. The `lock-risk` page shows the marker and is the failing page: the CI check below blocks publishing it until the table is resolved.

## 6. Discovery layer

Generated by the script for the 2 pages that pass (and the failing one, for review). Real wiring was not applied to a live site.

- **HTML to Markdown link** (Docusaurus `docusaurus.config.js`, not tested here; each page needs its own URL, so a small swizzled `<Head>` or plugin is needed):
  ```html
  <link rel="alternate" type="text/markdown" href="https://docs.lattice-demo.example/docs/<slug>.md">
  ```
- **Sitemap**: `sitemap-md.xml`, generated:
  ```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://docs.lattice-demo.example/docs/lock-risk.md</loc></url>
  <url><loc>https://docs.lattice-demo.example/docs/quickstart.md</loc></url>
  <url><loc>https://docs.lattice-demo.example/docs/rollback.md</loc></url>
</urlset>
  ```
  Reference it from `robots.txt` or merge entries into the main sitemap.
- **llms.txt**: generated list, to paste under a "Docs (Markdown)" heading:
  ```text
- [Lock risk](https://docs.lattice-demo.example/docs/lock-risk.md): Lock risk is reported by lattice shadow run. See Shadow copy.
- [Quickstart](https://docs.lattice-demo.example/docs/quickstart.md): Check the install with lattice version.
- [Rollback](https://docs.lattice-demo.example/docs/rollback.md): On 0.9.x a failed CREATE INDEX could leave a partial index.
  ```
  The Quickstart description is weak ("Check the install with lattice version.") because it is taken from the first prose line after the callout and tabs; set `description:` in the MDX front matter to override it (the script does not read that field yet).

## 7. CI check

`.github/workflows/markdown-export.yml` (written here as text; not run in CI):

```yaml
name: markdown-export
on: [pull_request]
jobs:
  export:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: node docs-for-ai/build/export-markdown.mjs . build/md --base https://docs.lattice-demo.example
      - name: Fail on leftover markers or relative links
        run: |
          ! grep -rn "UNRESOLVED COMPONENT" build/md
          ! grep -rnE "\]\((\./|\.\./)" build/md
```

The script itself fails on unresolved components, broken internal links and empty alt text. On this sample it fails (exit 1) because of `lock-risk`. External links are not checked.

## 8. Known losses

- **`<RiskTable engine="postgres" />` (lock-risk)**: the table data lives in a component not in this project (`../components/RiskTable` is absent). It cannot be resolved; the export carries a visible marker and the run fails. Fix: render the table to static rows at build time, or write it as a Markdown table in the source.
- **Images** (`shadow.png`, `lock-risk.png`): alt text is kept, but there is no text description of the diagram or screenshot, and the files are not in the project, so URLs were not checked. The relative path `./img/...` was resolved to `/docs/img/...`, which is a guess about where assets are hosted.
- **Tab grouping**: tabs become sequential sections; the "pick one" meaning is not stated except by the headings.
- **Callout, accordion**: the collapsed state and callout icons are lost.
- **Source mismatch**: only 3 of 34 pages are MDX; the 31 plain pages were not converted or run through the script (they are already Markdown, but their links are mostly `/docs/...` paths and were not rewritten or checked).
- **`description`** for Quickstart is weak (see section 6); `version` is one global value, not per page.
- **Not verified**: Docusaurus integration, the `<link rel="alternate">` injection, the CI workflow, live serving of `.md` URLs.
