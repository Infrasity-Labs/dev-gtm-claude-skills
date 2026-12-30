#!/usr/bin/env node
// Turns the CSV exports you already have into the four files docs-gap-finder reads from ./data.
//
//   node tools/prepare-data.mjs <folder with your exports>
//
// It looks at the column names of every .csv in the folder, works out what each one is (site search,
// page analytics, support tickets or page feedback), and writes data/docs-search-queries.csv,
// data/docs-analytics.csv, data/support-tickets.csv and data/page-feedback.csv. Nothing leaves your machine.
// No dependencies. It says what it recognised, what it could not use, and what is still missing.

import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
if (!dir || !fs.existsSync(dir)) {
  console.error("Usage: node tools/prepare-data.mjs <folder with your CSV exports>");
  process.exit(1);
}
const outDir = path.join(process.cwd(), "data");

// ---- CSV ----
function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", q = false;
  text = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some((x) => x.trim() !== "")) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x.trim() !== "")) rows.push(row);
  return rows.filter((r) => !String(r[0]).startsWith("#"));
}
const esc = (v) => (/[",\n\r]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const writeCsv = (file, header, rows) => fs.writeFileSync(file, [header, ...rows].map((r) => r.map(esc).join(",")).join("\n") + "\n");
const norm = (h) => String(h).toLowerCase().replace(/[^a-z0-9]/g, "");
const num = (v) => { const n = parseFloat(String(v ?? "").replace(/[,%\s]/g, "")); return Number.isFinite(n) ? n : 0; };

// ---- column aliases (normalised: lowercase, letters and digits only) ----
const A = {
  query: ["query", "queries", "topqueries", "searchterm", "searchterms", "search", "searchquery", "keyword", "term"],
  searches: ["searches", "count", "totalsearches", "searchcount", "impressions", "uses", "total"],
  clicks: ["clicks", "resultclicks", "clickcount", "totalclicks"],
  zero: ["zeroresults", "zeroresultscount", "noresults", "noresultscount", "noresultssearches", "searcheswithoutresults", "noresultcount", "searcheswithnoresults", "nohits"],
  page: ["page", "pagepath", "pagepathandscreenclass", "pagelocation", "url", "landingpage", "path", "pageurl"],
  views: ["views", "pageviews", "screenpageviews", "pageviewcount", "visits", "sessions"],
  seconds: ["averageengagementtime", "avgengagementtime", "avgsecondsonpage", "avgtimeonpage", "averagetimeonpage", "avgsecondsonpage"],
  exit: ["exitrate", "exitpct", "exitratepct", "exits", "bouncerate"],
  next: ["topnextpage", "nextpage"],
  subject: ["subject", "title", "summary"],
  body: ["description", "message", "body", "question", "text", "firstmessage"],
  date: ["createdat", "created", "date", "createdon", "opened", "submitted"],
  rating: ["rating", "helpful", "vote", "thumbs", "wasthishelpful"],
  comment: ["comment", "feedback", "reason", "text", "note"],
};
const find = (headers, list) => headers.findIndex((h) => { const n = norm(h); return list.some((a) => n === a || (a.length >= 12 && n.startsWith(a))); });
const has = (headers, list) => find(headers, list) >= 0;

function classify(headers) {
  if (has(headers, A.rating) && has(headers, A.page)) return "feedback";
  if (has(headers, A.query) && (has(headers, A.searches) || has(headers, A.clicks))) return "search";
  if (has(headers, A.subject) && has(headers, A.date)) return "tickets";
  if (has(headers, A.page) && has(headers, A.views)) return "analytics";
  return null;
}

const out = { search: [], analytics: [], tickets: [], feedback: [] };
const notes = [];
const skipped = [];
const files = fs.readdirSync(dir).filter((f) => f.toLowerCase().endsWith(".csv")).sort();
if (!files.length) { console.error(`No .csv files found in ${dir}`); process.exit(1); }

for (const f of files) {
  const rows = parseCsv(fs.readFileSync(path.join(dir, f), "utf8"));
  if (rows.length < 2) { skipped.push(`${f}: no data rows`); continue; }
  const headers = rows[0];
  const body = rows.slice(1);
  const kind = classify(headers);
  if (!kind) { skipped.push(`${f}: columns not recognised (${headers.join(", ")})`); continue; }
  const col = (list) => find(headers, list);
  const get = (r, list) => { const i = col(list); return i < 0 ? "" : (r[i] ?? "").trim(); };
  let used = 0;

  if (kind === "search") {
    const hasZero = col(A.zero) >= 0;
    const impressionsOnly = col(["searches", "count", "totalsearches", "searchcount", "uses", "total"]) < 0 && col(["impressions"]) >= 0;
    for (const r of body) {
      const q = get(r, A.query);
      if (!q) continue;
      const s = num(get(r, A.searches));
      const c = num(get(r, A.clicks));
      const z = hasZero ? num(get(r, A.zero)) : 0;
      out.search.push([q, s || c, c, hasZero ? z : 0]);
      used++;
    }
    if (!hasZero) notes.push(`${f}: no "no results" column, so zero_results is 0. Add one if your search tool exports it; zero-result searches are the strongest gap signal.`);
    if (impressionsOnly) notes.push(`${f}: Google Search Console impressions are used as "searches". They are Google searches that showed your docs, not searches typed into your docs.`);
  } else if (kind === "analytics") {
    for (const r of body) {
      let p = get(r, A.page);
      if (!p) continue;
      p = p.replace(/^https?:\/\/[^/]+/, "") || "/";
      let exit = num(get(r, A.exit));
      if (exit > 0 && exit <= 1) exit = Math.round(exit * 1000) / 10;
      out.analytics.push([p, num(get(r, A.views)), Math.round(num(get(r, A.seconds))), exit, get(r, A.next)]);
      used++;
    }
    if (col(A.exit) < 0) notes.push(`${f}: no exit rate column. The skill will not be able to say where people leave.`);
  } else if (kind === "tickets") {
    for (const r of body) {
      const subject = get(r, A.subject);
      const text = get(r, A.body).replace(/\s+/g, " ").slice(0, 300);
      const msg = subject && text && !text.startsWith(subject) ? `${subject}${/[?.!]$/.test(subject) ? "" : "."} ${text}` : subject || text;
      if (!msg) continue;
      out.tickets.push([get(r, A.date).slice(0, 10), msg, get(r, A.page)]);
      used++;
    }
  } else if (kind === "feedback") {
    for (const r of body) {
      const raw = get(r, A.rating).toLowerCase();
      const rating = /^(down|no|0|false|-1|unhelpful|bad|thumbsdown|not helpful)/.test(raw) ? "down" : /^(up|yes|1|true|helpful|good|thumbsup)/.test(raw) ? "up" : raw;
      out.feedback.push([get(r, A.page), get(r, A.date).slice(0, 10), rating, get(r, A.comment)]);
      used++;
    }
  }
  console.log(`  ${f}: ${kind}, ${used} rows`);
}

fs.mkdirSync(outDir, { recursive: true });
// the same query or page in two exports is added together
function merge(rows, keyIdx, sumIdx) {
  const m = new Map();
  for (const r of rows) {
    const k = r[keyIdx];
    if (!m.has(k)) m.set(k, [...r]);
    else for (const i of sumIdx) m.get(k)[i] += r[i];
  }
  return [...m.values()];
}
const written = [];
if (out.search.length) {
  const rows = merge(out.search, 0, [1, 2, 3]).sort((a, b) => b[1] - a[1]);
  writeCsv(path.join(outDir, "docs-search-queries.csv"), ["query", "searches", "result_clicks", "zero_results"], rows);
  written.push(`data/docs-search-queries.csv (${rows.length} queries, ${rows.reduce((s, r) => s + r[1], 0)} searches)`);
}
if (out.analytics.length) {
  const rows = merge(out.analytics, 0, [1]).sort((a, b) => b[1] - a[1]);
  writeCsv(path.join(outDir, "docs-analytics.csv"), ["page", "views", "avg_seconds_on_page", "exit_rate_pct", "top_next_page"], rows);
  written.push(`data/docs-analytics.csv (${rows.length} pages)`);
}
if (out.tickets.length) {
  writeCsv(path.join(outDir, "support-tickets.csv"), ["id", "date", "message", "page_visited_before"], out.tickets.map((r, i) => [i + 1, ...r]));
  written.push(`data/support-tickets.csv (${out.tickets.length} tickets)`);
}
if (out.feedback.length) {
  writeCsv(path.join(outDir, "page-feedback.csv"), ["page", "date", "rating", "comment"], out.feedback);
  written.push(`data/page-feedback.csv (${out.feedback.length} votes)`);
}

console.log("\nWrote:");
written.forEach((w) => console.log("  " + w));
if (!written.length) console.log("  nothing");
const missing = [["search", "site search export (the best signal)"], ["tickets", "support tickets"], ["analytics", "page analytics"], ["feedback", "page feedback (optional)"]].filter(([k]) => !out[k].length);
if (missing.length) { console.log("\nNot provided (the skill will say gaps are judged without it):"); missing.forEach(([, d]) => console.log("  " + d)); }
if (notes.length) { console.log("\nNotes:"); notes.forEach((n) => console.log("  " + n)); }
if (skipped.length) { console.log("\nSkipped:"); skipped.forEach((n) => console.log("  " + n)); }
