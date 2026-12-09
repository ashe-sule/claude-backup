---
name: bulk-item-update-request
description: "Ashe wants a bulk item update tool in qb-sync (accounts, discount category, other properties) that asks for effective dates before every push"
metadata:
  node_type: memory
  type: project
  originSessionId: 4aa2ee76-f161-4109-8ed9-2c7bd311dd2d
  modified: 2026-12-09T22:17:52.327Z
---

Requested 2026-12-08 (Ashe). Status: plan proposed in chat, NOT approved to build yet.

- **Do it through the app**, not by hand in QB. There are many more parts and various types of updates to come.
- **Dates:** changes apply for the dates Ashe picks; the app must ask for the dates before pushing.
- **Fields wanted:** item category, G/L accounts (income and COGS), other various properties.
- **First file:** `Downloads\Item List Clean-Up Change to Purchased Equipment.xlsx`, 10 parts, "Change to Purchased Equipment". It names no target accounts. Inferred from 569 parts in the Dec 2 Items.xlsx, NOT confirmed: income 4112 Parts - Purchased → 4012 Equipment - Resale; COGS 5070 → 5000 Resale Equipment (MCC-SUP-STND-ALONAS already 5000); Item Discount Category PARTS - B → EQUIP - B. Sheet2 lists more clean-up to come.

Known limits:
- QB's real Item Category is not reachable by the SDK ([[qb-category-export-field]]). Item Discount Category is a custom field (should work with DataExtMod; not built or tested).
- QB items have no effective dates. The app sends no "existing transactions" flag today, and QB's default is unconfirmed: test on the Test copy first.
- The New Item form collects Category and Item Discount Category but the templates never send them.

**2026-12-08 TESTED on the Test copy (Ashe OK'd test + revert; both parts reverted and verified identical; temporary hook removed, nothing committed):**
- Account Mod with NO "existing transactions" flag = history does NOT move. GFOS7-5HP460V: 12 closed-period txns (invoices, bills, credit memo) unchanged. BL0522DHA-ANG-B-XL: 5 closed + 2 open November invoices unchanged. This settles the "default is unconfirmed" line above. Not tested: open-period bills, entering a new transaction after the change, the flag set to true.
- Item Discount Category IS writable: DataExtMod, OwnerID 0, ListDataExtType Item, ListObjRef ListID (PARTS - B → EQUIP - B → back, status 0).
- The Test copy's closing date is 2026-10-31. The 10 parts' history (2020 to Aug 2026) is all in the closed period. PGS2A-BCPS is on 4112 now but its 4 invoices sit on 4012.
- CustomDetailReportQuery (CustomTxnDetail, item filter, Account column) returns the per-account history needed to total a date range for a journal entry.
- The normal queue has NO company-file lock: writes go to whatever file is open. Add one before any bulk push.

**2026-12-08 ROUND 2 (Test copy, all reverted, items + history verified identical, hook removed):**
- **3410 SOLVED for two-account non-inventory parts.** A Mod WITHOUT a SalesAndPurchaseMod block (rename, sales tax code, IsActive only) is refused with 3410. The same Mod works when it also carries the item's UNCHANGED IncomeAccountRef + ApplyIncomeAccountRefToExistingTxns=false + ExpenseAccountRef + ApplyExpenseAccountRefToExistingTxns=false. No QB preference change needed. Proven on GFOS7-5HP460V, BL0522DHA-ANG-B-XL, WS192GR100GPM (the one refused in ICA).
- Purchase description and preferred vendor work as is (they already send the block).
- NOT in the app code yet: `itemNonInventoryMod` in src/lib/qbxml/templates.ts must add this block, so Inactive/Active CEPs still fail until then. One-account (SalesOrPurchase) parts, service and inventory items not tested.

**Ashe's answers 2026-12-08:** wants BOTH Item Discount Category and QB's own Category editable (QB's own is still not possible via SDK; offer copy field + by-hand list). Accounting wants to update SOME past dates, not all (not back to 2020). Proposed: required from-date, cutoff date, journal entry for the range. Open: earliest date allowed (ask accounting); confirm target accounts; OK to build.

**Port gotcha:** QBWC "authentication failed" that day was avw-quoting-tool holding port 3000. qb-sync must own 3000; with Ashe's OK the quoting tool was moved to 3001.

**2026-12-08 ROUND 3: Ashe said "go ahead" on all three pieces.** (1) 3410 fix is IN the code (accountMod in templates.ts + current_* from cep.ts; supersedes "not in the app code yet"), tested via the real queue on one-account 2TR1105-EL, two-account BL0522DHA-ANG-B-XL, service Labor-House, all reverted. (2) File lock built and tested: src/lib/qbwc/file-lock.ts, env QB_WRITE_COMPANY_FILE = Test copy full path in .env.local; blank = no writes (supersedes "queue has NO company-file lock"). (3) Bulk page NOT started: waiting for Ashe's OK on the tables in db/bulk-items.sql (not created). Everything UNCOMMITTED on branch quoting-tool. Details in repo CLAUDE.md "Session 2026-12-08".

**2026-12-08 ROUND 4:** Ashe OK'd creating the two tables and committing (local commit on quoting-tool; push needs a separate OK). Ashe: the Excel file is JUST FOR TESTING for now: never apply it for real and don't chase accounting about it.

**2026-12-08 ROUND 5: PAGE BUILT (/item-updates), tested end to end and in the browser on the Test copy, everything undone, committed locally on quoting-tool (not pushed).** Details in repo CLAUDE.md "Session 2026-12-08". Not built: end dates, past-date journal entries, writing the Category copy field. Next: Ashe tries it on the Test copy; LIVE needs a separate OK.

**Why:** accounting is cleaning up the item list, and G/L changes can move past P&L figures.
**How to apply:** get Ashe's OK before building; Test copy before LIVE; always show a preview and ask for dates before a push. Related: [[cep-requirements]], [[project-status]].

**2026-12-08 PM, FIRST REQUESTED CHANGE DONE (test file, not LIVE):** a requester (he; name not given) emailed Ashe to change ONLY row 7, GFOS7-5HP460V: COGS 5070 → 5000, income 4112 → 4012 (this confirms the target accounts for that part; discount category was not requested). Done and read back in `Downloads\Latest QB-Test\Test- avw equipment co, inc.qbw`; QB_WRITE_COMPANY_FILE now points there with Ashe's OK. Do NOT undo it: he is comparing with his export. Ashe said to ignore dates for now and state that in the email. Email drafted in Downloads, Ashe sends it. Next: his reply (past dates? the other 9 parts?). Supersedes "Excel is just for testing" for row 7 only.

**2026-12-09, NEW REQUEST (Aleks Gligorevic, Staff Accountant, email "Remove COGS Account Checkmark"):** ONLY row 101 of `Downloads\Item List Clean-Up Change to Manufactured Part.xlsx` (251 rows; 4 rows say "Remove COGS Account", 246 say "None"; all → income 4111 Parts - Manufactured, discount PARTS - M). Part BL1DC-2678 (two-account, cost 0, COGS 5079, income 4011, price 1619, discount EQUIP - M). Wanted: untick "used in assemblies or purchased for a specific customer:job" (= two-account → one-account, drops expense account/cost/vendor), single account = 4100:4110:4111 Parts - Manufactured, Item Discount Category → PARTS - M. Model look: R-BL1DC-2678. The app can't untick the box yet (shape change not built; SDK support unproven). Ashe OK'd all 3 on the Downloads Test copy. RESULT: untick via SDK is IMPOSSIBLE: SalesOrPurchaseMod on a two-account part → QB 3170 "Cannot use SalesOrPurchaseMod aggregate when the item is reimbursable" (batch 7a8ea9a4, nothing changed; trial code reverted, note left in rules.ts header). Then batch 4f545176-ead9-4a5d-922c-83eaae3468bb set income 4111 + PARTS - M, VERIFIED by read-back (still two-account, COGS 5079). Not undone. Alternatives discussed 2026-12-09: IIF import / Add-Edit Multiple List Entries → Ashe said "too risky", don't propose again; Power Automate Desktop click-automation only if lists get big. Untick stays BY HAND. Open: Ashe unticks the box BY HAND in QB (Test copy), then I re-read to confirm the account stays 4111; then email Aleks.

**2026-12-08 PM, same part:** Ashe also asked for Item Discount Category PARTS - B → EQUIP - B on GFOS7-5HP460V (same Downloads test file). Done and verified; accounts unchanged. The requester had not asked for this one, and the email draft says so. Ashe has not confirmed sending the email.
