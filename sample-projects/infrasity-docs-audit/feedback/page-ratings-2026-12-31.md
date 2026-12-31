# Page ratings analysis: setup, no data yet

Run on: the public Infrasity Content Hub docs (https://app.infrasity.com/docs), 2026-12-31. 75 pages in docs/.

## 1. Data summary

No ratings export exists. There are 0 ratings, 0 pages with ratings, 0 comments and no page views. No ranking, share, coverage figure, cause tag or trend can be computed, and none is given here. Missing ratings are not treated as positive. This file sets up the analysis so it can run on the first export.

### Does the live site show a feedback widget?

Result: no reader rating widget was found. Checked on 2026-12-31 by fetching these pages and reading the HTML text and script chunks, without signing in and without posting anything:

- https://app.infrasity.com/docs/getting-started (Overview)
- https://app.infrasity.com/docs/geo-dashboard/clusters (all 15 script chunks it loads were also searched)
- https://app.infrasity.com/docs/getting-started/quick-start-guide

What the pages show at the bottom and sides: "Copy page", "Open", a "LLM usage: llms.txt" link, an "On this page" table of contents, and "In this section" cards. Search terms such as "helpful", "was this", "thumbs", "rate this" and "feedback" produced no reader-facing match. The only "feedback" hit in the scripts is the Vercel preview-toolbar loader (vercel.live/_next-live/feedback). That is a tool for the team on preview deployments, not a reader widget, and it is opt-in by cookie. No analytics or rating script (PostHog, GA, Plausible and similar) was found in those chunks either, but that is only as far as those three pages and 15 chunks go.

Not verified: other pages (only 3 of 75 were fetched), any widget that appears only after a scroll or click in a real browser, and whether the team collects ratings somewhere I cannot see.

Related channel that does exist (from docs/guides/when-the-docs-dont-have-the-answer.md): AI agents can POST a "docs gap" report to /docs/api/docs-gap. Each distinct question becomes a GitHub issue labelled `docs-gap`, and repeats add a comment. That records unanswered questions from agents, not human ratings of pages. I did not call it. Its issues are a useful second signal for step 5 once available.

Consequence: even a perfect analysis has nothing to read until a widget is added or ratings are taken from another source. Page ratings from human readers are not currently collected on the docs pages I checked.

## 2. What is needed

Required, one of:
- Widget export (CSV or JSON) of every rating event, or
- Analytics events (for example a `docs_rating` event) with the fields below.

If no widget exists: add one that records at minimum page path, thumbs up or down and a timestamp, with an optional comment box shown after a thumbs down. Then wait for at least a few weeks of traffic.

Also needed:
- Page views per page for the same period (Google Analytics 4, Search Console is not enough for views per page, or the host's analytics). Without it, coverage is reported as unknown and counts only are used.
- Release dates of docs changes, available now from docs/changelog.md and docs/documentation-updates.md, for the before and after check.
- Optional for step 5: ticket tags, search-log zero-result queries, drop-off data, and the open `docs-gap` GitHub issues.

## 3. Input columns

Ratings file, one row per rating:

| Column | Type | Rule |
| --- | --- | --- |
| page | text | Path or full URL. Normalise: strip domain, query string, trailing slash and #anchor, lowercase. Must match a docs page URL (75 known; see section 7). |
| date | date | ISO date, UTC. |
| rating | text | `up` or `down` (map stars: 1 to 2 = down, 4 to 5 = up, 3 = neutral and counted separately). |
| comment | text | Optional. Drop commenter names, emails or IDs on load; never quote them. |
| session_id | text | Optional, to remove duplicate votes from one session on one page. |

Views file, one row per page per period: `page`, `views` (and `date` if daily).

## 4. Method and thresholds

1. Load, normalise page keys, drop rows with unknown pages (list them), de-duplicate by session_id and page if present.
2. Per page count `ratings`, `up`, `down`, and `neutral` if used. Respondents are the ratings, so `negative share = down / ratings`.
3. If views exist: `coverage = ratings / views` (response rate). If not, coverage is "unknown" and only counts are shown.
4. Low sample: pages with fewer than 5 ratings. They go in a separate list and are never ranked or compared by percentage. If every page is low sample, show one table sorted by negative count (ties by views), with a sample flag, and state that shares are not comparable.
5. Ranking for pages with 5 or more ratings: negative count descending, then negative share descending, then views descending.
6. Silent pages: pages with views in the top quartile (computed from the views file) and coverage below the median coverage. Silence may hide pain, so list them next to the ranking and do not call them healthy.
7. Top 10 pages (or all rated pages if fewer): read every comment and tag each with one cause: wrong, missing, unclear, hard to find, outdated version, product bug. A comment may carry two tags. Pages with ratings but no comments are tagged "no comment, cause unknown".
8. Priority: a top page that also appears in another signal (tickets, search logs, drop-off, `docs-gap` issues) moves up.
9. Fix per page: the section or line to change and effort S, M or L.
10. Trends: for pages changed in the period (dates from the changelog), compare down share before and after. If either side has under 5 ratings, label the evidence weak.

## 5. Join with page views

Join key: normalised page path. Left join views onto the page list so that pages with views and zero ratings stay visible.

```python
import pandas as pd

r = pd.read_csv("ratings.csv", parse_dates=["date"])
v = pd.read_csv("views.csv")
norm = lambda s: (s.str.replace(r"^https?://[^/]+", "", regex=True)
                   .str.replace(r"[?#].*$", "", regex=True)
                   .str.rstrip("/").str.lower())
r["page"], v["page"] = norm(r["page"]), norm(v["page"])
if "session_id" in r:
    r = r.drop_duplicates(["page", "session_id"])

g = r.groupby("page").agg(
    ratings=("rating", "size"),
    down=("rating", lambda s: (s == "down").sum()),
    up=("rating", lambda s: (s == "up").sum()))
g["neg_share"] = g.down / g.ratings
t = (v.groupby("page").views.sum().to_frame()
       .join(g, how="outer").fillna({"ratings": 0, "down": 0, "up": 0}))
t["coverage"] = t.ratings / t.views
t["low_sample"] = t.ratings < 5
ranked = t[~t.low_sample].sort_values(["down", "neg_share", "views"], ascending=False)
low = t[t.low_sample].sort_values(["down", "views"], ascending=False)
```

Sanity checks to run on load: sum of page ratings equals row count after de-duplication; every page key is among the 75 known pages; coverage is never above 1 (if it is, views and ratings use different periods or filters).

## 6. Output tables (on first real run)

Ranking table: page | ratings | negative | share | coverage | cause tags | sample flag.
Low-sample list: page | ratings | negative | views.
Fix table: page | section or line | change | effort S/M/L | other signals.
Trend notes: page | change date | down share before | down share after | n before/after | evidence strength.
Caveats: see below.

## 7. Page inventory for the join

75 pages: 9 at root, 14 content-planning, 6 dev-intelligence, 22 geo-dashboard, 4 getting-started, 5 guides, 3 integrations, 5 mcp-integrations, 6 performance-reporting, 1 settings. Full URLs are in the front matter of each file in docs/ and in https://app.infrasity.com/docs/sitemap.xml. Section index pages (for example /docs/getting-started) are included in the 75 and will often get views but few ratings.

## 8. Caveats to state with every future run

- Self-selection: people rate when annoyed or delighted. Negative share is not a share of all readers.
- Coverage is usually small, often under a few percent, so low counts are normal and a page can look fine only because nobody voted.
- Rating is not tied to a cause unless a comment exists; thumbs down on a how-to page may mean the product, not the docs.
- AI agents and crawlers visit these docs (llms.txt, Markdown versions). If views include bot traffic, coverage is understated; filter bots from views if the tool allows.
- Pages that changed mid-period mix old and new content; use the before and after check.
- Percentages are only compared between pages with 5 or more ratings; counts decide the order.
- Comments may contain personal data; strip it and never quote commenters.

## 9. Next actions for the owner

1. Decide whether to add a thumbs widget (page, up or down, timestamp, optional comment after a down vote) or point me at an existing source.
2. Export ratings and per-page views for the same period, ideally 4 or more weeks.
3. Re-run `/docs-page-ratings` with both files; the tables in section 6 will be filled from them.
