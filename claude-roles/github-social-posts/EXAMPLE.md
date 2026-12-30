# Example run: Social Posts

A recorded run of `/github-social-posts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the social posts for the Lattice v1.0.0-rc1 release candidate: X, LinkedIn, Bluesky and Mastodon, plus a thread and a schedule. The team account will post them.

## The result

# Social posts: Lattice v1.0.0-rc1 (based on sample data, FICTIONAL product)

File name per skill: `releases/social-posts-v1.0.0-rc1-2026-12-29.md`

The release URL below is FICTIONAL and was not opened: https://github.com/lattice-sample/lattice/releases/tag/v1.0.0-rc1 . Social handles for the project and contributors were not supplied, so nobody is tagged. Contributors are named by their GitHub handles in plain text. This is a release candidate and every post says so. The "about 3x faster" benchmark in the change list has no method in the input, so it is not used.

## Limits checked (pages opened 2026-12-29)

| Network | Limit used | Source opened |
| --- | --- | --- |
| X | 280 weighted characters; every URL counts 23; emoji and CJK count 2; hashtags count normally | https://docs.x.com/fundamentals/counting-characters |
| Mastodon | default 500 characters; every link counts 23; the docs say "default", so an instance may differ; alt text can be added by editing media | https://docs.joinmastodon.org/user/posting/ |
| Bluesky | post `text` maxGraphemes 300 (maxLength 3000); images carry an `alt` string in the embed | https://github.com/bluesky-social/atproto/blob/main/packages/pds/lexicons/app/bsky/feed/post.json and https://docs.bsky.app/docs/advanced-guides/posts (the latter opened via its mirror https://bsky.network/docs/advanced-guides/posts/) |
| LinkedIn | posts up to 3,000 characters; longer text should be an article | https://www.linkedin.com/help/linkedin/answer/a528176 |

LinkedIn's help page also says excessive post creation that looks like automation may reduce visibility. The schedule below is therefore small and manual. The 600 to 1,000 character range for LinkedIn is the skill's house range, not a platform rule.

## X: three variants (one hashtag max each)

**A. Feature demo**

```text
Lattice v1.0.0-rc1 (release candidate) adds a shadow run: `lattice plan --shadow` runs your migration on a copy of the database and reports lock risk and estimated duration before you apply anything.

https://github.com/lattice-sample/lattice/releases/tag/v1.0.0-rc1

#database
```

**B. Problem first**

```text
A migration looks fine in review, then holds a lock in production. Lattice v1.0.0-rc1 (release candidate) can show lock risk and estimated duration from a copy first: lattice plan --shadow

https://github.com/lattice-sample/lattice/releases/tag/v1.0.0-rc1

#postgres
```

**C. Contributor thanks**

```text
Thanks to the GitHub contributors on Lattice v1.0.0-rc1 (release candidate): contrib-ana for advisory lock detection in plan, contrib-ben for the fix to plan hanging on 50M+ row tables, contrib-chen for the quickstart rewrite (first PR).

https://github.com/lattice-sample/lattice/releases/tag/v1.0.0-rc1
```

## LinkedIn

Link at the end (house style assumed; no style was given).

```text
A migration that looked safe in review can still hold a lock in production, and the pull request rarely shows for how long.

Lattice is an open source CLI that runs database migrations safely (PostgreSQL and MySQL, SQLite in beta). Version 1.0.0-rc1 is out as a release candidate, and the main addition is a shadow run.

What shipped:
- lattice plan --shadow runs your migration against a copy of the database and reports lock risk and estimated duration
- PostgreSQL advisory locks now show up in plan output
- plan no longer hangs on tables over 50M rows
- MySQL rollback restores column defaults

Heads up before you try it: the config key db_url is now database.url, the minimum Go version is 1.22, and lattice run is renamed lattice apply (run still works with a warning until 1.2).

To try it, run lattice plan --shadow on a staging copy and tell us what the report got right or missed.

Release notes: https://github.com/lattice-sample/lattice/releases/tag/v1.0.0-rc1
```

## Bluesky

```text
Lattice v1.0.0-rc1 (release candidate): lattice plan --shadow runs a migration on a copy of your database and reports lock risk and estimated duration before you apply it. Breaking: db_url is now database.url, Go 1.22 minimum.

https://github.com/lattice-sample/lattice/releases/tag/v1.0.0-rc1
```

Image alt text (if the GIF is attached): see the Image section.

## Mastodon

Hashtags at the end. Check the home instance limit before posting; 500 is the documented default.

```text
Lattice v1.0.0-rc1 is out as a release candidate. Headline change: a shadow run. `lattice plan --shadow` runs your migration against a copy of the database and reports lock risk and estimated duration before anything is applied.

Also: PostgreSQL advisory lock detection in plan output.

Breaking: db_url is now database.url, minimum Go is 1.22, and lattice run is now lattice apply (run warns until 1.2).

Release notes: https://github.com/lattice-sample/lattice/releases/tag/v1.0.0-rc1

#opensource #database #golang
```

## Thread (works on X or Bluesky; every post is under both limits)

```text
1/5 Lattice v1.0.0-rc1 is a release candidate, and it adds a shadow run. Thread on what it does and what breaks when you upgrade.
```
Media slot: still of the terminal prompt before running (static image, with alt text).

```text
2/5 lattice plan --shadow runs your migration against a copy of the database. It reports lock risk and estimated duration before you apply anything.
```
Media slot: GIF of `lattice plan --shadow` run on a staging copy, recorded from the real release candidate.

```text
3/5 Also in plan: PostgreSQL advisory lock detection, and a fix so plan no longer hangs on tables over 50M rows. MySQL rollback now restores column defaults.
```
Media slot: screenshot of the plan output showing an advisory lock, taken from a real run.

```text
4/5 Upgrading from v0.9.3: db_url is now database.url, minimum Go is 1.22, and lattice run is now lattice apply (run still works with a warning until 1.2).
```
Media slot: code card with the before and after `db_url` to `database.url` YAML (this text is in the change list, so it can be mocked up as a card).

```text
5/5 Try lattice plan --shadow on a staging copy and tell us what the report got right or missed. Issues welcome: https://github.com/lattice-sample/lattice/releases/tag/v1.0.0-rc1
```
Media slot: none needed, or the repo social card.

Closing ask for feedback is in post 5.

## Measured counts (python script len(), +23 per URL on X and Mastodon, ASCII text so every character weighs 1)

Run on 2026-12-29 with a throwaway script; each X variant, the thread posts and Mastodon were corrected after the first count (X variant C was 298 and Mastodon was 619 before trimming).

| Post | Count | Limit | Counting rule |
| --- | --- | --- | --- |
| X A. Feature demo | 235 | 280 | len + URL as 23, ASCII only so weight 1 |
| X B. Problem first | 224 | 280 | len + URL as 23, ASCII only so weight 1 |
| X C. Contributor thanks | 262 | 280 | len + URL as 23, ASCII only so weight 1 |
| LinkedIn | 975 | 600 to 1,000 (house); hard cap 3,000 | characters |
| Bluesky | 294 | 300 | graphemes = characters for ASCII; record text counted as written, URL in full |
| Mastodon | 476 | 500 | links count 23; default limit, instance may differ |
| Thread post 1 | 129 | 280 (X) / 300 (Bluesky) | X rule; Bluesky counts URL in full |
| Thread post 2 | 148 | 280 (X) / 300 (Bluesky) | X rule; Bluesky counts URL in full |
| Thread post 3 | 157 | 280 (X) / 300 (Bluesky) | X rule; Bluesky counts URL in full |
| Thread post 4 | 155 | 280 (X) / 300 (Bluesky) | X rule; Bluesky counts URL in full |
| Thread post 5 | 136 | 280 (X) / 300 (Bluesky) | X rule; Bluesky counts URL in full |

## Image or GIF instructions

- Asset 1 (GIF; the Mastodon docs allow animated GIFs up to 16MB and convert them to soundless MP4, the Bluesky docs state individual images are limited to 1,000,000 bytes; GIF handling on X and Bluesky was not verified, so check the upload result and fall back to a still image): screen capture of `lattice plan --shadow` on a staging copy, real output only, 10 to 15 seconds, large terminal font. Capture instruction: install the real v1.0.0-rc1, run the command, record with any screen recorder. Not executed here because Lattice is fictional.
- Alt text (Bluesky and Mastodon): "Terminal recording of the command lattice plan --shadow printing a plan with lock risk and an estimated duration." Replace it with a description of the real output once recorded.
- Asset 2: code card for the config change (before and after YAML shown in the changelog).
- Asset 3: repo social card for the LinkedIn post.

## Schedule table (assumption: audience in US and Europe time zones; no audience data was given)

| Channel | Day | Local time rationale | Asset needed | First 2 hours |
| --- | --- | --- | --- | --- |
| X (variant A) | Release day, Tuesday | Morning in US Eastern lands in the European afternoon. Rationale is overlap of two time zones only; no best-time statistics cited | GIF 1 | Reply plan below |
| LinkedIn | Release day, 1 hour after X | Business-hours reading in US and Europe | Social card | Reply to every comment |
| Bluesky | Release day, same time as X | Same overlap | GIF 1 with alt text | Reply to every reply |
| Mastodon | Release day, same time as X | Same overlap | GIF 1 with alt text | Reply to every reply |
| X thread | Day 2, morning US Eastern | Separate day so the thread is not competing with the launch post | GIF 1, plan screenshot, code card | Reply to questions |
| X (variant B) | Day 4 | A second angle for people who missed the first | none | Reply |
| X (variant C, thanks) | Day 7 | Contributor recognition after the first wave | none | Reply |

## Reply plan (first 2 hours after each post)

- Minute 0 to 15: post from the project account, add the link in the first reply on LinkedIn only if the house style says so.
- Answer questions with the exact command and a link to the release notes. If a question needs the upgrade guide and none exists, say so and open an issue.
- If someone reports a bug in the release candidate, thank them and ask for the output and version, then open or link a GitHub issue.
- If a claim needs a number we do not have, say "we have not measured that".

## Disclosure note

These posts come from the Lattice project account (maintained by the Lattice team). Add "from the Lattice maintainers" to the profile bio or first post. No fake accounts, no asking friends to like or boost, no engagement groups, no reply bots.
