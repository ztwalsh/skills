# Craft baseline

The floor every full-fidelity idea clears before the check. It sits on top of the host project's
`DESIGN.md`: where the project sets a rule, the project wins. Where the project has no
`DESIGN.md` (most new repos), this file is the whole standard. Wire passes follow
`reference/wireframes.md` instead. Each rule is written so the builder can act on it and the
checker can test it from a screenshot.

## One look per brainstorm

**The project's tokens always win.** Use its real token source (CSS custom properties, a theme
file) for every value it defines. Never copy a token's value into an idea.

**`LOOK.md` records only what the tokens do not decide.** When the project has no `DESIGN.md`,
write `playground/<slug>/LOOK.md` before the first idea: the typeface, the colours (ground, text,
one accent), the radius and the spacing unit, each either named as the project's token or, where
the project has none, given a value. Every idea uses it. Ideas differ by their bet, not by their
paint; five looks in one pass make the checker judge paint instead of structure. Change the look
only when the user asks; a change asked for one idea is a section of `LOOK.md` for that idea, set
by re-valuing tokens inside that idea only. The project's files stay untouched.

**Link the token source, not the whole stylesheet,** when the app's stylesheet also styles
elements or layout (`body`, `main`, `h1`, every `button`). Those rules leak into the idea and get
fought one by one. If tokens and rules share one file, scope around them (an idea root that
resets what it does not want) and say in `LOOK.md` which file is linked and what is reset.
Write the reset at zero specificity with `:where()`, for example
`:where(.idea) :where(h1, h2, p, button) { margin: 0; font: inherit; }`, because a reset like
`.idea h1` outranks the idea's own `.title` and silently undoes it.

**Every idea starts from the same floor:** `*, *::before, *::after { box-sizing: border-box; }`,
`body { margin: 0; }`, images `max-width: 100%`, and `font: inherit` on form controls. Without
`border-box`, padding on a `100dvh` page pushes the bottom action off the screen.

## Type

- **Four sizes, five at most,** on a clear scale. For a product UI: 12, 14, 16, 20, 28px; for a
  page with a hero, add one display size of 40 to 56px. No two sizes within 2px of each other.
- **Two weights:** regular and one heavier (500 or 600). Bold everywhere is no hierarchy.
- **One typeface,** or two when one is for headings. Never three.
- **The type has a character that fits the brief.** A system stack is right when the brief is
  about utility or speed, or the project uses one. Otherwise choose one web font that carries the
  feeling, loaded with a system fallback named after it, so the idea still reads from the file
  system and offline.
- **Screenshots show the fonts the shooting machine has,** not what the user will see. A system
  serif stack can render as Liberation Serif on a server, and the checker then judges the wrong
  type. Note the font the screenshots actually rendered in `LOOK.md` and in the report. When the
  type carries the idea, this is one more reason to load one web font.
- **Line height** 1.4 to 1.6 for body text, 1.1 to 1.3 for headings. **Line length** 45 to 75
  characters: `max-width` around 65ch.
- Numbers that line up use `font-variant-numeric: tabular-nums`. Sentence case for headings,
  buttons and labels unless the project says otherwise.

## Hierarchy and layout

- **One focal point per view.** Squint at the screenshot: one thing stands out, and it is the
  thing the bet is about. **One primary action per view;** others are secondary or quiet.
- Size, weight and position carry importance before colour does.
- **The first screen starts with content.** No more than about 10% of the screen's height is
  empty above the first heading or content, on either screenshot.
- **Desktop is designed, not left over.** A phone-first idea on a 1440 screen is either laid out
  for that width (a second column, a wider measure, a side panel) or framed on purpose (a device
  or a sheet on a considered ground). A phone-width column floating in an empty field fails.

## Spacing and alignment

- **One base unit,** 4 or 8px. Every margin, padding and gap is a multiple of it.
- **Closer means related:** space inside a group is at least one step smaller than between groups.
- **One left edge per column.** Numbers in tables align right; text aligns left.
- **Even insets.** A card's padding is the same on all sides unless there is a reason.

## Colour and contrast

- **Few colours:** a ground, a text colour with one or two greys, one accent. Status colours only
  where a state needs them. **The accent is for the primary action and the current selection.**
- **WCAG AA:** body text 4.5:1 against its ground, large text (24px, or 19px bold) and icons 3:1.
- Dark mode is not required unless the project has one or the bet is about it.

## Content

- **Realistic, invented content.** Names that sound like people ("Priya Raman"), amounts with
  cents where money has cents ("$1,284.50"), dates near today, counts that are not round.
- No lorem ipsum, no "John Doe", no "User 1", no $99.99 everywhere. No real people's data, and
  no real company's branding unless it is the host project's own.
- Copy is short and specific. A button says what it does ("Send invoice", not "Submit").
- **Every number has a label or a unit** within the same line or row ("24 pages", or a column
  head). A bare number in a margin is a puzzle.
- **A placeholder never looks like a value.** An empty input shows a hint in a lighter style and
  different words ("Page you reached"), or nothing; never a plausible number in the value's place.

## States that matter to the bet

Build the states the bet depends on and skip the rest. An idea about a list shows it full and
empty. A form shows an error. **A bet that depends on accumulated content** (a streak, a history,
a diary) shows the first use too: what someone sees on day one, with nothing yet. A hover state
never carries the bet: the key interaction works on click or tap.

The screenshots show only the first screen as it loads, so the checker cannot see a state
behind a click. Give each state the bet needs a query string the idea reads on load
(`?state=day-one`) and list it in the idea's `states` (`reference/metadata.md`). `shot.mjs`
then shoots each one at phone width and the checker sees it.

## Phone width

- At 390px wide: **no horizontal scroll** (`shot.mjs` warns), nothing clipped, no text under 12px.
- **Tap targets at least 44 × 44px** for everything tappable, including text links and steppers.
  The rule is for things you tap. Rows of printed content that do nothing on tap (a list of
  books read, a table of dates) can be as tight as reading needs, so the bet still fits on the
  first screen.
- Multi-column layouts drop to one column; side navigation collapses.

## Motion

Only when it explains a change. 150 to 300ms, ease-out to enter. Animate `transform` and
`opacity`, not layout. Nothing loops forever. Respect `prefers-reduced-motion`.

## Feeling words

A brief that says how it should feel ("warm", "quiet", "like a paper notebook", "makes me want
to") is answered by structure, type, copy and interaction, not by colour alone. For each feeling
word, name in the idea's header comment what delivers it besides colour. A look drawn from an
object (paper, a ledger, a ticket) may break an app habit the object would not have, such as a
filled button or a nav bar; say so in `LOOK.md`. A gradient that draws something real (ruled
lines, a fold) is not the decorative gradient in the table below.

## Generic-AI tells to avoid

These make an idea look generated rather than designed. The checker marks them down.

| Tell | Instead |
|---|---|
| Decorative gradient backgrounds and buttons | A flat ground and one flat accent |
| Every block in its own rounded card with a drop shadow | Hairlines and spacing; cards only where items are things |
| Emoji as icons | The project's icon set, a simple line icon, or no icon |
| A centered hero, a tagline, then three feature cards in a row | A layout that follows the content and the bet |
| Glassmorphism, blur and glow with no reason | Solid surfaces |
| Badges and eyebrow labels ("NEW", "AI-powered" with a sparkle) over every heading | A heading that says the thing |
| A novelty display face, or three typefaces | One typeface with character, two weights |
| Huge rounded radius on everything (24px on a table) | One radius, used consistently |
| Grey text on grey ground to look subtle | Contrast that passes AA |
| Stat tiles with big round numbers and a green "+12%" | The numbers the bet needs, labelled and realistically shaped |
| Placeholder images of stock smiling people | An image box, or nothing |
| "Warmth" by turning the ground beige and nothing else | A change in type, copy, spacing or interaction that carries it |
