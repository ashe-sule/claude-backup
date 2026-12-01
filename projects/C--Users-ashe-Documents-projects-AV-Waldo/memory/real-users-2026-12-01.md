---
name: real-users-2026-12-01
description: Real AV-WALDO staff list + login decisions given by Ashe on 2026-12-01; demo vehicle retired; email + caps status
metadata:
  node_type: memory
  type: project
  originSessionId: 5d4530b9-4d5c-4258-8507-536e16f84d34
  modified: 2026-12-01T17:38:26.792Z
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
Related: [[waiting-on-user]], [[project-status]]
