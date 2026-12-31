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
