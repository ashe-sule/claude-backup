---
name: layout-feedback-2026-12-07
description: "Feedback notes Ashe pasted 2026-12-07 (multiples, placement, quote in layout order, drag/drop lines, 2D/3D bug) - NOT approved to build yet"
metadata:
  node_type: memory
  type: project
  originSessionId: 788ac0bf-459a-47ac-9669-de0a13458d1b
  modified: 2026-12-07T21:29:53.031Z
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

Code: MultiPartPicker.tsx toggles, so clicking a picked part again REMOVES it; bundled parts link by part number (bundled_with), so repeat picks need a unique id per pick. buildQuoteDocument.ts feeds summary, Review, PDF and QB, so a saved order belongs there.

**Why:** this is the next likely batch of work, after [[project-status]].
**How to apply:** get Ashe's answers on the open questions and an explicit go before building. Ashe wants new work kept off main (2026-12-07): use folder avw-quoting-tool, branch qb-accounts.
