---
name: todo-next-day-email
description: "LIVE 2026-12-07 (cbcccd5), email works, goes ONLY to Ashe for now (not Mira) - next-workday booking, 5 PM email to Mira with the filled-in log, 3 roles; go-live steps"
metadata:
  node_type: memory
  type: project
---

Ashe's asks 2026-12-07: daily email to Mira with the NEXT day's pickups/drop-offs, purchasing uploads the jobs daily, only 3 roles (driver, manager, admin). Ashe answered and said "build it", then sent the real form: Downloads "Pickup Log - AVW Truck - 12.3.2026.xlsx" ("have this as the form to be auto generated as long as they fill or upload the pick ups or drop offs").

**Decided:** to mira@avwequipment.com, 5 PM. Plan Ashe approved with "build it": Mon-Fri, Friday covers Monday; Managers for Braden Scott (braden@avwequipment.com) and Torianna Bernklau (torianna@avwequipment.com), first-name logins + PIN; managers (so also Milutin, Dane) may book the next workday.

**State: LIVE 2026-12-07 ~12:28 (Ashe: "push it").** Migration 0024 applied (Claude ran db push --remote with SUPABASE_DB_PASSWORD/ACCESS_TOKEN from .env.local; worked), master cbcccd5 deployed, schedule next-day-email active and test-invoked before 5 PM ("too early", nothing sent). Accounts braden + torianna created (manager, active, no PIN, no email sent). New request page checked live as admin. NOT tested: real email, a real "Next workday" booking on live, manager sign-in.
- CORRECTED by Ashe 12/07: nobody uploads the Excel. The log is OUTPUT only (the template for Mira's email attachment, filled in from the requests). Torianna/Braden fill in the request form, or optionally upload a PO that the app reads to autofill it (already existed on /requests/new). Excel upload screen, download link and read-excel-file were removed.
- Log = the email attachment only (lib/pickup-log.ts); file named after the day it is SENT, like the sample. "Instructions Pinned", "Picked Up", paperwork columns stay blank for handwriting.
- Email: lib/mailer.ts (Graph, env GRAPH_TENANT_ID, GRAPH_CLIENT_ID, GRAPH_CLIENT_SECRET, MAIL_FROM), vercel.json schedule 5:00 + 5:30 PM Chicago (5:30 only retries a failure), table daily_emails, Settings card with recipients + "Send me a test".
- Retired roles stay in the DB enum; only 2 switched-off TEST accounts had them.

**12/07 13:30:** Ashe said done; all 4 mail values are in Vercel Production, redeployed, Ready, schedule active. **Open:** 1) Ashe presses Settings > Send me a test (not confirmed yet; a 403 can mean Exchange needs up to 2 hours or the RBAC script wasn't run). 2) First real email to Mira is due 12/07 5 PM: check daily_emails. 3) PINs for braden + torianna, if not set yet. 4) The Entra client secret expires (12 months suggested, date unknown): emails stop then.
**Decided 12/07:** log = NEXT workday only; sender = drivers@avwequipment.com (replaces the updates@ idea).
**How to apply:** never add an Excel import back. `vercel schedules` needs the newest CLI (npx vercel@latest). Related: [[same-day-dispatch]], [[real-users-2026-12-01]], [[todo-daily-pickup-report]].
**12/07 13:54:** Exchange setup done by Ashe and correct: Entra app "AV-WALDO Mail" (client ID 0e28a174-8113-4fa0-9a09-215ec8cc7a36, enterprise app object ID 23ae485b-af88-4fd3-a489-a3b8dde69f80), scope "AV-WALDO drivers mailbox", Test-ServicePrincipalAuthorization = Application Mail.Send, InScope True. App sign-in works; the test email still got 403 right before this = Microsoft's 30 min to 2 h delay. Told Ashe to wait ~45 min without pressing the test button. Next: confirm the test email and the 5 PM send.
**12/07 18:56 (newest, replaces the open items above):** Email WORKS. First 5 PM email sent 17:00:39 on the first try, 0 jobs booked for 12/08; Ashe confirmed an email arrived. Ashe decided: send ONLY to Ashe for now, not Mira. Live setting next_day_email_to = ashe@avwequipment.com only (Ashe's account saved it 12/07 13:53; checked in the DB), so Mira was not sent the 12/07 email. PINs for braden + torianna set by Ashe. **Open:** Ashe says when to add Mira (Settings > Daily email); first real Next workday booking + a log with real jobs in it; Entra secret expiry date unknown.
