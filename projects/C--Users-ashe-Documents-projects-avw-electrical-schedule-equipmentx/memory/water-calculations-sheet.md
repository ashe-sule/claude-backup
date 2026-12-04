---
name: water-calculations-sheet
description: "AVW \"WATER CALCULATIONS 100606 UNPROTECTED.xls\" tunnel water-load calculator — how its formulas work and its known quirks"
metadata:
  node_type: memory
  type: reference
  originSessionId: 4379e2a3-397b-4f32-8a46-f062b2e27af3
  modified: 2026-12-04T18:47:34.488Z
---

On 2026-12-04 Ashe shared `C:\Users\ashe\Downloads\WATER CALCULATIONS 100606 UNPROTECTED.xls` (1 sheet "Water Loads", blank template, no macros). Ashe asked whether Claude understood it. No decision or task has been agreed on yet.

Logic:
- Inputs: tunnel length (B6, default 100 ft), conveyor speed = length/150 s, vehicle length 17 ft, washes/hr = tunnel length, cold 50°F, hot 120°F, hardness 8 gr/gal.
- Per item: gal/wash = (vehicle length / speed / 60) × GPM × QTY. Water type is marked with "x" in one of the columns COLD/SOFT/HOT/RO/RECLAIM (E–I). gal/hr = gal/wash × washes/hr (R–V helper columns).
- Rollups: Cold = 2×RO + Hot + Soft + Cold. Soft = 2×RO + Hot + Soft (RO is 1:1, fed by soft water; hot is made from soft water).
- Softener grains/hr = soft gal/hr × hardness. Boiler MBTUH = hot gal/hr × 8.3 × ΔT / 1000 (no boiler efficiency factor).
- GPM = gal/hr / 60. GPD = gal/hr × 10, so it assumes 10 hours a day at full capacity.

Quirks:
- Instruction 4 says the calc adds 3 ft of vehicle spacing, but the formula doesn't add it.
- There's no boiler efficiency factor.
- Column C (QTY) is blank, so every row is 0 until it's filled in.

Related: [[engineering-rule-sources]], [[project-status]]
