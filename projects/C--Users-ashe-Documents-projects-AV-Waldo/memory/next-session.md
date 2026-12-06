---
name: next-session
description: START HERE for "where did we stop?" - state at the end of 2026-12-06 and the next steps in order
metadata:
  type: project
---

**State, end of 2026-12-06:** everything is committed and pushed; master f13e681 is live on Vercel (Ready). Migrations through 0023 are live. 120 tests pass. Details: [[driver-offline-sync]], [[driver-history]], [[trips-wiped-2026-12-06]].

**Next, in order:**
1. Ashe's phone photo test on DEMO-EDIT-001 (signed in as Kenny, My history > Edit; use "This month" if not the same day; editable for 7 days from the stop): add one photo with Gallery, one with Take photo, Save. Then once in airplane mode with Wi-Fi off. Ashe reports "camera opened" or "file list opened"; then check proofs, proof_edits and storage for request de300000-0000-4000-8000-000000000001.
2. Only if a file list opened: suspected cause (from reading code, not confirmed) is that mobile/android/app/src/main/AndroidManifest.xml has no <queries> entry for android.media.action.IMAGE_CAPTURE, so Capacitor can't see the camera app on Android 11+. Fix = add it and build a new APK that must be installed on the phone.
3. When Ashe says "clean up demo": remove request de300000-0000-4000-8000-000000000001, route ...0002, stop ...0003, its proof, proof_edits, history/notifications, demo-photo.png and any test photos. KEEP the AVW Maywood location. Append-only triggers block plain deletes. Earlier live deletes were run by Ashe with the ! prefix.

**Older open items:** back up the app signing-key folder, email via Graph, spending caps, Pre-Launch Checklist, extra Vercel seat, HR GPS privacy note, the assistant's name. See [[waiting-on-user]] (some entries there are old).

**How to apply:** update or replace this note at the end of each session.
