# Example run: Clip Cuts

A recorded run of `/creators-clip-cuts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> The creator video for Lattice is live. Cut clips from it for LinkedIn, X and YouTube Shorts and tell me what we should repost.

## The result

# Clip cuts: stand-in talk "Concurrency is not Parallelism" (Rob Pike, Waza 2012)

STATUS: HOLD - rights not confirmed, do not cut or publish.

Stand-in notice: this is a practice run on a real public talk used as a stand-in for the fictional creator @pipelinepete. Rob Pike and the uploading channel were NOT contacted and the video is NOT a Lattice sponsorship. Lattice is a fictional product (sample data). No video files were downloaded or cut in this run: the deliverable is the cut list only.

## 1. Rights confirmation
- Where clips may run (organic / paid): not confirmed.
- Duration of rights: not confirmed.
- Credit requirement: not confirmed.
- Source of confirmation: none. Opened video page https://www.youtube.com/watch?v=oV9rvDllKEg (title "Concurrency is not Parallelism by Rob Pike", uploader channel gnbitcom, a third party, not the speaker). No licence statement was seen; talk slides are at https://go.dev/talks/2012/waza.slide ("presented at Heroku's Waza conference in January 2012"). Reuse permission for the video recording was not verified.
- Decision: HOLD. First action: ask the rights holder (for the real flow, the creator and the contract; for this stand-in, the speaker and the conference) in writing for organic reuse, duration and credit wording. Nothing below is to be cut until that arrives.

## 2. Transcript basis
Source: YouTube auto-generated captions, read in full (0:03 to 31:09). Auto captions contain errors (for example "Tony" for Tony Hoare, "powerl" for "powerful"). Quotes below are verbatim from the caption track and are flagged for a check against the audio before any burn-in. Timestamps are caption line starts, accurate to about 2 seconds; fine-tune in the editor.

Moments marked: pain/misconception (1:09), definition quote (2:21), design insight (10:20), real-world mapping (12:56), proof point (17:19), closing line (29:59).

## 3. Clip table
| id | start | end | idea | caption (verbatim from captions) | format | channel |
|---|---|---|---|---|---|---|
| C1 | 1:09 | 1:41 | Why people think more processors means faster, and why that is the wrong worldview | "they take a program they'd run it on more processors and it would get slower and they think this is broken ... but what was really broken was the worldview" | vertical 9:16 | YouTube Shorts |
| C2 | 2:09 | 2:44 | The two definitions side by side | "concurrency is about dealing with a lot of things at once and parallelism is about doing a lot of things at once" | square 1:1 | LinkedIn |
| C3 | 9:59 | 10:30 | Parallelism is a free variable once the design is concurrent | "if we got the concurrency right the parallelism is actually a free variable" | square 1:1 | X |
| C4 | 12:56 | 13:28 | The gopher cart problem is a web serving architecture | "you change the book pile into some web content you change the Gophers into CPUs ... you've just constructed the design for a web serving architecture" | vertical 9:16 | YouTube Shorts |
| C5 | 17:19 | 17:51 | Goroutines are cheap: 1.3 million created in a production service | "created 1.3 million go routines and had something on the neighborhood of 10,000 actually active" | square 1:1 | X |
| C6 | 29:40 | 30:09 | The one-line takeaway | "concurrency is powerl [sic] but it's not parallelism but it enables parallelism and it makes parallelism easy" | square 1:1 | LinkedIn, website |

Each clip stands alone: C1 and C6 need no context, C2 states both terms, C3 and C4 refer to "the design" and "gophers", so C3 and C4 carry a one-line title card ("Rob Pike, Waza 2012: moving books with gophers") to stay clear. Run lengths are 29 to 35 seconds.

Disclosure line on every caption and post: this video is not a Lattice sponsorship, so no sponsor label applies in this stand-in run. In a real run each caption ends with "Sponsored video by @creator for Lattice" (the template line is kept in the approval note below). Credit on every clip: "Rob Pike, Waza 2012" and the source URL.

## 4. Formats and editing steps (standard tools)
1. Download only after rights arrive. Trim in any editor (for example the free tool the team already uses) to the start and end above, add 0.5 s head and tail.
2. Vertical 9:16 export (1080x1920) for Shorts with a crop around the speaker or slide. Square 1:1 (1080x1080) for LinkedIn and X.
3. Burn in subtitles from the transcript after correcting caption errors against the audio.
4. Add lower-third credit and the source URL in the post text.

## 5. Thumbnail frames and naming
Thumbnail: pick the frame at the first complete sentence of each clip (C1 at 1:12, C2 at 2:22, C3 at 10:02, C4 at 12:57, C5 at 17:20, C6 at 29:41), candidates to be checked in the editor (frames were not viewed in this run).
Naming scheme creator-topic-length-date: for example `pike-concurrency-vs-parallelism-32s-2026-12-29.mp4`, `pike-goroutines-1-3-million-32s-2026-12-29.mp4`.

## 6. Approval note (send to the creator before publishing)
"Hi, we would like to reuse six short clips from your video (list attached with timestamps and captions in your own words). We will credit you by name and link to the full video, and label any sponsored clip as sponsored. Please tell us (1) organic or paid use, (2) for how long, (3) your preferred credit line, and approve or strike each clip. We will not publish until you reply."
Approval status: not sent (stand-in, nobody contacted).

## 7. Not run
No clips were downloaded, cut or published. No retention data existed. Frame thumbnails were not viewed.
