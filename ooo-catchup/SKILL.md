---
name: ooo-catchup
description: Catch up after time off. Pulls unread Slack DMs, mentions and replies to threads I started, plus unread email, through Zapier MCP. Sorts them by urgency into a two-tab sheet with checkboxes, and trashes calendar invite email and cold sales email. Use when I say I'm back from OOO, vacation or leave, or ask to catch up on Slack and email.
---

# ooo-catchup: triage everything that piled up while I was out

Output: one Claude Sheet with a **Slack** tab and an **Email** tab. One row per
message, sorted by urgency. Slack stays unread. Email gets cleaned up.

## 1. Ask first (one message, then go)

- **Dates out.** Start and end. The window runs from the start date to now.
- **Priority topics.** What matters most coming back. Never save these into
  this skill. They change every time.
- **Accounts.** Default: work Slack and work Gmail only.
- Anything to add to the default rules below (e.g. extra user-group handles).

## 2. Defaults (don't re-ask)

- Urgency tiers: **Critical** (reply today) · **Respond this week** · **FYI** · **Ignore**.
  Email adds **Trashed** for what was cleaned up.
- Anything on a priority topic is Critical or Respond this week if it asks something of me.
  If it only informs, it's FYI and never Ignore. Sort priority-topic rows first within each tier.
- Critical = a direct question or ask from leadership, a dated deadline in the
  next ~3 days, or something blocking someone else.
- **Do not mark Slack as read.**
- **Email:** mark as read, then trash (recoverable, never permanent delete):
  - calendar invites and invite responses (Invitation, Updated invitation,
    Accepted, Declined, Tentative, Canceled event). I see these in my calendar.
  - cold sales outreach only: individuals or vendors I have no relationship with,
    including fake "RE:" follow-ups and backlink spam.
  - **Never trash** mail from a tool or vendor I actively use (Figma, Level Access,
    Lenovo, Uber, etc.) or anything referencing an active account. Those go to Ignore.
- Mail clearly meant for someone else (e.g. a former report's personal mail) → Ignore, with a note.

## 3. Slack (Zapier MCP, Slack app)

- Pick the newest non-stale Slack connection and pass it as `connection_id`. There may be no default.
- Use the **API Request (Custom Action)** (`slack_api_request_custom_action`) for
  `search.messages`, `auth.test` and `conversations.replies`: it pages, returns 100
  at a time, and big results land in a file you can parse with python.
  `slack_find_message` caps at 20 and doesn't page.
- `auth.test` → my user ID.
- Queries (`count=100&sort=timestamp`, page until done):
  1. DMs and group DMs: `to:me after:<day before start>`
  2. Mentions: `<@MYID> after:<day before start>`
  3. Threads I started: `from:me after:<~10 days before start>` → keep top-level
     posts (permalink has no `thread_ts`, or `thread_ts` equals the message's own ts). Then run one search,
     `is:thread after:<day before start> -from:me in:#chan1 in:#chan2 …` over those
     channels, and match replies by `thread_ts` in the permalink. This beats calling
     `conversations.replies` per thread.
- User-group mentions: the token lacks `usergroups:read`, so group handles can't be
  listed. Ask me for the handles I care about and search for them, or say they were skipped.
- Bot DMs (Okta, Zip, Slackbot, Donut) have empty `text`. Pull it from `attachments`/`blocks`.
  Flag pending approvals and broken workflows. Already-approved notices are Ignore.
- Search sometimes rate-limits. Wait ~45s and retry once.

## 4. Email (Zapier MCP, Gmail app)

- `gmail_find_email` returns at most 100. Query `is:unread in:inbox after:YYYY/MM/DD before:YYYY/MM/DD`
  in date windows until every window returns <100. Results are huge (raw bodies), so
  parse the saved file down to id, thread, url, from, subject, date, labels, a body snippet,
  and whether it has `List-Unsubscribe`.
- Mark read: `gmail_remove_label_from_email` with `label_ids: ["UNREAD"]`.
- Trash: `gmail_delete_email` (moves to Trash).
- Log trashed rows in the sheet too (Done checked, urgency Trashed, note why), so nothing vanishes silently.

## 5. The sheet

- Make it from the **Sheets** artifact type. Fill it through the Claude Docs connector.
- Fastest path: write an `.xlsx` with openpyxl (tabs `Slack`, `Email`), upload it
  as an asset of the new Sheet, `importFile` while `Sheet1` is still blank.
- Columns, in this order: **Done** (checkbox) · **Urgency** (colored dropdown) ·
  **Title** (one line, what it is and what's asked) · **Type** (DM / Group DM / Mention /
  Thread reply; for email: Email (Zapier) / Notification / Newsletter / Calendar / Cold outreach) ·
  **Link** ("Open" hyperlink: Slack permalink, Gmail `#all/<id>`) · Topic · From ·
  Where (or Note on email) · Date (local time).
- After import: checkboxes on A, dropdowns on B, `setCellTable` per tab, wrap Title.
- Read a few rows back to confirm links and controls landed.

## 6. Report back

A few lines: counts per tier, the Critical items by name, what was trashed (counts by
reason) and anything skipped or uncertain (e.g. user groups, mail for someone else).
