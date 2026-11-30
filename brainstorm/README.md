# Brainstorm

A Claude Code skill for exploring a design or product problem as numbered ideas you can open,
compare and pick from. Each round grows from the ideas you chose, and every pick is written
down with your reason, so you can see later how the final idea came about.

The screenshots come from an example run on an invented reading-log app. Every book list,
name and number in them is made up for the example.

![A wireframe pass in grid view](docs/pass-wire.png)

A wire pass: seven grey wireframes of a phone home screen, two of them chosen.

![A full pass with one idea's panel open](docs/pass-full.png)

A full pass, with one idea's panel showing its check: score, passed, rank and each criterion.

![Two ideas side by side in compare](docs/compare.png)

Compare: two ideas live, side by side, at their real desktop layout.

![One idea open in the viewer](docs/idea.png)

The viewer: one idea full screen, with previous and next through the pass.

## What you get

- **Passes and numbered ideas.** Pass 1 answers your brief with several distinct bets, numbered
  `p1-001`, `p1-002` and so on. You pick by number, say what to change, and pass 2 grows from
  your picks. Earlier passes are never edited, so the whole path stays visible.
- **Wireframes or full designs.** A wire pass is 6 to 8 quick grey wireframes from a small kit,
  for questions about structure and flow. A full pass is 3 to 5 ideas built in your project's
  own stack, with its tokens and components. Picking wireframes promotes them to full designs.
- **An automatic check, with screenshots.** Before you see a pass, every idea is screenshotted at
  desktop and phone width, the builder fixes what it can see, and a fresh reviewer scores each
  idea against the pictures, your brief and your project's design rules. Ideas that fall short
  are revised, up to three rounds.
- **A playground to browse it all.** One `playground/index.html` that opens straight from the
  file: brainstorms, passes, ideas in a grid or a list, an idea panel with its scores, a
  full-screen viewer with a phone width switch, and a compare view for two or three ideas side
  by side.
- **A decision record.** Each brief, pick and reason is kept in your words. When the repo has a
  `brain/` folder (see the [brain](../brain) skill), the history and the final decision are filed
  there.

## Install

Follow the install steps in the [root README](../README.md): clone the repo and link the folder
into Claude Code's skills folder.

```sh
ln -s "$(pwd)/brainstorm" ~/.claude/skills/brainstorm
```

Two optional extras:

- **Stageshow** draws the square illustrations used as thumbnails for full-fidelity passes. Link
  `stageshow` too if you want them. Without it, full ideas get screenshot thumbnails, which tell
  the ideas apart less well. Wire passes never need it.
- **Playwright** takes the screenshots for the check and the screenshot thumbnails. The skill uses
  an installed copy if it finds one (your project's, or a global `npm i -g playwright` with
  `npx playwright install chromium`). It never adds it to your project. Without it, Claude takes
  the screenshots with whatever browser tool the session has, or tells you they were skipped.

## Use it

```
/brainstorm a weekly summary screen for a habit tracker
/brainstorm --wire onboarding for a budgeting app
/brainstorm a pricing page --full
/brainstorm a settings page for teams -- must work one-handed on a phone, no modals
```

- Text before ` -- ` is the problem. Text after it is extra criteria the reviewer checks.
- `--wire` or `--full` sets the fidelity. Without either, Claude picks from the question and
  tells you which.
- Plain words work too: "brainstorm some directions for the empty state", "explore options for
  the share sheet", "take 2 and 5 further but make them denser".
- Answer with idea numbers. Select ideas in the playground and press Copy to get the list, or
  Compare to see them side by side.

## What it writes

```
playground/
  index.html, shell-tokens.css, DESIGN.md, data.js, shell/     the playground shell
  wire/                                                        the wireframe kit (wire.css, kit.html)
  <brainstorm>/
    brainstorm.json                                            the source of truth
    pass-1/idea-001-<name>/                                    each idea, its thumbnail and screenshots
brain/decisions/brainstorms/<date>-<brainstorm>.md             the readable history, when brain/ exists
```

Without a `brain/` folder, the history goes to `playground/<brainstorm>/HISTORY.md` and nothing
is written outside `playground/`. Full ideas that need a route in your app (React, Next, SwiftUI)
go where your stack expects them, under a clearly named playground location. The skill adds no
dependencies to your project, and checks that `playground/` is kept off your public site.

## Customise the playground

- **`playground/shell-tokens.css`** holds the shell's two colours, font, radii and spacing. Change
  it and the whole shell follows. Updates to the skill never overwrite it.
- **`playground/DESIGN.md`** describes the shell. It is yours too, and updates leave it alone.
- Everything in `playground/shell/`, `playground/wire/` and `index.html` comes from the skill and
  is replaced when the skill's shell version is newer. Change those in the skill, not the copy.
- The wireframe kit is in `playground/wire/kit.html`: open it to see every block and its class.

## Files in this folder

| Path | What it is |
|---|---|
| `SKILL.md` | The workflow Claude follows |
| `reference/` | The metadata format, the reviewer's brief, the craft baseline, wireframe rules, illustration rules |
| `shell/` | The playground shell, `sync.mjs` (writes `data.js` and the history) and `shot.mjs` (screenshots) |
| `wire/` | The wireframe kit |
| `DESIGN.md` | The shell's design guide, copied into each playground |
| `docs/` | The screenshots in this README |
