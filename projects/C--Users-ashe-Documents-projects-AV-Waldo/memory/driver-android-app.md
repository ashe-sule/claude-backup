---
name: driver-android-app
description: "Decision 2026-12-05 - driver app = installed Android app (Capacitor wrapper + native background GPS), not the browser"
metadata:
  node_type: memory
  type: project
  originSessionId: 187f5f3b-4056-4f21-b09f-80fa5627e2d1
  modified: 2026-12-05T12:14:44.001Z
---

2026-12-05: Ashe has the vehicle phone (Android) and does NOT want drivers using the browser; wants a real installed app.
Decision (Ashe chose): Android only, "app wrapper" approach = Capacitor shell loading https://av-waldo.vercel.app + native background-location plugin so GPS works with the screen locked. Install via APK sideload (no Play Store). iPhone not needed now.

BUILT 2026-12-05 (commits cdbc12e..master, pushed; Vercel deployed OK):
- mobile/ = Capacitor 9 project (appId com.avwequipment.waldo), NOT an npm workspace (own package-lock). postinstall patches the plugin's gradle for AGP 9.
- Web: driver/location-sharing.tsx uses native BackgroundGeolocation + CapacitorHttp (bearer token → /rest/v1/rpc/driver_report_location) when window.Capacitor exists.
- CI: .github/workflows/android-app.yml (push to mobile/** or manual) → signed APK artifact. Run #3 OK → C:\Users\ashe\Documents\AV-Waldo-app\AV-WALDO-android-1.0.3\AV-WALDO-1.0.3.apk (4 MB).
- Signing key (PKCS12, made with node-forge): C:\Users\ashe\Documents\AV-Waldo-android-signing (+ GitHub secrets). Ashe must back it up.
- NOT yet tested on the real phone: install, sign-in, GPS with screen locked, camera, edge-to-edge layout (status bar overlap?).

2026-12-05 phone test (Kenny's real account, shift 6b8898e0 started 11:56 UTC, still open): install + sign-in + GPS OK (3–5 m). BUG: driver screen crashed "Something went wrong" → found via new client-error reporter (error.tsx → reportClientErrorAction → Vercel runtime logs, team slug "team-ashe"; `vercel logs` CLI returns 0 records, use the dashboard). Cause: native addWatcher returns the id directly, not a promise (".then is not a function"). Fixed + deployed. Note: driver_shifts.driver_id = drivers.id (not profile id).

2026-12-05 later: speed readout LIVE (lib/freshness speedLabel: "34 mph"/"Stopped" <2 mph, live positions only) on map card, map label, dashboard. Locked-screen check: report_location sends kept arriving every minute 12:09–12:12 UTC (rate_limits table = per-minute send history; driver_locations keeps only the latest fix, no history). Still to confirm with Ashe: phone was really locked; moving test (speed > 0); Kenny's test shift 6b8898e0 still open — end it after testing.

2026-12-05 photo test setup: TEST request AVW-261205-001 (pickup, DEMO Supplier - Elk Grove Village, ref TEST-PHOTO-1) on Kenny's route 408c9a79 for Sat 12/05 (published). Made via Management API SQL (scratchpad test-stop.sql; auto_schedule paused inside the txn, back to true). CLEAN UP after the test (cancel/complete request + route, end shift).

**Why:** browser GPS stops when the screen locks; drivers aren't tech-savvy ([[driver-view-simple]]).
**How to apply:** keep the web app as the single codebase; native code only for GPS/camera/permissions. Related: [[project-status]].
