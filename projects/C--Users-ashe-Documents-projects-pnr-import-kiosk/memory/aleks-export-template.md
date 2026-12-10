---
name: aleks-export-template
description: "When Ashe asks for an export \"for Aleks\" or of the Accounting Approved - Pending Input stage, use the 25-column template + script, NOT the full all-fields dump"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 7453fd48-e01a-497c-96f3-a817586786d3
  modified: 2026-12-10T16:28:23.260Z
---

Rule (Ashe, 2026-12-10): a request for an export "for Aleks", or of prod PNR stage "Accounting Approved - Pending Input into JB/QB", gets Ashe's TEMPLATE layout, not the full all-fields dump from 2026-12-09.

**Why:** Ashe cut the 12-09 file (200 columns) down to the 25 columns Aleks actually uses.

**How to apply:**
- Run `node "<memory>/aleks-export/export-aleks.mjs" "C:\Users\ashe\Documents\PNR Accounting Approved Tickets <YYYY-MM-DD>.xlsx"`. It is READ-ONLY: it uses .env.prod-readonly, checks the portal is 21617654, and finds the stage by name.
- Template copy: `aleks-export/template.xlsx` (the original is in Downloads).
- Layout: Summary tab plus Tickets tab. Row 1 = labels (bold, white on #1F4E79). Row 2 = internal names. Column A = HubSpot link. Then: Record ID, Ticket name, Type Of Request, Approved Part Number, Approved Sales Description, Approved Sales Price, AVW Part Number, CPN-Make/Buy, Expense Account, Income Account, Item Discount Category, MFN Number, Original Cost, Original Sell Price, Part Number Category, Part Number Description, Reason For Change, Reason For Cost Change, Reason For Sale Price Change, Updated Buy-Side Account, Updated Cost, Updated Sell Price, Updated Sell-Side Account, Vendor/Suppplier.
- Verified 2026-12-10: the test run matched the template's headers and row 2 exactly, with 0 cell differences on the 31 tickets. Live count was 32 (22 CEP, 10 NPR), because 1 new NPR came in.

Related: [[project-status]], [[jb-qb-export-email]]
