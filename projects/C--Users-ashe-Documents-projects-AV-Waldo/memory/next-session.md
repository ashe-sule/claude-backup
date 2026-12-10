---
name: next-session
description: "START HERE for \"where did we stop?\" - state at the end of 2026-12-07 and the next steps in order"
metadata:
  node_type: memory
  type: project
  originSessionId: f18ad3e5-91f6-42fc-984f-8ab4aba87039
  modified: 2026-12-10T22:56:52.644Z
---

**Session 2026-12-10 (newest, no code changes):** Made the staff training guide (HTML + PDF) + an email draft for Lauren, who was already an admin. Final guide = 8 sections: Trainer's plan is last, sign-off sheet removed at Ashe's request. Git untouched (still cbcccd5, live). Open: Ashe sends the email (not confirmed sent) with the PDF, gives Lauren the PIN in person, then deletes the PINs file; clean up any training practice jobs when Ashe gives the tracking numbers. See [[training-guide]]. Settings showed the 12/09 5 PM email went out (0 jobs).

**Session 2026-12-09 (no code changes, no code changes; git still cbcccd5, clean):** Ashe asked whether admins can see drivers' live locations. Answer: yes, on the Live map (/map, admin + manager, realtime, only while a driver is on shift). Added **Lauren McGing** (lauren) and **Gabriela Vidakovich** (gabi) as live ADMINS with PINs; PINs were appended to C:\Users\ashe\Documents\AV-Waldo-PINs.txt and sign-in was verified. Details: [[real-users-2026-12-01]]. Open: Ashe hands out the PINs and then deletes that file. Offered (not answered): change gabi's username to gabriela. Ashe still has NOT reported on the 12/08 5 PM email; the next steps below are unchanged.

**State, end of 2026-12-07:** master cbcccd5 is live, committed and pushed, working tree clean. Migrations through 0024 are live; 128 tests pass. The 5 PM email works and goes ONLY to Ashe for now, not Mira (Ashe's decision). FIRST next step: check the Tue 12/08 5 PM email (jobs for Wed 12/09) and whether Braden or Torianna booked a real Next workday job; Ashe then decides when to add Mira. Details: [[todo-next-day-email]].

**Older state, end of 2026-12-06:** everything is committed and pushed; master f13e681 was live on Vercel (now ff242b3, see speed below). Migrations through 0023 are live. 120 tests pass. Details: [[driver-offline-sync]], [[driver-history]], [[trips-wiped-2026-12-06]].

**2026-12-07: Ashe launched "the app" and got a blank white screen; later the same day Ashe said "Now it works".** Cause NOT found, no code changed, so it may come back; Ashe didn't say which step helped. Offered (not approved): a loading screen with a "Try again" button in the Android app (needs a new APK). Not yet confirmed whether it was the Android app or a browser, or whether the phone had signal. Checked ~07:17 CT: live site answers 200, latest deploy Ready, admin dashboard loads in desktop Chrome. Driver screen and the Android app not checked. CLI logs returned 0 records (known to be unreliable), Vercel MCP gets 403 on team-ashe, no adb on the PC. mobile/ code unchanged since 12/05. Don't clear app data/reinstall before knowing nothing is waiting in the phone's outbox.

**2026-12-07 speed ("the app is slow, please make it faster"): LIVE ff242b3 (Ashe: "Push it"), deploy Ready.** Checked live as admin in desktop Chrome: menu taps on Routes/Requests/Dashboard show the placeholder in 12-24 ms, page ready in 325-438 ms. Live timing from Ashe's PC as admin: signed-in pages 0.2-0.5 s, so the server isn't the main delay; there were no loading screens, so a tap showed nothing until the page was ready. Added apps/web/src/app/loading.tsx (app opening) and (app)/loading.tsx (menu taps); dashboard + Routes load the missed-routes check in parallel. tsc, eslint, build, 120 tests OK. Not tested on the phone or as a driver (driver opens at / and is redirected to /driver). Ashe says ALL buttons feel slow and wonders if it was the internet; not proven. Saves and submits were not measured.

**Then, in order:**
1. Ashe's phone photo test on DEMO-EDIT-001 (signed in as Kenny, My history > Edit; use "This month" if not the same day; editable for 7 days from the stop): add one photo with Gallery, one with Take photo, Save. Then once in airplane mode with Wi-Fi off. Ashe reports "camera opened" or "file list opened"; then check proofs, proof_edits and storage for request de300000-0000-4000-8000-000000000001.
2. Only if a file list opened: suspected cause (from reading code, not confirmed) is that mobile/android/app/src/main/AndroidManifest.xml has no <queries> entry for android.media.action.IMAGE_CAPTURE, so Capacitor can't see the camera app on Android 11+. Fix = add it and build a new APK that must be installed on the phone.
3. When Ashe says "clean up demo": remove request de300000-0000-4000-8000-000000000001, route ...0002, stop ...0003, its proof, proof_edits, history/notifications, demo-photo.png and any test photos. KEEP the AVW Maywood location. Append-only triggers block plain deletes. Earlier live deletes were run by Ashe with the ! prefix.

**Older open items:** back up the app signing-key folder, spending caps, Pre-Launch Checklist, extra Vercel seat, HR GPS privacy note, the assistant's name. See [[waiting-on-user]] (some entries there are old).

**How to apply:** update or replace this note at the end of each session.
