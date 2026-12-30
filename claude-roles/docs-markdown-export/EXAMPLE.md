# Example run: Markdown Export

A recorded run of `/docs-markdown-export` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Serve our docs as Markdown so AI tools and agents can read them. Give me the cleanup rules and a build script, and show it works on real pages.

## The result

# Markdown export for Lattice docs (FICTIONAL sample pages, real script run)

Date: 2026-12-29. Platform unknown, so the script below is a generic MDX to Markdown converter that needs no dependencies (Node 18 or later). It was actually run on the four sample pages; results are in section 5. Format guidance (a Markdown version of each page at `page.md`, `rel="alternate" type="text/markdown"` links and a llms.txt) is from https://llmstxt.org/.

## 1. What breaks plain Markdown in the sampled pages
| Construct | Where found | Problem for a reader or agent |
|-----------|-------------|-------------------------------|
| `import` lines | quickstart.mdx, lock-risk.mdx | meaningless text in the output |
| `<Tabs>` and `<TabItem>` | quickstart.mdx (macOS Apple silicon, Linux) | the OS label is lost if tags are stripped |
| `<Callout type="...">` | quickstart.mdx, rollback.mdx | the warning level is lost |
| snippet include `<InstallSnippet />` | quickstart.mdx | the content lives in another file |
| data component `<RiskTable engine="postgres" />` | lock-risk.mdx | content is generated at build time and is not in the source |
| `<details><summary>` | rollback.mdx | HTML in Markdown |
| images | quickstart.mdx, lock-risk.mdx | meaning may be only visual |
| relative links | all MDX pages | break when the file is read outside the site |
| plain Markdown with no front matter | quickstart-current.md | no title, no canonical URL |

Only 4 pages exist in the sample files, not 5.

## 2. Conversion rules
- Imports: remember default imports for includes, then delete every import line.
- Tabs: each tab becomes an H3 with the tab label, with its content below. Callouts: a blockquote starting `> **Warning:**`, `> **Info:**` and so on, using the callout type.
- Includes: replace the self-closing component with the body of the imported .md or .mdx file (front matter removed).
- Components with data: cannot be resolved by this script. Output a visible marker `[Unresolved component: Name. See <canonical URL>]` and fail the CI check.
- Images: keep the alt text, make the URL absolute; an image with empty alt text fails the CI check. For images whose meaning is only visual, write a text description in the source alt text.
- Links: every relative or root-relative link becomes an absolute URL. Anchor links and external links stay.
- Code fences: never changed, language tags stay. All transforms skip fenced blocks.
- `<details>`: a bold summary line followed by the body.

## 3. Front matter for each exported page
```yaml
title: <from source title, or the file name if none>
description: <copied from the source when it has one>
canonical: <site base + /docs/ + page slug>
version: <product version passed on the command line>
last_updated: <YYYY-MM-DD>
```
The test used the file modification time for last_updated. That is a weak proxy; in a real build use the git commit date of the source file (not run here). The `description` is copied when the source has one; the sample pages have none, so none appears in the sample outputs.

## 4. Build script (export-md.mjs, run as-is in this sample run)
```js
// export-md.mjs: MDX/Markdown docs to plain Markdown for AI tools.
// Usage: node export-md.mjs <srcDir> <outDir> <siteBase> <version> [urlPrefix]
import fs from "node:fs";
import path from "node:path";

const [, , srcDir, outDir, siteBase, version, urlPrefix = "/docs"] = process.argv;
const problems = [];
const problem = (file, msg) => problems.push(`${file}: ${msg}`);

function splitFrontMatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  return m ? { fm: m[1], body: text.slice(m[0].length) } : { fm: "", body: text };
}

// Apply a transform only outside fenced code blocks.
function outsideFences(body, fn) {
  return body
    .split(/(^```[\s\S]*?^```[^\n]*$)/m)
    .map((part, i) => (i % 2 === 1 ? part : fn(part)))
    .join("");
}

function resolveInclude(name, imports, dir, file, depth = 0) {
  const rel = imports[name];
  if (!rel || !/\.mdx?$/.test(rel) || depth > 3) return null;
  const p = path.resolve(dir, rel);
  if (!fs.existsSync(p)) { problem(file, `include not found: ${rel}`); return null; }
  return splitFrontMatter(fs.readFileSync(p, "utf8")).body.trim();
}

function convert(file, text) {
  const { fm, body } = splitFrontMatter(text);
  const dir = path.dirname(path.join(srcDir, file));
  const slug = file.replace(/\.mdx?$/, "");
  const pageUrl = `${siteBase}${urlPrefix}/${slug}`;
  const imports = {};
  let out = outsideFences(body, (s) => {
    // imports: remember default imports, drop all import lines
    s = s.replace(/^import\s+(?:(\w+)|\{[^}]*\})\s+from\s+['"]([^'"]+)['"];?\s*$/gm, (_, name, p) => {
      if (name) imports[name] = p;
      return "";
    });
    // tabs become headed sections
    s = s.replace(/<TabItem[^>]*label="([^"]+)"[^>]*>/g, "\n### $1\n").replace(/<\/TabItem>|<\/?Tabs>/g, "");
    // callouts become labelled blockquotes
    s = s.replace(/<Callout type="(\w+)">([\s\S]*?)<\/Callout>/g, (_, t, c) =>
      `> **${t[0].toUpperCase() + t.slice(1)}:** ${c.trim()}`);
    // details become bold summary plus text
    s = s.replace(/<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g, (_, q, c) => `**${q.trim()}**\n${c}`);
    // includes (self-closing components that were imported from .md or .mdx)
    s = s.replace(/<(\w+)\s*\/>/g, (m, name) => {
      const inc = resolveInclude(name, imports, dir, file);
      return inc !== null ? inc : m;
    });
    // components that carry data and could not be resolved
    s = s.replace(/<([A-Z]\w*)[^>]*\/>/g, (m, name) => {
      problem(file, `unresolved component <${name} />`);
      return `[Unresolved component: ${name}. See ${pageUrl}]`;
    });
    // images: absolute URL, require alt text
    s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (m, alt, u) => {
      if (!alt.trim()) problem(file, `image without alt text: ${u}`);
      return `![${alt}](${abs(u, pageUrl)})`;
    });
    // links: absolute URLs
    s = s.replace(/(?<!!)\[([^\]]+)\]\(([^)]+)\)/g, (m, t, u) => `[${t}](${abs(u, pageUrl)})`);
    return s;
  });
  out = out.replace(/^[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n").trim() + "\n";
  const title = (fm.match(/^title:\s*(.+)$/m) || [, slug])[1].replace(/^["']|["']$/g, "");
  const description = (fm.match(/^description:\s*(.+)$/m) || [, ""])[1];
  const lastUpdated = fs.statSync(path.join(srcDir, file)).mtime.toISOString().slice(0, 10);
  const head = `---\ntitle: ${title}\n${description ? `description: ${description}\n` : ""}canonical: ${pageUrl}\nversion: ${version}\nlast_updated: ${lastUpdated}\n---\n\n`;
  if (/<\/?[A-Z]\w*/.test(out.replace(/```[\s\S]*?```/g, ""))) problem(file, "JSX left in output");
  if (/\]\((?!https?:|#|mailto:)[^)]*\)/.test(out.replace(/```[\s\S]*?```/g, ""))) problem(file, "relative link left in output");
  return head + out;
}

function abs(u, pageUrl) {
  if (/^(https?:|mailto:|#)/.test(u)) return u;
  if (u.startsWith("/")) return siteBase + u;
  return new URL(u, pageUrl + "/../").href;
}

fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(srcDir).filter((n) => /\.mdx?$/.test(n))) {
  fs.writeFileSync(path.join(outDir, f.replace(/\.mdx$/, ".md")), convert(f, fs.readFileSync(path.join(srcDir, f), "utf8")));
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log("export ok");
```
Run: `node export-md.mjs <srcDir> <outDir> https://lattice-sample.example 1.0.0-rc1`
For a real platform, wire the same transforms into its build (for example as a post-build step over the content folder) and keep the CI check below. Platform-specific plugins were not evaluated here. Navigation chrome: the script only reads page source files, so sidebars and footers are never in the input; if you convert rendered HTML instead, strip nav, header and footer elements first (not tested).

## 5. Sample run on the four sample pages
Command: `node export-md.mjs src/all out https://lattice-sample.example 1.0.0-rc1`. Exit code: 1, with the message `lock-risk.mdx: unresolved component <RiskTable />`. That is the intended CI failure. The other three pages exported cleanly.

### 5.1 quickstart.mdx, before (excerpt)
```mdx
---
title: Quickstart
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import InstallSnippet from '../snippets/install.mdx';

# Quickstart (FICTIONAL test sample)

<Callout type="warning">Lattice 0.9 writes lattice.yaml, not lattice.toml.</Callout>

<Tabs>
  <TabItem value="mac" label="macOS (Apple silicon)">

```bash
curl -L https://lattice-sample.example/dl/darwin-arm64 -o lattice
```

  </TabItem>
  <TabItem value="linux" label="Linux">

```bash
curl -L https://lattice-sample.example/dl/linux-amd64 -o lattice
```

  </TabItem>
</Tabs>

<InstallSnippet />

![Shadow copy diagram](./img/shadow.png)

See the [configuration page](./reference/config) and the [shadow copy concept](/docs/concepts/shadow-copy).
```
### 5.1 quickstart.md, after
```markdown
---
title: Quickstart
canonical: https://lattice-sample.example/docs/quickstart
version: 1.0.0-rc1
last_updated: 2026-12-28
---

# Quickstart (FICTIONAL test sample)

> **Warning:** Lattice 0.9 writes lattice.yaml, not lattice.toml.

### macOS (Apple silicon)

```bash
curl -L https://lattice-sample.example/dl/darwin-arm64 -o lattice
```

### Linux

```bash
curl -L https://lattice-sample.example/dl/linux-amd64 -o lattice
```

Check the install with `lattice version`. (FICTIONAL snippet used by quickstart.mdx)

![Shadow copy diagram](https://lattice-sample.example/docs/img/shadow.png)

See the [configuration page](https://lattice-sample.example/docs/reference/config) and the [shadow copy concept](https://lattice-sample.example/docs/concepts/shadow-copy).
```
### 5.2 rollback.mdx, before
```mdx
---
title: Rollback
---
# Rollback (FICTIONAL test sample)

<Callout type="info">Since 1.0.0-rc1, rollback drops partially created indexes.</Callout>

<details>
<summary>Why did my index stay behind?</summary>

On 0.9.x a failed `CREATE INDEX` could leave a partial index.

</details>

```sql
DROP INDEX IF EXISTS idx_users_email;
```

Back to [Run](./run).
```
### 5.2 rollback.md, after
```markdown
---
title: Rollback
canonical: https://lattice-sample.example/docs/rollback
version: 1.0.0-rc1
last_updated: 2026-12-28
---

# Rollback (FICTIONAL test sample)

> **Info:** Since 1.0.0-rc1, rollback drops partially created indexes.

**Why did my index stay behind?**

On 0.9.x a failed `CREATE INDEX` could leave a partial index.

```sql
DROP INDEX IF EXISTS idx_users_email;
```

Back to [Run](https://lattice-sample.example/docs/run).
```
### 5.3 lock-risk.mdx, before
```mdx
---
title: Lock risk
---
import { RiskTable } from '../components/RiskTable';

# Lock risk (FICTIONAL test sample)

<RiskTable engine="postgres" />

Lock risk is reported by `lattice shadow run`. See [Shadow copy](/docs/concepts/shadow-copy).

![Lock risk screenshot](./img/lock-risk.png)
```
### 5.3 lock-risk.md, after (shows the unresolved marker)
```markdown
---
title: Lock risk
canonical: https://lattice-sample.example/docs/lock-risk
version: 1.0.0-rc1
last_updated: 2026-12-28
---

# Lock risk (FICTIONAL test sample)

[Unresolved component: RiskTable. See https://lattice-sample.example/docs/lock-risk]

Lock risk is reported by `lattice shadow run`. See [Shadow copy](https://lattice-sample.example/docs/concepts/shadow-copy).

![Lock risk screenshot](https://lattice-sample.example/docs/img/lock-risk.png)
```
### 5.4 quickstart-current.md (plain Markdown)
Exported with a canonical URL and version. The title fell back to the file name (`quickstart-current`) because the source has no front matter. The content, including the wrong flag and file name the sample documents, is unchanged: the export does not fix content problems.

## 6. Discovery layer
1. On each HTML page add `<link rel="alternate" type="text/markdown" href="<page>.md">`, or the same as an HTTP `Link` header (llmstxt.org describes both).
2. Add the `.md` URLs to the sitemap and list the important ones in llms.txt (see the llms.txt skill output).
3. Serve `.md` files as UTF-8 text.

## 7. CI check
The same script is the check: it exits 1 when it finds an unresolved component, JSX left in the output, a relative link left in the output, an image without alt text, or an include that cannot be found. Add `node export-md.mjs ...` to the docs CI and block merges on failure. Optionally run a link checker such as lychee (https://lychee.cli.rs/) on the exported folder (not run here).

## 8. Known losses
- Data components (RiskTable) are not resolved: their content is missing from the export. Fix in the source by moving the data into Markdown or adding a build-time resolver for that component.
- Image meaning that exists only in the picture is lost unless alt text says it.
- Tab grouping (the idea that tabs are alternatives) is reduced to adjacent headings.
- Callout icons and styling are lost; the type label stays.
- Titles and last_updated are weak when the source has no front matter (file name and file time used).
- Only the constructs in the four sample pages were handled. Other MDX features (nested components, expressions in braces, JSX in tables) were not tested.
