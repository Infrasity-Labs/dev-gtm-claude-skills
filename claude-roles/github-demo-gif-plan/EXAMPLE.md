# Example run: Demo GIF Plan

A recorded run of `/github-demo-gif-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our README has no visual. Plan a short terminal GIF for the top of the README that shows the shadow run feature. We are launching 1.0 in six weeks.

## The result

# Demo GIF plan: Lattice shadow run (sample product, README top)

Date: 2026-12-29. Lattice is fictional ("based on sample data"). Nothing below was run against it. Every expected-output frame is marked "capture from a real run". The recording tool facts come from pages opened in this run (see Sources).

## Aha moment

The user sees `lattice plan --shadow` print a lock risk and an estimated duration for a migration before anything touches the real database.

## Step zero: build the demo project (does not exist yet)

1. Start a throwaway Postgres: `docker run --rm -d --name lattice-demo-db -e POSTGRES_PASSWORD=pw -p 5432:5432 postgres`
2. `mkdir ~/lattice-demo && cd ~/lattice-demo` then `lattice init --db postgres://postgres:pw@localhost:5432/postgres`
3. Seed a table large enough that the lock risk is non-trivial. Plain Postgres SQL, for example `CREATE TABLE users AS SELECT g AS id FROM generate_series(1, 5000000) g;` run through `psql`. Pick the size so the plan shows a real (not zero) risk; the numbers shown in the GIF must be whatever Lattice prints.
4. Put the demo migration at `migrations/001_users.sql` (file name from the snippets sample). Choose a statement that really takes a lock, for example an ALTER on `users`. Confirm with a real run that `lattice plan --shadow` reports a lock risk. If it does not, change the statement. Do not script the demo until this passes.
5. Create `~/lattice-demo` with no personal files in it. Use a neutral prompt (below).

## Shot list (total 18 s)

| Beat | Command typed | Expected output frame | Seconds |
|---|---|---|---|
| 1. Show the migration | `cat migrations/001_users.sql` | The migration SQL. Capture from a real run (it is the file made in step zero). | 3 |
| 2. The aha | `lattice plan --shadow` | The lock risk and estimated duration report. Capture from a real run; do not write this text by hand. Hold the final frame so a reader can read it. | 8 |
| 3. Apply | `lattice apply` | The applied confirmation line. Capture from a real run. | 5 |
| 4. Hold | none | Same final frame, so the loop restart is not abrupt. | 2 |

Beat 1 is 1 s typing plus 2 s reading. If the plan report needs more than 8 s to read at your font size, cut beat 1 instead of going past 20 s.

## Environment spec

- Terminal: 100 columns by 28 rows. VHS supports this directly with `Set Columns 100` and `Set Rows 28` (the docs also list pixel `Set Width` and `Set Height`).
- Font size 16 or larger (`Set FontSize 16`). Dark theme from the VHS docs list, for example `Set Theme "Catppuccin Frappe"` (the docs use this name in their theme example).
- Prompt: a plain `$ `. Hidden setup line in the tape sets it (see script).
- No credentials on screen: the connection string `postgres://postgres:pw@localhost:5432/postgres` uses a throwaway password and is only typed in the hidden setup, not shown. No local username or home path appears: the hidden step does `cd ~/lattice-demo` and then `clear`.
- Run it on a clean shell with no history, no extra env vars and no notification popups.

## Tool and script

Tool: VHS by Charm. Its README (https://raw.githubusercontent.com/charmbracelet/vhs/main/README.md) documents tape files, `Output demo.gif`, `Set Columns/Rows/FontSize/Theme/TypingSpeed`, `Type`, `Enter`, `Sleep`, `Hide`/`Show` and `Wait`. It needs `ffmpeg` on the PATH, and installs with `brew install vhs` or Docker.

`demo.tape` (the Sleep times are the plan; the output is real once recorded):

```tape
Output demo.gif
Output demo.mp4

Set Shell bash
Set FontSize 16
Set Columns 100
Set Rows 28
Set Padding 16
Set Theme "Catppuccin Frappe"
Set TypingSpeed 40ms

Hide
Type "export PS1='$ ' && cd ~/lattice-demo && clear"
Enter
Show

Type "cat migrations/001_users.sql"
Enter
Sleep 2s

Type "lattice plan --shadow"
Enter
Sleep 7s

Type "lattice apply"
Enter
Sleep 4s

Sleep 2s
```

After the first real recording, replace the `Sleep` after each command with `Wait /<a phrase from the real output>/` (the docs show `Wait /regex/`), so timing follows the real tool. Run: `vhs demo.tape`.

Alternative tool if VHS is not allowed: asciinema plus agg (not opened in this run, so not detailed here).

## File budget

- Target: GIF under 5 MB (this is our own budget, not a GitHub limit; no GitHub limit was verified in this run).
- Optimise with gifsicle. The manual (https://www.lcdf.org/gifsicle/man.html) documents `-O3` (try several optimisation methods), `--lossy[=N]` (smaller file, more artifacts) and `-k/--colors` (fewer colours): `gifsicle -O3 --lossy=80 --colors 128 demo.gif -o demo.min.gif`
- Check the size: `ls -lh demo.min.gif`. If over 5 MB, lower `Set Columns`, lower `Set Framerate` (documented in the VHS README), raise the lossy value, or ship the `demo.mp4` and link it instead.
- The manual notes `-O` does not guarantee a smaller file, so compare before and after and keep the smaller one.
- Commit the final file to `docs/demo.gif` (not the raw recording).

## README embed (with alt text and fallback)

````markdown
<p align="center">
  <img src="docs/demo.gif" alt="Terminal recording: lattice plan --shadow prints the lock risk and estimated duration for a migration, then lattice apply applies it." width="800">
</p>

<details>
<summary>Text version of the demo</summary>

```text
$ lattice plan --shadow
<capture from a real run: paste the exact report here>
$ lattice apply
<capture from a real run: paste the exact confirmation line here>
```

</details>
````

The alt text describes the content, not "demo gif". Fill the text version only from the real recording output.

## Refresh rule

Re-record when any command name, flag or output format changes. Add "re-record docs/demo.gif if `lattice plan` or `lattice apply` output changed" to the release checklist, and run `vhs demo.tape` in CI or by hand before tagging. Note: in the sample, `lattice run` is renamed `lattice apply` in 1.0.0-rc1, so this demo is itself tied to the 1.0 release.

## Sources

- https://raw.githubusercontent.com/charmbracelet/vhs/main/README.md
- https://www.lcdf.org/gifsicle/man.html
- Samples: product-brief.md, sample-release-diff.md, sample-snippets.md (fictional)
