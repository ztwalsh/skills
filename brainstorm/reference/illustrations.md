# Illustrations

Every idea in a full-fidelity pass gets one square illustration, made with the **Stageshow**
skill, when it can be used. Wire passes do not: their thumbnails are direct screenshots from
`shot.mjs --thumbs` (see `reference/wireframes.md`), because a wireframe is already simple. The
illustration is the idea's thumbnail everywhere in the playground. A thumbnail has one job, which
is to let someone tell this idea from the one beside it at a glance. An illustration does that
best, because it crops in on the part that differs; a screenshot is the fallback (see the end).

## What to make

- **A still, not an animation.** One frame.
- **Square.** Design the stage at 720 × 720 and export at 2x: `thumb.png` is 1440 × 1440.
- **One idea, one focal point.** Show the part of the idea that makes it different from the
  others in the pass, cropped in on it. Five thumbnails of five whole pages look the same.
- **In the project's own look.** The illustration shows the idea, so it uses the host project's
  tokens, type and components (or the brainstorm's `LOOK.md`), mapped as Stageshow's
  `references/looks.md` describes. It does
  not use the playground shell's look.
- **On the shell's ground.** The frame's background is the shell's dark ground (`--paper` in
  `playground/shell-tokens.css`), so thumbnails sit in the grid without a box around them. If the
  project's UI is light, the light surface sits inside the frame as a window or panel.
- **Consistent across a pass.** Same stage size, same ground, same crop logic, same fidelity for
  every idea in the pass, so the differences seen are differences between the ideas.
- **No invented content that looks real.** No real user data, names or private content.

For an idea that is not a screen (a name, a tagline, a mark, a strategy), make a typographic or
diagram still with the same frame rules, rather than forcing fake UI.

## How to make it

Invoke the `stageshow` skill and follow its workflow for a still (medium and place, look, start
from the closest gold example, frame, rehearse). Its skill folder holds the kit, the examples
and the filming script. When both skills were installed from the same repo, it sits beside this
skill's folder (`../stageshow` from the folder that holds this skill's `SKILL.md`). Otherwise use
the base directory the Skill tool reports when it loads `stageshow`.

Where to build the stage depends on the host project:

| Host project | Build the stage | Film it |
|---|---|---|
| React, with the Stageshow kit already in the repo | In the idea's folder (`illustration/`), importing the repo's kit | Through the project's own dev server, with Stageshow's `scripts/film.mjs --still` |
| React, without the kit | Same, after copying the kit in as Stageshow's skill describes, if the user agrees to adding it | Same |
| Anything else (Swift, plain HTML, no web stack) | In a working copy of Stageshow, as `examples/pg-<slug>-<id>/`, where its preview picks it up | That copy's preview (`npm run dev` there) and `scripts/film.mjs "<preview>/?capture=pg-<slug>-<id>" --select '#example' --still --out <thumb path>` |

For the last row:

- **Never build or install inside the installed Stageshow folder.** It is shared and may be
  read-only. Copy it, without `node_modules`, to the session's scratch or temp folder, outside
  the repo, and run `npm install` in the copy. One copy serves every idea in the pass.
- The install needs the user's yes. **Ask when you start a full pass** (Step 2), not after the
  check, so the answer is in before the thumbnails are due. Record it as a user `note` entry
  with their words.
- When the still is filmed, **move the stage's source into the idea's folder** as
  `illustration/`. The working copy can be deleted when the pass is done.

Save the result as `thumb.png` in the idea's folder, and set the idea's `thumb` in
`brainstorm.json`.

## Check before moving on

Open the pass in the playground's grid view and look at the thumbnails together:

- Can each idea be told from the others at card size?
- Does any thumbnail look boxed, empty or clipped beside the rest?
- Is anything real-looking that should not be (a person's name, an address)?

Fix the worst one first. Stageshow's own rehearsal gate applies to each still.

## When Stageshow cannot be used

If the skill is missing, or the user declines the install, make screenshot thumbnails instead:
a grid of number tiles cannot be picked from by eye.

```
node playground/shell/shot.mjs <slug> --pass <n> --thumbs
```

Set `"thumbFrom": "phone"` on the pass first when its ideas are phone-first, so each thumbnail
is the whole phone screen rather than the top of a desktop page (`reference/metadata.md`,
Thumbnails). Look at the grid as above. Say in the report that the thumbnails are screenshots
and that Stageshow illustrations would tell the ideas apart better.
