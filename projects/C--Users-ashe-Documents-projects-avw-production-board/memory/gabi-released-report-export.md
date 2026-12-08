---
name: gabi-released-report-export
description: "Gabi's 'excel sheet' = QUERYSales…xlsx, the released orders export from AVWForward (in-house app on JobBOSS); the board could produce it directly"
metadata:
  type: project
---

CONFIRMED by Ashe 2026-12-08: C:\Users\ashe\Downloads\QUERYSales1101902026120000AM00.xlsx (2026-11-26, 204 orders x 102 columns, one row per ORDER) is the "excel sheet" Gabi meant and uses a lot. Ashe believes it comes from AVWForward, an app built in house that reads JobBOSS, and asked why we can't get the same from JobBOSS directly.

Read-only check 2026-12-08:
- The JobBOSS SQL server has a database AVWForward (our login can't open it) and JBExt (it can). The JBExt_* tables in LIVE look like AVWForward's; not confirmed.
- No single table or view in LIVE holds the whole sheet, so AVWForward seems to build it. The main fields exist in LIVE (SO_Header, SO_Detail, Customer, Address, JBExt_SO_Header, vw_SOLnRelPOActionStatus, Attachment) and the connector already reads most of them.
- Always empty in the sheet: pick/pack/invoice dates, BOL, POD, production card and pick printed, dropship line counts. Don't build on them.
- Leads checked 2026-12-08 (read-only):
  - JBExt_ReportMasterSQL and JBExt_JobSOProdCard / JobSOProdCardSOLines are EMPTY: no saved query for the sheet, no job-to-SO link there.
  - JBExt_ChangeHistory (104,188 rows) is almost all item-category changes. For sales orders it logs RELEASES (JBExt_SO_Release: PROD/SHIP, time, User_id; since 2026-10-29, 48 of 216 released open orders) and a few header fields. It does NOT log quantity, line or promised-date changes, so Gabi's "qty was 15, now 20" must come from the board comparing each sync. That gives what and when, not who.
  - JBExt_CustomView lists 24 ready-made views, e.g. vw_OpenSOLinesWPODetails, vw_SOLinesShipStatus, vw_OpenSOLinesWithPackDetails, vw_DropShipInvOnHand ("Drop Ship Bins With Inventory", so DROP+SO bins = drop ship bins).
  - SECURITY: JBExt.dbo.JBExtG_Users has a User_login_password column in a database our read-only login can open. Contents NOT read (never read them); Ashe told, should check storage and permissions.

Proposed, NOT approved: an "Excel (Gabi's sheet)" download on Released orders, with app-only columns added (approved, production done, Mike's status, planned date).

**Why:** Gabi relies on this sheet; the board should replace the export.
**How to apply:** Ask which columns Gabi uses (question 16 in EMAIL-DRAFT-GABI-2.html) before building. See [[gabi-email-open-questions]] and [[gabi-meeting-feedback]].
