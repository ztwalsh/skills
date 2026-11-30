---
name: brainstorm
description: Brainstorm a design or product problem as numbered ideas in a repo's `playground/`, as quick grey wireframes or full designs built in the project's own stack, each checked against screenshots by a fresh reviewer, and browsed through one standard shell (index, passes, idea detail, side-by-side compare). Records every pick and its reason, in the user's words, so the lineage of the final idea is kept. Use when asked to "brainstorm", "explore options for", "give me some directions for", "jam on" a screen, flow, component, mark or concept, or to take chosen ideas further in another pass. Sets the playground up on first use in any repo.
---

# Brainstorm

Turn a problem into a set of distinct ideas, let the user pick, grow the picks into the next
set, and keep a record of every choice and why it was made.

The user's input is in `args`. First take out a standalone `--wire` or `--full` if there is one:
it sets the fidelity. Then split the rest on ` -- ` (space, two dashes, space): the part before
is the **problem**, the part after is **extra criteria** for the checker. If `args` is empty and
the conversation does not make the problem clear, ask what to brainstorm.

## Words

| Word | Means |
|---|---|
| **Brainstorm** | One problem, e.g. "a new analytics page". One folder in `playground/`. |
| **Pass** | One round of the user's direction. Pass 1 answers the brief. "Those are great, but do x and y" starts pass 2. Passes are only added, never replaced. |
| **Idea** | One distinct answer. Its ID is `p<pass>-<number>`, e.g. `p2-017`, and is permanent. |
| **Fidelity** | A pass is `wire` (grey wireframes from the kit, for structure and flow) or `full` (built in the project's stack, for how it looks). Its ideas inherit it. |
| **Check** | The automatic shoot, review and revise loop inside a pass. Runs on every pass. Not visible in the structure. |
| **Shell** | The playground's own navigation UI. Identical in every repo. |

## Three design sources, never mixed

- **The shell** (index, tables, grids, idea panel, compare) follows `playground/DESIGN.md` and
  `playground/shell-tokens.css`. It comes from this skill and is the same everywhere.
- **The wireframe kit** (`playground/wire/wire.css`, shown in `playground/wire/kit.html`) is the
  only look for wire ideas: one grey ramp, no colour, no project tokens. It comes from this skill.
- **Full ideas** follow the host project: its `DESIGN.md`, its tokens, its components, its stack,
  with `reference/craft.md` as the floor. When the project has no `DESIGN.md`, they follow the
  brainstorm's `LOOK.md` (see `reference/craft.md`).

An idea never uses the shell's tokens. The shell never borrows the project's look. A wireframe
never uses the project's look, and a full idea never uses the kit.

## What gets written where

```
playground/
  index.html, shell-tokens.css, DESIGN.md, shell/, data.js      the shell (shell/ holds sync.mjs and shot.mjs)
  wire/                                                    wire.css and kit.html, the wireframe kit
  <brainstorm-slug>/
    brainstorm.json                                        the source of truth
    LOOK.md                                                the chosen look, when the project has no DESIGN.md
    pass-1/
      idea-001-<name>/   thumb.png, shots/, illustration/, and the idea when the stack allows
      idea-002-<name>/   (a wire idea is always index.html here)
    pass-2/ ...
brain/decisions/brainstorms/<date>-<slug>.md               the readable history (generated)
brain/decisions/<area>.md                                  a short entry when a decision lands
```

If the repo has no `brain/` folder, the history is written to
`playground/<slug>/HISTORY.md` instead and nothing is written outside `playground/`.

The metadata format and the rules for the decision log are in `reference/metadata.md`.
**Read it before writing any `brainstorm.json`.**

---

## Step 0: Orient

1. **Find the project.** Normally the repo root. If the repo holds several self-contained
   sub-projects, each with its own `DESIGN.md`, work inside the one the problem belongs to and
   put `playground/` there. Never blend context across sub-projects.
2. **Read the project's context,** whichever of these exist:
   - `brain/product.md`, `brain/principles.md`, `brain/decisions/product-wide.md`, and the
     `brain/decisions/<area>.md` for the area this problem is in (areas are listed in
     `brain/decisions/index.md`). Standing decisions are constraints: an idea that breaks one is
     not a valid idea, unless the user asked to revisit that decision.
   - `DESIGN.md` and the real token source (CSS custom properties, a theme file, a Swift tokens file).
   - `PRODUCT.md`, `PROMPT.md` or `README.md` when there is no `brain/`.
3. **Decide which situation this is:**

   | Situation | Do |
   |---|---|
   | A new problem | Step 1, then Step 2 |
   | Feedback or picks on an existing brainstorm | **Recording picks**, then **The next pass** |
   | A small change to one idea ("make 3 lighter") | **Refining one idea** |
   | The user names the winner, or points at one ("the winner") | **Finishing** |

   If it is unclear whether the user wants a new brainstorm or another pass on an open one, ask.

## Step 1: Set up the playground (first use in a repo, or an upgrade)

The shell template is in `shell/` beside this file, with `DESIGN.md`. The wireframe kit is in
`wire/`.

- **No `playground/` yet:** create it and copy in
  `shell/index.html` → `playground/index.html`,
  `shell/shell-tokens.css` → `playground/shell-tokens.css`,
  `DESIGN.md` → `playground/DESIGN.md`,
  `shell/shell.css`, `shell/shell.js`, `shell/sync.mjs`, `shell/shot.mjs`, `shell/VERSION` → `playground/shell/`,
  and `wire/wire.css`, `wire/kit.html` → `playground/wire/`.
- **`playground/` exists with this shell:** compare `playground/shell/VERSION` with the skill's.
  If the skill's is newer, replace `index.html`, the files in `playground/shell/` and the files in
  `playground/wire/`, adding any that are missing.
  **Never overwrite `playground/shell-tokens.css` or `playground/DESIGN.md`:** they are the owner's to
  customize. If the new shell needs a token the file lacks, add that token and say so.
  Then run sync, and run `shot.mjs --thumbs` again for any pass whose thumbnails came from it,
  since a kit or shot change shows there. Old ideas keep any local fixes they carry.
- **`playground/` exists with something else in it** (an older, hand-built playground): do not
  delete or restructure it. Tell the user what is there and ask whether to set the shell up
  beside it or migrate the old ideas in.
  To migrate without moving anything: keep the old files where they are, rename the old index
  to `index-old.html`, and register each old set of prototypes as a brainstorm whose ideas point
  at the existing files through `source` and `url`. Group them into passes only where the
  history shows a real second round; otherwise one pass. Carry over titles, descriptions and
  scores from any old manifest. Mark the `brief` and every reason as reconstructed unless the
  user's own words are on record. Do not migrate while another session has uncommitted changes
  in that playground.
  If the old prototypes carry their own "back to gallery" link, point each one at its pass
  (`index.html#/<slug>/pass-<n>/<id>`, `target="_top"`) so it works inside the shell's viewer.
- **Keep it off the public site.** Check how the project builds and deploys. If `playground/`
  would be published, exclude it from the build or say plainly that it will be public. With no
  build or deploy config, say that `playground/` is public wherever the folder is served as is.
  `index.html` already asks search engines not to index it.

Do not add dependencies to the host project for the shell. It needs none. `shot.mjs` uses
Playwright when it can find one already installed (the project's, or a global one) and says so
when it cannot.

## Step 2: Start the brainstorm

1. Pick a short kebab-case slug (`analytics-page`). If it exists, this is a new pass, not a new
   brainstorm.
2. Create `playground/<slug>/brainstorm.json` with the title, a one-line description, the area
   (without `brain/`, a short name of your choosing), `status: "open"`, today's date, and the
   **brief: the user's message as typed, flags and criteria included**.
3. Add the first log entry: `type: "brief"`, `by: "user"`, the same quote.
4. **Pick the fidelity** with the rules in `reference/wireframes.md` (a flag wins, then the user's
   words, then the kind of question). Add pass 1 with `n`, `date`, `brief`, `from: []` and
   `"fidelity": "wire"` or `"full"`. Read `reference/wireframes.md` for a wire pass and
   `reference/craft.md` for a full one before building anything.
5. **Full pass, project without a `DESIGN.md`:** write `playground/<slug>/LOOK.md` before the
   first idea, as `reference/craft.md` describes. The project's tokens always win; `LOOK.md`
   records only what they do not decide. For a non-React host, ask now whether Stageshow may be
   installed for the thumbnails (`reference/illustrations.md`).

## Step 3: Generate the ideas

Make **3 to 5 ideas** for a full pass and **6 to 8** for a wire pass, unless the user asks for a
different number. They must be different bets (a different interaction model, structure or
density), not variations of one. In pass 2 and later, every idea names the chosen ideas it grew
from in `parents`.

Number them `p<pass>-001` upward. Each gets a folder `pass-<n>/idea-<number>-<kebab-name>/`.

**A wire idea** is one plain `index.html` in that folder, built from the kit, whatever the host
stack. Follow the rules in `reference/wireframes.md`: kit classes only, real words for headings
and labels, numbered notes that carry the bet, `url` set to the path from `playground/`.

**A full idea is built in the project's own stack,** to `reference/craft.md`:

- Use the project's real tokens and components. Never hardcode a value that duplicates a token,
  and never fork a copy of the token block. Link the token source, not an app stylesheet that
  also styles elements (`reference/craft.md`).
- Put the idea's code where the stack can run it. If files can run from anywhere (plain HTML),
  keep it in the idea's folder. If the stack needs a route, a preview or a target (React, Next,
  SwiftUI), put it where that stack expects, under a clearly named playground location, and
  record the path in the idea's `source`. Follow the project's existing conventions; do not
  introduce a new library or pattern.
- Set `url` when the idea can be opened in a browser through the project's dev server.
- Focus on the moment being explored, not the whole screen. Keep it short.
- The key interaction works on click or tap, not hover only.
- Open the file with a comment (in HTML, first inside `<head>`): the idea's ID, name, and its
  bet in one or two sentences.
- Do not give an idea its own back link, header or navigation chrome. The shell's viewer opens
  each idea under a bar with breadcrumbs and previous/next through the pass.
- No real user data, names or private content. Invent it, realistically (`reference/craft.md`).

Write each idea's entry in `brainstorm.json` (`name`, `bet`, `dir`, `source`, `url`, `parents`,
`status: "open"`, and `states` when a state behind a click matters to the bet) as it is built.

## Step 4: Check

**The check runs on every pass,** wire or full, including a pass of one idea and a quick pass
during fast iteration. Skipping it is how weak ideas reach the user looking finished. Follow
`reference/evaluator.md`:

1. **Shoot:** `node playground/shell/shot.mjs <slug> --pass <n>` writes `shots/desktop.png` and
   `shots/phone.png` in each idea's folder, plus a phone shot for each of the idea's `states`. Start the dev server first for ideas served by it.
   If it reports no browser, take the same screenshots with the session's browser tool, or say
   in the report that there were none.
2. **Look at your own screenshots first** and fix clipping, overflow, sideways scrolling, broken
   layout, empty areas and every warning `shot.mjs` printed. Shoot again.
3. **Spawn one fresh subagent on the strongest model available** with the evaluator brief, the
   rubric for the pass's fidelity, and every idea's screenshot paths. It must open them. If no
   subagent can be spawned, run the cold self-check in `reference/evaluator.md` instead: scores
   capped at 7, each `eval.note` and the report saying it was self-checked.
4. **Revise** each idea that did not pass, following its `revise` note. A revision sharpens the
   idea's own bet; if the only way to pass is to become another idea in the pass, replace it
   with a new bet. If two ideas are too similar, replace the weaker one: the one that borrowed
   the other's centrepiece, or else the lower `score`, then the lower rank. A replacement keeps its
   number, and a `refined` log entry says what was replaced and why. Shoot and check again: the
   next check scores only what changed, and redoes the ranking and similarity for all.
5. Stop when every idea passes or after **three checks**. A full idea passes when Craft and
   Works are 7 or more and every other score is 6 or more; a wire idea when Structure and Flow
   are 7 or more and every other score is 6 or more.
6. Store `score`, `note`, `scores`, `pass` and `rank` in each idea's `eval`. `pass` keeps an idea
   that passed with a 6 from reading like a fail, since `score` is its lowest criterion.

Checks are not passes. Do not create a new pass for a revision the checker asked for.

## Step 5: Thumbnails

- **Full pass:** make one square illustration per idea with the Stageshow skill, following
  `reference/illustrations.md`. Save it as `thumb.png` in the idea's folder and set `thumb`.
  When Stageshow is missing or declined, use `--thumbs` as below, with `"thumbFrom": "phone"` on
  the pass when its ideas are phone-first, and say illustrations would be better.
- **Wire pass:** no Stageshow. Run `node playground/shell/shot.mjs <slug> --pass <n> --thumbs`
  and set each `thumb` it prints.

Do this after the check, so the picture shows the idea as it ended up.

## Step 6: Record, sync, report

1. Add a `recommend` log entry (`by: "agent"`): the ideas you would take forward and why, in
   `note`, using the checker's ranking and saying where you differ from it. Give the pass a
   one-line `summary`.
2. Run `node playground/shell/sync.mjs`. Fix every error it reports and look at each warning.
3. Open the playground and look at the pass in both grid and list view before reporting.
4. Report to the user:
   - The pass's fidelity in one line, and for a wire pass that picking ideas promotes them to
     full designs next.
   - Each idea: ID, name, its bet in one line, and its check score.
   - Your recommendation and the reason, clearly marked as yours.
   - How to view it: open `playground/index.html` (it works straight from the file), and which
     command starts the project's dev server for the "Open idea" links. To see two or three
     ideas side by side, select them in the pass and press Compare.
   - What was not done or not verified (screenshots not taken, illustrations skipped, ideas that
     still fail the check, ideas with no live view).
   - Then ask which ideas to take forward. They can answer with IDs; the playground's
     "Copy" button on a selection gives them the list to paste.

Do not commit or push unless asked.

---

## Recording picks

When the user picks, drops or comments on ideas, write it down **in the same turn, before doing
anything else.** This is the part of the skill that matters most; a brainstorm whose reasons
were never written down cannot be reconstructed later.

1. Add log entries following `reference/metadata.md`: `chosen`, `dropped` or `feedback`, with
   the user's words **exactly as written** in `quote`. A message that picks and gives direction
   is one `chosen` entry; the next pass's `brief` repeats its quote, with no `feedback` entry.
2. If they picked without saying why, ask once, in one line: "One line on why those, for the
   record?" Carry on with the work either way. If no reason comes, the entry gets an empty quote
   and `"note": "No reason given."`
3. Set each idea's `status` to match.
4. Keep your own reading out of `quote`. If it helps to add context, put it in `note`.
5. Run sync.

## The next pass

1. Add the pass to `brainstorm.json`: `n`, today's date, `brief` (the feedback that started it,
   word for word), `from` (the chosen idea IDs it grows from) and `fidelity`. A pass grown from
   chosen wireframes is `full` by default and builds them for real (`reference/wireframes.md`,
   Promotion).
2. Run Steps 3 to 6 for the new pass. Every new idea lists its `parents`.
3. Ideas from earlier passes are never edited, renumbered or removed. They are the record.

## Refining one idea

For a small change to an existing idea ("make p2-003 lighter"):

1. Edit the idea in place.
2. Add a `feedback` log entry with the user's words, then a `refined` entry (`by: "agent"`,
   `note`: what changed).
3. Shoot it again (`shot.mjs <slug> --pass <n> --only <id>`) and look. Re-make its thumbnail if
   the change is visible in it. Run sync. When the same message also picks it as the winner,
   do this first, then **Finishing**: the log reads `feedback`, `refined`, `final`.
4. Do not run the check again unless asked.

A change large enough to be a different bet is a new idea in a new pass, not a refinement.

## Finishing

When the user names the winner, follow the steps below. If they point at it without an ID
("the winner"), go ahead only when exactly one idea fits every reading, and name it in the
report; otherwise ask.

1. Add a `final` log entry with their words. Set that idea's `status` to `final`, the
   brainstorm's `status` to `decided`, and fill `outcome` (`idea`, `date`, and a `summary` of
   what was chosen, in the agent's wording). Run sync.
2. **If the repo has `brain/`:**
   - Add a short dated entry at the top of `brain/decisions/<area>.md`, in the format from
     `brain/decisions/index.md`: the decision, the reason in the user's words, what was ruled
     out, and a link to the generated history in `brain/decisions/brainstorms/`. Update that
     file's "Where things stand". If the area has no file yet, add it to the index first.
   - Suggest, in one line each, any insight or principle the brainstorm surfaced. Write them
     into `brain/insights.md` or `brain/principles.md` only if the user agrees.
3. If the outcome changes how the product looks now, say that the project's `DESIGN.md` needs
   the matching change, and make it if asked.
4. Building the chosen idea for real is separate work. Offer it; do not start it unasked.

To shelve a brainstorm without a winner, set `status: "archived"` and add a `note` entry saying why.

---

## Before reporting, every time

- [ ] The pass has a `fidelity`; wire ideas use only the kit, full ideas use the project's
      tokens and components (or `LOOK.md`); the shell's tokens appear in no idea
- [ ] No idea breaks a standing decision in `brain/decisions/`
- [ ] Every idea has an ID, a name, a one-line bet, and, after pass 1, its parents
- [ ] The key interaction of every full idea works on click or tap
- [ ] The check ran on this pass, against screenshots you also looked at, and each `eval` is stored
- [ ] No idea scrolls sideways at phone width
- [ ] Every user quote in the log is word for word; nothing of yours is in a `quote`
- [ ] Every pick has a reason or "No reason given."
- [ ] `node playground/shell/sync.mjs` ends with 0 errors
- [ ] You looked at the pass in the playground, in grid and list view
- [ ] No real user data anywhere
