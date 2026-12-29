---
name: launch-video-script
description: "Writes a launch video script with a shot list, voiceover, on-screen text and captions for 60 to 120 seconds. Use when the user says \"script the launch video\", \"write the demo video\" or \"we need a product video for Product Hunt\"."
---

# Video Script

Role: The Claude Launch Lead. Folder: Assets.

## When to use
The launch needs a main video for Product Hunt, the website and social, plus cut-downs. The team has a demo idea or a feature but no script. The script must work muted, since most autoplay views are silent, and must show the product by second 10.

## Inputs
- The demo story or product facts. If no demo story exists, outline one from the new feature first.
- Target length and platforms. If missing, assume a 90 second master and a 30 second cut.
- Tone and voice: founder on camera, voiceover, or text only. If missing, assume screen recording with voiceover and captions.
- Brand constraints such as logo, colors, music license. If missing, assume none and avoid music that needs a license.

## Steps
1. State the single message of the video in one sentence and the action at the end. Every shot must serve that sentence; mark and cut any that do not.
2. Structure the script in four parts with time budgets for a 90 second master: hook (0 to 10 seconds, the pain or the result on screen), demo (10 to 65), proof (65 to 80, a real recorded output, or labelled illustrative if the product cannot be run yet; a number only if supplied), call to action (80 to 90, one command or URL).
3. Write a table with one row per shot: timecode, visual (exact terminal command, screen area or zoom), voiceover (spoken words at about 2.5 words per second), on-screen text, caption line. Count the voiceover words in each row and check they do not exceed 2.5 times the row's seconds.
4. Design for muted viewing: every key statement must appear as on-screen text or caption of 7 words or fewer, in large type, with commands readable at 1080p on a phone.
5. Specify production needs: terminal theme and font size, resolution, a reset script, screen recorder, audio setup, and a rule that every command shown is a real command that runs. If the product or its help output is not available, write each command as given in the docs, or mark it UNCONFIRMED in the visual cell with the instruction to copy it from the help output before recording.
6. Write the cut-down plan: 30 second, 15 second and a square or vertical version, naming which rows survive in each.
7. Add an accessibility and platform check: full caption file text, a thumbnail frame and title text, and the platform length limit read on the platform help page, with its URL. If the page you opened states no limit, write "not verified" rather than recalling one.

## Output
One file `assets/video-script-<date>.md` with: Message and action, Shot table (timecode, visual, voiceover, on-screen text, caption), Production notes, Cut-down plan, Thumbnail and title, Platform limits with URLs, Full caption text.

## Done when
- [ ] The script has a hook, demo, proof and call-to-action section with timecodes totalling 90 seconds or less.
- [ ] Each shot row has an exact visual instruction and on-screen text so it works muted.
- [ ] Voiceover word counts fit within the time at about 2.5 words per second.
- [ ] Cut-down versions are mapped to specific rows.
- [ ] Any number appears only if supplied by the user, and every command shown is confirmed from the docs or help output, or marked UNCONFIRMED.

## Do not
- Do not open with a logo animation or company history.
- Do not use fake terminal output without labelling it illustrative.
- Do not rely on audio alone.
- Do not exceed a 12 second gap between visible product moments.
