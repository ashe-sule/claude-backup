---
name: layout-feedback-2026-12-07
description: "Feedback notes Ashe pasted 2026-12-07 (multiples, placement, quote in layout order, drag/drop lines, 2D/3D bug) - NOT approved to build yet"
metadata:
  node_type: memory
  type: project
  originSessionId: 788ac0bf-459a-47ac-9669-de0a13458d1b
  modified: 2026-12-08T00:59:12.032Z
---

Ashe pasted these on 2026-12-07 (sender not named) and asked only "do you understand this". Nothing approved or built.

- Presoak / empty arch: pick 2, 3 or 4; customers can select multiples of equipment
- Two of the same arch may sit in different parts of the layout; on picking an applicator arch, ask where it goes
- Build start to finish, 1 equipment at a time; quote in sequence, matching the layout
- Leave categories the same; backroom doesn't matter
- "Can make two items in a row if there are multiple selected" (ambiguous)
- BUG: click back and 2D/3D view disappears
- Employees add/delete lines between quote lines, ideally drag and drop
- Highlight the part being worked on in the quote
- Faint visual of the layout, if possible

Code reading 2026-12-07 (not reproduced): 2D/3D buttons in QuoteReview.tsx show only when local state `generated` is true, so leaving Review resets it. Quote order is fixed in lib/quote/quoteOrder.ts by field, so it has no per-item position.

Ashe's answers 2026-12-07 (still no explicit go to build):
- Pick a qty for any arch, AND pick the same arch again later as its own line (e.g. 2 at line 10, another at line 20)
- Exact placement (my "after X or in feet?" question): ignore for now
- Empty arch = Ashe thought AA0/blank; code has OT2-AA0 "Arch (Empty), Octa² Design" (Presoak and Applicator Arches > Blank Octa; also -14 and -0622 versions)
- "Yes, they can edit" to my distributors-or-only-AVW question (read as: distributors too)
- Editing a line = moving it, e.g. line 20 to line 32; faint layout builds entry to exit as parts are picked

- Add-ons (e.g. brushes) go on the quote but NOT in the 2D/3D view; the tunnel configurator already marks some items skip and some add-on, so the faint layout should follow the same rules (my reading of Ashe's message, confirm)
- The tunnel configurator (vacuum-bice.vercel.app) source was not found under Documents/projects on this PC 2026-12-07; its skip/add-on list is needed for the faint layout step

Code: MultiPartPicker.tsx toggles, so clicking a picked part again REMOVES it; bundled parts link by part number (bundled_with), so repeat picks need a unique id per pick. buildQuoteDocument.ts feeds summary, Review, PDF and QB, so a saved order belongs there.

STATUS 2026-12-07: Ashe said "start" (steps 1 + 2 only). Code written on qb-accounts, UNCOMMITTED, tsc clean, pick logic checked in node, browser-tested on localhost:3001 2026-12-07: qty prompt, same arch on 2 lines, mixed applicator types, wrap add-ons scale/remove with own line, saved after refresh, PDF lines + total OK, 2D/3D buttons stay after Back and refresh.
- Step 1: lib/quote/generatedFlag.ts, flag saved in selections so 2D/3D buttons stay; clone clears it
- Step 2: lib/configurator/repeatPicks.ts, PickLines.tsx, RepeatChoiceField.tsx, MultiPartPicker `repeatable`; arches + friction machines; add-on qty scales; applicator arch types can be mixed. No DB changes. The deployed main code does not understand array values in presoak/robot/pivoting/blower arch fields, so don't open such test quotes there.
- Test draft quote #26928 'TEST - repeat arches' (37887525-d535-495c-a0ea-c2c2542d4281) + its PDF in Downloads: delete only with Ashe's OK
- Viewer (vacuum-bice) only accepts quotes from avw-quoting-tool.vercel.app, its team-ashe previews and http://localhost:3000, so on :3001 it hangs on 'Waiting for the quote' (not our bug; qb-sync holds 3000). Its importer keeps each line's order and qty (read in its public JS: quoteImport chunk, also holds the skip/add-on rules)
- Still to do: see the repeat arches drawn in the 2D/3D viewer (Ashe imports the PDF there, or run on :3000 / a preview), Ashe's review, commit; steps 3 (move/add/delete lines) and 4 (faint layout, highlight) after that

UPDATE 2026-12-07 evening (supersedes branch/scope/port notes above):
- Ashe wants work on branch `quickbook` (switched, changes carried over, still UNCOMMITTED, not pushed). Not main.
- Scope decision: qty + repeat lines for ALL parts EXCEPT the Conveyor section (pit grating unchanged). Done for Equipment, Backroom, Signage; PartChoiceField.tsx deleted. Yes/No parts (Avalanche, Mirror Rinse, Roller Correlator, Guide Rollers) have one line with a − / + qty (`<field>__qty` in selections); RO pump qty follows RO systems. Vacuum and MCC tabs not changed.
- 3D/2D works on localhost:3000 (tested, repeat arches drawn). Ashe OK'd closing qb-sync, so the quoting tool now runs on 3000 and qb-sync is STOPPED: QuickBooks push/Web Connector won't work until it is restarted (cd qb-sync; npm run dev, port 3000; quoting tool back on 3001). .env.local QB_SYNC_URL still = localhost:3000.
- Old autosave bug (QUICKBOOKS.md item 5) wiped test quote #26928; no other quote edited that day was emptied. Guard added: saveLoadedQuote() in ConfiguratorShell.tsx only saves when the store holds this quote. Rapid reloads then kept the quote. Not on main/live yet.
- Next: Ashe's review, OK to commit, OK to delete #26928 + its PDF, then step 3 (move/add/delete lines).
- 2026-12-07: Ashe gave 'Downloads/90FT TUNNEL QUOTE.pdf' (26723, 44 lines, $588,083.95 before tax) to rebuild. Built through the UI on localhost as draft #26929 (caf6a1a0-4292-4061-9dab-752a130ca18c), 41 lines, $564,814.31. 3D/2D open; 23 of 26 pieces placed. Blower frame OT2-BL1C10X12 + its 10 blowers NOT drawn (viewer: no free spot in its phase on 90 ft).
  - No tile, left out: PHE2-0315, TF1117, SF1117, WA1-SK-2018, WA2F-0318, BDD1-4L, FM1AM-55-DT-BL. Stand-ins used: PGS1>PSD10, OT2-PO1-EL>PO1-EL, BL1C10X10>OT2-BL1C10X12, BL1CC-10>OT2-BL1CC-12, FM1-EL>DJTE-95L/R + FM1W-EL + TB3-EL, feather tire brush>stepped. RB1-EL-0122 is $9,813.20 in tool vs $11,020 on PDF.
- Step 3 is ON HOLD: Ashe wants to think about it and asked for ideas only. Do not build.
**Why:** this is the next likely batch of work, after [[project-status]].
**How to apply:** get Ashe's answers on the open questions and an explicit go before building. Ashe wants new work kept off main (2026-12-07): use folder avw-quoting-tool, branch quickbook.
