# Craft baseline

The floor every full-fidelity idea clears before the check. It sits on top of the host project's
`DESIGN.md`: where the project sets a rule, the project wins. Where the project has no
`DESIGN.md` (most new repos), this file is the whole standard. Wire passes follow
`reference/wireframes.md` instead.

Each rule is written so the builder can act on it and the checker can test it from a screenshot.

## One look per brainstorm

When the project has no `DESIGN.md`, decide the look once, before the first idea, and write it to
`playground/<slug>/LOOK.md`: the typeface, two or three colours with their hex values (ground,
text, one accent), the radius, and the base spacing unit. Every idea in the brainstorm uses it.
Ideas should differ by their bet, not by random styling; five looks in one pass make the checker
judge paint instead of structure. Choose something plain and deliberate, and change it only when
the user asks.

## Type

- **Four sizes, five at most,** on a clear scale. For a product UI: 12, 14, 16, 20, 28px; for a
  page with a hero, add one display size of 40 to 56px. No two sizes within 2px of each other.
- **Two weights:** regular and one heavier (500 or 600). Bold everywhere is no hierarchy.
- **One typeface,** or two when one is for headings. Never three. System sans is a fine choice.
- **Line height** 1.4 to 1.6 for body text, 1.1 to 1.3 for headings.
- **Line length** 45 to 75 characters for paragraphs: set `max-width` around 65ch.
- Numbers that line up in columns use `font-variant-numeric: tabular-nums`.
- Sentence case for headings, buttons and labels unless the project says otherwise.

## Hierarchy

- **One focal point per view.** Squint at the desktop screenshot: one thing should stand out, and
  it should be the thing the bet is about. If three things compete, demote two.
- **One primary button per view.** Other actions are secondary (outline) or quiet (text).
- Size, weight and position carry importance before colour does.

## Spacing and alignment

- **One base unit,** 4 or 8px. Every margin, padding and gap is a multiple of it: 4, 8, 12, 16,
  24, 32, 48, 64. No 13px, no 22px.
- **Closer means related.** The space inside a group is smaller than the space between groups,
  by at least one step.
- **One left edge per column.** Text, inputs and buttons in a column start at the same x.
  Numbers in tables align right; text aligns left.
- **Even insets.** A card's padding is the same on all sides unless there is a reason.

## Colour and contrast

- **Few colours:** a ground, a text colour with one or two greys, and one accent. Status colours
  (error, success) only where a state needs them.
- **The accent is for the primary action and the current selection.** Not for decoration.
- **WCAG AA:** body text at least 4.5:1 against its ground, large text (24px, or 19px bold) and
  icons at least 3:1. Light grey placeholder-style text on white usually fails; check it.
- Dark mode is not required unless the project has one or the bet is about it.

## Content

- **Realistic, invented content.** Names that sound like people ("Priya Raman", "Tomás Ortega"),
  amounts with cents where money has cents ("$1,284.50"), dates in the near past or future,
  counts that are not round ("37 items", not "100 items").
- **No lorem ipsum, no "John Doe", no "User 1", no "Item name", no $99.99 everywhere.**
- **No real people's data,** and no real company's branding unless it is the host project's own.
- Copy is short and specific. A button says what it does ("Send invoice", not "Submit").

## States that matter to the bet

Build the states the bet depends on and skip the rest. An idea about a list shows the list full
and empty. An idea about a form shows an error. An idea about loading shows loading. A hover state
never carries the bet: the key interaction works on click or tap.

## Phone width

- At 390px wide: **no horizontal scroll** (`shot.mjs` warns when the page is wider than the
  screen), nothing clipped, no text smaller than 12px.
- **Tap targets at least 44px tall** for anything the bet asks people to press.
- Multi-column layouts drop to one column; side navigation collapses.

## Motion

- Only when it explains a change: something appearing, moving or being replaced.
- 150 to 300ms, ease-out to enter. Animate `transform` and `opacity`, not layout.
- Nothing loops forever. Respect `prefers-reduced-motion`.

## Generic-AI tells to avoid

These make an idea look generated rather than designed. The checker marks them down.

| Tell | Instead |
|---|---|
| Purple-to-blue (or any) gradient backgrounds and buttons | A flat ground and one flat accent |
| Every block in its own rounded card with a drop shadow | Hairlines and spacing for structure; cards only where items are things |
| Emoji as icons | The project's icon set, or a simple line icon, or no icon |
| A centered hero, a tagline, then three feature cards in a row | A layout that follows the content and the bet |
| Glassmorphism, blur and glow with no reason | Solid surfaces |
| Decorative badges and eyebrow labels ("NEW", "AI-powered" with a sparkle) over every heading | A heading that says the thing |
| More than two typefaces, or a novelty display face | One typeface, two weights |
| Huge rounded radius on everything (24px on a table) | One radius, used consistently |
| Grey text on grey ground to look subtle | Contrast that passes AA |
| Stat tiles with big round numbers and a green "+12%" | The numbers the bet needs, realistically shaped |
| Placeholder images of stock smiling people | An image box, or nothing |
