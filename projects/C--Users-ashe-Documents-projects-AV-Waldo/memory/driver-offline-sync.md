---
name: driver-offline-sync
description: Driver saves queue on the phone without signal and sync when it returns (LIVE 2026-12-06, f13e681); limits and what is still untested
metadata:
  type: project
---

Ashe asked 2026-12-06: "once signal is lost, and it comes back, it syncs all data", and counts as numbers only (no "boxes"). LIVE f13e681, no migration, no new APK.

- Queued (IndexedDB avw-outbox, per driver, strict order): arrive, finish stop + photos, edit, Tell dispatch, Report a problem, lunch, end shift, alert "Got it". GPS backlog in localStorage per shift (max 3000 points), sent before End shift.
- Needs signal: start shift, change vehicle, sign out / switch driver (blocked while items wait), opening another page, and OPENING THE APP (the Android wrapper loads the website; saved items stay and send once it opens with signal).
- Server "no" after the fact → red card with Try again / Remove on the driver's phone; dispatch is not told automatically.
- Code: apps/web/src/lib/outbox/*, components/outbox-bar.tsx, lib/gps-backlog.ts. Test files are excluded in apps/web/tsconfig.json because Vercel has no vitest (first deploy 076c593 failed on that).

**Tested:** 13 unit tests (120 total) + the real driver screen in desktop Chrome with a stand-in server (offline work, reload, lost answer, late refusal, end shift). **NOT tested:** a real Android phone in airplane mode against the live server.
**How to apply:** next step is Ashe's airplane-mode try on the demo, then "clean up demo". See [[driver-history]].

2026-12-06 14:49: Ashe's second phone try ('done'): count 4 → 5 ARRIVED, no errors in live logs, but again NO new photo in the edit or in storage. The server can't show whether the phone was really offline. Open: ask whether a photo was added / a thumbnail showed; photo from the phone still unproven. Demo not cleaned up yet.

2026-12-06, end of session: Ashe said no photo was added in the phone tries, so there is no evidence of a photo bug; photos from the phone are simply untested. Ashe didn't confirm whether the second try was in airplane mode.
