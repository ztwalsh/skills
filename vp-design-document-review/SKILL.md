---
name: vp-design-document-review
description: "VP of Design document review for strategy docs, experience reviews, vision specs, PRDs. Judges VP-level engagement fit (protects time), verdict-led analysis across strategy/design/leadership. Invoke with /vp-design-document-review or when user asks for VP design assessment, strategic design feedback, or leadership review of a document. Replaces the former vp-design-assessment skill."
---

# VP Design — Document Review

Assess any document from the perspective of a VP of Design. **First** judge whether this is the right altitude for VP engagement and how to protect calendar and attention. Then auto-detect the content type, lead with a verdict, and provide analysis across strategic and design dimensions. Skip deep work on documents that belong at another level or forum.

---

## How to Use

**Primary invocation:**
```
/vp-design-document-review
```

**Legacy / alternate phrasing:** `/vpdesign`, "VP design assessment", "review this strategy doc as VP design"

Provide document content via paste, file path, or reference.

**With explicit content type:**
```
/vp-design-document-review strategy
/vp-design-document-review review
/vp-design-document-review spec
```

If the content type is ambiguous and no override is provided, ask the user.

---

## Workflow

### 1. Gather Input

Read or receive the document content. Accept any of:
- Pasted text
- File path reference
- Content from a recently viewed or open file
- **Google Docs URL** — Use the Zapier MCP tool `google_drive_fetch_and_convert_google_doc_to_markd` to fetch the doc as Markdown. Extract the document ID from the URL (the long string between `/d/` and `/edit`). If the MCP server needs authentication, call `mcp_auth` for `user-Zapier` first.

### 2. VP Engagement Fit and Time Protection (do this before deep assessment)

Answer two questions from the document alone (plus any stated context from the user):

**Is this VP-of-Design-level work?** VP attention is usually justified when one or more apply:
- Strategic stakes: portfolio or roadmap tradeoffs, org-wide design direction, headcount or team shape, major bets
- Risk or visibility: exec or board exposure, brand or trust risk, legal/compliance UX, high-blast-radius launches
- Coherence: cross-surface or platform decisions, design system or quality bar that sets precedent for many teams
- Representation: design org must be present for credibility, conflict resolution across functions, or escalation

**Below VP level** (typically delegate, async, or skip VP review):
- Execution-only detail (pixels, copy tweaks, single-component specs) without strategic or precedent implications
- Routine status, FYI-only, or updates that don't require a decision or stance from design leadership
- Work that already has a clear design owner and doesn't need executive air cover
- Drafts that need IC or lead iteration before VP time is well spent

**Borderline:** Short engagement — skim, one comment, delegate to a lead, or set a "read after X milestone" rule.

**Protect the user's time:** Always give a concrete recommendation — e.g. delegate to [role], async skim only, defer until [milestone], attend only [section], or decline / redirect the forum. If the doc is wrong for VP entirely, say so clearly and stop after the engagement section (optionally one paragraph on what *would* merit VP time).

### 3. Detect Content Type

Classify into one of these modes. Each mode emphasizes different lenses:

| Mode | Signals | Primary Lenses |
|------|---------|----------------|
| **Strategy / Vision** | Roadmap, vision, direction, OKRs, strategy, bets | UX impact, design priorities, staffing, sequencing, platform coherence |
| **Design / Experience Review** | Mockups, flows, design specs, experience reviews, UI descriptions | Goal alignment, UX patterns, visual quality, design system, quality bar |
| **Product Spec / PRD** | Requirements, user stories, specs, feature definitions | UX gaps, customer evidence, risk, cross-functional dependencies |
| **General / Other** | Doesn't clearly fit above | All lenses at equal weight |

All modes run all lenses -- the mode determines emphasis and ordering.

### 4. Load Context

Read these for current context:

1. `me/archive/priorities.md` -- current design priorities and focus areas
2. Recent files (last 14 days) in `meetings/`, `people/*/1-1s/` and `initiatives/`, plus the relevant file in `topics/` -- scan filenames and read relevant ones for connective tissue

For design-specific lenses, read when relevant:
- `.cursor/skills/design-principles/SKILL.md` -- Zapier's design principles
- `.cursor/skills/quality-checks/SKILL.md` -- quality bar and must-fix definitions

### 5. Assess

Run the document through the assessment dimensions below. **Only use dimensions that have real signal** — skip the rest. Do the analysis internally but **do not output dimension-by-dimension prose.** Instead, distill findings into the compact output format (see Output Format).

If **VP engagement** is **Below VP level**, stop after the engagement section. Optionally add one line on what *would* merit VP time.

### 6. Output

Use the output format specified below. **The default output is the compact format.** Only expand into detailed dimension analysis if the user explicitly asks for more depth on a specific item.

---

## Assessment Dimensions (Internal — Used to Generate Output)

These dimensions guide your analysis. Pick the ones with signal, skip the rest. **Do not output these as sections** — synthesize them into the Must Review / Consider table and the short lists in the output format.

**0. VP Engagement & Time** — Always assess first. Drives the engagement line and time-protection recommendation.

### Strategy Lenses
1. **Impact to User Experience** — What changes for users? Who's affected?
2. **Impact to Design Priorities** — Shifts, competition with, or reinforcement of current priorities from `me/archive/priorities.md`?
3. **Staffing Implications** — Design capacity gaps?
4. **Connective Tissue** — Overlap, conflict, or missing links to recent workspace files (last 14 days in `meetings/`, `people/*/1-1s/` and `initiatives/`, plus the relevant file in `topics/`).

### Design Lenses
5. **Goal Alignment** — Are user and business goals clear?
6. **UX Feedback** — Patterns, flows, IA, interaction quality, dead ends.
7. **Visual Design** — Polish, hierarchy, consistency, brand expression.
8. **Design System Implications** — New patterns, divergence risk, system debt.

### Leadership Lenses
9. **Design Principles Alignment** — Reference design-principles skill.
10. **Platform Coherence** — One product or fragmentation?
11. **Customer Evidence** — Grounded in research/data or assumption?
12. **Risk and Blast Radius** — UX risks, reversibility, blast radius.
13. **Quality Bar** — Does this meet the quality-checks skill bar?
14. **Sequencing and Proportionality** — Right investment? Right timing?

### Hidden UX
15. **What's Being Glossed Over** — The highest-value dimension for non-design docs. UX work hiding inside eng/product framing: surfaces implied but not called out, missing states, cross-surface handoffs nobody owns, decisions being made by default without a designer.

---

## Output Format

The output must be **scannable in under 60 seconds.** Lead with the TLDR. Use the table to make items actionable. Keep everything else to short lists. The user will ask for depth when they want it.

```markdown
## VP Design Review: [Document Title or Topic]

| | |
|---|---|
| **Engagement** | [Right level / Borderline / Below VP level] — [one-line why] |
| **Protect your time** | [Concrete action: delegate to whom / async only / defer until what / attend which part / decline] |
| **Verdict** | [This is strong / This is close / This needs work / This isn't there yet] |

**TLDR:** [2-3 sentences max. The "what I'd say in a leadership meeting" version.]

---

### Must Review

| Item | Why it matters |
|------|---------------|
| [Specific issue, gap, or risk] | [One sentence — what's at stake] |
| [Another] | [One sentence] |

### Consider

| Item | Why it matters |
|------|---------------|
| [Lower-priority observation or question] | [One sentence] |
| [Another] | [One sentence] |

---

### Glossed Over

- [UX work hiding in the doc that nobody flagged — one line each]
- [Keep to 3-5 items max]

### Connective Tissue

- **[File or topic]** — [One line: reinforces, conflicts, or missing context]

---

*Ask me to expand on any item above.*
```

### Table Guidance

- **Must Review**: Items that would change your recommendation, block progress, or represent significant risk if ignored. Typically 2-4 items.
- **Consider**: Items worth flagging but not blocking. Questions, lower-priority gaps, things to watch. Typically 2-4 items.
- **Glossed Over**: UX work or decisions hiding in non-design framing. The "nobody realized this is design work" list.

### Verdict Definitions

| Verdict | Meaning |
|---------|---------|
| **This is strong** | Ready to move forward. Minor notes only. |
| **This is close** | Right direction, 1-2 meaningful gaps. Fixable without rethinking. |
| **This needs work** | Foundation has potential but significant gaps. Needs another pass. |
| **This isn't there yet** | Fundamental issues with direction or approach. Needs rethinking. |

---

## Writing Principles

- **TLDR first.** The user is in a crunch. Give them the take in 60 seconds. They'll pull on threads.
- **Tables over prose.** Scannable beats comprehensive. One idea per row.
- **VP fit before polish.** Name whether this deserves VP attention; recommend how to spend the least time for the right outcome.
- **Protect the calendar.** Prefer "don't engage at this level" over a full review on work that belongs to a lead or IC.
- **React, don't summarize.** Never repeat what the document says. Respond to it.
- **Be specific.** Reference exact elements, sections, or quotes from the document.
- **Be direct about gaps.** Don't hedge or soften.
- **Surface the hidden UX.** The highest-value feedback is often the UX work nobody realized was there.
- **Depth is opt-in.** End with "ask me to expand on any item." Don't pre-expand.
