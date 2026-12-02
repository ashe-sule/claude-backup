---
name: project-status
description: "AVW Production Board — current status, what's done, what's next (rebuilt from git/README on 2026-12-02)"
metadata:
  node_type: memory
  type: project
  originSessionId: 7392fc6c-39ef-4325-b7f8-5cddf3231124
  modified: 2026-12-02T21:09:06.213Z
---

Next.js production board replacing Trello for Gabi (production scheduler). Reads JobBOSS through an on-prem `connector/`; planned hosting on Vercel.

**Done (as of 2026-12-01):**
- Steps 1–4 built and tested locally: JobBOSS connector, Released Orders inbox, logins, boards (Production/Fulfillment/Purchasing), order page, files + drawings from `L:\Drawings`, shipping page (4 columns: Overdue / This week / Next week / In 2 weeks).
- NOT deployed yet (README status 2026-11-26).
- Email to Gabi drafted: EMAIL-DRAFT-GABI.md + Outlook-ready EMAIL-DRAFT-GABI.html. Numbers as of Dec 1: 181 released, 52 late, 44 shipped-not-closed. Placeholders P1–P12 need Gabi's approval (see NOTES-FOR-GABI.md).

**2026-12-02:** The meeting with Gabi happened and her feedback is in [[gabi-meeting-feedback]]. Next: Ashe approves the build plan and answers the open questions (how to spot "no deposit" in JobBOSS, what the "excel sheet" is, how to send email, Mike's columns).

**2026-12-02 quick wins built (NOT committed, waiting for Ashe's review):**
- Shipping: "In 3 weeks" column (5 columns) and a faint 2-month calendar (today circled, weeks tinted like their columns). New files: src/lib/calendar.ts (+test), src/lib/ship-colors.ts, src/components/ShipCalendar.tsx.
- Board hides shipped-in-full-but-open orders (the inbox "Shipped, not closed" tab keeps the list).
- Inbox: "Released …" filter (today / 7 / 30 days / custom range) and "newest release first" sort. Each card shows its Released date.
- Connector: released_at is now the NEWEST release date (max). The connector must be restarted on its machine to pick this up. JobBOSS check: the view only has MinReleaseDate per line, and no open order currently has lines released on different days.
- Tested: 22 app tests and 7 connector tests pass, tsc clean, checked in the browser on localhost:3001.

- DECIDED and built 2026-12-02 (also not committed yet): the lane boards are hidden behind `LANE_BOARDS = false` in src/lib/features.ts. This hides the Board and Settings menu items, /board and /settings redirect to /, the column picker is gone from the order page, and the shipping status shows only the lane. Saved positions are kept.
- DONE 2026-12-02 (not committed): Ashe said "remove them", so all sorting is gone while LANE_BOARDS is off. The inbox shows only All released / Late / Shipped, not closed; no lane buttons, suggestion or lane badge. The order page has no Board card (and no job-number box). Shipping shows no "Not sorted yet" badge and no Status column (screen, email, CSV). Tests: 23 pass.
- DONE 2026-12-02 (not committed), order COMMENTS:
  - New table order_comments (soft delete), plus src/lib/comments-repo.ts, the API at /api/orders/[so]/comments (POST) and /comments/[id] (DELETE), and the OrderComments component.
  - Who can do what: admin, scheduler and supervisor can comment; viewers read only. You can remove your own comments; an admin can remove anyone's.
  - Where it shows: the order page (#comments). The inbox shows the latest comment and a "💬 Comments (n) / Add comment" button. Shipping cards show 💬 n. History logs each add/remove.
  - Tested in the browser.
- DONE 2026-12-02 (not committed), part PICTURES:
  - The connector scans the TOP level of T:\Job Boss\IMAGES (file name = part number; the newest of .jpg/.png wins; subfolders = staging/archive, ignored). They are sent as `images` and stored in part_images.
  - Shown as a thumbnail in a "Picture" column on the order page and in the inbox Details view.
  - Dry run: 428 matched (~65% of open-order parts).
  - BLOCKED: restarting the local connector (PID 624, old code) was denied by permissions, so Ashe must restart it; pictures then upload 40 per cycle (~1 h).
- DONE 2026-12-02 (not committed): DRAWINGS = IMAGES pictures.
  - L:\Drawings is fully removed from the connector (scanDrawings etc. deleted). The connector sends `drawings: []`, which clears the old PDFs.
  - `drawing_key` on lines now comes from part_images. There is one "Drawing" column (a thumbnail); the "No drawing" badge, Rev links and the rev warning are gone.
  - README, SCOPE (D3 replaced) and NOTES-FOR-GABI are updated. The EMAIL-DRAFT-GABI files were left unchanged (pre-meeting email, likely already sent).
  - Tests: 23 app + 7 connector pass. Dry run: 428 drawings matched.
- 2026-12-02: Ashe said "you handle it". I stopped the old connector (PID 624, running since Dec 1) and started the new one as a background task in this session (it stops if the session ends, so it must be started again in its own window). I ran 10 catch-up `--once` syncs, and all 427 drawings uploaded (0 failed). Pictures are verified on SO 20205.
- COMMITTED 2026-12-02 as 34248cc: all of the above (quick wins, hidden boards, no sorting, comments, IMAGES drawings, dropship rules). Not pushed and not deployed. Nothing is uncommitted.
- Local DB migrated twice (dev server on :3001 restarted by me, now background task).
- NEXT (approved for planning): one "Approve" button replaces the Production/Fulfillment/Purchasing sorting, and approved orders flow to Mike's shipping queue (Order palletized → Ready to ship).

**Open to-dos:**
- Build the approved items from Gabi's feedback.
- Waiting on: Gabi's dropship item list.
- Engineering questions: is `L:\Drawings` official; do size variants share a drawing; do `*_RS` parts need drawings.
- Deploy to Vercel + run the pre-launch checklist.

**Why:** No memory existed before 2026-12-02; this was rebuilt from git log, README, and notes files.
**How to apply:** Read this first when asked "where did we stop?"; update after every commit/deploy/decision.
