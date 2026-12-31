# Claude roles skills

480 Claude skills for developer go-to-market, in 12 roles. Each role has 10 responsibilities and each responsibility has 4 skills. Every skill is a `SKILL.md` you run from Claude Code by name, for example `/cmo-prompt-tracker`, and every skill folder also has an `EXAMPLE.md`: a full sample run, so you can see the result before you start.

Browse and read each skill on the website: https://www.infrasity.com/claude-skills/claude-roles

## Install

```bash
# every skill in this repo, including the role skills
npx skills add Infrasity-Labs/dev-gtm-claude-skills

# one skill
npx skills add Infrasity-Labs/dev-gtm-claude-skills --skill cmo-prompt-tracker
```

Each skill folder here has the same file as `.claude/skills/<skill-name>/SKILL.md`, which is where the installer reads it.

## How to use a skill

1. Install it (above).
2. Open Claude Code in the folder you want to work in and type the skill's name, for example `/cmo-developer-icp`.
3. Say what you need in plain words. Each skill's `EXAMPLE.md` shows the exact request it was run with.
4. Give it the inputs listed under "Inputs" in its `SKILL.md`. If one is missing, the skill says what it assumed or asks for it.
5. Check the result against the "Done when" list in `SKILL.md`, then use it.

## Example runs

`<skill-name>/EXAMPLE.md` is a recorded run of that skill on a made-up developer tool, Lattice (a database migration CLI). It has the request and the complete result. Names and numbers in the examples are invented. Where a run did web research, it used real public pages.

## Roles

### The Claude Devtool CMO

Good product, but developers can't find it? Start here.

| Responsibility | What it does | Skills |
|:--|:--|:--|
| Positioning | Say why developers should pick you. | [`cmo-developer-icp`](cmo-developer-icp/SKILL.md), [`cmo-messaging-doc`](cmo-messaging-doc/SKILL.md), [`cmo-competitor-map`](cmo-competitor-map/SKILL.md), [`cmo-pricing-page`](cmo-pricing-page/SKILL.md) |
| AI Search | Get recommended in ChatGPT and Claude. | [`cmo-prompt-tracker`](cmo-prompt-tracker/SKILL.md), [`cmo-citation-gaps`](cmo-citation-gaps/SKILL.md), [`cmo-listicle-outreach`](cmo-listicle-outreach/SKILL.md), [`cmo-answer-pages`](cmo-answer-pages/SKILL.md) |
| Technical Content | Ship the use cases developers search for. | [`cmo-use-case-finder`](cmo-use-case-finder/SKILL.md), [`cmo-tutorial-drafts`](cmo-tutorial-drafts/SKILL.md), [`cmo-code-sample-check`](cmo-code-sample-check/SKILL.md), [`cmo-content-refresh`](cmo-content-refresh/SKILL.md) |
| Docs & Onboarding | Get new users to "hello world" fast. | [`cmo-quickstart-audit`](cmo-quickstart-audit/SKILL.md), [`cmo-docs-gap-finder`](cmo-docs-gap-finder/SKILL.md), [`cmo-api-examples`](cmo-api-examples/SKILL.md), [`cmo-changelog-writer`](cmo-changelog-writer/SKILL.md) |
| Reddit & Community | Show up on Reddit without getting banned. | [`cmo-thread-watch`](cmo-thread-watch/SKILL.md), [`cmo-reply-drafts`](cmo-reply-drafts/SKILL.md), [`cmo-subreddit-rules`](cmo-subreddit-rules/SKILL.md), [`cmo-account-warmup`](cmo-account-warmup/SKILL.md) |
| GitHub | Ship examples faster than your team can. | [`cmo-readme-rewrite`](cmo-readme-rewrite/SKILL.md), [`cmo-example-repos`](cmo-example-repos/SKILL.md), [`cmo-awesome-lists`](cmo-awesome-lists/SKILL.md), [`cmo-star-tracker`](cmo-star-tracker/SKILL.md) |
| Launches | Get people talking on launch day. | [`cmo-launch-plan`](cmo-launch-plan/SKILL.md), [`cmo-product-hunt-kit`](cmo-product-hunt-kit/SKILL.md), [`cmo-show-hn-draft`](cmo-show-hn-draft/SKILL.md), [`cmo-stealth-exit-plan`](cmo-stealth-exit-plan/SKILL.md) |
| Creators & Video | Get the right creators to show it. | [`cmo-creator-shortlist`](cmo-creator-shortlist/SKILL.md), [`cmo-brief-writer`](cmo-brief-writer/SKILL.md), [`cmo-demo-script`](cmo-demo-script/SKILL.md), [`cmo-rate-check`](cmo-rate-check/SKILL.md) |
| Website | Turn developer visits into signups. | [`cmo-homepage-review`](cmo-homepage-review/SKILL.md), [`cmo-comparison-pages`](cmo-comparison-pages/SKILL.md), [`cmo-signup-flow`](cmo-signup-flow/SKILL.md), [`cmo-case-studies`](cmo-case-studies/SKILL.md) |
| Measurement | Set a target for every campaign. | [`cmo-campaign-targets`](cmo-campaign-targets/SKILL.md), [`cmo-signup-funnel`](cmo-signup-funnel/SKILL.md), [`cmo-signup-to-paid`](cmo-signup-to-paid/SKILL.md), [`cmo-management-deck`](cmo-management-deck/SKILL.md) |

### The Claude AI Search Lead

Missing when developers ask ChatGPT or Claude? Get named.

| Responsibility | What it does | Skills |
|:--|:--|:--|
| Prompt Research | Find what developers ask ChatGPT. | [`ai-search-prompt-finder`](ai-search-prompt-finder/SKILL.md), [`ai-search-buyer-questions`](ai-search-buyer-questions/SKILL.md), [`ai-search-intent-tiers`](ai-search-intent-tiers/SKILL.md), [`ai-search-prompt-clusters`](ai-search-prompt-clusters/SKILL.md) |
| Visibility | See where you're named each week. | [`ai-search-mention-tracker`](ai-search-mention-tracker/SKILL.md), [`ai-search-share-of-voice`](ai-search-share-of-voice/SKILL.md), [`ai-search-model-compare`](ai-search-model-compare/SKILL.md), [`ai-search-weekly-snapshot`](ai-search-weekly-snapshot/SKILL.md) |
| Citation Gaps | Find the pages AI trusts in your space. | [`ai-search-source-finder`](ai-search-source-finder/SKILL.md), [`ai-search-gap-report`](ai-search-gap-report/SKILL.md), [`ai-search-competitor-wins`](ai-search-competitor-wins/SKILL.md), [`ai-search-domain-list`](ai-search-domain-list/SKILL.md) |
| Answer Pages | Write pages AI can quote. | [`ai-search-answer-writer`](ai-search-answer-writer/SKILL.md), [`ai-search-faq-builder`](ai-search-faq-builder/SKILL.md), [`ai-search-comparison-pages`](ai-search-comparison-pages/SKILL.md), [`ai-search-glossary-pages`](ai-search-glossary-pages/SKILL.md) |
| Listicles | Get into the "best tools" lists. | [`ai-search-list-finder`](ai-search-list-finder/SKILL.md), [`ai-search-pitch-writer`](ai-search-pitch-writer/SKILL.md), [`ai-search-follow-up-drafts`](ai-search-follow-up-drafts/SKILL.md), [`ai-search-placement-tracker`](ai-search-placement-tracker/SKILL.md) |
| Reddit & Forums | AI answers pull from Reddit threads. | [`ai-search-cited-threads`](ai-search-cited-threads/SKILL.md), [`ai-search-reply-drafts`](ai-search-reply-drafts/SKILL.md), [`ai-search-subreddit-map`](ai-search-subreddit-map/SKILL.md), [`ai-search-rules-check`](ai-search-rules-check/SKILL.md) |
| Third-Party Sites | Show up on the sites models read. | [`ai-search-directory-listings`](ai-search-directory-listings/SKILL.md), [`ai-search-review-profiles`](ai-search-review-profiles/SKILL.md), [`ai-search-guest-posts`](ai-search-guest-posts/SKILL.md), [`ai-search-partner-pages`](ai-search-partner-pages/SKILL.md) |
| Site Fixes | Make your site easy for AI to read. | [`ai-search-crawl-check`](ai-search-crawl-check/SKILL.md), [`ai-search-llms-txt-writer`](ai-search-llms-txt-writer/SKILL.md), [`ai-search-schema-markup`](ai-search-schema-markup/SKILL.md), [`ai-search-internal-links`](ai-search-internal-links/SKILL.md) |
| Competitor Watch | Know why rivals get named first. | [`ai-search-rival-mentions`](ai-search-rival-mentions/SKILL.md), [`ai-search-source-overlap`](ai-search-source-overlap/SKILL.md), [`ai-search-claim-check`](ai-search-claim-check/SKILL.md), [`ai-search-alert-digest`](ai-search-alert-digest/SKILL.md) |
| Reporting | Track mentions apart from citations. | [`ai-search-mention-vs-cite`](ai-search-mention-vs-cite/SKILL.md), [`ai-search-prompt-scorecard`](ai-search-prompt-scorecard/SKILL.md), [`ai-search-30-day-readout`](ai-search-30-day-readout/SKILL.md), [`ai-search-exec-summary`](ai-search-exec-summary/SKILL.md) |

### The Claude Reddit Marketer

Tried Reddit and lost accounts as you scaled? Grow it safely.

| Responsibility | What it does | Skills |
|:--|:--|:--|
| Subreddit Map | Find where your buyers hang out. | [`reddit-subreddit-finder`](reddit-subreddit-finder/SKILL.md), [`reddit-audience-notes`](reddit-audience-notes/SKILL.md), [`reddit-rules-digest`](reddit-rules-digest/SKILL.md), [`reddit-posting-windows`](reddit-posting-windows/SKILL.md) |
| Account Health | Scale up without losing accounts. | [`reddit-karma-plan`](reddit-karma-plan/SKILL.md), [`reddit-account-warmup`](reddit-account-warmup/SKILL.md), [`reddit-activity-mix`](reddit-activity-mix/SKILL.md), [`reddit-ban-watch`](reddit-ban-watch/SKILL.md) |
| Thread Watch | Catch questions while they're fresh. | [`reddit-keyword-alerts`](reddit-keyword-alerts/SKILL.md), [`reddit-daily-digest`](reddit-daily-digest/SKILL.md), [`reddit-intent-score`](reddit-intent-score/SKILL.md), [`reddit-reply-queue`](reddit-reply-queue/SKILL.md) |
| Replies | Answer first, mention the product last. | [`reddit-reply-drafts`](reddit-reply-drafts/SKILL.md), [`reddit-tone-check`](reddit-tone-check/SKILL.md), [`reddit-disclosure-lines`](reddit-disclosure-lines/SKILL.md), [`reddit-follow-ups`](reddit-follow-ups/SKILL.md) |
| Original Posts | Post things the community upvotes. | [`reddit-post-ideas`](reddit-post-ideas/SKILL.md), [`reddit-title-tester`](reddit-title-tester/SKILL.md), [`reddit-data-posts`](reddit-data-posts/SKILL.md), [`reddit-build-logs`](reddit-build-logs/SKILL.md) |
| AMAs + Launches | Run AMAs and launch posts well. | [`reddit-ama-plan`](reddit-ama-plan/SKILL.md), [`reddit-mod-outreach`](reddit-mod-outreach/SKILL.md), [`reddit-question-prep`](reddit-question-prep/SKILL.md), [`reddit-launch-thread`](reddit-launch-thread/SKILL.md) |
| AI Answers | AI tools quote Reddit. Be in the thread. | [`reddit-cited-threads`](reddit-cited-threads/SKILL.md), [`reddit-prompt-overlap`](reddit-prompt-overlap/SKILL.md), [`reddit-answer-updates`](reddit-answer-updates/SKILL.md), [`reddit-citation-tracker`](reddit-citation-tracker/SKILL.md) |
| Mentions | Hear what people say about you. | [`reddit-brand-mentions`](reddit-brand-mentions/SKILL.md), [`reddit-sentiment-check`](reddit-sentiment-check/SKILL.md), [`reddit-rival-mentions`](reddit-rival-mentions/SKILL.md), [`reddit-support-handoff`](reddit-support-handoff/SKILL.md) |
| Safety | Stay inside every subreddit's rules. | [`reddit-rules-check`](reddit-rules-check/SKILL.md), [`reddit-removal-log`](reddit-removal-log/SKILL.md), [`reddit-ban-recovery`](reddit-ban-recovery/SKILL.md), [`reddit-cadence-guard`](reddit-cadence-guard/SKILL.md) |
| Reporting | Count the leads Reddit sends you. | [`reddit-lead-tracker`](reddit-lead-tracker/SKILL.md), [`reddit-referral-traffic`](reddit-referral-traffic/SKILL.md), [`reddit-weekly-report`](reddit-weekly-report/SKILL.md), [`reddit-upvote-trends`](reddit-upvote-trends/SKILL.md) |

### The Claude GitHub Marketer

Need more examples than your team can write? Ship them every week.

| Responsibility | What it does | Skills |
|:--|:--|:--|
| Repo Strategy | Pick the repos that drive adoption. | [`github-repo-audit`](github-repo-audit/SKILL.md), [`github-use-case-map`](github-use-case-map/SKILL.md), [`github-naming-check`](github-naming-check/SKILL.md), [`github-repo-roadmap`](github-repo-roadmap/SKILL.md) |
| READMEs | Make the first screen sell the repo. | [`github-readme-rewrite`](github-readme-rewrite/SKILL.md), [`github-badge-setup`](github-badge-setup/SKILL.md), [`github-demo-gif-plan`](github-demo-gif-plan/SKILL.md), [`github-quickstart-block`](github-quickstart-block/SKILL.md) |
| Example Repos | More examples than your team can ship. | [`github-starter-kits`](github-starter-kits/SKILL.md), [`github-sample-apps`](github-sample-apps/SKILL.md), [`github-use-case-repos`](github-use-case-repos/SKILL.md), [`github-integration-demos`](github-integration-demos/SKILL.md) |
| Code Samples | Keep every snippet working. | [`github-snippet-tests`](github-snippet-tests/SKILL.md), [`github-version-bumps`](github-version-bumps/SKILL.md), [`github-broken-link-check`](github-broken-link-check/SKILL.md), [`github-language-ports`](github-language-ports/SKILL.md) |
| Discovery | Get repos found on GitHub and in AI. | [`github-topic-tags`](github-topic-tags/SKILL.md), [`github-awesome-lists`](github-awesome-lists/SKILL.md), [`github-search-keywords`](github-search-keywords/SKILL.md), [`github-repo-seo`](github-repo-seo/SKILL.md) |
| Releases | Turn each release into news. | [`github-release-notes`](github-release-notes/SKILL.md), [`github-changelog-posts`](github-changelog-posts/SKILL.md), [`github-social-posts`](github-social-posts/SKILL.md), [`github-upgrade-guides`](github-upgrade-guides/SKILL.md) |
| Contributors | Make first PRs easy and welcome. | [`github-good-first-issues`](github-good-first-issues/SKILL.md), [`github-contributing-guide`](github-contributing-guide/SKILL.md), [`github-pr-templates`](github-pr-templates/SKILL.md), [`github-shoutouts`](github-shoutouts/SKILL.md) |
| Issues & Asks | Answer fast and spot feature asks. | [`github-issue-triage`](github-issue-triage/SKILL.md), [`github-reply-drafts`](github-reply-drafts/SKILL.md), [`github-issue-faq`](github-issue-faq/SKILL.md), [`github-feature-votes`](github-feature-votes/SKILL.md) |
| Distribution | Share repos where builders look. | [`github-show-hn-draft`](github-show-hn-draft/SKILL.md), [`github-reddit-posts`](github-reddit-posts/SKILL.md), [`github-dev-to-posts`](github-dev-to-posts/SKILL.md), [`github-newsletter-pitch`](github-newsletter-pitch/SKILL.md) |
| Metrics | Track stars, forks and signups. | [`github-star-tracker`](github-star-tracker/SKILL.md), [`github-referral-traffic`](github-referral-traffic/SKILL.md), [`github-stargazer-list`](github-stargazer-list/SKILL.md), [`github-weekly-report`](github-weekly-report/SKILL.md) |

### The Claude Head of DevRel

No DevRel hire yet? Cover the work from today.

| Responsibility | What it does | Skills |
|:--|:--|:--|
| Developer Research | Learn what developers struggle with. | [`devrel-interview-guide`](devrel-interview-guide/SKILL.md), [`devrel-survey-builder`](devrel-survey-builder/SKILL.md), [`devrel-pain-map`](devrel-pain-map/SKILL.md), [`devrel-persona-notes`](devrel-persona-notes/SKILL.md) |
| Content | Write the use cases developers ask for. | [`devrel-tutorial-drafts`](devrel-tutorial-drafts/SKILL.md), [`devrel-use-case-posts`](devrel-use-case-posts/SKILL.md), [`devrel-code-walkthroughs`](devrel-code-walkthroughs/SKILL.md), [`devrel-series-plan`](devrel-series-plan/SKILL.md) |
| Talks & Events | Get on stage at the right events. | [`devrel-event-shortlist`](devrel-event-shortlist/SKILL.md), [`devrel-cfp-abstracts`](devrel-cfp-abstracts/SKILL.md), [`devrel-slide-outline`](devrel-slide-outline/SKILL.md), [`devrel-booth-plan`](devrel-booth-plan/SKILL.md) |
| Demos | Show the product working in minutes. | [`devrel-demo-script`](devrel-demo-script/SKILL.md), [`devrel-live-coding-plan`](devrel-live-coding-plan/SKILL.md), [`devrel-demo-repos`](devrel-demo-repos/SKILL.md), [`devrel-q-and-a-prep`](devrel-q-and-a-prep/SKILL.md) |
| Community | Keep your Discord and forums lively. | [`devrel-welcome-flow`](devrel-welcome-flow/SKILL.md), [`devrel-weekly-prompts`](devrel-weekly-prompts/SKILL.md), [`devrel-faq-drafts`](devrel-faq-drafts/SKILL.md), [`devrel-mod-guide`](devrel-mod-guide/SKILL.md) |
| Champions | Turn your best users into speakers. | [`devrel-champion-list`](devrel-champion-list/SKILL.md), [`devrel-program-guide`](devrel-program-guide/SKILL.md), [`devrel-swag-plan`](devrel-swag-plan/SKILL.md), [`devrel-spotlight-posts`](devrel-spotlight-posts/SKILL.md) |
| Feedback Loop | Bring developer pain back to product. | [`devrel-feedback-log`](devrel-feedback-log/SKILL.md), [`devrel-bug-digest`](devrel-bug-digest/SKILL.md), [`devrel-feature-asks`](devrel-feature-asks/SKILL.md), [`devrel-product-notes`](devrel-product-notes/SKILL.md) |
| Docs Partnership | Fix the docs developers complain about. | [`devrel-docs-gap-finder`](devrel-docs-gap-finder/SKILL.md), [`devrel-quickstart-test`](devrel-quickstart-test/SKILL.md), [`devrel-example-fixes`](devrel-example-fixes/SKILL.md), [`devrel-docs-pr-drafts`](devrel-docs-pr-drafts/SKILL.md) |
| Social | Post where developers scroll. | [`devrel-x-threads`](devrel-x-threads/SKILL.md), [`devrel-linkedin-posts`](devrel-linkedin-posts/SKILL.md), [`devrel-clip-finder`](devrel-clip-finder/SKILL.md), [`devrel-reply-drafts`](devrel-reply-drafts/SKILL.md) |
| Impact | Show management what DevRel moved. | [`devrel-monthly-report`](devrel-monthly-report/SKILL.md), [`devrel-event-roi`](devrel-event-roi/SKILL.md), [`devrel-content-reach`](devrel-content-reach/SKILL.md), [`devrel-signup-credit`](devrel-signup-credit/SKILL.md) |

### The Claude Content Engineer

Need a lot of technical content, fast? Write it with this.

| Responsibility | What it does | Skills |
|:--|:--|:--|
| Topic Research | Find the use cases developers search for. | [`content-keyword-finder`](content-keyword-finder/SKILL.md), [`content-use-case-mining`](content-use-case-mining/SKILL.md), [`content-topic-clusters`](content-topic-clusters/SKILL.md), [`content-gap-finder`](content-gap-finder/SKILL.md) |
| Briefs | Hand writers a clear plan. | [`content-brief-builder`](content-brief-builder/SKILL.md), [`content-outline-drafts`](content-outline-drafts/SKILL.md), [`content-sme-questions`](content-sme-questions/SKILL.md), [`content-angle-picker`](content-angle-picker/SKILL.md) |
| Tutorials | Teach a real task, end to end. | [`content-tutorial-drafts`](content-tutorial-drafts/SKILL.md), [`content-step-checker`](content-step-checker/SKILL.md), [`content-screenshot-list`](content-screenshot-list/SKILL.md), [`content-repo-companion`](content-repo-companion/SKILL.md) |
| Code Quality | Make sure every snippet runs. | [`content-code-runner`](content-code-runner/SKILL.md), [`content-version-check`](content-version-check/SKILL.md), [`content-lint-pass`](content-lint-pass/SKILL.md), [`content-output-capture`](content-output-capture/SKILL.md) |
| Comparisons | Win the "X vs Y" searches. | [`content-versus-pages`](content-versus-pages/SKILL.md), [`content-alternatives-pages`](content-alternatives-pages/SKILL.md), [`content-feature-tables`](content-feature-tables/SKILL.md), [`content-fair-claims-check`](content-fair-claims-check/SKILL.md) |
| Distribution | Get people talking about each post. | [`content-social-cuts`](content-social-cuts/SKILL.md), [`content-newsletter-pitch`](content-newsletter-pitch/SKILL.md), [`content-reddit-angles`](content-reddit-angles/SKILL.md), [`content-syndication`](content-syndication/SKILL.md) |
| SEO & AI | Rank in Google and get cited by AI. | [`content-on-page-check`](content-on-page-check/SKILL.md), [`content-internal-links`](content-internal-links/SKILL.md), [`content-schema-markup`](content-schema-markup/SKILL.md), [`content-ai-citation-check`](content-ai-citation-check/SKILL.md) |
| Refresh | Keep old posts accurate and ranking. | [`content-decay-finder`](content-decay-finder/SKILL.md), [`content-refresh-plan`](content-refresh-plan/SKILL.md), [`content-version-updates`](content-version-updates/SKILL.md), [`content-redirect-map`](content-redirect-map/SKILL.md) |
| Founder Voice | Turn founder ideas into posts. | [`content-interview-to-post`](content-interview-to-post/SKILL.md), [`content-ghostwriting`](content-ghostwriting/SKILL.md), [`content-opinion-pieces`](content-opinion-pieces/SKILL.md), [`content-talk-to-blog`](content-talk-to-blog/SKILL.md) |
| Measurement | Tie each post to signups. | [`content-content-report`](content-content-report/SKILL.md), [`content-assisted-signups`](content-assisted-signups/SKILL.md), [`content-top-pages`](content-top-pages/SKILL.md), [`content-refresh-queue`](content-refresh-queue/SKILL.md) |

### The Claude Docs Lead

Developers stall before "hello world"? Fix the docs first.

| Responsibility | What it does | Skills |
|:--|:--|:--|
| Docs Audit | Find where developers get stuck. | [`docs-gap-finder`](docs-gap-finder/SKILL.md), [`docs-search-logs`](docs-search-logs/SKILL.md), [`docs-drop-off-map`](docs-drop-off-map/SKILL.md), [`docs-support-themes`](docs-support-themes/SKILL.md) |
| Quickstarts | Get to "hello world" in five minutes. | [`docs-quickstart-writer`](docs-quickstart-writer/SKILL.md), [`docs-first-run-test`](docs-first-run-test/SKILL.md), [`docs-copy-paste-check`](docs-copy-paste-check/SKILL.md), [`docs-env-setup`](docs-env-setup/SKILL.md) |
| API Reference | Show what each endpoint is for. | [`docs-endpoint-pages`](docs-endpoint-pages/SKILL.md), [`docs-api-use-cases`](docs-api-use-cases/SKILL.md), [`docs-error-codes`](docs-error-codes/SKILL.md), [`docs-auth-guide`](docs-auth-guide/SKILL.md) |
| Guides | Teach the jobs people hire you for. | [`docs-use-case-guides`](docs-use-case-guides/SKILL.md), [`docs-how-to-drafts`](docs-how-to-drafts/SKILL.md), [`docs-migration-guides`](docs-migration-guides/SKILL.md), [`docs-concept-pages`](docs-concept-pages/SKILL.md) |
| Code Samples | Ship samples in every language. | [`docs-sample-writer`](docs-sample-writer/SKILL.md), [`docs-language-ports`](docs-language-ports/SKILL.md), [`docs-snippet-tests`](docs-snippet-tests/SKILL.md), [`docs-sdk-examples`](docs-sdk-examples/SKILL.md) |
| Structure | Make docs easy to scan and search. | [`docs-nav-review`](docs-nav-review/SKILL.md), [`docs-page-templates`](docs-page-templates/SKILL.md), [`docs-search-tuning`](docs-search-tuning/SKILL.md), [`docs-style-guide`](docs-style-guide/SKILL.md) |
| Changelog | Tell users what changed and why. | [`docs-release-notes`](docs-release-notes/SKILL.md), [`docs-breaking-changes`](docs-breaking-changes/SKILL.md), [`docs-upgrade-guides`](docs-upgrade-guides/SKILL.md), [`docs-deprecations`](docs-deprecations/SKILL.md) |
| Docs for AI | Get your docs into AI answers. | [`docs-llms-txt`](docs-llms-txt/SKILL.md), [`docs-markdown-export`](docs-markdown-export/SKILL.md), [`docs-agent-snippets`](docs-agent-snippets/SKILL.md), [`docs-ai-answer-check`](docs-ai-answer-check/SKILL.md) |
| Feedback | Fix what readers flag. | [`docs-page-ratings`](docs-page-ratings/SKILL.md), [`docs-comment-triage`](docs-comment-triage/SKILL.md), [`docs-issue-links`](docs-issue-links/SKILL.md), [`docs-fix-queue`](docs-fix-queue/SKILL.md) |
| Docs Metrics | Show docs moving activation. | [`docs-docs-report`](docs-docs-report/SKILL.md), [`docs-time-to-hello`](docs-time-to-hello/SKILL.md), [`docs-search-misses`](docs-search-misses/SKILL.md), [`docs-ticket-deflection`](docs-ticket-deflection/SKILL.md) |

### The Claude Launch Lead

Launching or coming out of stealth? Make sure people hear it.

| Responsibility | What it does | Skills |
|:--|:--|:--|
| Launch Plan | Set a target before you ship. | [`launch-launch-brief`](launch-launch-brief/SKILL.md), [`launch-date-picker`](launch-date-picker/SKILL.md), [`launch-launch-targets`](launch-launch-targets/SKILL.md), [`launch-risk-list`](launch-risk-list/SKILL.md) |
| Story | Say what's new in one line. | [`launch-headline-options`](launch-headline-options/SKILL.md), [`launch-one-liner-tester`](launch-one-liner-tester/SKILL.md), [`launch-demo-story`](launch-demo-story/SKILL.md), [`launch-faq-prep`](launch-faq-prep/SKILL.md) |
| Assets | Have every asset ready a week early. | [`launch-video-script`](launch-video-script/SKILL.md), [`launch-screenshot-list`](launch-screenshot-list/SKILL.md), [`launch-launch-blog`](launch-launch-blog/SKILL.md), [`launch-docs-updates`](launch-docs-updates/SKILL.md) |
| Product Hunt | Run launch day without scrambling. | [`launch-listing-copy`](launch-listing-copy/SKILL.md), [`launch-maker-comment`](launch-maker-comment/SKILL.md), [`launch-hunter-outreach`](launch-hunter-outreach/SKILL.md), [`launch-hour-by-hour`](launch-hour-by-hour/SKILL.md) |
| Hacker News | Post a Show HN people engage with. | [`launch-show-hn-draft`](launch-show-hn-draft/SKILL.md), [`launch-comment-prep`](launch-comment-prep/SKILL.md), [`launch-timing-check`](launch-timing-check/SKILL.md), [`launch-reply-drafts`](launch-reply-drafts/SKILL.md) |
| Community | Get people talking about it. | [`launch-supporter-list`](launch-supporter-list/SKILL.md), [`launch-ask-messages`](launch-ask-messages/SKILL.md), [`launch-reddit-thread`](launch-reddit-thread/SKILL.md), [`launch-discord-post`](launch-discord-post/SKILL.md) |
| Press & Creators | Reach past what your PR agency covers. | [`launch-press-list`](launch-press-list/SKILL.md), [`launch-pitch-emails`](launch-pitch-emails/SKILL.md), [`launch-creator-briefs`](launch-creator-briefs/SKILL.md), [`launch-embargo-notes`](launch-embargo-notes/SKILL.md) |
| Social | Fill the feeds on launch day. | [`launch-launch-thread`](launch-launch-thread/SKILL.md), [`launch-linkedin-posts`](launch-linkedin-posts/SKILL.md), [`launch-clip-cuts`](launch-clip-cuts/SKILL.md), [`launch-founder-post`](launch-founder-post/SKILL.md) |
| Website | Get the site ready for traffic. | [`launch-launch-page`](launch-launch-page/SKILL.md), [`launch-signup-check`](launch-signup-check/SKILL.md), [`launch-pricing-update`](launch-pricing-update/SKILL.md), [`launch-banner-copy`](launch-banner-copy/SKILL.md) |
| Recap | Show the signups from launch week. | [`launch-launch-report`](launch-launch-report/SKILL.md), [`launch-signup-spike`](launch-signup-spike/SKILL.md), [`launch-lessons-doc`](launch-lessons-doc/SKILL.md), [`launch-follow-up-plan`](launch-follow-up-plan/SKILL.md) |

### The Claude Creator Manager

Need reach beyond your PR agency? Use the creators developers watch.

| Responsibility | What it does | Skills |
|:--|:--|:--|
| Creator Search | Find creators your buyers watch. | [`creators-channel-finder`](creators-channel-finder/SKILL.md), [`creators-audience-check`](creators-audience-check/SKILL.md), [`creators-niche-map`](creators-niche-map/SKILL.md), [`creators-shortlist`](creators-shortlist/SKILL.md) |
| Vetting | Check reach, fit and past sponsors. | [`creators-view-checker`](creators-view-checker/SKILL.md), [`creators-fit-score`](creators-fit-score/SKILL.md), [`creators-sponsor-history`](creators-sponsor-history/SKILL.md), [`creators-red-flags`](creators-red-flags/SKILL.md) |
| Outreach | Pitch creators in their own style. | [`creators-dm-drafts`](creators-dm-drafts/SKILL.md), [`creators-email-pitches`](creators-email-pitches/SKILL.md), [`creators-follow-ups`](creators-follow-ups/SKILL.md), [`creators-reply-tracker`](creators-reply-tracker/SKILL.md) |
| Pricing | Know the cost before you commit. | [`creators-rate-check`](creators-rate-check/SKILL.md), [`creators-budget-plan`](creators-budget-plan/SKILL.md), [`creators-cpm-math`](creators-cpm-math/SKILL.md), [`creators-pilot-deals`](creators-pilot-deals/SKILL.md) |
| Briefs | Give creators what they need to start. | [`creators-brief-writer`](creators-brief-writer/SKILL.md), [`creators-talking-points`](creators-talking-points/SKILL.md), [`creators-demo-access`](creators-demo-access/SKILL.md), [`creators-do-and-don-t`](creators-do-and-don-t/SKILL.md) |
| Scripts | Review scripts before filming. | [`creators-script-review`](creators-script-review/SKILL.md), [`creators-claim-check`](creators-claim-check/SKILL.md), [`creators-hook-options`](creators-hook-options/SKILL.md), [`creators-cta-check`](creators-cta-check/SKILL.md) |
| Formats | Pick the right format for each creator. | [`creators-dedicated-video`](creators-dedicated-video/SKILL.md), [`creators-shorts-plan`](creators-shorts-plan/SKILL.md), [`creators-newsletter-ads`](creators-newsletter-ads/SKILL.md), [`creators-live-streams`](creators-live-streams/SKILL.md) |
| Tracking | Count the signups from each video. | [`creators-utm-links`](creators-utm-links/SKILL.md), [`creators-promo-codes`](creators-promo-codes/SKILL.md), [`creators-view-tracker`](creators-view-tracker/SKILL.md), [`creators-signup-credit`](creators-signup-credit/SKILL.md) |
| Repurposing | Get more from every creator video. | [`creators-clip-cuts`](creators-clip-cuts/SKILL.md), [`creators-paid-boosts`](creators-paid-boosts/SKILL.md), [`creators-social-reposts`](creators-social-reposts/SKILL.md), [`creators-site-embeds`](creators-site-embeds/SKILL.md) |
| Relationships | Keep the best creators coming back. | [`creators-creator-crm`](creators-creator-crm/SKILL.md), [`creators-renewal-plan`](creators-renewal-plan/SKILL.md), [`creators-thank-you-notes`](creators-thank-you-notes/SKILL.md), [`creators-repeat-deals`](creators-repeat-deals/SKILL.md) |

### The Claude Head of Growth

Want 3× signups and to know who pays? Track it from day one.

| Responsibility | What it does | Skills |
|:--|:--|:--|
| Growth Model | Set a number for every channel. | [`growth-funnel-map`](growth-funnel-map/SKILL.md), [`growth-channel-targets`](growth-channel-targets/SKILL.md), [`growth-north-star-metric`](growth-north-star-metric/SKILL.md), [`growth-goal-tree`](growth-goal-tree/SKILL.md) |
| Activation | Get new signups to value fast. | [`growth-onboarding-audit`](growth-onboarding-audit/SKILL.md), [`growth-aha-moment-finder`](growth-aha-moment-finder/SKILL.md), [`growth-checklist-copy`](growth-checklist-copy/SKILL.md), [`growth-empty-states`](growth-empty-states/SKILL.md) |
| Signup Flow | Take the friction out of signing up. | [`growth-form-audit`](growth-form-audit/SKILL.md), [`growth-sso-check`](growth-sso-check/SKILL.md), [`growth-drop-off-report`](growth-drop-off-report/SKILL.md), [`growth-welcome-email`](growth-welcome-email/SKILL.md) |
| Pricing | Price so the right buyers say yes. | [`growth-pricing-page`](growth-pricing-page/SKILL.md), [`growth-plan-tester`](growth-plan-tester/SKILL.md), [`growth-usage-limits`](growth-usage-limits/SKILL.md), [`growth-upgrade-prompts`](growth-upgrade-prompts/SKILL.md) |
| Lifecycle | Send the right email at the right step. | [`growth-onboarding-emails`](growth-onboarding-emails/SKILL.md), [`growth-nudge-drafts`](growth-nudge-drafts/SKILL.md), [`growth-winback-emails`](growth-winback-emails/SKILL.md), [`growth-weekly-digest`](growth-weekly-digest/SKILL.md) |
| Paid | Turn ad spend into qualified leads. | [`growth-ad-copy`](growth-ad-copy/SKILL.md), [`growth-channel-tests`](growth-channel-tests/SKILL.md), [`growth-budget-pacing`](growth-budget-pacing/SKILL.md), [`growth-lead-quality`](growth-lead-quality/SKILL.md) |
| Landing Pages | Turn visits into signups. | [`growth-page-drafts`](growth-page-drafts/SKILL.md), [`growth-headline-tests`](growth-headline-tests/SKILL.md), [`growth-proof-blocks`](growth-proof-blocks/SKILL.md), [`growth-form-copy`](growth-form-copy/SKILL.md) |
| Experiments | Test ideas and keep what wins. | [`growth-test-backlog`](growth-test-backlog/SKILL.md), [`growth-test-design`](growth-test-design/SKILL.md), [`growth-sample-sizer`](growth-sample-sizer/SKILL.md), [`growth-readout-writer`](growth-readout-writer/SKILL.md) |
| Product-Led Sales | Spot enterprise accounts early. | [`growth-pql-scoring`](growth-pql-scoring/SKILL.md), [`growth-account-alerts`](growth-account-alerts/SKILL.md), [`growth-handoff-notes`](growth-handoff-notes/SKILL.md), [`growth-expansion-signals`](growth-expansion-signals/SKILL.md) |
| Analytics | See how many signups turn paid. | [`growth-signup-to-paid`](growth-signup-to-paid/SKILL.md), [`growth-cohort-report`](growth-cohort-report/SKILL.md), [`growth-event-audit`](growth-event-audit/SKILL.md), [`growth-board-slide`](growth-board-slide/SKILL.md) |

### The Claude GTM Co-founder

Selling it yourself, with no GTM team? Run it with this.

| Responsibility | What it does | Skills |
|:--|:--|:--|
| ICP | Pick the first buyers worth chasing. | [`gtm-buyer-profile`](gtm-buyer-profile/SKILL.md), [`gtm-account-list`](gtm-account-list/SKILL.md), [`gtm-persona-notes`](gtm-persona-notes/SKILL.md), [`gtm-fit-scoring`](gtm-fit-scoring/SKILL.md) |
| Positioning | Explain it so a buyer gets it fast. | [`gtm-one-liner-tester`](gtm-one-liner-tester/SKILL.md), [`gtm-category-pick`](gtm-category-pick/SKILL.md), [`gtm-proof-points`](gtm-proof-points/SKILL.md), [`gtm-homepage-copy`](gtm-homepage-copy/SKILL.md) |
| Pricing | Offer a pilot buyers can say yes to. | [`gtm-pricing-models`](gtm-pricing-models/SKILL.md), [`gtm-tier-builder`](gtm-tier-builder/SKILL.md), [`gtm-pilot-offers`](gtm-pilot-offers/SKILL.md), [`gtm-price-tests`](gtm-price-tests/SKILL.md) |
| Founder Sales | Book calls and run them well. | [`gtm-outbound-drafts`](gtm-outbound-drafts/SKILL.md), [`gtm-call-prep`](gtm-call-prep/SKILL.md), [`gtm-call-notes`](gtm-call-notes/SKILL.md), [`gtm-proposal-drafts`](gtm-proposal-drafts/SKILL.md) |
| First Customers | Win the first ten and keep them. | [`gtm-design-partners`](gtm-design-partners/SKILL.md), [`gtm-pilot-plan`](gtm-pilot-plan/SKILL.md), [`gtm-success-plan`](gtm-success-plan/SKILL.md), [`gtm-case-studies`](gtm-case-studies/SKILL.md) |
| Launch | Make noise every time you ship. | [`gtm-launch-plan`](gtm-launch-plan/SKILL.md), [`gtm-show-hn-draft`](gtm-show-hn-draft/SKILL.md), [`gtm-product-hunt-kit`](gtm-product-hunt-kit/SKILL.md), [`gtm-launch-email`](gtm-launch-email/SKILL.md) |
| Content | Post what your buyers read. | [`gtm-founder-posts`](gtm-founder-posts/SKILL.md), [`gtm-technical-blogs`](gtm-technical-blogs/SKILL.md), [`gtm-newsletter`](gtm-newsletter/SKILL.md), [`gtm-podcast-pitches`](gtm-podcast-pitches/SKILL.md) |
| Community | Be useful where developers gather. | [`gtm-thread-watch`](gtm-thread-watch/SKILL.md), [`gtm-reply-drafts`](gtm-reply-drafts/SKILL.md), [`gtm-discord-setup`](gtm-discord-setup/SKILL.md), [`gtm-event-picks`](gtm-event-picks/SKILL.md) |
| Fundraising | Turn traction into a raise. | [`gtm-investor-list`](gtm-investor-list/SKILL.md), [`gtm-update-writer`](gtm-update-writer/SKILL.md), [`gtm-deck-review`](gtm-deck-review/SKILL.md), [`gtm-data-room`](gtm-data-room/SKILL.md) |
| First Hires | Hire your first GTM people well. | [`gtm-role-scorecard`](gtm-role-scorecard/SKILL.md), [`gtm-job-post`](gtm-job-post/SKILL.md), [`gtm-interview-kit`](gtm-interview-kit/SKILL.md), [`gtm-30-60-90-plan`](gtm-30-60-90-plan/SKILL.md) |

### The Claude Chief of Staff

Too many calls, proposals and follow-ups? Hand them off.

| Responsibility | What it does | Skills |
|:--|:--|:--|
| Priorities | Keep the week on what matters. | [`chief-weekly-plan`](chief-weekly-plan/SKILL.md), [`chief-priority-check`](chief-priority-check/SKILL.md), [`chief-calendar-audit`](chief-calendar-audit/SKILL.md), [`chief-say-no-drafts`](chief-say-no-drafts/SKILL.md) |
| Inbox | Clear the inbox before lunch. | [`chief-inbox-triage`](chief-inbox-triage/SKILL.md), [`chief-reply-drafts`](chief-reply-drafts/SKILL.md), [`chief-follow-up-nudges`](chief-follow-up-nudges/SKILL.md), [`chief-vip-alerts`](chief-vip-alerts/SKILL.md) |
| Meetings | Walk into every call prepared. | [`chief-meeting-prep`](chief-meeting-prep/SKILL.md), [`chief-agenda-writer`](chief-agenda-writer/SKILL.md), [`chief-call-notes`](chief-call-notes/SKILL.md), [`chief-action-items`](chief-action-items/SKILL.md) |
| Team Rhythm | Run standups, one-on-ones and reviews. | [`chief-standup-digest`](chief-standup-digest/SKILL.md), [`chief-one-on-one-prep`](chief-one-on-one-prep/SKILL.md), [`chief-okr-tracker`](chief-okr-tracker/SKILL.md), [`chief-review-drafts`](chief-review-drafts/SKILL.md) |
| Hiring | Hire faster and keep the bar high. | [`chief-role-scorecard`](chief-role-scorecard/SKILL.md), [`chief-job-posts`](chief-job-posts/SKILL.md), [`chief-candidate-notes`](chief-candidate-notes/SKILL.md), [`chief-offer-drafts`](chief-offer-drafts/SKILL.md) |
| Finance | Know your runway every week. | [`chief-cash-report`](chief-cash-report/SKILL.md), [`chief-invoice-chaser`](chief-invoice-chaser/SKILL.md), [`chief-spend-review`](chief-spend-review/SKILL.md), [`chief-runway-model`](chief-runway-model/SKILL.md) |
| Clients | Show every client results each month. | [`chief-account-health`](chief-account-health/SKILL.md), [`chief-monthly-readout`](chief-monthly-readout/SKILL.md), [`chief-renewal-watch`](chief-renewal-watch/SKILL.md), [`chief-qbr-prep`](chief-qbr-prep/SKILL.md) |
| Investors | Keep investors in the loop. | [`chief-monthly-update`](chief-monthly-update/SKILL.md), [`chief-board-pack`](chief-board-pack/SKILL.md), [`chief-metrics-sheet`](chief-metrics-sheet/SKILL.md), [`chief-intro-requests`](chief-intro-requests/SKILL.md) |
| Deals | Send the proposal the day of the call. | [`chief-proposal-drafts`](chief-proposal-drafts/SKILL.md), [`chief-pricing-options`](chief-pricing-options/SKILL.md), [`chief-pipeline-check`](chief-pipeline-check/SKILL.md), [`chief-deal-notes`](chief-deal-notes/SKILL.md) |
| Weekly Review | Close the week and plan the next. | [`chief-week-recap`](chief-week-recap/SKILL.md), [`chief-wins-log`](chief-wins-log/SKILL.md), [`chief-blockers-list`](chief-blockers-list/SKILL.md), [`chief-next-week-plan`](chief-next-week-plan/SKILL.md) |
