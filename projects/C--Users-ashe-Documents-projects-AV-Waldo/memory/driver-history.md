---
name: driver-history
description: "2026-12-05 driver 'My history' tab + 'Ask for a fix' (dispatch approves/rejects) - branch feat/driver-history, migration 0021"
metadata:
  node_type: memory
  type: project
  originSessionId: 187f5f3b-4056-4f21-b09f-80fa5627e2d1
  modified: 2026-12-05T15:06:44.071Z
---

2026-12-05 Ashe asked: drivers see their pickup/drop-off history (daily/weekly/monthly) and can "adjust" it. Ashe chose: **Ask for a fix** (driver can't edit; dispatch approves/rejects) + ranges **Today / This week / This month** only.

BUILT on branch feat/driver-history (pushed, NOT merged):
- Migration 20261205000021_driver_history.sql:
  - exception_type gets 'record_fix'
  - app_can_see_request: a driver sees the jobs they did (stops.driver_id), even after the vehicle changes hands
  - driver_history(from, to) is capped at 62 days back
  - driver_request_fix(stop, notes) is rate limited to 10 per hour, with one open fix per stop
  - resolve_exception: for a fix, approve or reject → "Approved: …" / "Not approved: …", the driver gets a notification, and it's audited
  - report_exception blocks record_fix
- App:
  - /driver/history page plus the ask-for-fix.tsx component
  - "My history" nav item
  - components/fix-resolver.tsx on the Exceptions page and the request page
  - shared DRIVER_ISSUE_TYPES / DriverIssueType
- Tests 103/103 pass, build OK.

LIVE 2026-12-05 ~08:33: Ashe ran the db push (verified: 2 fns, enum, RLS, resolve). Merged 3e0756b to master; Vercel production Ready. Note: /api/version needs sign-in (anonymous → 307 to /login); the watcher only runs signed in, so that's fine. Bug check same day: tested as Kenny on the live DB (rolled back); 3 stops and 3/3 photos visible; no 5xx in 24h. Fixed c5ada45 (live): the request page now shows EVERY open exception (a fix request used to be hidden behind an older one). NEXT: Kenny phone test. Proof records stay append-only: approval is the logged correction.

**Why:** keep records trustworthy; drivers not tech-savvy ([[driver-view-simple]]).
**How to apply:** the history is keyed on stops.driver_id (see [[route-per-vehicle]]).

2026-12-06 CHANGE: Ashe wants drivers to EDIT what they saved (not only ask). Built on branch feat/driver-edit-stop (pushed, NOT merged, NOT live): migration 20261206000022_driver_edits_stop.sql (driver_edit_stop, proof_edits before/after log, _proofs_guard trigger), EditStop on My history, edits on the request timeline. Editable for 7 days: name, notes, count, photos. Outcome is not editable ("Tell dispatch" = the old Ask for a fix). Also: version-watcher skips the reload while a [data-unsaved] form is open. 105/105 tests, build OK.
ORDER MATTERS: db push FIRST, then merge (the request page reads proof_edits and would 404 without the table). THEN put one demo stop on live for Kenny and test the edit (Ashe asked for this). Claude can't sign in as a driver on production, so the tap-through on the phone is Ashe/Kenny's.

2026-12-06 ~09:00 LIVE: Ashe ran the 0022 db push; merged d223db0 to master; Vercel production Ready. Edit tested on the live DB as Kenny (rolled back): edit saved, original kept, no-photo / direct change / other driver all blocked, office alerted. NOT yet tested: the Edit screen on a real phone (incl. adding a camera photo).
DEMO on live, remove when Ashe says "clean up demo": request DEMO-EDIT-001 (de300000-0000-4000-8000-000000000001), route ...0002 (Tahoe, dated 2026-12-05, completed), stop ...0003, 1 proof, photo requests/de300000-0000-4000-8000-000000000001/demo-photo.png + any photos added while testing. Inserted directly: no shift, no alerts. Place = AVW Maywood (KEEP that location).

2026-12-06: Ashe asked for a gallery option. Commit afc15dd pushed to master: camera + gallery (multiple) buttons in PhotoProof (finish a stop) and EditStop, max 5 photos. Deploy: production Ready. Gallery picker not yet tried on the real phone.

2026-12-06 BUG CHECK: found that a failed/partial job could NOT be rescheduled (stop_requests unique (request_id, kind); since 0003). Fix = migration 20261206000023_retry_failed_jobs.sql, tests 107/107. App part a41735d on master, deploy Ready. 0023 db push DONE by Ashe 2026-12-06 and verified on live (rolled-back test: failed job rescheduled, Kenny's history kept it). STILL OPEN: phone try of Edit + gallery on DEMO-EDIT-001, then clean up the demo. Known limit: editing the count on a partial pickup does not change the already created 'REST OF' job.

2026-12-06 ~09:40: BUG found + fixed (1ece325, deploy Ready): a dropped connection while saving threw inside the transition → error page → form + photos lost (Edit form reproduced in a local browser harness; the finish-a-stop code had the same pattern). Fix: lib/safe-action.ts safely() around driver actions + uploadProofPhoto() in lib/upload.ts (no re-upload on retry). Office-side forms are NOT wrapped. Phone: My history was opened 9:04 + 9:11, but no Save/upload ever reached the server, so the phone try of Edit + gallery is STILL OPEN.

2026-12-06 14:33: Ashe's phone edit ARRIVED (DEMO-EDIT-001 count '3 boxes' → '4'); no photo was added, so gallery/camera upload from the phone is still unproven. Counts are numbers only since f13e681. Saving now goes through [[driver-offline-sync]]. Demo not cleaned up yet.
