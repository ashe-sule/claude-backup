---
name: gabi-dropship-list
description: "Gabi's list of item types she believes are dropshipped (from \"Copy of Purchased for Job List.xlsx\", 2026-12-02)"
metadata:
  node_type: memory
  type: project
  originSessionId: 7392fc6c-39ef-4325-b7f8-5cddf3231124
  modified: 2026-12-02T20:54:59.943Z
---

Ashe shared Gabi's spreadsheet on 2026-12-02 (C:\Users\ashe\Downloads\Copy of Purchased for Job List.xlsx, sheet "Purchased for Job List"). The heading is "Dropshipped Items off of a Sales Order". It lists item TYPES, not part numbers:

Belt; Custom Sprockets (anything other than 17T); Middle Sections (everything except shallow); Specialty Tire Pushers (Hybrid/HD); Tire Pushers in quantities > 20 for all standard colors; Neoglide Brush; L/U Contour Cloth; Wrap Cloth; Wrap Core if specified as Gallop; Mitter Curtain (except straight cut glued AVW style); Rocker Cloth; Grill Washer Brush; Grill Washer Core; Top Brush Foam; anything under controller or MCC category; Mirrors (special order); TV's; LED lights; Solaronic Heater; Petit Arch; dispenseIT; Water Softener; RO Systems; Eurovac.

Test on 2026-12-02 (1,224 open lines, read-only): draft rules use the JobBOSS description, part prefix, Material.Class and Make/Buy. They flag 145 lines on 40 orders. Draft script: scratchpad dropship-rules.mjs (rebuild if gone).
Open questions for Gabi:
- "Belt": which part is it? Nothing matched.
- Middle sections (R-BCN6CAA-*) are marked MAKE in JobBOSS: really dropshipped?
- How do we spot a "special order" mirror, or the "straight cut glued AVW style" mitter curtain? Right now we use the -AVW suffix or "Straight…Glue" in the description.
- Grill washer and Petit Arch items are not on any current order.

DECIDED 2026-12-02 (Ashe): PARK it. No badge or filter. Use it when building Milos's checkboxes and Mike's queue: dropship lines are SKIPPED there (each match is a suggestion Gabi can override). The rules are in src/lib/dropship.ts (+ tests, not wired into the UI). The explanation and questions D1–D5 for Gabi are in NOTES-FOR-GABI.md, "Dropship list". Ashe asked that it be clearly noted so they remember why it was added when explaining it to Gabi.

**Why:** JobBOSS never has Drop Ship ticked, so this list is the only way to spot dropship lines (it replaces placeholder P4's Drop Ship flag).
**How to apply:** Turn it into matching rules on part number / description / qty, and have Gabi confirm the matches. See [[gabi-meeting-feedback]].
