---
name: project-status
description: "AVW Production Board — current status, what's done, what's next (rebuilt from git/README on 2026-12-02)"
metadata:
  node_type: memory
  type: project
  originSessionId: 7392fc6c-39ef-4325-b7f8-5cddf3231124
  modified: 2026-12-10T23:26:17.209Z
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
- 2026-12-08: connector restarted in its own PowerShell window (Ashe asked), syncing every 5 min; first sync OK (207 orders, 51 late, 57 shipped-not-closed). It had been down since Dec 3–4.
  - PORT GOTCHA: 3000 = qb-sync and 3001 = avw-quoting-tool on this PC, so the board ran on 3002 (`npm run dev -- -p 3002`, background task of the Dec 8 session). connector/.env.local still says BOARD_URL=http://localhost:3001; it was overridden for that window only with `$env:BOARD_URL='http://localhost:3002'`. Check the ports before starting the connector, or the orders go to the wrong app.
- 2026-12-08: drag between weeks COMMITTED as 2abe3c5 (not pushed, not deployed). Ashe has not reported a real-mouse test yet.
- 2026-12-08 BUILT "what can Mike pack?" on the Ship queue (Ashe said "Build it"). COMMITTED 2026-12-08 as 285236c with the Gabi email draft 2 and notes (not pushed, not deployed). Ashe then asked what the proposed Excel sheet is and why; it is explained but NOT approved to build:
  - src/lib/readiness.ts (+8 tests): each approved order is Ready to pack / Check the shelf / Waiting for payment / Waiting (with reasons) / Vendor ships this. Informs only, never blocks a move. Approved column sorts by that, then by Gabi's planned date or the JobBOSS date.
  - Connector sends po_due, po_ordered, po_received, po_closed, po_drop_ship per line (new order_lines columns). Table line_here = Mike's "Parts are here" tick (void if the line's part/qty changes). API PUT /api/orders/[so]/parts-here (admin/scheduler/supervisor). Order page shows the badge, a note per Buy line, and history.
  - ASSUMED: 50% paid never shows "Ready" (M2 in NOTES-FOR-GABI.md). Make lines need Milos's/Dane's tick.
  - Tests: 44 app + 8 connector pass, tsc clean, API + browser checked as admin. Not checked: next build, phone size, Mike's own login, the payment card on screen (unit test only).
  - All 157 unshipped orders with no ticks: 130 waiting, 17 vendor, 10 check the shelf.
  - The 7 LOCAL sample approvals (19863, 22182, 22093, 21579, 21973, 20205, 19972) were undone on 2026-12-08 when Ashe said "revert"; the code was kept. Ask before approving samples again: they are logged under Ashe's name. Local DB migrated; board on 3002 and connector window restarted.

**WHERE WE STOPPED (2026-12-10, Ashe said "save and close"):**
- Live: https://avw-production-board.vercel.app (Vercel team-ashe, Neon DB), connector running as scheduled task "AVW Board Connector" on MZ04CW8M. Ashe has signed in. No git remote. No code from the Dec 10 meeting has been built.
- PROPOSED, NOT yet approved (requests in [[gabi-meeting-2026-12-10]]): (1) drop "Drawing" header but keep pictures, (2) Rev column -> "Drawings" link to latest-rev PDF from L:\Drawings, (3) bigger sticky Shipping calendar, (4) move files to private Vercel Blob (DB 328 MB of ~500 MB free; drawings add ~211 MB).
- L drive: whole = 340 GB / 191,534 files (\\v-server\Library); L:\Drawings = 30.6 GB / 9,083 files. Ashe wants people abroad to see the L drive in the app and asked about uploads. I suggested SharePoint; Ashe said "i dont like this idea" without saying which part. Don't push SharePoint again; ask what Ashe prefers.
- Open questions to Ashe: production card sample + whether AVW Forward saves a PDF; new queue flow (Dane/Milos palletize after approval?); what "Shipped not closed" is for on Mike's board; names of Sales/Parts/Purchasing view-only people (via Nina). Ashe to ask Michael Keefe about payment exports.
- Ashe said "done" right after I told them to create Gabi's login and send EMAIL-DRAFT-GABI-3; unclear which was done, so ask.
- Still pending: 20-item pre-launch checklist, 2FA on Vercel, GitHub repo decision.

**Earlier stop (2026-12-08):**
- All work committed locally, latest 285236c. Not pushed, not deployed.
- Ashe was shown EMAIL-DRAFT-GABI-2.html (18 questions, 1-4 matter most). As far as known it is NOT sent yet. Refresh the "57 orders" count in question 18 if it goes out later than Dec 8.
- Excel sheet button: advised waiting for Gabi's answer to question 16; not approved to build.
- To start again: board `npm run dev -- -p 3002` (it ran as a background task of the closed session), then start the connector with BOARD_URL overridden to 3002 (see PORT GOTCHA above). At close, the connector's last known processes (28472, 22456) were no longer running; cause not checked. Check none is running before starting one.
- Waiting on Ashe: send the email; sending mailbox for summary/reminder emails; check the JBExt user password table and our login's access to it; permanent port for the board (offered, no answer).
- Not tested yet: next build with Mike's cards, phone size, Mike's own login, real-mouse drag on Shipping.

**2026-12-10 DEPLOYED to Vercel (Ashe said "put it on vercel" + "start"):**
- Ashe picked team **team-ashe (Pro)** (Hobby is non-commercial). Project `avw-production-board`, linked locally (.vercel/).
- Neon DB `avw-production-board-db` via Marketplace, connected to Production + Preview only (NOT development: local stays on pglite; `--no-env-pull` used so .env.local wasn't overwritten).
- Vercel env: SESSION_SECRET, CONNECTOR_TOKEN (new random, sensitive), APP_TIMEZONE, for prod + preview. Cloud connector token saved in connector-cloud-login.txt (git-ignored).
- Neon migrated; cloud accounts created with NEW passwords/codes: ashe (admin), mike (supervisor, code), milos + dane (viewer, production manager, code). Files cloud-*-login.txt (git-ignored). Gabi not created yet (do it from the Users page).
- First deploy of a new project went straight to PRODUCTION (not preview as planned): https://avw-production-board.vercel.app is public (login required). Smoke tests OK: admin login 200, /api/users without login 401, /api/ingest without token 401.
- .vercelignore fixed (it overrides .gitignore, so it now excludes .env*, *-login*.txt, notes, email drafts); committed 0c0f745. No git remote/GitHub yet; deployed from this PC by CLI.
- 2026-12-10 later: connector SWITCHED to Vercel (connector/.env.local: BOARD_URL=https://avw-production-board.vercel.app + cloud token; old local config kept in connector/.env.local.bak-local, git-ignored). One --once sync OK: 198 orders, 40 drawings uploaded. A catch-up upload loop was STOPPED by Ashe ("stop") partway; remaining drawings upload 40 per sync when the connector runs. - 2026-12-10 09:03 CST: connector STARTED in its own PowerShell window (title "AVW Board connector -> Vercel (keep open)", PID 22312, `npm start`), syncing to Vercel every 5 min. Verified in Neon sync_runs (15:03Z, 198 orders); 966 files in cloud DB. Stops if the window closes, PC reboots or Ashe logs off: a Windows service is the next step (needs admin).
- 2026-12-10 09:09 CST: Ashe ran install-service.ps1 as admin: task "AVW Board Connector" RUNNING (window copy PID 22312 stopped). First sync OK incl. T: pictures (3733 parts), 40 files uploaded. Scripts committed. Check logs at connector/logs/connector.log. NEXT: 20-item pre-launch checklist, then give Gabi/Mike the link.
- 2026-12-10 meeting with Gabi (printed sheet MEETING-GABI-2026-12-10.html, 16 questions; answers not yet received). Ashe asked why SO 18521 (EDJ01, Open, 16 lines, promised 2026-12-30) isn't on the board: it has ZERO rows in vw_SOLnRelPOActionStatus = not released to production, so correctly excluded. Drafted an email to Gabi asking if it should be released + offering a "Not released" tab (NOT approved to build).
- 2026-12-10 Lauren McGing (Director of Business Process) sent the SO 18521 email; Gabi replied: payment status is set by ACCOUNTING in AVW Forward via the "released for production" / "released for shipment" boxes. Her grid: GREEN = paid in full, or net terms and order < $10k (= IsSORelShip ticked); WHITE = only 50% deposit (RelProd only). Same as the old Smartsheet. Her screenshot shows 18521: IsSOOpen yes, IsSORelProd NO, IsSORelShip NO = no deposit/not released yet, confirming our finding. Those flags ARE in the JobBOSS DB (vw_SOLnRelPOActionStatus) and the board already reads them (rel_ship → paid in full / green). So our "50% never Ready" assumption (M2) matches her rule. The "Not released" tab is still not approved.
- 2026-12-10: wrote EMAIL-DRAFT-GABI-3.html (replaces draft 2, not sent yet): board is live + link, payment Q answered (moved to "Already answered"), new Q7 "Not released yet" tab, Q9 drop bins = paperwork, Q16 Excel columns, Q18 refreshed to 64 shipped-not-closed (Dec 10). 12 active orders at 50%.
- (history) 2026-12-10: WROTE connector/run-service.ps1 (maps T:=\\v-server\Temp, O:=\\v-server\Office, loops node with 60 s restart, log connector/logs/connector.log) + connector/install-service.ps1 (admin; Task Scheduler task "AVW Board Connector", at startup +1 min, runs as Ashe's AVW account with password, stops the window copy). Claude's shell is NOT admin, so Ashe must run the installer in an admin PowerShell 7. PC MZ04CW8M (desktop, domain AVW). Risk: tied to Ashe's password; a dedicated service account is better later.
- (old) NOT done yet: connector still points at local; no orders in the cloud DB. Next: point connector at the Vercel URL with the cloud token (keep local board? decide), make connector a Windows service, 2FA on Vercel account, pre-launch checklist, GitHub repo decision.

**Open to-dos:**
- Build the approved items from Gabi's feedback.
- Waiting on: Gabi's dropship item list.
- Engineering questions: is `L:\Drawings` official; do size variants share a drawing; do `*_RS` parts need drawings.
- Deploy to Vercel + run the pre-launch checklist.

**Why:** No memory existed before 2026-12-02; this was rebuilt from git log, README, and notes files.
**How to apply:** Read this first when asked "where did we stop?"; update after every commit/deploy/decision.
