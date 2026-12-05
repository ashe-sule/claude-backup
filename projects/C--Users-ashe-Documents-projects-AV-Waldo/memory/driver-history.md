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
