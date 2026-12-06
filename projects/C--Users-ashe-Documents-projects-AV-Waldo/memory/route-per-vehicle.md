---
name: route-per-vehicle
description: "Decision 2026-12-05 - jobs/routes belong to a VEHICLE (Tahoe/Truck) per day, any driver signs in + picks the vehicle and sees its list"
metadata:
  node_type: memory
  type: project
  originSessionId: 187f5f3b-4056-4f21-b09f-80fa5627e2d1
  modified: 2026-12-06T14:34:49.299Z
---

2026-12-05 Ashe chose "Route per vehicle" over open job board / per-driver: jobs auto-go onto the Tahoe's or Truck's route for the day (auto-optimized); any driver gets in the car, signs in on the vehicle phone, taps the vehicle, and sees that vehicle's jobs left. Dispatch can still move jobs between vehicles. Also needed: a phone Sign out / Switch driver button (there is none on mobile — sign-out is desktop-only in app-shell.tsx), ending the shift first.

2026-12-05: Ashe said "go" on vehicle routes BUT asked for a UI refresh first (same AVW colors). Mockup canvas (private): https://claude.ai/artifact/9nYH9pasqbUdRAqJ1qTPDH — admin dashboard (navy #0B2A5B sidebar, AVW blue #1A5ED4, Inter, "Vehicles now" with mph) + driver phone (vehicle-first header, Switch driver, big Next stop card). Waiting on Ashe's OK/changes before restyling the real app, then build vehicle routes.

2026-12-05: NEW LOOK LIVE on master (navy --nav sidebar, brand #1A5ED4, Inter, rounded-2xl cards, phone Sign out in top bar; signOutAction ends a driver's open shift first; dashboard "Good morning, <first name>" in Chicago TZ). Verified via DOM only (Chrome screenshots time out). Vercel PREVIEW deploys show /setup — env vars exist only for Production. NEXT: build vehicle routes (driver screen redesign goes with it).

2026-12-05 BUILT on branch feat/route-per-vehicle (731dee1, pushed to GitHub, NOT merged): migration 20261205000020_route_per_vehicle.sql (routes unique per vehicle+day, driver_id nullable = current driver; stops.driver_id stamped by trigger; _pick_vehicle/_vehicle_driver/_vehicle_route_date/_assign_to_vehicle; assign_request_vehicle RPC; old assign_request(driver) = wrapper via driver's vehicle; driver_set_vehicle claims the vehicle's open routes, hands back the old vehicle's, raises IN_USE if another driver on shift in it was seen <30 min; leftover partial pickups stay on the same vehicle). App: dispatch picks a vehicle, "Tahoe · Kenny" labels, vehicle-first driver screen (pick vehicle → Start shift, Switch driver = sign out + end shift, jobs hidden until shift). Tests 101/101 pass; build OK. Ashe said "all processes are approved" but auto-mode BLOCKED `supabase db push --remote` → Ashe must run it. ORDER: DB push first, THEN merge branch to master (new app needs assign_request_vehicle). Token: `$env:SUPABASE_ACCESS_TOKEN` from apps/web/.env.local.

2026-12-05 LIVE: Ashe ran the db push (0020 applied, verified 5 fns + index + nullable driver_id + stops.driver_id). Merged to master 731dee1, Vercel deploy success, /routes shows "Tahoe · Kenny". NEXT: phone test (Switch driver → sign in → pick Tahoe → Start shift; IN_USE block test with a 2nd driver).

2026-12-05 ~7:25: Phone test: shift 6:49 got Tahoe but no vehicle.pick + 20-min GPS gap (no points recorded) → phone ran stale pre-deploy page. FIX 16b1b18 LIVE: /api/version + components/version-watcher.tsx (reload when a newer build is live: on reopen, or after 30 s idle with nothing typed/photo pending); startShiftAction re-calls driver_set_vehicle for the shift's vehicle. GPS fine since 7:10 (fix every 10 s, 3–7 m). DEMO: Tahoe route 408c9a79 re-opened (in_progress) + 3 TEST jobs AVW-261205-002 (Schaumburg pickup, urgent), -003 (Bolingbrook pickup), -004 (Aurora delivery); instructions say DEMO ONLY. CLEANED 2026-12-06 (Ashe ran the script; auto-mode blocks Claude's live writes): 004 cancelled, 002/003 closed ("Demo trip - cleanup after demo"); no open routes left. Note: cancel_request refuses jobs already picked up → use dispatcher_set_status 'closed'. 001 (TEST photo job, pickup_completed) is still Ashe's call.

**Why:** drivers swap cars (Kenny may drive another vehicle); phone stays with the vehicle; drivers not tech-savvy ([[driver-view-simple]]).
**How to apply:** routes keyed by vehicle+date; driver_id on a route = whoever is currently driving it. Related: [[driver-android-app]], [[same-day-dispatch]].
