---
name: process-transcript
description: "Fetch Granola transcripts via MCP (or accept pasted text), then route by who met (people/, meetings/series, one-off, events, external) with frontmatter, structured notes + full transcript, extract Zach's personal action items, update the topic histories in topics/, and create a recap card in the Weekly Planner Trello board. Use when the user says /process-transcript, asks to save/file/route meeting notes, names a specific Granola meeting, asks for their last N meetings, or pastes a transcript."
---

# Process Transcript

Fetch meeting transcripts from **Granola via MCP** when possible, or accept **pasted transcript text**. Then route to the correct workspace folder using the same logic as `organize-granola`.

Handles **single or batch** meetings (e.g. “last three meetings”) — run the routing workflow **per meeting**, then present one consolidated plan before saving.

---

## Granola MCP (preferred)

**Server:** `user-Granola` (or the workspace’s enabled Granola MCP).

**Before calling any tool:** read the tool descriptor JSON in that server’s `tools/` folder (`list_meetings.json`, `get_meeting_transcript.json`, `get_meetings.json`, etc.) so arguments match the current schema.

### Resolve which meetings to process

| User intent | What to do |
|-------------|------------|
| Granola URL (`notes.granola.ai/t/...` or `/d/...`) | Extract UUID from path; that is `meeting_id`. |
| UUID pasted | Use as `meeting_id`. |
| “Last meeting” / “most recent” | `list_meetings` with a sensible `time_range` (e.g. `last_30_days` or `this_week`). Take the **newest** meeting by date. |
| “Last N meetings” | Same list call; take the **N newest** meetings (sort by meeting date descending if the response order is unclear). |
| Meeting by name | `list_meetings` over an appropriate range; fuzzy-match `title`; if several match, show a short table and ask which to process (or process all if user says “all matches”). |
| Date range | `list_meetings` with `time_range: custom` and `custom_start` / `custom_end` (ISO dates per schema). Filter to meetings in that window. |
| “Which meeting was about X?” | Optionally `query_granola_meetings` to find candidates; then fetch transcripts by ID for the meeting(s) the user confirms. |

`list_meeting_folders` + `folder_id` on `list_meetings` applies if the user scopes to a Granola folder.

### Fetch content

1. **`get_meeting_transcript`** — required **once per meeting**. Pass `meeting_id` (UUID). Response includes verbatim `transcript` plus `title` / `id` (use as source of truth for title when saving).
2. **`get_meetings`** — optional, up to **10 IDs per call** (batch if there are more). Use for **date**, **known participants**, and richer metadata when writing structured notes. If skipped, infer date from `list_meetings` line for that ID, or from transcript; use today only as last resort.

### Granola link in saved files

In structured notes, include: `https://notes.granola.ai/t/{meeting_id}` (use the UUID from Granola).

### If MCP fails

Say so briefly and ask the user to paste the transcript, or retry after checking Granola auth.

---

## Pasted transcript (fallback)

When there is **no MCP** or the user **pastes** content:

### Identifying individual transcripts

Split on boundaries:

- **Meeting title heading** at the start of each transcript.
- **Attendee / participant list** near the top.
- **Timestamp reset** (e.g. new `00:00` or new date header).
- **Metadata block** (date, duration, attendees).

If boundaries are ambiguous, ask the user to confirm before saving.

### Step 1 (pasted only): Detect transcript count

- **One transcript** → proceed.
- **Multiple** → run Steps 2–7 per transcript, then one consolidated Step 5 table.

---

## Workflow (all sources)

### Step 1: Transcript count and sources

- **MCP:** You already have one row per meeting (each with a `meeting_id` and raw `transcript` string).
- **Pasted:** Count transcripts via boundary rules above.

### Step 2: Extract metadata (per transcript)

- **Title** — From `get_meeting_transcript` / `get_meetings` / `list_meetings`, or first heading in paste. Clean: Title Case, concise.
- **Date** — From `get_meetings` / `list_meetings` (preferred). Parse to calendar date for filename. If missing, use transcript cues; else **today** (per user profile date).
- **Attendees** — From `get_meetings` when available; else lists or speaker labels in paste.
- **Topic signals** — For categorization (Step 4).

### Step 3: Extract Zach's action items (per transcript)

Pull out **only the action items Zach personally owns**. These feed both the saved note (Step 6) and the Trello card checklist (Step 7), so get them right.

**Counts as his:**

- He committed in his own words — "I'll pull that together," "let me get you the numbers," "I'm going to talk to Jordan."
- Someone assigned it to him and he accepted or didn't push back — "Zach, can you take the staffing model?" → "Yep."
- He owns the follow-through even if someone else does the work — "I'll make sure Sam gets that scheduled" is his item, not Sam's.
- A decision he made that requires him to do something next, even if nobody said it out loud as a task.

**Does not count:**

- Other people's commitments, including ones he's waiting on. If he needs to track a dependency, write it as his own follow-up ("Check with Alex on the eval pass rate by Friday") rather than logging Alex's task.
- Ideas raised and dropped, or options discussed without a decision.
- Team-level intentions with no named owner — "we should look at that sometime."
- Anything he explicitly declined or handed off outright.

**How to write each one:**

- **Imperative, active voice.** "Send Sam the staffing model draft," not "follow up with Sam re: staffing."
- **Standalone.** He'll read this in Trello two weeks later with no transcript nearby. Name the person, artifact, meeting, or number. One sentence.
- **Carry the deadline** when one was stated: append ` — due Thu 10/30`. Don't invent dates.
- **One action per item.** Split "write the doc and send it to Jordan" into two only if they're genuinely separable work.
- Apply `writing-without-bullshit`: concrete nouns, real numbers, no "drive alignment" filler.

**When attribution is unclear:**

Granola transcripts don't always label speakers. If you can't tell whether a commitment is Zach's, infer from context — but flag it in the Step 5 plan as uncertain rather than silently assigning it to him.

**When there are none:**

Say so plainly. Many meetings generate no personal action items, and an invented task is worse than an empty list. Do not pad.

### Step 4: Categorize (per transcript)

The routing rules live in `_system/routing.md`. Read it. In short, a meeting is filed by **who met, never by what it was about**. Check in this order:

| The meeting is | Goes to |
|---|---|
| A hiring interview | the candidate's folder in `hiring/` |
| A coaching session for Zach | `me/coaching/` |
| Zach and one other person (1:1, skip-level, check-in, handoff) | `people/first-last/1-1s/` |
| With a customer, vendor or research participant | `meetings/external/<org-or-programme>/` |
| A session of an offsite or multi-day event | `meetings/events/<event>/` |
| An occurrence of a recurring meeting | `meetings/series/<series>/` (list the folder; match on title or earlier names) |
| Anything else | `meetings/one-off/YYYY/` |

- **People folders** are `first-last`, flat, with `profile.md`, `1-1s/`, `reviews/`, `docs/`. If the person has no folder, create it with a `profile.md` (copy the headings from any existing profile).
- **Never file a meeting under `initiatives/`.** That folder holds only documents Zach wrote. Subject is captured by `topics:` in the frontmatter, not by the folder.
- **Topics:** list `topics/` and tag the note with every topic it materially covers.

**Filename:** `YY-MM-DD - Descriptive Title.md`; one-to-ones are `YY-MM-DD - Person Zach 1-1.md` (or `Skip 1-1`).

### Step 5: Present the plan

Before saving, show a consolidated summary covering **all** meetings:

**Single transcript:**

```
| Field        | Value                                      |
|--------------|--------------------------------------------|
| Date         | YY-MM-DD                                   |
| Title        | Descriptive Title                          |
| Type         | 1-1 / series / one-off / event / external  |
| Topics       | sidekick, mcp                              |
| Destination  | full/path/to/YY-MM-DD - Title.md           |
| My actions   | 3                                          |
```

Then list the extracted action items verbatim so he can correct them before they land in Trello.

**Multiple transcripts:**

```
| # | Date     | Title                     | Category | Destination                                  | My actions |
|---|----------|---------------------------|----------|----------------------------------------------|-----------|
| 1 | 26-04-10 | Sam Zach 1-1             | 1-1      | people/sam-rivera/1-1s/26-04-10 - Sam...   | 2         |
| 2 | 26-04-09 | Design System Sync        | series   | meetings/series/design-system-sync/26-04-09... | 0         |
| 3 | 26-04-08 | Product Quality Brainstorm| one-off  | meetings/one-off/2026/26-04-08 - Product...  | 1         |
```

If any categorization is uncertain, flag it and ask. Flag any action item whose owner you inferred rather than heard. The user confirms once for the entire batch (or proceed when routing is unambiguous).

### Step 6: Save after confirmation

Once the user confirms (or if all routing is unambiguous, proceed):

For **each transcript**, write a `.md` file with **two sections**:

0. **Frontmatter** — the YAML block from `_system/routing.md`: `date`, `type`, `series` (when there is one), `people` (everyone present except Zach, as `people/` folder names), `topics`.

1. **Structured notes** — Synthesize into organized meeting notes at the top. Include:
   - H1 title, date, attendees (and Granola link if from MCP)
   - Topics by heading; key points, decisions, ideas
   - `## My Action Items` — the Step 3 items for Zach, as a checkbox list (`- [ ] ...`). Write `_None._` if there are none. This section is the source of truth for the Trello checklist in Step 7; the two must match.
   - `## Action Items` — everyone else's commitments and open team items, with owners named
   - Takeaways and cross-cutting themes if useful

2. **Full transcript** — Append the **complete raw** transcript under `## Full Transcript` (verbatim string from `get_meeting_transcript` or the paste).

Always include both.

### Step 6b: Update the topic files (required, every run)

**This step is not optional and is never skipped**, whether the transcript came from Granola or was pasted, and whether it is one meeting or a batch. A run is not finished until every saved note is reflected in `topics/`. Do it after the notes are saved and before the Trello card and the git push, so the topic edits go out in the same commit.

For each saved note:

1. **Pick the topics.** List `topics/` and read each file's `title`. Tag every topic the meeting materially covered: something was said, decided, changed or left unresolved about it. A passing mention does not count. Make sure the note's `topics:` frontmatter lists exactly these.
2. **Add a history entry** to each tagged `topics/<topic>.md`, under `## History`, in the `### YYYY-MM` section for the meeting's month (create the heading if it is missing; months and entries run oldest first). One bullet per development, one or two sentences, in this form:

   `- **YYYY-MM-DD** What was said, decided or changed, and by whom. [[path/to/note without .md|file name without .md]]`

   Use only what the meeting said. Attribute views to the person who held them. Do not invent a decision, a number or a reason.
3. **Add the note to `## Sources`** at the end of the list: `- YYYY-MM-DD · [[path/to/note without .md|file name without .md]]`.
4. **Update `## Where it stands`** when the meeting changed the state of the topic: a decision made or reversed, a new owner, a new date, an open question closed. Rewrite the affected bullet in place and say "as of YYYY-MM-DD". Leave it alone when nothing changed.
5. **Set `updated:`** in the topic file's frontmatter to today's date.

**No existing topic fits:** do not force it. If the subject has now come up in three or more notes (search `meetings/` and `people/*/1-1s/`), create `topics/<slug>.md` with the same frontmatter and three sections as the other topic files, backfill it from those notes, and say so in the report. Otherwise leave `topics: []` and name the subject in the report as a candidate.

**No topic at all** (a purely personal check-in, for example): leave `topics: []` and say "no topic updates" for that note in the report.

Then update people: for a one-to-one, add anything durable to the person's `profile.md` (Observations, Achievements, Open threads: dated, newest first, linked to the note). For someone discussed at length in a meeting they were not in, add a line under "Mentioned elsewhere" in their profile. Observations about Zach himself still follow the consent rule: do not log them without his agreement.

**Report** the topic updates alongside the saved paths: for each note, which topic files got an entry and whether "Where it stands" changed.

### Step 7: Create the Trello recap card

Create **one card per meeting**, every time — a recap has value even with zero action items. Run this after the files are saved and the topic files are updated (Step 6b), and before the git push.

**Fixed configuration:**

| Setting | Value |
|---|---|
| Board | Weekly Planner — `<YOUR_TRELLO_BOARD_ID>` |
| List | Meeting Recaps — `<YOUR_TRELLO_LIST_ID>` |
| Connection | `<YOUR_TRELLO_CONNECTION_ID>` |
| Tool | `execute_zapier_write_action` on `user-Zapier` |
| Action | `selected_api: TrelloCLIAPI`, `action: card_v2` |

**Always pass `connection_id` explicitly.** Trello has three connections on this account and the default one returns `invalid app token`. Omitting it fails the call.

**Card payload:**

- **`name`** — `YY-MM-DD - Title`, matching the saved note's filename. Keeps card and file findable by the same string.
- **`desc`** — Markdown recap, under ~1500 characters. Structure:
  - 2–4 sentences on what happened and what got decided. Lead with the outcome, not the agenda.
  - `**Decisions**` with a short bullet list, if any were made.
  - `**Notes:**` the workspace-relative path to the saved `.md` file.
  - `**Granola:**` the `https://notes.granola.ai/t/{meeting_id}` link, when the transcript came from MCP.
- **`checklist_name`** — `My Action Items`
- **`checklist_items`** — the Step 3 items, one string per item, in the order they came up. **Omit both checklist fields entirely when there are no action items** — Trello will otherwise create an empty checklist. Add a `**No action items for me.**` line to `desc` instead.
- **`card_pos`** — `top`, so the newest recap is the first thing he sees.
- **`due`** — the earliest stated deadline across the action items, if any were stated. Omit otherwise; never guess a date.

**Before creating, check for a duplicate.** Re-processing a meeting is common. Run `trello_find_card` with `board` set to Weekly Planner, `list_name: Meeting Recaps`, and `keyword` set to the card name. If a match exists, don't create a second card — tell Zach it's already there and ask whether to add the new content as a comment via the `comment` action.

Trello's search index lags new cards by several minutes, so this check won't catch a card created moments earlier in the same session. It works for re-processing a meeting hours or days later, which is the case that matters. Track within-session duplicates yourself.

**The create response under-reports the checklist. This is expected.** `card_v2` returns the card as it existed before the checklist sub-call completes, so `idChecklists` comes back `[]` and `badges.checkItems` comes back `0` even on a fully successful write. Do not retry, and do not tell Zach the checklist failed. If you need to confirm it, run the `checklist` read action (`trello_find_checklist`) with the returned card ID and `search_name: My Action Items`.

If the inline checklist genuinely didn't attach, add it to the existing card with the `checklist` write action (`trello_create_checklist`) rather than recreating the card.

**Report the card URL** — the `shortUrl` field in the response — so he can click straight through.

### Step 8: Push to GitHub

Before committing, confirm Step 6b ran for every note in this run: each one either has entries in its topic files or was reported as having no topic. If it did not run, do it now.

After all files are saved, run the following from the `assistant/` root:

```bash
git add -A
git commit -m "Add meeting notes: <comma-separated titles>"
git push origin main
```

- Use the meeting title(s) in the commit message. For a single meeting: `"Add meeting notes: Sam Zach 1-1"`. For a batch: `"Add meeting notes: Sam Zach 1-1, Design System Sync, Product Quality Brainstorm"`.
- If `git push` fails (e.g. remote has changes), run `git pull --rebase origin main` first, then push again.
- Report the result: confirm pushed or surface the error.

---

## Naming Convention

| Element        | Convention              |
|----------------|------------------------|
| Date format    | `YY-MM-DD`             |
| Separator      | ` - ` (space-dash-space)|
| Title casing   | Title Case             |
| File extension | `.md`                  |
| 1-on-1 pattern | `Person Zach 1-1`      |

---

## Known People

Read the `people/` directory listing at runtime. Folders are `first-last`. Match attendee names to them flexibly (first name only, nickname, partial).

---

## Edge Cases

- **Multiple topics in one transcript:** topics never decide the folder; list them all in `topics:`.
- **Group meetings (3+ attendees):** `meetings/series/` if recurring, otherwise `meetings/one-off/YYYY/`.
- **No date from MCP or paste:** Use today's date from session context.
- **Duplicate filename at destination:** Append a short disambiguator.
- **Interview transcripts:** If clearly hiring, route to existing `hiring/...` candidate folder when one exists.
- **Ambiguous pasted boundaries:** Confirm split with user before saving.
- **More than 10 meetings:** Batch `get_meetings` in chunks of 10; `get_meeting_transcript` stays one call per meeting.
- **Very long transcripts:** Writing via a small script or chunked write is fine; do not truncate the `## Full Transcript` section.
- **Meeting Recaps list missing or archived:** The hardcoded list ID may go stale if Zach renames or archives the column. Re-create it with `trello_create_list` (`board: <YOUR_TRELLO_BOARD_ID>`, `name: Meeting Recaps`), use the returned ID, and tell Zach to update the ID in this skill.
- **Trello call fails:** Report the error and move on to the git push. The note file is already saved, so a failed card is recoverable — never block or roll back a save because Trello was down.
- **Zach isn't in the meeting:** If he wasn't a participant (e.g. a transcript someone forwarded him), there are no personal action items by definition. Save the note and create the recap card with no checklist rather than inventing items.
- **Interview transcripts:** Still create the recap card — hiring follow-ups are real action items — but keep candidate detail out of `desc` beyond the role and stage.
