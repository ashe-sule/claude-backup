---
name: project-status
description: "AVW Production Board — current status, what's done, what's next (rebuilt from git/README on 2026-12-02)"
metadata:
  node_type: memory
  type: project
  originSessionId: 7392fc6c-39ef-4325-b7f8-5cddf3231124
  modified: 2026-12-04T22:08:03.149Z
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

- 2026-12-04 DECIDED (Ashe): only Gabi (scheduler) + admin approve; Mike = supervisor, signs in with a CODE not a password; column name "Order palletized".
- 2026-12-04 BUILT and COMMITTED as feef14a (not pushed, not deployed):
  - Table order_ship_queue + users.login_kind ('password'|'code'). Local DB migrated.
  - Inbox: ✅ Approve / Undo approve; tabs Waiting for approval (default) / Approved / All released. API PUT /api/orders/[so]/approve (scheduler/admin).
  - /ship-queue page (ShipQueue.tsx): Approved → Order palletized → Ready to ship, drag or "Move to…". API PUT /api/orders/[so]/queue (admin/scheduler/supervisor). Cards drop when fully shipped or inactive.
  - Order page badge + history ("Approved…", "Ship queue: moved to…"); Shipping page/CSV/email show the queue column as Status.
  - Code login: 6-digit code (bcrypt), login page "Have a 6-digit code?" switch (numeric keypad), Users page "Signs in with" + "New code"; code accounts locked after 10 wrong codes/24h; can't change password on Account page.
  - scripts/create-code-user.mjs; Mike created LOCALLY (code in mike-login.txt in the project folder, git-ignored via *-login.txt). Production DB will need Mike created again at deploy.
  - Tests: 27 unit pass, tsc clean, next build clean, 15 API end-to-end checks pass, browser checked (approve, queue, drag). Temp account zz-test-sched switched off.
- 2026-12-04 BUILT PIN checkboxes, COMMITTED as 0504b89 (not pushed, not deployed). NEXT options: deploy to Vercel + checklist, or emails (needs sending mailbox decision).
  - /production page (ProductionList.tsx): approved orders, open Make lines; tabs To do / Done, not shipped; tick → pop-up: pick manager + 4-digit PIN; Undo also needs PIN.
  - Tables line_done (no FK, survives syncs), pin_attempts; users.production_manager + pin_hash. API PUT /api/orders/[so]/lines/[lineId]/done (any signed-in user + valid PIN), POST /api/auth/pin (own PIN, managers only).
  - Lockout: 5 wrong/15 min or 15/day per manager, 10/15 min per IP. Weak PINs (1111, 1234) refused.
  - Users page: "Production manager" tick + Clear PIN. Account page: pick/change PIN.
  - Order page "Production" column + history; Shipping page/CSV/email "Production done" = "x of y" (not "x/y": Excel turns it into a date).
  - Milos + Dane created LOCALLY as viewer + production manager + code login (milos-login.txt, dane-login.txt, git-ignored). No PINs set (test PIN cleared). Viewer = can't comment or move queue cards; switch to Supervisor if wanted.
  - Tests: 33 unit pass, tsc + build clean, 18 API checks pass, browser checked.
- 2026-12-04 DECIDED (Ashe): Shipping page drag between weeks (incl. Overdue). App only, JobBOSS untouched; each move must appear in Gabi's end-of-meeting summary email (not built yet). Only Gabi + admin drag. App stays READ-ONLY to JobBOSS for now (Ashe asked; I advised writing back only via an official JobBOSS method after checking the version/ECI).
- 2026-12-04 BUILT drag between weeks (NOT committed): table order_ship_plan (planned_date + jb_date; plan ignored once JobBOSS date changes), PUT /api/orders/[so]/ship-week, plannedDateFor() keeps weekday, never before today; Overdue = yesterday or reset. Card "↪ Moved · JobBOSS date X", late still vs JobBOSS. CSV "Moved to (app)" col, email note, order page + history ('ship-week' in activity_log for the summary). Gotcha fixed: dropEffect must be "move" on links. Chrome automation's drag doesn't fire dragover on target, so verified with real DragEvents in JS + 7 API checks + 36 unit tests. SO 21346 left moved to Dec 7 in LOCAL db for Ashe to try dragging back.
- Local DB also holds old qa-* test accounts from earlier sessions (local only).
- Connector was last run as a background task in the Dec 2 session: probably stopped, needs restarting in its own window.

**Open to-dos:**
- Build the approved items from Gabi's feedback.
- Waiting on: Gabi's dropship item list.
- Engineering questions: is `L:\Drawings` official; do size variants share a drawing; do `*_RS` parts need drawings.
- Deploy to Vercel + run the pre-launch checklist.

**Why:** No memory existed before 2026-12-02; this was rebuilt from git log, README, and notes files.
**How to apply:** Read this first when asked "where did we stop?"; update after every commit/deploy/decision.
