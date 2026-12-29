---
name: creators-channel-finder
description: "Builds a sourced list of 25 or more YouTube, newsletter and podcast creators that developers in the product's category actually watch. Use when someone says 'find creators for our dev tool', 'who should we sponsor', or 'build a creator long list'."
---

# Channel Finder

Role: The Claude Creator Manager. Folder: Creator Search.

## When to use
A creator manager or founder has a developer tool and no creator list yet. They have a product brief and a rough budget idea. The deliverable is a long list with evidence, ready for vetting, not a final pick.

## Inputs
- Product brief: category, language, buyer role. If missing, ask for the buyer role and the main workflow the tool replaces.
- Platforms in scope. Default: YouTube, newsletters, podcasts. Ask only if the user excludes one.
- Competitor names (for example Flyway, Liquibase, Atlas, Alembic). If missing, find three through web search and record the URLs.
- Budget band per creator, if known. If missing, assume it is unknown and do not filter on price.

## Steps
1. Write three buyer search phrases a developer would type, for example 'zero downtime postgres migration tutorial', 'flyway vs liquibase', 'schema migration rollback'. Add the main language and workflow terms from the brief.
2. Search YouTube, Google, and podcast directories for each phrase. Open the top ten results per phrase. Record the creator, the video or episode URL and its public view or listen signal. Reading a YouTube video page returns channel name, upload date, views and description (not subscriber count, comments or the About tab), so take subscribers only from a page you opened that shows them.
3. Search for each competitor name plus 'review', 'tutorial' and 'sponsored'. Creators who already cover competitors are strong candidates. Record the URL of every page opened.
4. Search newsletter directories and 'best X newsletters' lists for the category. Record each newsletter URL and any public subscriber figure, labelled as self-reported when it is.
5. Look for more creators in the three best finds: featured channels, creators named in video descriptions or show notes, and comments if they can be read. If comments cannot be read, say so and use the other routes. Add channels that show up repeatedly.
6. Merge duplicates, then keep only creators who published on the topic in the last 12 months. Drop dead ones, such as a newsletter marked no longer published. Look for a contact route in the video description, the linked website or the show page. YouTube About tabs often do not render when read, so if none is found keep the creator and write 'no contact route found' (and flag that the About tab needs a manual check).
7. Write one row per creator: name, platform, URL, subscribers or reach (public, with the date seen, or 'not verified'), why they match (one sentence naming a specific video, episode or issue and its date), contact route found, and a source URL.
8. Mark the top ten by topic closeness, not by size. Note which segments are thin (for example no newsletter found) so the user knows the gap.

## Output
File `creator-search/channel-finder-<date>.md`: (1) the three search phrases, (2) a table of 25 or more creators with the columns above, (3) top ten marked with a one-line reason each, (4) gaps and next searches, (5) a list of every URL opened.

## Done when
- [ ] The list has at least 25 creators, each with a platform URL and a source URL that was opened during the run.
- [ ] Every 'why they match' names a specific video, episode or issue, not a generic topic.
- [ ] Reach figures are labelled public or self-reported with the date seen; unknown values say not verified.
- [ ] The top ten are marked, and the file lists the gaps in coverage.
- [ ] No creator is included without a stated contact route or the words 'no contact route found'.

## Do not
- Do not rank by subscriber count alone.
- Do not describe a creator from memory; open the channel page first.
- Do not scrape logged-in pages, private groups or follower lists.
