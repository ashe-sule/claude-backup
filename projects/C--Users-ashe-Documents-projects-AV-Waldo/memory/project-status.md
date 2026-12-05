---
name: project-status
description: "AV-WALDO current status - what's done, how tested/deployed, what's next"
metadata:
  node_type: memory
  type: project
  originSessionId: 5d4530b9-4d5c-4258-8507-536e16f84d34
  modified: 2026-12-05T10:59:03.581Z
---

AV-WALDO = AVW Equipment internal dispatch/GPS/pickup-delivery app (driver: Kenny, 1 vehicle). Full 40-section brief pasted 2026-11-11. Decisions: [[av-waldo-decisions]].

**Session 1 (2026-11-11) — DONE. Committed 9bd3c4b on main (local only, no remote yet). Not deployed.**
- npm-workspaces monorepo: apps/web (Next 16.4, Cache Components OFF), packages/shared (zod rules), packages/routing (Google + simulation providers, exact<=8 stops / heuristic solver, urgent insertion evaluator, long-distance warnings), packages/database (PGlite tests).
- supabase/migrations 0001-0005: schema, RLS, SECURITY DEFINER RPC "rules engine" (all writes), storage bucket, realtime, 64 status transitions. supabase/config.toml: signups off, min pw 10.
- Web: login/reset/invite confirm, dashboard, new request, requests list/detail, dispatch queue (bulk assign), routes + optimize/lock/reorder/publish, driver web view (shift/arrive/complete/proof/issues), exceptions, notifications, reports + CSV, admin users/settings, 404/500.
- Docs: README, docs/ARCHITECTURE.md (ERD, ADRs, 16 answers), SETUP.md, STATUS.md, LAUNCH-CHECKLIST.md.
- Tested: 57 vitest tests pass (9 shared, 16 routing, 32 DB on real Postgres via PGlite), tsc, eslint, next build, local prod smoke test (redirects to /setup with no DB; security headers present). NOT tested against live Supabase/Vercel/phone.
- Port 3123 on user's PC is used by another app — don't kill it.

**Next:** user creates Supabase project (+ env vars) -> push migrations, bootstrap admin (SQL in SETUP.md §4), click-through E2E; Google key w/ budget cap; Vercel deploy (root apps/web); Sentry; then Phase 2 Expo app + GPS. AVW HQ = 114 South 9th Ave, Maywood IL 60153 (migration 0005, Google-verified pin 41.887417,-87.844465). Google key added by user to apps/web/.env.local on 2026-11-11 and live-tested OK (geocoding + Routes matrix; AVW->Indianapolis 193 mi/207 min). Commit 9dab42f. Key must also go into Vercel env at deploy; budget alert not yet confirmed. User asked about Neon vs Supabase (2026-11-11) — recommended staying on Supabase. User wants a preview. Open items: IT contact for footer, GPS privacy policy (HR).

**Supabase live (2026-11-11):** project "AV-Waldo" ref xqbzxhxwmzspmeewmpiw (us-east-1), linked; 5 migrations + demo seed pushed. Keys written to apps/web/.env.local (incl. SUPABASE_ACCESS_TOKEN 30-day + SUPABASE_DB_PASSWORD; user may delete token later). Auth config via Management API: signups off, min pw 10, invite/recovery templates -> /auth/confirm, site_url http://localhost:3010 (port 3000 is used by another app on user's PC). Test users (passwords in scratchpad file av-waldo-test-logins.txt): kenny.test@ (driver), dispatch.test@, employee.test@example.com. Live E2E passed; data AVW-261111-001..003 left as history. Gotcha: hosted GoTrue sets app_metadata AFTER insert -> new users start inactive employee; activate via admin_update_user/SQL. Admin account created 2026-11-11: ashe@avwequipment.com (role admin, name Ashe Sule); user given one-time recovery link to set password (expires ~1h; regenerate with admin.generateLink type recovery if needed). Dev server run on port 3010.

**2026-11-11 later (commit after 5b13eb4):** User asked: only Pick up/Drop off trip types; upload customer PO → AI reads drop-off location + items; Kenny sees attachments; live driver location. DONE: ACTIVE_REQUEST_TYPES; PO reader (apps/web/src/lib/extract.ts, claude-opus-5-5, structured output, fallbacks default) — NEEDS ANTHROPIC_API_KEY in .env.local (not yet provided; without it file is attach-only); drafts storage; driver attachments; browser GPS on shift (/driver LocationSharing) + /map Live Map (Leaflet/OSM). Migrations 0006 + 0007 pushed live (0007 fixed real bug: staff could read others' drafts). pg_cron purge job scheduled. 65 tests pass. Not yet: real phone test, real PO through Claude.

**2026-11-11 demo route:** 5 DEMO drop-offs AVW-261111-005..009 (Milwaukee, Valparaiso, Rockford urgent, Kankakee before 11AM, Aurora high) on Kenny-TEST route 4e83e598-6c41-44ae-97fd-0b2e0a894ea0 for 2026-11-12 (route was already 'published' from an earlier test). Dry-run with live Google: as-assigned 622 mi/13h, Kankakee 6h late; recommended (exhaustive) 442 mi/10.1h, all on time. Insight to raise: "urgent" without a time window doesn't move a stop earlier (priority only weights lateness) — possible rule change if user wants urgent-first.

**End of session 2026-11-11:** all code committed (latest 88ede43, local git only, no remote). Live Supabase holds migrations 0001-0007, test users, demo data. Dev server was run with `npx next dev -p 3010` from apps/web (restart it next session to preview; login http://localhost:3010/login). Test logins saved in project root test-logins.local.txt (git-ignored). Next session start: read [[waiting-on-user]] and [[todo-auto-optimize]].

**2026-11-13:** User forgot password; one-time recovery link generated (generateLink recovery → http://localhost:3010/auth/confirm?token_hash=…&type=recovery&next=/account/password). Script lives in session scratchpad (reset.cjs) and is easy to recreate. Dev server was already running on port 3010.

**2026-11-13 finding (user asked why the Nov 12 drop-offs "never changed / never got sent to routes"):** Live DB: AVW-261111-005..009 ARE on Kenny-TEST route 4e83e598 (2026-11-12, published, v12) in the ORIGINAL order (Valparaiso, Kankakee, Aurora, Rockford, Milwaukee). The 442-mi recommended order was a dry run only and never saved. Root causes: (1) auto-optimize not built yet ([[todo-auto-optimize]]); (2) Routes page (apps/web/src/app/(app)/routes/page.tsx) lists route_date >= today only, so yesterday's route is hidden; (3) no rollover/alert for a missed past-date route, so stops stay "scheduled" forever. Proposed: move them to Mon 2026-11-16, add the 5 pickups, build auto-optimize + a missed-route alert/rollover + show past unfinished routes. In progress: 5 new demo pickups + PO reader test (ANTHROPIC_API_KEY present).

**2026-11-13 session — auto-optimize BUILT (not committed, migration NOT pushed live):**
- Migration supabase/migrations/20261113000008_auto_optimize.sql: routes.proposed_order; _apply_order (shared), reorder_route now wraps it; auto_apply_order (dispatch, or own driver, only while every stop pending); propose_route_order / dismiss_route_proposal; roll_route_forward(route, date) moves not-started requests and cancels the emptied route.
- App: src/lib/auto-optimize.ts (applies before start; suggests once rolling, threshold 1 mi / 5 min / fewer late stops); planner.ts load check (trunk space vs vehicles.capacity_lbs); hooked into assign, bulk assign (one matrix call per route), cancel, return-to-queue, publish (re-plan with live traffic), Start shift (silent re-plan, nothing for the driver to do); route page "Approve new order" card; MissedRoutes alert + "Move stops to this day" on dashboard and Routes page.
- Tests 70/70 (4 new DB, 1 routing), tsc, eslint, next build compile OK.
- `supabase db push --remote` was BLOCKED by the auto-mode safety check → needs the user's OK or for them to run it. Until it's pushed, assigning on the LIVE app quietly skips auto-arrange, and the roll-forward button will error.
- 5 demo pickups were created LIVE: AVW-261113-001..005 (Elk Grove, Joliet high, Schaumburg, Bolingbrook urgent, Gary IN with an 8–11 AM window and a 1960-lb load), requested 2026-11-16, ready_for_dispatch, Google-verified. Note: Google moved the Gary pin to 600 Richard Gordon Hatcher Blvd.
- Next: push 0008 → roll the Nov 12 route to Mon 11/16 → bulk-assign the 5 pickups to Kenny on 11/16 → check the order → publish → commit.

**2026-11-13 later:**
- User said "push it" → migration 0008 pushed LIVE. Nov 12 route rolled to Mon 11/16 (new route 052b6756-6ba5-470b-b40a-dd6d7d763071, draft). The 5 pickups were assigned, and auto-arrange ran using the real code: 10 stops, 509 mi, about 12.6 h (heuristic, since there are more than 8 stops), peak load 2,424 lbs, and the vehicle has no capacity_lbs set.
- BUG found: rolling forward kept Kankakee's (AVW-261111-008) window on Nov 12, so the plan shows it "late". Fix = migration 20261113000009_roll_forward_windows.sql (shifts windows by the number of days moved; test added). The push was BLOCKED (each production push needs the user's OK). After the push: shift 008's window +4 days in live data, then re-run auto-arrange on the 11/16 route.
- Pickup photo proof: big "📷 Take photo of shipment or paperwork" button on the driver screen with thumbnails and a big ×. A photo is REQUIRED to confirm a pickup (unless the outcome is failed) and is checked server-side in completeStopAction. Photos are shrunk before upload. Dispatch already sees proof photos on the request page.
- Live map: date picker (?date=), "next route" link, always-visible labels (📦 Pick up in blue / 🚚 Drop off in orange, plus the name), and queue requests shown as "?" dashed markers.
- Still NOT committed. 70 tests pass, tsc and eslint OK. Not yet tested in a browser on a phone.
- User asked for plain-English explanations of "Dispatch queue" and "Routes".
- Note: one 10-stop day is too long for one driver (12.6 h). Raise splitting it across days with the user.

**2026-11-13 same-day build ([[same-day-dispatch]]), code done, NOT pushed or committed:**
- Migration 20261113000010_same_day_dispatch.sql adds:
  - settings auto_schedule=true and same_day_cutoff_hour=15
  - _assign_request (assign_request wraps it), same_day_route_date(at, driver), _pick_driver, _auto_schedule (assign + auto-publish + notify driver)
  - create_request: every submit → ready → auto-scheduled; dispatch is only pinged if there's no active driver
  - _is_service() lets the server's secret key run auto_apply_order / propose_route_order
- App changes:
  - createRequestAction geocodes, then calls autoOptimize(createAdminClient()).
  - Dispatch queue page removed (/dispatch redirects to /routes). Nav link and bulkAssignAction removed.
  - "Needed on" date field removed from the form and replaced with a note ("today; after 3 PM → next workday").
  - The success banner now says which day the request went on.
  - Dashboard stat renamed to "Not on a route".
- Tests 74/74 (legacy tests run with auto_schedule=false; 4 new same-day tests). tsc and eslint clean.
- Waiting on the user's OK to push 0009 + 0010 live, then:
  - fix Kankakee's window (+4 days)
  - re-run auto-arrange on the 11/16 route
  - check the service-key path works live (new sb_secret key → role service_role?)
  - commit

**2026-11-13 END: all LIVE + committed 8663e60 (local git only, no remote).**
- Migrations 0009 + 0010 pushed live (user said "push it"). Live settings: auto_schedule=true, same_day_cutoff_hour=15.
- Kankakee window fixed to 11/16 7–11 AM.
- Monday route 052b6756 was re-arranged with the server key (proves the employee-request path works). Result: 504 mi, 12.4 h, 0 late. The route is still DRAFT because it was created by roll-forward before 0010. roll_route_forward does not auto-publish yet (possible follow-up).
- Open follow-ups:
  - 10-stop day is too long (12.4 h): offer to split
  - ANTHROPIC_API_KEY added 2026-11-13 (local only; add to Vercel at deploy)
  - nothing tested on a real phone or in a browser click-through yet
  - warn before testing with Kenny's real phone, because new requests land on his route instantly
- 2026-11-13: Map fix (commit after 8663e60). /map with no route today now redirects to the next route day (?date=&auto=1), the map re-fits when the date changes (key=date), and a dashed route line is drawn AVW→stops→AVW. Server-side check: 10 stops in the payload for 11/16. Not visually checked in a browser.

**2026-11-13 PO reader live test PASSED:** user added ANTHROPIC_API_KEY to .env.local. Sample customer PO (Sudsy Shine, PO SS-44817, ship-to Plainfield IL) read in ~4s via extract.ts (vitest harness in scratchpad po-test/, server-only aliased to empty.js). All fields correct: delivery trip type, ship-to (not AVW/vendor addr), contact, PO ref, 3 items, required date, dock notes, no warnings. Note: requestedDate is extracted but same-day mode ignores it (no date field). Next: real AVW PO test in the app UI, spend limit confirm.

**2026-11-17:** User demoing the app NOW. Prod build running via `next start -p 3010` from main folder (background). My work happens in git worktree C:/Users/ashe/Documents/projects/AV-Waldo-work (branch work/next-fixes) so the demo isn't disturbed. Don't write live DB test data until the user says the demo is done (same live Supabase). Plan approved: click-through test → deploy (deploy still needs GitHub/Vercel accounts). Daily pickup report parked ([[todo-daily-pickup-report]]).
- 2026-11-17 commit 1f99e9c on branch work/next-fixes (worktree AV-Waldo-work, NOT merged into master yet). Migration 20261117000011_roll_forward_publish.sql: roll_route_forward allows today (rejects past dates) and auto-publishes the receiving route + notifies the driver when auto_schedule is on. Missed-routes card defaults to today on weekdays before the cutoff (min = today). 76/76 tests, tsc and eslint OK. NOT pushed live (needs the user's OK, and only after the demo). Demo note: the live app still only allows tomorrow+ for "Move stops to this day".
- Next after "demo done": push 0011 → merge to master → click-through test on live → split-long-day option → deploy (needs GitHub/Vercel).
- 2026-11-17 user said "demo done, push it": demo server stopped; work/next-fixes fast-forward merged into master (1f99e9c); migration 0011 pushed LIVE and verified (live roll_route_forward has the new past-date check). Live routes: 11/12 cancelled, 11/16 draft with 10 pending stops (missed). Next: click-through test (approved earlier), split-long-day decision pending from the user.
- 2026-11-17 CLICK-THROUGH TEST (headless Playwright, scripts in session scratchpad e2e/; Chrome extension wasn't connected). PASSED: dispatcher login, missed-route alert, "Move stops to this day" (defaults to today, the moved route 87c693f2 is auto-published + auto-optimized: 576 mi / 13.8 h, ends after midnight), live map (labels overlap a bit near Chicago), employee submit (AVW-261117-001 E2E test pickup, Elgin, landed on today's route in ~2 s), driver on phone width: start shift, arrive, Confirm locked until photo, Gary pickup (AVW-261113-005) completed with photo + "released by", dispatch sees the photo, reports page OK.
  BUG FIXED: employee request page crashed after submit (stop null under RLS) → commit e266d93, merged to master, verified on dev copy. Port 3010 restarted with the new build.
  FINDINGS for user (not fixed, need decisions): (1) driver gets a pile of must-tap alerts from automatic re-orders (12 unacked for Kenny-TEST; only 5 shown at a time) — conflicts with [[driver-view-simple]]; propose one combined "route changed" note and no alerts for silent re-plans. (2) No warning when a day runs past driver hours/midnight or windows are missed (Gary 8-11 window, ETA 12:23 PM) → ties to split-long-day. (3) Driver alert text shows raw date "2026-11-17". (4) "Dispatch added …" wording when an employee added it.
  Test leftovers LIVE: Kenny-TEST on shift since 11:34 AM; AVW-261117-001 E2E pickup on today's route; Gary pickup completed.
- 2026-11-17 user said "fix all" → commit a638079 (merged to master, NOT pushed live): migration 20261117000012_calmer_driver_alerts.sql = route-change alerts only while driver on shift/route started, ONE combined "Your route changed" per route (dedupe route_change:<id>, latest 3 lines), silent re-plan within 2 min of Start shift, clears old route_updated backlog, _fmt_day friendly dates, "was added to your route" wording, setting max_route_hours=10, RPC move_stops_forward. Route page LongDayCard: too long / missed windows + "Move N stops to <next workday>" (dispatch taps). Verified the card on today's route (13.8 h, suggests moving Rockford + Milwaukee to Wed 11/18). 80 tests pass, build OK. WAITING: user OK to push 0012 live, and whether to tidy test leftovers.
- 2026-11-17 user said "push it": migration 0012 pushed LIVE + verified (move_stops_forward exists, max_route_hours=10, new wording/dates, 0 open route_updated alerts). App rebuilt and running on 3010 from master a638079. Test leftovers tidy-up still awaiting the user's answer.
- 2026-11-18 PHASE 1 BUILD (user said "Proceed and build"): commit 5f67ae5 on branch work/next-fixes (worktree), NOT merged into master, NOT live.
  Migration 20261118000013_tracking_reliability.sql:
  - proof rules in the DB: driver_complete_stop wrapper over _driver_complete_stop_core; photo must exist in storage under a request on the stop; delivery needs the recipient name
  - driver_report_gps_status + driver_shifts.gps_status
  - tracker_ingest (server key only, tracker_enabled setting off by default, only while on shift, md5 dedupe) + vehicles tracker columns + admin_set_vehicle_tracker
  - rate_limits table + _rate_limit; wrappers on create_request and driver_report_location; check_rate_limit('po_extract'|'geocode')
  - _move_requests_forward + handle_unfit_request (D1); move_stops_forward now uses the same core
  - deletes max_route_hours (the shift_minutes admin setting is the single day-length limit)
  App:
  - lib/freshness.ts states on the map + dashboard
  - /api/tracker/bouncie webhook (BOUNCIE_WEBHOOK_KEY; /api/tracker/ is public in proxy)
  - Admin tracker box
  - driver delivery name (pre-filled) + camera opens on Confirm, then auto-finishes; app-layer photo check removed (the DB enforces it)
  - lib/day-fit.ts after create (uses the autoOptimize plan; AutoResult now carries the plan)
  - request Timeline; "route full" banner
  85 tests pass, tsc/eslint/build OK.
  ⚠️ This app code needs 0013 LIVE first, or PO reading breaks (check_rate_limit is missing). Not browser-tested yet; that needs 0013 live (no local Supabase).
  Next: user says "push it" → push 0013 → merge to master → Playwright click-through. Deploy + Sentry are still waiting on GitHub/Vercel accounts.
- 2026-11-17 ~3:40 PM: user said "push" → migration 0013 pushed LIVE and verified (8 new functions; max_route_hours removed; tracker_enabled=false). Master = 35db607 (includes fix: the GPS-status RPC was never sent because Supabase builders are lazy → added .then; GPS shows "off" as soon as the phone reports it blocked). User approved restarting the 3010 server; it is running the new build.
  Hidden-browser test PASSED:
  - webhook 401 without key
  - employee submit after 3 PM → Wed 11/18 + Timeline OK (AVW-261117-002 E2E leftover)
  - delivery: name pre-filled ("Receiving"), Confirm opens the camera, photo → auto-saved (Kankakee AVW-261111-008 delivered, proof 1 photo)
  - GPS blocked → dashboard and map "GPS off" + dispatch alert; allowed again → status ok
  Not live-tested (covered by DB tests): day-full move/flag (Wed route not full), rate limits, tracker ingest.

**END OF SESSION 2026-11-17 — where we stopped**
- All code committed: master = 35db607, and branch work/next-fixes is the same. Local git only (no GitHub yet). Live DB has migrations 0001–0013.
- Test leftovers waiting for a "tidy it":
  - Kenny-TEST still on shift
  - AVW-261117-001 (on the 11/17 route)
  - AVW-261117-002 (on the Wed 11/18 route)
  - demo Kankakee delivery marked done
- Next, in order (each needs approval per [[av-waldo-2-brief]]):
  1. Deploy to Vercel + Sentry. Needs Ashe's GitHub/Vercel sign-in. Set env vars there: Supabase, Google, Anthropic, BOUNCIE_WEBHOOK_KEY. Update Supabase site_url and redirects.
  2. Bouncie: Ashe checks price + business-use terms, then buys. After that: IMEI in Admin → Settings, and register the webhook at /api/tracker/bouncie with the key.
  3. Phase 2: Command Center, live ETAs (fill stops.planned_eta), proactive exceptions (cron + severity), employee arrival window.
- Daily 5 PM pickup email is still PARKED ([[todo-daily-pickup-report]]).

**2026-11-18:** User demoing to their boss. Server was down; restarted the prod build (master 35db607, built 11/17) with `next start -p 3010` from the main folder (background) and opened http://localhost:3010/login. Don't write live DB test data until the user says the demo is done. Test leftovers are still in place.

**2026-11-19:** Demo feedback build done → see [[demo-feedback-2026-11-19]]. Commit c2d0044 on work/next-fixes (not merged, not live). Waiting for "push it" + emails for Mike/Kenny/Dane/Milutin.

**2026-11-20:** User said "commit and push". work/next-fixes fast-forward merged into master (8dff313, includes c2d0044 + road speed limits). Live DB push of 0014/0015/0016 was BLOCKED by the auto-mode safety check → user must run it (`! cd C:\Users\ashe\Documents\projects\AV-Waldo && npx supabase db push --remote`). Port 3010 still runs the OLD build (35db607); don't restart until the migrations are live. Then: restart 3010 → click-through.
- 2026-11-20: User ran `supabase db push --remote` → 0014/0015/0016 LIVE. Verified via service key: new settings (speed_alert_mph=65, over=10, enabled=true, Buddy Bear rule), tables speed_alerts/driver_breaks/road_speed_tiles, new columns, RPCs set_fix_speed_limits + release_future_requests OK. Port 3010 had nothing running → rebuilt master 8dff313 and started `next start -p 3010` (pages respond; signed-out → /login). Browser click-through NOT done yet (test-login file in old scratchpad is gone). Tip: the `!` prompt is bash → use /c/... paths, not C:\.
- 2026-11-20: the 3010 server was stopped by Claude Code because the PC was low on memory. NOT restarted (wait for the user's OK). Build is ready: cd /c/Users/ashe/Documents/projects/AV-Waldo/apps/web && npx next start -p 3010
- 2026-11-20: 3010 server was actually still running (restart attempt hit EADDRINUSE). Showed the user in Chrome (admin login): Settings (Vehicles, Priority customers & speeding: Buddy Bear 07:00-10:00, +10, unknown 65), New Request (Pick up → ready time + Future Delivery date), Live map with live refresh. Nothing submitted. Noticed: Kenny-TEST shift still open from Nov 19 (stale GPS); missed-route banner for Nov 19 (10 stops).
- 2026-11-20: Added vehicles Tahoe + Truck on LIVE (Settings UI; Company Truck 1 DEMO-1 still there). Gave the user a one-time magiclink for the kenny.test driver account (open in Incognito) to see the driver view. Script: scratchpad driverlink.cjs (admin.generateLink magiclink → /auth/confirm?type=magiclink&next=/driver).
- 2026-11-20: Showed admin views (dashboard, routes, requests) + driver view (via the kenny.test magic link, in the user's Chrome) then signed out; the user must sign back in as admin (Chrome autofills). Seen on driver view: vehicle picker (Company Truck 1/Tahoe/Truck), Punch Out for lunch, old 'route changed' alerts from Nov 11-17, header 'Route for Tue Nov 17' 2/2 done, even though the dashboard says Nov 19 has 10 stops not done → check this (test leftovers). Driver shift has been open since Nov 19 11:34 AM.
- 2026-11-20 user: "clean it up and also check for bugs and errors".
  - Bugs found + fixed in commit ae8c2c6 (merged to master, NOT live):
    1. A route stays in_progress forever when its open stops are moved off (the 11/17 test route) → trigger + repair.
    2. Shifts never auto-end (Kenny-TEST open since 11/17) → end_stale_shifts() hourly cron, max_shift_hours=14.
    3. The driver page showed the oldest published/in_progress route even when it was finished, hiding the 11/18 route's 10 pending stops → now shows the oldest route with open stops.
    Also: "On shift since" now shows the date. The same-day cutoff test was date-fragile (fixed date = today) → moved to 2027.
    Tests 95/95. Server log: no errors.
  - Live clean-up script: scratchpad cleanup.sql. It runs as admin via jwt claims: resolve the open exception (cancel), cancel all open test requests, cancel empty routes / complete finished ones, end Kenny-TEST's shift, ack all notifications. NOT retiring DEMO-1 (not asked). NOT RUN: SUPABASE_ACCESS_TOKEN in .env.local is invalid (401). The user needs to run `npx supabase login` + db push 0017.
- 2026-11-20: User pushed 0017 LIVE. Verified: 11/17 route completed by the repair; end_stale_shifts() ended Kenny-TEST's shift at 11/17 3:35 PM; max_shift_hours=14. 3010 restarted on master ae8c2c6 (killed the old next start pid, rebuilt). Still pending: user runs 'npx supabase login', then I run scratchpad cleanup.sql (11/18 route + 11 requests, exception, notifications).
- 2026-11-20: Clean-up DONE via Supabase SQL Editor in the user's Chrome (CLI login can't run in the ! prompt: non-TTY). Ran as admin claims: exception resolved+cancelled, all open test requests cancelled, empty 11/18 route cancelled, all notifications acked. Check = 0 open requests/routes/exceptions/shifts/unread. DEMO-1 'Company Truck 1' still active (not asked). Live app is clean for the Mike/Kenny trial. Tip: for live SQL use the dashboard SQL editor (monaco setValue via JS) or get a new SUPABASE_ACCESS_TOKEN.

**END OF SESSION 2026-11-20 — where we stopped**
- Everything committed. master = work/next-fixes = ae8c2c6 (local git only, no GitHub yet). Live DB has migrations 0001–0017.
- LIVE now: demo feedback (future deliveries, ready time, Buddy Bear, partial pick up, lunch punch, vehicles, speeding vs posted road limit +10) + hygiene fixes (route auto-complete, stale shift auto-end, driver route pick).
- Live data is clean (0 open test requests/routes/exceptions/shifts/alerts). Vehicles: Tahoe, Truck, plus Company Truck 1 (demo, still active).
- App runs on 3010 from master (next start; may get killed when the PC is low on memory → restart: cd /c/Users/ashe/Documents/projects/AV-Waldo/apps/web && npx next start -p 3010).
- Next: real logins (need emails) → trial with Mike + Kenny → phones in the Tahoe/Truck → deploy (GitHub/Vercel) → Pre-Launch Checklist. See [[waiting-on-user]].

**2026-12-01:** The user gave the real staff list ([[real-users-2026-12-01]]).
- Decisions: username = first name, with the work email kept hidden behind it for resets. Michael = admin. Dane spelled Stojsavljevic.
- Demo vehicle DEMO-1 retired LIVE.
- Commit 2b291b1 on work/next-fixes (NOT merged, NOT live):
  - migration 20261201000018_usernames.sql (profiles.username + admin_set_username)
  - login/forgot-password accept a username or an email
  - Admin → Users has Username fields (invite pre-fills the first name)
  - 96 tests, tsc and eslint clean
- Next steps:
  1. The user confirms each person's email.
  2. Push 0018 (needs the user's OK or a new Supabase token), merge, rebuild 3010.
  3. Create the 6 accounts and retire the TEST accounts.
  4. Deploy to Vercel (the user is ready to sign in).
  5. Set up the phones.
  6. Email via Graph from the "AVW updates" mailbox.
- 2026-12-01 ~12:05: migration 0018 pushed LIVE (the user's new Supabase token is in AV-Waldo-WORK/apps/web/.env.local, not the main copy's). Verified: profiles.username exists. CLI 3.5 needs `--yes` in agent mode. The work copy's supabase/.temp was copied from the main copy to link it. NOT yet: merge to master, rebuild 3010, create the 6 accounts.
- 2026-12-01: ONE FOLDER NOW (user asked).
  - work/next-fixes fast-forward merged into master (2b291b1).
  - The new SUPABASE_ACCESS_TOKEN was copied into AV-Waldo/apps/web/.env.local. The two env files are otherwise identical.
  - The worktree was removed and the branch deleted. An EMPTY AV-Waldo-work folder is left, locked by the session's cwd; the user can delete it after closing the session.
  - 3010 was rebuilt + restarted from AV-Waldo master (the login page shows Username).
  - From now on, work ONLY in C:\Users\ashe\Documents\projects\AV-Waldo. Make a temporary worktree only for a demo.
- Spending caps recommended to the user:
  - Google: $50 budget alert + daily API quotas
  - Anthropic: $25/mo
  - Supabase Pro: $25 with the spend cap ON
  - Vercel Pro: $20 with a $30 spend limit

**2026-12-02:** Staff PIN sign-in built + LIVE (commit 0fdcd3d on master; migration 0019 login lockout pushed). 6 real accounts created (usernames michael/milutin/dane/david/kenny/christian; ashe for Ashe); TEST accounts deactivated. App rebuilt + running on :3010 (bg task). Tested: 70 DB tests, tsc, eslint, build, /login shows 'PIN or password'. NOT yet tested: a real PIN sign-in (Ashe to try). Next: Vercel deploy (copy PIN_PEPPER + all env), phones, email (Entra app for AVW updates), caps, Pre-Launch Checklist. See [[real-users-2026-12-01]].

**2026-12-02 DEPLOYED:** https://av-waldo.vercel.app (Vercel team 'Team Ashe' Pro, project av-waldo, root apps/web, Node 24). GitHub private repo ashe-sule/av-waldo (branch master), git push auto-deploys. 7 env vars in Vercel Production (4 as Secret incl. PIN_PEPPER). .vercelignore blocks env files. Supabase auth site_url -> prod; allow list keeps localhost:3010. Verified: /login 200 shows PIN page, / -> /login, no Vercel login wall. Git history scanned: 0 secrets. Root .env.local = Vercel OIDC token (gitignored). Next: Ashe tests a PIN login on prod; phones; email; caps; Pre-Launch Checklist.

**2026-12-05:** Ashe forgot admin login → they ran scratchpad reset.cjs via `!` (auto-mode blocks Claude from generating recovery links; `!` prompt is PowerShell now, use C:\ paths) and set a new password on prod. Gave a subtitled demo in their Chrome on prod (read-only, nothing submitted) → av-waldo-demo.gif in their Downloads (36 frames, 8.8 MB). Admin can't open /driver (redirects), so the driver step was a caption only. Findings: Routes empty-state still says "Assign requests in the dispatch queue" (queue was removed) → reword; prod has no live data yet (Sat). .gitignore change (.vercel, .env*) still uncommitted.

- 2026-12-05: New look LIVE (6fe3bfb). Route per vehicle built on branch feat/route-per-vehicle (731dee1) — waiting on Ashe to run the live DB push (auto-mode blocked it), then merge to master + phone test. Details: [[route-per-vehicle]].
