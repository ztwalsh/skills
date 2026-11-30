# Wireframes

A pass has a fidelity, `"wire"` or `"full"`, stored on the pass in `brainstorm.json`. Its ideas
inherit it. A missing `fidelity` means `"full"`. The shell shows a "Wireframe" chip on wire passes.

## Wire or full

| Use wire when the question is | Use full when the question is |
|---|---|
| Structure: what goes on the page, and in what order | Visual: type, colour, density, polish |
| Flow: how many steps, where a choice sits | Brand: how it should feel |
| Scope: which features earn a place | Motion, or the feel of an interaction |
| Early: the brief is broad and the project has no look yet | Late: the structure is settled |

Wireframes are cheap, so a wire pass can try more bets and the user can compare structure without
being swayed by styling. A full pass answers whether the idea looks and feels right.

**How it is decided, in order:**

1. `--wire` or `--full` in `args` wins.
2. The user's words: "wireframe", "sketch", "rough layout", "lo-fi" mean wire; "mockup", "polished",
   "visual design", "how it looks" mean full.
3. The pass after a wire pass, grown from chosen wireframes, is full by default (see Promotion).
   Another wire pass only when the user asks, or their feedback is still about structure.
4. Otherwise judge from the question with the table above. When it is unclear, use full and say
   in the report that `--wire` exists.

Record the choice on the pass (`"fidelity": "wire"`) before building, and say it in one line in
the report.

## Parsing `args`

Take out a standalone `--wire` or `--full` token from anywhere in `args` first. Then split what
is left on ` -- ` (space, two dashes, space): before is the problem, after is extra criteria for
the checker. `--wire` is not ` -- `, because the split needs a space on both sides of a bare `--`.
If both flags are given, ask which one.

```
/brainstorm a settings page for teams --wire
/brainstorm --wire onboarding for a budgeting app -- must work one-handed on a phone
/brainstorm a pricing page --full -- no more than three plans
```

## Rules for a wire idea

- **Plain HTML, whatever the host stack.** One `index.html` per idea, in its folder
  (`playground/<slug>/pass-<n>/idea-<number>-<name>/index.html`). A wireframe never goes into
  the project's routes or components.
- **Link the kit relatively:** `<link rel="stylesheet" href="../../../wire/wire.css">`, so it
  opens straight from the file with no server.
- **Set `url` to the path from `playground/`:** `<slug>/pass-<n>/idea-<number>-<name>/index.html`.
  The shell's viewer resolves a relative `url` against `playground/index.html`, so this opens it.
  Set `source` to the same file, from the repo root.
- **Only kit classes,** plus the least layout CSS the idea needs (a width, a grid template) in a
  `<style>` block or `style` attribute. Copy blocks from `playground/wire/kit.html`.
- **Real words for headings, labels, buttons and navigation,** because structure is content: a
  wireframe with "Heading" and "Button" cannot be judged. Use `w-line` bars for body copy that
  does not matter to the bet.
- **Numbered annotations carry the bet.** Put a `w-mark` on each block that makes the idea
  different (`w-pin` on the block), and explain each number in a `w-notes` list beside the frame
  (`w-board`). Two to four notes. The notes say why, not what.
- **No colour, no project tokens, no images, no icons beyond `w-icon`.** If styling creeps in,
  the user starts judging the paint.
- **Show the device the bet is about.** `w-frame` for a page, `w-frame--phone` for a phone. A
  flow can show two or three frames side by side in one idea.
- **The key interaction may be static.** Show the state that matters (an open menu, a filled
  form, an error) rather than wiring it up. If one click changes the view, a few lines of script
  are fine.
- Start the file with a comment: the idea's ID, name and bet, as for any idea.

## How many

**6 to 8 ideas** per wire pass unless the user asks for a different number, because each is
cheap. They must still be different bets: different structures or flows, not the same boxes
moved around.

## Check and thumbnails

The check runs on wire passes too, with the wire rubric in `reference/evaluator.md`: structure,
flow and readability instead of craft and fit. Shoot and self-review first, as for any pass.

Wire passes need no Stageshow. Their thumbnails are direct screenshots:

```
node playground/shell/shot.mjs <slug> --pass <n> --thumbs
```

This writes `thumb.png` in each idea's folder: a 1440 × 1440 square of the top of the page at
720 wide, at 2x. It prints the `thumb` value to set on each idea. If the top of the page is not
where the bet is, move the part that matters up, or accept that the thumbnail shows the frame.

## Promotion

When the user picks wireframes, record the picks as usual. The next pass:

- is `"fidelity": "full"` unless the user asks otherwise,
- builds each chosen wireframe for real, in the project's stack, with the project's tokens and
  components (or `LOOK.md`), following `reference/craft.md`,
- lists the wireframes in `parents` and the pass's `from`,
- keeps the structure the user chose. A full idea that changes the structure is a new bet: say so
  in its `bet`.

A promoted pass can be smaller than the wire pass: usually one full idea per chosen wireframe,
plus one or two visual variations of the strongest if the user wants a choice of look.
