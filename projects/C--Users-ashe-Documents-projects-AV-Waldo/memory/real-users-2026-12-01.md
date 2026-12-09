---
name: real-users-2026-12-01
description: Real AV-WALDO staff list + login decisions given by Ashe on 2026-12-01; demo vehicle retired; email + caps status
metadata:
  node_type: memory
  type: project
  originSessionId: 5d4530b9-4d5c-4258-8507-536e16f84d34
  modified: 2026-12-09T14:56:02.976Z
---

Ashe gave the real users on 2026-12-01. Logins should be the **first name** (username, not email):
- Managers (view-only): Milutin Djordjevic, Dane Stojsavljevic (Ashe typed "Stjsavljevic"; the AVW request-hub employee list spells it Stojsavljevic)
- Admin/dispatch: Michael Perkins. His AVW email is michaelp@avwequipment.com (from the visitors-tracking-system notes; AVW pattern is first@, with a letter added when two people share a first name)
- Drivers: David McMeekin, Kenny Garza, Christian Lopez (3 drivers now, was 1)
- Emails: the user corrected only Christian → christianl@avwequipment.com (2026-12-01). The others I proposed stand unless the user says otherwise: michaelp@, milutin@, dane@, david@, kenny@ (all @avwequipment.com). Usernames: michael, milutin, dane, david, kenny, christian.
- The app currently logs in by EMAIL only (Supabase auth), so first-name login needs a code change: username → hidden email lookup on the server.

Done 2026-12-01: demo vehicle "Company Truck 1" (DEMO-1) retired on LIVE (is_active=false via the service key). Tahoe + Truck are still active.
Ashe now has the 2 vehicle phones, is ready to sign in to GitHub/Vercel, and will get a new Supabase access token.
Email: Ashe has an "AVW updates" mailbox. No key for it was found in the other projects. visitors-tracking-system has Graph app "AVW Visitor", but Exchange RBAC limits it to visitor@ only. Either widen that scope or create a new Entra app for updates@ (recommended).
Gotcha: Supabase REST with the secret key rejects PowerShell's default User-Agent ("Forbidden use of secret API key in browser"). Fix: pass -UserAgent "av-waldo-admin" and send only the apikey header.
DONE 2026-12-02: all 6 accounts LIVE with username + 4-digit PIN (Ashe chose "Safe PIN"). Ashe's username = ashe (keeps password). 3 TEST accounts deactivated. PIN list given to Ashe in C:\Users\ashe\Documents\AV-Waldo-PINs.txt (to hand out then delete).
- How PINs work: server turns PIN into a long password with HMAC(PIN_PEPPER, email:pin) (apps/web/src/lib/pin.ts); 5 wrong tries = 15-min lock (migration 0019). Admin resets a PIN on Users page ("Sign-in PIN" column).
- PIN_PEPPER is in apps/web/.env.local only. MUST copy the SAME value to Vercel env, or every PIN stops working.
- Gotcha: GoTrue admin createUser ignores app_metadata in the profile trigger (came in as employee/inactive); fixed by PATCHing profiles role+is_active afterwards.
- 2026-12-09: Ashe asked → added **Lauren** (lauren@avwequipment.com, username lauren) and **Gabi** (gabi@avwequipment.com, username gabi) as ACTIVE ADMINS on LIVE, with random non-weak PINs appended to C:\Users\ashe\Documents\AV-Waldo-PINs.txt. Sign-in verified against Supabase. Full names set same day: Lauren McGing, Gabriela Vidakovich (username stays gabi). All 11 active users now have full names. Method: scratchpad add-admins.mjs (auth admin createUser + PATCH profiles via service key). Live admins now: ashe, michael, lauren, gabi. Managers: dane, milutin, torianna, braden.
Related: [[waiting-on-user]], [[project-status]]
