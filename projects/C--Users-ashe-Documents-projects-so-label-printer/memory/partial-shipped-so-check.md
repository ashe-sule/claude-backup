---
name: partial-shipped-so-check
description: 2026-12-08 part-shipped SOs (e.g. 18085) missing from the label table; refresh reportedly hourly (one run seen); skip rule still unknown
metadata:
  node_type: memory
  type: project
  originSessionId: 490c0ace-4f20-4ba9-ac7d-71a1ce978344
  modified: 2026-12-08T22:42:10.962Z
---

## Resume here (session closed 2026-12-08, after the 11:05 AM refresh)
1. Recheck MAX(Date_Added) in JBExt_Support_SOShipLabel: stamps an hour apart confirm the hourly refresh.
2. Recheck whether 22326-22332 appeared, and whether 22308, 22309, 22314, 22323 and the 6 part-shipped SOs are still missing.
3. Main open problem: find the rule that skips SOs. The user was asked to paste the refresh job's step Command text (no passwords).
4. Waiting on the user's decision: live SO lookup fallback in the app; changing the "7 AM / 1 PM" text once hourly is confirmed; keep or delete `%USERPROFILE%\jobboss-ro.xml`.
5. User to review the closed-short suspects below with sales/shipping.

No app code changes, commits or publishes this session. Claude only read from JobBOSS; the refresh schedule was changed on the user's side.

## Details

On 2026-12-08 the user asked whether any order has partially shipped but is counted as shipped. Checked SO_Header / SO_Detail in live (Order_Qty vs Shipped_Qty). No app or DB changes made.

**Findings (SO_Detail quantities only; packing lists and invoices not checked):**
- 14 lines on 13 orders are Closed with 0 < Shipped_Qty < Order_Qty, no returns, backorder 0. Most recently updated: SO 11002 (SAV02) 200 of 246, updated 2026-09-03.
- 2026 closed orders with a whole line unshipped and no obvious swap: 20043 line 001, 18519 line 002, 16620 line 012.
- 2026 likely harmless: 18250, 17887, 21280 (part looks swapped for another line); 20408, 20226, 17364 (RGA note line only).
- SO 22222 (EQU01) line 001 has status Shipped with Shipped_Qty 0; order still Open.
- 2024/2025 closed orders with whole lines unshipped were counted, not reviewed.
- The label app only shows the header Status; it doesn't read quantities.

**The user's real concern (clarified 2026-12-08):** part-shipped SOs used to not come up when the shop needed a label.
- 30 Open/Hold SOs are part-shipped with lines still owed. 24 are in JBExt_Support_SOShipLabel (so the app can find them); 6 are missing: 11579, 13807, 18085, 20095, 20305 (Open) and 20135 (Hold).
- Part-shipping alone isn't the cause: 63 Open SOs with nothing shipped are missing too. Ship via, promised date, order date, ship-to and drop-ship didn't explain it.
- The table held 190 rows, all status Open, as of 2026-12-08 7:00 AM. Ashe_SQL_RO found no SQL module that fills it (may lack rights to see definitions). Next: find the job/procedure that fills it and its filter.

**Hourly refresh (2026-12-08):** the user said the table refresh was changed from 7 AM / 1 PM to hourly. NOT confirmed: at 11:01 AM server time Date_Added was still 7:00 AM and SO 22315 (entered that morning) was missing. Update: at 11:05 AM the table DID refresh (190 -> 201 orders, 22315 now in it). One run seen, so hourly still needs a second stamp (about 12:05 PM if hourly from then). The 6 part-shipped SOs are still missing after it, as are 11 of the 24 SOs dated 12/8 (22308, 22309, 22314, 22323, and all of 22326-22332, last updated 10:06 AM or later; cause unknown). Ashe_SQL_RO can't read msdb job schedules. Next: recheck MAX(Date_Added), 22315 and the 6 missing SOs. If hourly is confirmed, the "7 AM / 1 PM" text in README.md and LabelStation.tsx needs updating (not approved yet). Also proposed, not approved: app falls back to a live SO lookup when an SO isn't in the table.

**Access:** AVW\ashe Windows login is refused by V-JOBBOSS. The label app isn't installed on this PC. The user created `%USERPROFILE%\jobboss-ro.xml` (DPAPI-encrypted Ashe_SQL_RO credential) for this check.

**Why:** closed-short could be deliberate; only the user's team can say.
**How to apply:** ask what sales/shipping said about the suspects, and whether to delete the credential file. Get the user's OK before using it for a different task.

Related: [[sql-login-failure-new-pc]]
