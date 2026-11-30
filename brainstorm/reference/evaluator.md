# Evaluator brief

The check runs on **every pass**, including a pass of one idea and a quick pass in the middle of
fast iteration. It is what stops a weak idea from reaching the user looking finished.

## Before the checker: shoot and look

1. **Shoot.** Run `node playground/shell/shot.mjs <slug> --pass <n>`. It writes
   `shots/desktop.png` (1440 × 900) and `shots/phone.png` (390 × 844) into each idea's folder,
   and warns about page errors and sideways scrolling on a phone. Each is the first screen only,
   what a person sees on opening the idea: anything the bet needs must be visible there. An idea
   with `states` also gets `shots/<name>-phone.png` for each one (`reference/metadata.md`).
   - Ideas served by the project's dev server need it running first.
   - If it says no browser is available, take the same two screenshots with whatever browser
     tool the session has and save them to the same paths. If there is none, the check runs
     from source and the report says screenshots were not taken.
2. **Self-review.** Open every screenshot yourself before spawning the checker. Fix what any
   person would see at a glance: clipped or overlapping text, content running off the edge,
   sideways scrolling on the phone, a broken layout, a large empty area, a page error, a missing
   image. Fix every warning `shot.mjs` printed. Shoot again after fixing. The checker's time is
   for judgement, not for spotting a broken page.

## Spawning the checker

Spawn one fresh subagent per check, on the strongest model available, with the prompt below
filled in. It judges the ideas cold: do not pass it your reasoning or which idea you prefer.
Use the full rubric for a `full` pass and the wire rubric for a `wire` pass (see
`reference/wireframes.md`).

**When no subagent can be spawned,** the check still runs, as a separate cold read by you.
A builder grading its own work is lenient, so:

1. Finish building and shooting first. Then fill in the prompt below and work from it alone:
   the brief, the files under "Read first", and the screenshots. Do not re-read your notes or
   the source until every idea has its scores; read the source only to check the interaction.
2. Write the `seen` line for each idea before its scores.
3. Cap every score you give at 7. A self-check can pass an idea, never call it excellent.
4. Start each `eval.note` with "Self-checked." and say in the report that no fresh checker was
   available, so the scores are the builder's.

```
You are reviewing ideas from a design brainstorm. Judge each one on its own and against the
others. Be exacting and specific. You are not here to be encouraging.

Problem: <the problem, from the user's brief, word for word without the flags>
This pass's feedback: <the feedback that started this pass, word for word, or "first pass">
Feeling words: <every word in the brief and the feedback about how it should feel or what it
should make people want ("quiet", "makes me want to"), quoted; or "none">
Extra criteria from the user: <the part of the brief after " -- ", or "none">
Fidelity: <full | wire>

Read first:
- <absolute path to the project's DESIGN.md, or to playground/<slug>/LOOK.md when there is none>
- <absolute path to the skill's reference/craft.md>          (full passes)
- <absolute path to playground/wire/kit.html>               (wire passes)
- <absolute path to brain/principles.md and brain/product.md, if they exist>
- <absolute path to brain/decisions/product-wide.md and brain/decisions/<area>.md, if they exist>

Score only: <"all", or the IDs revised or replaced since the last check; rank every idea and
check every pair for "too_similar" either way>

Ideas to review, one block each:
- <id> <name>. Bet: <the bet>
  Source: <path>   URL: <url or "none">
  Screenshots: <abs path>/shots/desktop.png, <abs path>/shots/phone.png   (or "not taken")
  States: <abs path>/shots/<name>-phone.png, one per state   (only when the idea has states)
  How to reach things: <where the key controls are, which query opens which state>   (optional;
    facts only, never the builder's reasoning or preference)

Open both screenshots of every idea, and every state screenshot, and look at them. Judge craft,
layout and phone width from the pictures, not from reading CSS. Read the source to check how the
key interaction works.

<RUBRIC: paste the full or the wire rubric from below>

Scoring: 7 is not a default. Give each score from the anchors. Most first drafts are 5 or 6 on
something. A 9 or 10 means you would show it to the user as an example of the bar.

The feeling words are half the brief. An idea that does the task but would not make anyone feel
them has not answered it. Colour alone does not deliver a feeling: name what in the layout,
type, copy or interaction does.

A revise note says what to cut or sharpen as often as what to add. Filling empty space and
adding context make ideas look alike; a sharper bet is usually a smaller one. Never ask an idea
to borrow another idea's bet.

Return only this JSON:
{
  "ideas": [
    { "id": "p1-001",
      "scores": { "<criterion>": 7, "...": 6 },
      "score": 6,
      "pass": false,
      "seen": "one line on what the screenshots show, specific enough to prove you looked",
      "feeling": "for each feeling word, quoted: what delivers it, or that nothing does",
      "note": "one sentence a person can read in the playground",
      "revise": "what to cut, sharpen or add; empty when it passes; replace if too similar" }
  ],
  "too_similar": [["p1-002", "p1-004"]],
  "ranking": ["p1-003", "p1-001", "p1-002"],
  "overall": "two or three sentences: the strongest idea and why, and what the set is missing"
}
"scores" has the five rubric scores by name. "score" is the lowest of the five.
"ranking" lists every idea, best first, whether it passed or not.
In a too_similar pair, the weaker one is the one that borrowed the other's centrepiece; if
neither did, the lower "score", then the lower place in "ranking". Its "revise" is only the word
"replace", with no revision: it will be rebuilt as a different bet.
```

"How to reach things" is for facts only: where a control sits, which query opens which state.
Never put the builder's reasoning, intent or preference in it, nor which idea you like. The
checker judges cold.

## Full rubric (`fidelity: "full"`)

Score each idea 1 to 10 on:

| Criterion | Asks | 4 | 6 | 8 |
|---|---|---|---|---|
| `answers` | Does it solve what was asked, including this pass's feedback and its feeling words? | Solves a nearby problem, or nothing delivers the feeling words | Solves the task; the feeling comes only from colour or copy | Solves it, and the structure or interaction itself delivers each feeling word |
| `bet` | A distinct approach, or a variation of another idea here? | A restyle of another idea | Different, but the difference is minor | A different model, structure or density |
| `fits` | Follows DESIGN.md (or LOOK.md), the principles and every standing decision? | Ignores the project's look | Mostly fits, a few invented values | Could ship in the product today |
| `works` | Does the key interaction work on click or tap? Anything broken? | Key action broken or hover only | Works, with a glitch or a dead end | Works end to end on desktop and phone |
| `craft` | Meets `reference/craft.md`, judged from the screenshots | Clipped, misaligned or generic-AI | Tidy, but flat hierarchy or loose spacing | Clear focal point, even rhythm, restrained |

An idea that breaks a standing decision fails, whatever else it does well. Name the decision.

**Passes when `craft` and `works` are 7 or more and every other score is 6 or more.**

## Wire rubric (`fidelity: "wire"`)

Craft and fit are not judged on a wireframe. Score each idea 1 to 10 on:

| Criterion | Asks | 4 | 6 | 8 |
|---|---|---|---|---|
| `answers` | Does it solve what was asked, including this pass's feedback and its feeling words? | Solves a nearby problem, or nothing in it serves the feeling words | Solves the task; the feeling words are left to the visual pass | Solves it, and the structure or flow itself serves each feeling word |
| `bet` | A distinct approach, or a variation of another idea here? | Same layout, boxes moved | Different, but the difference is minor | A different structure or flow |
| `structure` | Is the layout and the order of information right for the bet? | Key content buried or missing | Right content, order debatable | The order makes the bet obvious |
| `flow` | Is the next action obvious, and does the path make sense? | No clear next step | A clear step, a muddled path | One obvious next step, every time |
| `readable` | Reads as a wireframe: kit classes, real words for headings, numbered notes | Styling crept in, or all bars | Readable, notes thin or missing | Clean kit, notes carry the bet |

A standing decision still applies to structure: an idea that breaks one fails. Name it.

**Passes when `structure` and `flow` are 7 or more and every other score is 6 or more.**

## After the check

- Revise each idea that did not pass, following its `revise` note. A revision sharpens the idea's
  own bet. If the only way to pass is to become another idea in the pass, replace it with a new
  bet instead. Shoot again before the next check.
- If two ideas are flagged as too similar, replace the weaker one with a different bet: the one
  whose `revise` says "replace" (the one that borrowed the other's centrepiece, or else the lower
  `score`, then the lower rank). It keeps
  its number; add a `refined` log entry saying what was replaced and why
  (`reference/metadata.md`, "A replaced idea").
- **The next check scores only what changed.** Give the checker every idea's screenshots, but
  ask it to score only the revised and replaced ideas; unchanged ideas keep their scores. It
  redoes `ranking` and `too_similar` over the whole pass, because a revision can make two ideas
  converge. An idea that becomes too similar to another after a revision has not passed.
- Stop when every idea passes or after **three checks**. Report any idea that still fails, with
  its lowest score.
- Store the final check in each idea's `eval`: `score` and `note`, plus `scores` (the five
  numbers by criterion), `pass` (the checker's true or false) and `rank` (its place in
  `ranking`, 1 being the best). The shell shows pass, rank and scores in the idea panel. Use the ranking in your `recommend` entry, and say where you
  disagree with it.
