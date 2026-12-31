# Migration guide: bring an existing blog and a content spreadsheet into Content Hub

Run on: the public Infrasity Content Hub docs, saved as Markdown, on 2026-12-31. Every product claim below comes from those pages. Nothing was run in the live app, so every UI step is "as documented", not tested by me.

Audience: a team with a published blog and a spreadsheet of content (planned and past), moving its content tracking into Content Hub.

## Read this first: what is and is not supported

| Need | What the docs support |
| --- | --- |
| Bring in already published blog posts | Supported. Connect the blog as a Source, then import the discovered posts into a sprint. |
| Bring in the spreadsheet (CSV or Google Sheets) | Not supported by any working feature. Settings, Data tab shows an Import Data button ("Upload content data from CSV or Google Sheets"), but the Settings page says it "does nothing" in the current app. |
| Bulk CSV upload of topics | Not documented. The only CSV upload in the docs is a bulk prompt upload for GEO prompts (changelog, March entry), which is for tracked prompts, not content topics. |
| Add spreadsheet rows by hand | Supported: Add Topic form, one topic at a time. |
| Add spreadsheet rows by script or assistant | Possible but unconfirmed for this use: the MCP server lists `create_topic`, `create_sprint`, `move_topic`, `delete_topic`. The docs do not describe a spreadsheet workflow, parameters or limits for them. |
| Undo an import | Partly. Topics and sprints can be deleted, but deletes cannot be undone. There is no documented bulk undo. |

## Sources opened

Source tool here is "a published blog plus a spreadsheet", not a competing product, so there is no third-party tool documentation to open. All facts come from these Content Hub pages (local Markdown copies of the public pages):

- https://app.infrasity.com/docs/performance-reporting/sources
- https://app.infrasity.com/docs/integrations/connect-blog-cms
- https://app.infrasity.com/docs/guides/set-up-your-workspace
- https://app.infrasity.com/docs/content-planning/sprints (Creating a sprint, Topics table, Adding and editing topics, Topic statuses, Importing from Blog)
- https://app.infrasity.com/docs/content-planning/topics
- https://app.infrasity.com/docs/content-planning/freshness
- https://app.infrasity.com/docs/content-planning/calendar
- https://app.infrasity.com/docs/settings (Data tab)
- https://app.infrasity.com/docs/getting-started/onboarding
- https://app.infrasity.com/docs/mcp-integrations/available-tools
- https://app.infrasity.com/docs/changelog

The live site was not re-opened for this guide beyond these saved copies. Nothing about your blog platform or spreadsheet was assumed.

## Concept map

Label key: automatic = the product does it from a connection; manual = you do it in the UI; unsupported = no documented way.

| Your current thing | Content Hub equivalent | Differences that can bite | Label |
| --- | --- | --- | --- |
| Published blog posts (live URLs) | Discovered posts in Sources, then topics in a sprint | Connecting does not create topics. A post becomes a topic only when you import it. Imported topics get status Published, the post URL as Published URL, and the post date as Published Date. | Automatic discovery (sitemap, feed or platform detection); import is a manual click |
| Blog sitemap or RSS feed | Blog URL, or Sitemap URL / RSS Feed URL fallback fields | Point Detect at the blog index, not the homepage. JS-rendered blogs may need a direct sitemap or RSS URL. | Automatic, with manual fallback |
| Posts on Ghost | Ghost source with a Content API key in source settings | Key is entered by you. | Manual (key); the docs list Ghost, Hashnode, Webflow and paginated HTML blogs as supported in the changelog. Other platforms: not stated, test with Detect. |
| Spreadsheet row: title | Topic Title | none | Manual |
| Spreadsheet row: target keyword | Focused Keyword | Required on the Add Topic form. Rows with no keyword cannot be saved by hand without one. | Manual |
| Search volume column | MSV | Accepts `8.6K` or `8600`, or fetch button (US, Keyword Everywhere). Fetched value may differ from your sheet. | Manual |
| Priority column | Priority (High, Medium, Low on the form; Critical appears in filters) | The Add form lists three values; the filters list four. Map "Critical" carefully. | Manual |
| Status column (idea, drafting, review, live) | Topic status, 9 values from Suggested By Infrasity to Published | Different list from the Topics page filter (Draft, In Review, Approved, Scheduled, Published, Blocked). Entering a Published URL sets status Published. Published status needs a Published URL. | Manual |
| Owner or writer column | Author / Owner | Author is resolved from your account when you create. The Owner select in the sprint table reassigns it. Whether a name that is not a Content Hub user can be stored: not documented. | Manual; open question |
| Due date column | Write-up Timeline | Published Date cannot be earlier than the write-up timeline. | Manual |
| Publish date column | Published Date | Also drives Freshness (Stale at 90+ days) and Calendar. | Manual (or automatic for imported blog posts) |
| Links to briefs, outlines, drafts | SEO Brief URL, Outline URL, Writeup URL | Must be valid URLs. Milestones tick on their own when these fields have values. | Manual |
| Category, pillar or tag column | Content Hub tags (comma separated) | Content Hub here is a tag on a topic, not the product name. Separate from GEO clusters and Cluster Mapping. | Manual |
| Notes column | Notes | none | Manual |
| Planning tabs per month or quarter | Sprints (name, start, end, goals) | A sprint shows a capacity warning at 6 or more topics (advisory only). End date must be after start date. | Manual |
| Performance columns (traffic, clicks) | Search Console and GA4 metrics per topic | Need those connections. Zero can mean "not fetched yet". | Automatic after connecting; history length not documented |
| Whole spreadsheet as a file | Settings, Data, Import Data | Not wired to any action. | Unsupported |

## Pre-migration checklist

1. Freeze window. Pick a short period where nobody edits the spreadsheet, so the copy and the sheet do not diverge. The docs do not say Content Hub imports are time-consuming; no downtime is involved because your live blog is only read, not changed. Do not describe this as "zero downtime"; the docs make no claim either way for the product.
2. Back up. Duplicate the spreadsheet and keep it read-only. Content Hub has no documented export of topics (Settings, Export Data is not wired; the Content Freshness report has an Export CSV for published topics only, with Title, Sprint, Published Date, Days Since Publish, Status, URL). So your sheet is your only full backup of planning data.
3. Inventory. Count rows by state: published with URL, planned or drafting, rejected or parked. Note columns with no matching field (see concept map).
4. Check which rows map. Published rows: do they have a URL on the blog being connected? Planned rows: each needs a Focused Keyword and a sprint.
5. Check blog reachability: a public sitemap or RSS feed, or a Ghost Content API key if on Ghost. Note if the blog is JS-rendered.
6. Decide sprints: how to split history. Example: one sprint per month or quarter, using date ranges. Published imports carry their own dates, but sprint date ranges are set by you.
7. Decide who connects: the account holder doing the work becomes the sprint owner.
8. Connect Search Console and GA4 (set-up guide steps 3 and 4) so published topics show metrics and Index status.

## Step by step

All steps are as documented and not run by me (not verified in the live app).

### Phase 1: workspace
1. Sign in and complete Onboarding (nine steps: company name and website, theme selection, clusters, competitors). This is set-up for AI visibility tracking and is needed before the rest of the guide, per "Set up your workspace" step 1.

### Phase 2: published posts from the blog
2. Sources, then Add Source (or Add Your First Source).
3. Enter the blog index URL (for example `https://example.com/blog`), click Detect. Expect "Found N posts via ..." and Sample posts. Compare N to your own count of live posts.
4. If detection fails, use the "Provide a feed URL directly" box with Sitemap URL and/or RSS Feed URL, then Try Feed URL.
5. Enter a Source Name, set Sync Frequency (Manual is the default and is the safer choice during migration), click Save Source.
6. Optional: open the gear on the source and set URL Include Pattern (for example `/blog/.*`), URL Exclude Pattern (categories, tags) and Minimum Word Count so you do not import thin pages. For Ghost, add the Content API key. Leave "Auto-import new posts to sprint" off until you have checked the first import.
7. Open the source. Review the Valid. column (verified, mismatch, low confidence) and the Status chips. Use Skip for posts you do not want as topics.
8. Create the sprint(s) you will import into (Sprints, New Sprint: name, start date, end date). Make a note that imported posts keep their own published dates, not the sprint dates.
9. Select posts (the header checkbox selects discovered posts on the current page; the table shows 25 per page, so repeat per page), click Import N Selected, choose the sprint, click Import. Alternative: from a sprint, Import from Blog, tick posts, Import N Posts.
10. Check results: the source row should show `X/Y imported`; counters Imported and Pending should match what you expect.

### Phase 3: spreadsheet rows
There is no documented file import. Choose one:

- By hand: sprint, Add Topic. For each row fill Topic Title, Focused Keyword (required), MSV, Priority, Write-up Timeline, Published Date, Status, URLs, Content Hub tags, Sprint, Publish Location, Notes. Use only for the planned rows, since published rows are better imported from the blog in Phase 2 (and are then not duplicated).
- Through an AI assistant over MCP (not verified): the docs list `create_topic` and `create_sprint`, which do not require `confirm: true`, and `update_topic`/`delete_topic`, which do. The docs do not describe a bulk flow, rate limits or maximum rows. Test with 3 rows first. See MCP Integrations, Available tools and Connecting Claude Desktop before relying on this.
- Do not use Settings, Data, Import Data. The docs say it does nothing.

Rules to follow while entering rows:
- Do not enter the same published URL twice: published rows that exist on the blog are already covered by Phase 2.
- Entering a Published URL changes status to Published and fills today's date if the date is empty. Fill Published Date explicitly so Freshness and Calendar are correct.
- Content Hub has no documented duplicate detection for hand-entered topics.

### Phase 4: dry run and compare
11. Safe copy: the docs describe no sandbox or staging workspace. The nearest safe approach is a test sprint (for example "Migration test") and a test source with Sync Frequency Manual. Do a small import (5 to 10 posts, 3 spreadsheet rows) there first. If it looks right, repeat for the real sprints.
12. Compare: the sprint's Topics table (or Content Topics page) against your spreadsheet. Check count, titles, URLs, published dates, statuses. The Topics page shows "N topics found" for the total.
13. Compare the Content Freshness page against expectations. Topics with no Published Date do not appear there.

### Phase 5: cut over
14. After the compare passes, make the spreadsheet read-only and mark it "archived on <date>". New planning goes into Content Hub only.
15. Optionally switch Sync Frequency to Daily or Weekly, and turn on auto-import with a Default Sprint if you want new posts to appear as topics by themselves.
16. Delete the test sprint and test topics (see rollback for the delete rules).

## Parallel run and rollback

Parallel run: keeping the spreadsheet and Content Hub side by side for a cycle is possible because connecting a blog only reads from it. The docs do not describe two-way sync with spreadsheets, so double entry is manual. Keep the parallel run short.

State after each step and how to go back:

| Action | What remains | How to roll back |
| --- | --- | --- |
| Add Source | Source with discovered posts. No topics. | Trash icon deletes the source immediately with no confirmation. Disable only stops automatic syncing; source and posts stay. What happens to topics already imported from a deleted source: not documented. |
| Import posts | Topics in a sprint with status Published | Delete each topic (confirm prompt, cannot be undone), or move it with Move to Sprint. Skip marks posts as skipped but is for discovered posts, not imported ones. Un-importing: not documented. Whether a deleted topic returns the post to "Pending" in Sources: not documented. |
| Add Topic by hand | Topic in a sprint | Delete topic, or Edit and change it. |
| Create Sprint | Empty or populated sprint | Delete Sprint (confirm prompt, cannot be undone). Via MCP, `delete_sprint` "unlinks its topics" rather than deleting them; whether the UI does the same is not documented. |
| Auto-import turned on | New posts become topics on each sync | Turn the setting off in the source gear, and save. |
| Cut-over | Spreadsheet archived | Your own copy. Unarchive it. |

Honest summary: the way back to the old process is your preserved spreadsheet and your blog, both untouched by the migration. The way back inside Content Hub is deleting what you created, item by item; there is no documented bulk undo and no documented export of topics to take a snapshot first.

## Unsupported or different behaviours and workarounds

1. No spreadsheet or CSV import for topics. Workaround: manual entry, or MCP `create_topic` after testing.
2. Settings, Data (Export, Import, Delete All Data), Team and Defaults tabs have buttons with no action. Do not plan around them.
3. No topic export. Workaround: Content Freshness Export CSV for published topics; keep your spreadsheet as backup.
4. Imported posts all arrive as Published. Workaround: none needed for live posts; for posts you want to refresh, use Freshness and Add to Sprint or Next Sprint.
5. Imported posts do not carry your spreadsheet's keyword, priority, owner, hub tags, MSV or notes. The Sources table shows an extracted Keyword per post, but the docs do not say whether import copies it into the topic's Focused Keyword. Workaround: after import, edit topics and fill the fields from the sheet by hand (not verified).
6. Freshness uses the original Published Date. A post updated in your CMS stays Stale until its Published Date changes or it is moved to a new sprint.
7. Status lists differ between the sprint forms (9 values) and the Topics page filter (6 values). Mapping your own statuses may lose detail.
8. Sprint capacity warning at 6 or more topics. Advisory only, but a large historical import into one sprint will trigger it. Split history across sprints.
9. Detection depends on a sitemap or feed. JS-rendered blogs need direct URLs. A site that does not expose either: not documented.
10. Search Console and GA4 data can take time to appear, so metrics for imported posts may be empty at first.
11. No documented migration of historical traffic from your spreadsheet. Metrics come from Search Console and GA4 only.
12. Zero downtime: not applicable as a claim. Your live blog is not changed by any step. Content Hub itself has no documented maintenance or uptime statement.

## Post-migration verification checklist

- [ ] Source row shows Active (if sync enabled) or Inactive (if you disabled it), and `X/Y imported` matches your plan.
- [ ] Counters Connected, Discovered, Imported, Pending are as expected.
- [ ] Count of topics matches your spreadsheet count (published from blog plus planned entered).
- [ ] Spot check 10 topics: title, Published URL opens the right post, Published Date, status.
- [ ] No topic marked Published without a URL (the form prevents it, but check imported ones).
- [ ] Content Freshness shows your published topics in the right bands, and the Stale banner count looks sensible.
- [ ] Calendar shows planned topics on their Write-up Timeline dates.
- [ ] Search Console and GA4 connected; GSC Clicks and GA4 Sessions columns fill after the first data arrives. Remember a 0 may mean "not fetched".
- [ ] Check indexing on the Topics page returns a count, and the Index column fills in.
- [ ] Sprint Meta Checks, then Recheck, for sprints with published topics.
- [ ] Spreadsheet archived and read-only, with the date noted.

## Reference links

- Sources: https://app.infrasity.com/docs/performance-reporting/sources
- Connect your blog or CMS: https://app.infrasity.com/docs/integrations/connect-blog-cms
- Set up your workspace: https://app.infrasity.com/docs/guides/set-up-your-workspace
- Sprints (creating, importing from blog, topic fields, statuses): https://app.infrasity.com/docs/content-planning/sprints
- Topics: https://app.infrasity.com/docs/content-planning/topics
- Freshness: https://app.infrasity.com/docs/content-planning/freshness
- Calendar: https://app.infrasity.com/docs/content-planning/calendar
- Settings (Data tab): https://app.infrasity.com/docs/settings
- Connect Google Search Console: https://app.infrasity.com/docs/integrations/connect-google-search-console
- Connect GA4: https://app.infrasity.com/docs/integrations/connect-ga4
- MCP available tools: https://app.infrasity.com/docs/mcp-integrations/available-tools

## Commands not run

This guide contains no CLI commands because the docs describe no CLI. The MCP tool names (`create_topic`, `create_sprint`, `move_topic`, `update_topic`, `delete_topic`, `delete_sprint`) are copied from the tool list and none were called. Not verified.

## Open questions for maintainers

1. Is there any working way to import topics from CSV or Google Sheets? Settings, Data, Import Data is described but not wired. Is it planned?
2. Is there a bulk topic upload, and what columns would it expect?
3. When posts are imported, which fields are copied: Focused Keyword (the extracted Keyword), word count, meta description, author?
4. If an imported topic is deleted, does its post return to Discovered or Pending in Sources? Can an imported post be un-imported?
5. What happens to imported topics when a source is deleted?
6. Does the UI Delete Sprint also unlink (not delete) topics, as the MCP `delete_sprint` description says?
7. Which blog platforms are supported beyond Ghost, Hashnode, Webflow and paginated HTML (WordPress, Wix, Substack, others)? The saved docs pages do not list them.
8. Is there a limit on posts per source, or per import selection, and does Import N Selected work across pages?
9. Can a topic's Author be set to someone who is not a Content Hub user (for example a writer in the spreadsheet)?
10. Is there a sandbox or test workspace for a dry run?
11. Can the MCP `create_topic` tool be used in a loop for bulk loads, and what are its parameters, limits and rollback behaviour?
12. Does a topic export exist (other than Content Freshness Export CSV) for backup before and after migration?
13. Should "Critical" priority be settable in the Add Topic form? The form lists High, Medium, Low; filters list four values.
14. How far back does Search Console and GA4 history appear for imported posts?

## Data and evidence limits

- No support tickets, search logs or migration complaints were provided, so no pain points are evidenced. The "gaps" above come only from the docs.
- No competitor or source-tool documentation was needed or opened.
- The Data tab statement and the platform list come from the saved docs and the changelog; behaviour in the live app may have changed since 2026-12-31.
