---
name: project-status
description: "Where the AVW electrical schedule work stands (last updated 2026-12-08); read first when Ashe asks \"where did we stop?\""
metadata:
  node_type: memory
  type: project
  originSessionId: a3e2afcd-3079-4507-a047-3137d7945d77
  modified: 2026-12-08T22:42:30.798Z
---

**RESUME HERE: end of session 2026-12-08**
- LIVE: equipmentx main @ ac9dcd0, deployment gzw14b7ab. Everything is committed and pushed, working tree clean. No coding task is open.
- Shipped today: 24 V/Canada voltage (1ef338a), water valves (f2b7681), rocker brush once (ac9dcd0). Details below.
- Waiting on the engineer: missing 400 V + 575 V amps (HP lists below), their source, whether South Morang amps are the 400 V standard, any concern on Canada 1-ph. When answered: backend/data/motor_amps.csv, after Ashe's OK.
- Waiting on Ashe: EQ-1-1160 Novi Clean quote PDF; re-upload quotes for active projects with a wrap, mitter or rocker brush, plus the Dec 4-6 list below (a re-upload makes a new project, so hand edits must be redone).
- Later: sign-in + Pre-Launch Checklist before rollout, stale/missing tests, backup restore test, CI.

**2026-12-08 details: engineer's email reply received** (unsigned paste, presumably Heri)
- Answers: 600 V sites = use 575 V (app already does this). Canada 1-ph is NOT always 120 V, it depends on the device (few Canadian jobs, no firm rule). For 400 V they sent the EQ-1-1145 South Morang Rev 001 package (Downloads PDF, schedule on pp 14-16). They ask: is GPM help still needed, and which HP motors need amps calculated?
- 400 V amps in that package: 1.5 HP=2, 7.5=9, 15=19, 20=25 (3-ph); 0.5 HP=1 (listed as 1-ph 400 V). App formula gives 2/10/20/27.
- CONFLICT: on 2026-11-09 Heri said this same job was special and its amps aren't the standard, so they were removed. Do not re-add until the engineer confirms they are standard.
- Master 3-ph HP sizes: 1, 1.5, 2, 3, 5, 7.5, 10, 15, 20, 25, 30, 40, 50, 60. Still needed: 400 V = 1, 2, 3, 5, 10, 25, 30, 40, 50, 60 (plus confirm the 4 above); 575 V = 1, 2, 3, 5, 20, 25, 30, 40, 60.
- DECISION 2026-12-08 (Ashe): C.B. stays removed, concluded. Don't raise or ask about it again (overrides older C.B. questions below).
- VOLTAGE FIX SHIPPED 2026-12-08 (Ashe approved): commit 1ef338a on equipmentx main, deployment guhajfnmu Ready in Production, health 200. Rollback = previous deployment qs2scai3g.
  - site_voltage.py: devices at 50 V or less keep their voltage on every site; in Canada (575/120) all 1-ph rows keep their own voltage. New tests/test_site_voltage.py; README updated.
  - Only 4 Master rows change: 133 (BR1-12 RP), 164 (CN1-3524 RP), 794 (WA1P-24V SOL) stay 24 V; 1374 (M-0.5) stays 220 V 4 A in Canada.
  - Tested: all 19 tests pass (scratch copy with EQ-1-1142.pdf in ../upload). 9 sample quotes at their detected voltage: no change. No browser or live test yet.
  - Saved projects aren't changed by the fix; on non-460 V sites, ↺ Requirements on the affected rows picks it up (it also resets other typed values).
  - Limit: custom/catalog rows (not in the Master) switched from 400/230 to Canada stay at 230 V, same as switching to USA already does.
- Water clue: in the South Morang schedule WA1-EL=2, MC2-EL=1, RB1-EL=1 GPM and SOL valves have no GPM. Suggests valves shouldn't add water; MM5 isn't in it. Still ask.
- Reply SENT by Ashe 2026-12-08. Waiting on: missing 400 V + 575 V amps, whether South Morang amps are standard, amps source (nameplate vs table), Canada 1-ph approach OK?
- ROCKER ANSWER (engineer via Ashe, 2026-12-08): "it's the same brush". So count it once. SHIPPED 2026-12-08 (Ashe approved): commit ac9dcd0 on equipmentx main, deployment gzw14b7ab Ready in Production. Live test passed on 1134, 1144, 1145 (test projects deleted). Rollback = previous deployment nujbrpyre. drop_built_in_rockers in processor.py + tests/test_rocker_brush.py + README; all 26 tests pass. 9 samples: 1134 HP 85.5→82.5, amps 135.28→131.28, GPM 23.73→23.02; 1144 GPM 22.31→21.60; other 7 same. Only Master List rocker sets replace a built-in (catalog rows can be one side/arm with no motors, so they never do). Leftover built-ins give a Review item "Rocker Brush Check". Was: rocker brush listed twice when the quote has its own rocker line AND the Master assembly includes one. EQ-1-1134: RB1-EL inside WC3-EL + quoted RB1-EL-0122; EQ-1-1144: RB1 inside MM5 + quoted RB1-0122. 1 rated GPM each. Motors checked: EQ-1-1134 also doubles 2x M-1.5 (3 HP, 4 A at 400 V); EQ-1-1144 has no motors under either. The other 7 samples have no double.
  - Rule: in generate_schedule, for each quoted rocker set (RB1-EL-0122, RB1-0122...) drop one built-in rocker + its motors from a machine on the same quote; keep the quoted one (it has the retract kit, panel, SOL). No rocker line on the quote = keep the built-in. 14 Master assemblies have a built-in rocker (e.g. MM5, MC2-EL, WA1-EL, WC3, WC3-EL, DM2, W1MM5, WC3CB0405, WA2, WC2). Expected avg GPM: 1134 23.73→23.02, 1144 22.31→21.60.
- WATER ANSWER received 2026-12-08 (engineer, email Q5 on MM5 / MC2-EL / WA1-EL): "Count for the machine only. The rocker brushes are similar to the wraps."
  - Reading CONFIRMED by the engineer 2026-12-08 ("that is good", relayed by Ashe): valves under a machine add no water; a rocker brush is its own machine like a wrap, so it keeps its own 1 GPM. South Morang's schedule shows it that way (WA1-EL 2, MC2-EL 1, RB1-EL 1, SOL none).
  - SHIPPED 2026-12-08 (Ashe approved): commit f2b7681 on equipmentx main, deployment nujbrpyre Ready in Production. Live test passed (1134 = 23.73, 1144 = 22.31 avg GPM; test projects deleted). Rollback = previous deployment guhajfnmu. In water.py apply_sheet_gpm + new test in tests/test_water.py; all 20 tests pass. Verified on the 9 samples: 1134 27.27→23.73, 1144 26.56→22.31, other 7 same; rows, HP, volts, amps same. Rated totals now: MM5/MC2-EL/MM5-EL 2; WC3, WC3-EL, WC3CB0405, W1MM5, DM2 3 (all incl. rocker 1). Saved projects keep old GPM until ↺ Requirements or re-upload. What it does, by Master rows of SOL valves with GPM (36 total):
    - Blank 5: MM5 (280, 282, 284), MC2-EL (601), MM5-EL (607). EQ-1-1144 goes 26.56 → 22.31 avg GPM; the other 8 samples don't change from this part.
    - Same rule for 19 valves in older combos + DM2, whose own row has no GPM (DM2 184-188, W1MM5 446-453, WC3 524-528, WC3CB0405 542-563, WC3-EL 661-665): blank valves, put the water sheet GPM on the machine (WC3-EL = 2, + rocker 1). EQ-1-1134 27.27 → 23.73.
    - KEEP 12 where the valve is the machine's only water: 64, 67, 69, 72, 171, 177, 379, 417, 419, 421, 489, 492.
    - WA1-EL: no change (its valves already have no GPM).

**End of session 2026-12-06** (older sections below are history; where they differ, the newest wins)
- LIVE: equipmentx main @ 7dfd55d, deployment qs2scai3g. Checked read-only on the live site: pages load, export of an existing project works. All work is committed and pushed.
- Shipped today: NOTE A removed, NOTE B cold water only (8b6a3e2); 7 bug fixes (7dfd55d). Details in the 2026-12-06 entries below.
- Waiting on:
  1. Heri: email drafted in chat for Ashe to send (not confirmed sent). Asks: do MM5 / MC2-EL / WA1-EL count water twice (machine + SOL valves 2 GPM each + RB1; one MM5 entry adds up to 8 GPM)? Full 575 V + 400 V motor amps charts and their source? 600 V = 575 V? Canada 1-ph stays 120 V? C.B. still needed? Overlaps the Nov 20 draft.
     When answered: charts go in backend/data/motor_amps.csv; water answer goes in water.py. Get Ashe's OK first.
  2. Ashe: re-upload quotes for projects made since Dec 4 that include PO2-EL, SCMM5, WC3CB2 (also -EL, OT2-), TW2TR1105-EL, RB1-0122 or TF1117.
  3. Ashe: EQ-1-1160 Novi Clean quote PDF, to compare full totals with the drawing.
- Later: sign-in, when Ashe is ready to roll out (must be done before rollout, with the Pre-Launch Checklist). Also stale tests (637→642 Master groups; test_engineer_rules.py + test_learning.py missing), backups restore test, CI.

**Status at 2026-11-09 (end of session)**
- Branch `vercel-and-engineer-fixes` is pushed and holds commit 476855b with the engineering answers ([[engineering-rule-sources]]). It is NOT merged to `main` (main is still "first commit").
- Deployed to production with `vercel deploy --prod` from the local folder. There's no Git integration, so a push does not deploy. Project: avw-electrical-schedule-v2 (team-ashe), live at avw-electrical-schedule-v2.vercel.app.
- Live test passed 2026-11-09:
  - EQ-1-1143: 36 GGBTL under 8 VA5129A-1 + 28 VA5129A-2, and VACUTECH has M-25 only.
  - EQ-1-1145: 400 V amps 15 HP = 20, 7.5 HP = 10, 20 HP = 27.
  - Export works. Both test projects were deleted.
- Version is still 1.3.0 (not bumped).
- Each project freezes its own Master List copy, so old projects keep the old rules.

**Open items / next steps**
- Ask Heri for AVW's standard 400 V motor amps table. Until then the Master formula is used, and `backend/data/motor_amps.csv` is empty.
- `docs/AUDIT-2026-11-05.md` and `docs/COMPARE-EQ-1-1145-vs-V2.md` are still untracked. Ask before committing, because the audit describes security gaps.
- Audit top items:
  - sign-in on every route (the public API allows deletes)
  - EE decision on the amps basis
  - remove the mixed-voltage amps TOTAL and add a disclaimer
  - backup restore test
  - CI
  - move engineers off the unversioned v1.1.6 site
- Possibly merge the branch to `main` and bump to v1.3.1.

**Why:** Ashe works across many chats, and the previous session left no notes.
**How to apply:** start from this list, and confirm with Ashe before acting (their rule: no task without approval).

**!! 2026-11-20 — WRONG SOURCE DEPLOYED (read first) !!**
- The Vercel project avw-electrical-schedule-v2 is Git-connected to **equipmentx/avw-electrical-schedule** (private org repo, branch main). Pushing there auto-deploys production.
- This local folder's origin is **ashe-sule/avw-electrical-schedule**, a different repo that is behind. It lacks commit fa5b0be "Brand the Excel export with AVW50 header and colours" (logo, Ship To, blue/navy/gold, data from row 12, Pillow).
- My 2026-11-19 `vercel deploy --prod` from this folder replaced that branded build (dpl_5WPaDBgVTU8Y5CeaG3LrPPramYPm / apmwswkxc). Ashe noticed the Excel branding was gone.
- Rule: NEVER `vercel deploy --prod` from this folder. Work from a clone of equipmentx/avw-electrical-schedule and deploy by pushing to main.
- Recovery on 2026-11-20, approved by Ashe:
  - `vercel promote apmwswkxc` restored the branding.
  - Cloned equipmentx into C:\Users\ashe\Documents\projects\avw-electrical-schedule-equipmentx (the NEW WORKING FOLDER).
  - Ported the totals fix there as commit 2754b9a and pushed it to main, which auto-deployed (iqsrp8hsq). That build is LIVE: confirmed 2026-11-20, health 200.
  - Tested in real Excel: logo, colours, totals and voltage distribution all show.
  - Old folder: .vercel renamed to .vercel.disabled-wrong-repo, and DO-NOT-DEPLOY-FROM-HERE.txt added.
  - Memory was copied to the new folder's memory dir.
- equipmentx tests are stale: test_engine_regression expects 637 Master groups (now 642), and test_engineer_rules.py + test_learning.py are missing (the "sync with live" commit dropped tests). Port them over from the old repo commit 476855b. Still to do.
- `vercel` CLI now needs `--scope team-ashe`, because no folder is linked.

**2026-11-19 — Excel export totals blank: fixed in commit fe1743a (wrong repo, see above) and deployed to prod**
- Deployed with `vercel deploy --prod` (deployment avw-electrical-schedule-v2-mwznhlg4z): status Ready, site + /api/health return 200. Vercel CLI IS installed (npm global).
- The commit is NOT pushed to GitHub yet (ask first). A live export test from the app UI is still to do: Ashe to export a real project and check the totals.
- Problem: the TOTALS row and VOLTAGE DISTRIBUTION "TOTAL AMPS" were blank in the export. openpyxl saved the formulas with no stored result, so Protected View, previews and phones showed blanks.
- Fix in processor.py:
  - Keep the formulas, so totals stay live when editing, AND store each result in the xlsx (`_store_formula_results`).
  - Write number-looking text in HP/Volts/Amps/Gal Min as real numbers.
  - The voltage SUMIF now adds up every way a voltage is written (460, "460V").
  - build_summary now falls back from Ext. Amps to Amps.
- Tested:
  - test_engine_regression.py passes, including a new mixed-format check.
  - Opened in real Excel: the stored totals match Excel's own recalculation.
  - 3 pytest failures already existed: the sample PDF ../upload/EQ-1-1142.pdf is missing.
- Test env: temp venv at %TEMP%/claude/avw-venv. There's no project venv.
- Next: push the branch, if Ashe approves.

**2026-11-20 — new requests from Ashe (awaiting go-ahead on the plan)**
1. Remove the C.B. column completely (export + app). The Novi Clean drawings show C.B. as all "-".
2. Canada 575 V, from EQ-1-1160 Novi Clean REV1 (Downloads PDF, sheets E-7..E-10, pp 21-24):
   - 3-ph motors at 575 V use the engineers' amps: 1.5 HP=1.8, 7.5=7.4, 10=9.5, 15=15, 50=49.
   - 1-ph devices stay at 120 V with Master amps.
   - Voltage distribution there reads 120V 22.9 / 575V 335.3. TOTALS HP 336, AMPS 358.2.
   - The app ALREADY has a "575/120" site voltage, but its formula gives 1/7/9/14/46. That doesn't match.
   - Fix: add the 5 values to backend/data/motor_amps.csv (the table wins over the formula).
   - Other HP sizes (2, 3, 5, 20, 25...) need the full 575 V table from the engineers (Heri).
- DONE 2026-11-20: commit f58d790 pushed to equipmentx main.
  - C.B. removed from the export and the app UI. It stays in stored data.
  - The 5 Novi Clean 575 V sizes added to motor_amps.csv.
  - Tested: Novi rebuild at 575 V matches the PDF amps for every size, the export shows no C.B., and the frontend builds.
  - The full Novi totals can't be compared without the real EQ-1-1160 quote PDF.
  - Drafted an email to Heri asking for the full 575 V + 400 V motor amps charts, so Ashe can send it.

**2026-12-04: export columns trimmed (local only, NOT committed/pushed yet)**
- Ashe asked to remove AIR, GAS and HOT water from the Excel export. Done in processor.py.
  - Export is now 13 columns: ... AMPS | COLD | RECLAIM | GAL/MIN.
  - The subtitle now reads "Electrical · Water". Column M is widened for SITE VOLTAGE.
  - Tests updated in tests/test_engine_regression.py and tests/test_api.py.
  - Export checks pass, and the render was checked in Excel → PDF.
- The app UI still shows Air, Hot and Gas. Ashe asked for the export only.
- Open: Ashe asked to use the water calc sheet ([[water-calculations-sheet]]) to fill RECLAIM + GAL/MIN.
  - The Master RECLAIM column is EMPTY for every item.
  - Master GAL/MIN is mostly the rated GPM per item. A few items are calculated, e.g. P-2SL = 0.4833 = 15 ft / 1 ft/s × 116 vph.
  - NOTE D in the export says 1.0 ft/s, 114 vph, 15 ft. The water sheet's defaults are 100 ft tunnel, 0.67 ft/s, 100 vph, 17 ft.
  - Questions put to Ashe: rated vs average GPM, which items use reclaim, and where the tunnel inputs come from.
- ASHE'S DECISIONS (2026-12-04):
  - Export water columns become COLD | RO | RECLAIM | GAL/MIN. RO is a new column, after COLD and before RECLAIM.
  - Each row's GAL/MIN = AVERAGE use, using the water sheet maths.
  - Tunnel length comes from the quote's conveyor line (BCN3-1020-115 "115 Feet", BCN3-CONVEYOR "82 Feet", CN1-LOG "Conveyor 60'" + CN1C 10' sections; Ashe also mentioned "BCNC07"). Use the water sheet standards: speed = L/150, car length 17 ft, cars/hr = L.
  - Water type uses Claude's default list, editable per row:
    - RECLAIM = brushes, wraps, mitters, side washers, rockers, tire washer, undercarriage, HP arches, blasters, prep guns
    - RO = spot-free rinse
    - COLD = everything else
  - GPM: the water sheet's GPM wins for its 36 items. Fall back to the Master List for anything else.
  - Ship the AIR/GAS/HOT removal TOGETHER with the water maths, as one push.
- SHIPPED 2026-12-04:
  - Commit e34701d was pushed to equipmentx main and auto-deployed. Deployment 4u2zykjvk is Ready in Production.
  - Live checks passed:
    - /api/health returns 200
    - /api/site-voltages returns 200, which means the opentelemetry pin works
    - the live bundle has the Water column and the Tunnel chip
  - Live end-to-end test PASSED 2026-12-04 (Ashe said "test it and verify it works"):
    - EQ-1-1143 uploaded to prod: tunnel 115 ft detected from BCN3-1020-115.
    - Export: 14 columns (COLD/RO/RECLAIM/GAL/MIN); no HOT, GAS, BTUH or C.B.
    - Totals COLD 20.56, RO 0, RECLAIM 51.72, GAL/MIN 72.28, the same as the local run.
    - PATCH tunnel 60 ft returns 200 ("entered by engineer"), and NOTE D updates. 5 ft returns 400, which is correct. Totals stay the same, as expected, because the tunnel length cancels out.
    - The test project was deleted (204, then 404 on GET); no ZZ TEST projects are left.
  - Note: line 13 above ("no Git integration") is stale. A push to main now auto-deploys.
  - 2026-12-06: Ashe's decision: remove NOTE A (air line) from the export, and keep NOTE B as cold water only ("Water Manifold; Cold Water supply line run w/Risers per # of Chemical Station Panels").
    - SHIPPED: commit 8b6a3e2 pushed to equipmentx main; deployment h5xgdcauo is Ready in Production. No live export test done for this change.
    - NOTE B/C/D/E keep their letters, to match the Master List sheet in the same file. That sheet still has its own NOTE A-E rows (not changed).
    - Export checks pass. pytest: 4 pass; test_api fails because ../upload/EQ-1-1142.pdf is missing from this PC's projects folder.
- 2026-12-06 BUG HUNT: Ashe said "go ahead", and bugs 1-7 below are FIXED and SHIPPED (Ashe approved the push): commit 7dfd55d on equipmentx main, deployment qs2scai3g Ready in Production. Rollback = previous deployment h5xgdcauo. ASHE'S DECISION 2026-12-06: sign-in waits until they are ready to roll out (don't push it before then, but it must be done before rollout). Email to Heri drafted in chat 2026-12-06 for Ashe to send (MM5 water double count?, 575 V + 400 V amps charts, amps source, 600 V = 575 V?, Canada 1-ph 120 V?, C.B. needed?); waiting for answers. #8 is still a question for Heri.
  - Tested: new tests in test_water.py + test_api.py pass; test_api lifecycle passes with EQ-1-1142.pdf from OneDrive (its default path ../upload is missing); frontend builds; unsaved-edit warnings checked in Chrome on a local run.
  - 9 sample quotes old → new GAL/MIN: 1140 72.98→75.81, 1142 40.4→43.23, 1144 25.88→26.59, 1145 97.11→99.94; the other 5 are the same. Rows, HP and amps unchanged on all 9.
  - Projects made 2026-12-04 to the fix keep the old GPM in their saved rows: select rows → ↺ Requirements (also resets other typed requirement values), or upload the quote again.
  - The bugs as found (reproduced locally unless marked (read)):
  1. Water missing: water.py PART/SUPPLY patterns hide real machines, so GPM stays "-": PO2-EL (sheet 40 GPM), SCMM5, WC3CB2 family, TW2TR1105-EL, RB1-0122. TF1117 triple foamer gets 2, sheet says 6.
  2. "Reset requirements" doesn't restore Gal Min (missing from attr_map in reset_row_requirements_from_master).
  3. Export returns 500 when the customer name has some non-English characters (Content-Disposition header in main.py export).
  4. (read) App.tsx: New Schedule + logo buttons drop unsaved edits with no warning; saving project details after another engineer saved also drops them (updateProjectMeta → adoptProject).
  5. _master_cache is keyed by project id only, so another warm server can keep the old site voltage after a change (460 V/17 A instead of 575 V/15 A on reset; simulated).
  6. App GAL/MIN footer adds pump stations (supply) and rated GPM; export doesn't.
  7. Path traversal in main.py spa() (local/Docker runs that serve frontend/dist).
  8. Ask engineers: MM5/MC2-EL etc. count parent + SOL (2 GPM each) + RB1 children; is that double counting?
- What was built (details):
  - New backend/avw_schedule/water.py holds the 36 sheet machines plus the rules for supply equipment, parts and combos. It also has tunnel_length_from_quote, water_basis and average_gpm.
  - New schedule column "Water Type". The app shows it as a dropdown.
  - New meta fields:
    - tunnel_length_ft and tunnel_source
    - water_rules=1, which gates sheet GPM to NEW projects, so old projects keep their Master GPM
  - The tunnel length is editable in Project details, and a 💧 chip shows it.
  - Export columns: ...AMPS | COLD | RO | RECLAIM | GAL/MIN (14 cols). NOTE D now shows the real tunnel, speed and cars per hour.
  - Combo rule: a combo's pieces don't add more water. A machine's panel/frame/kit/top bar isn't a machine.
  - Tests:
    - tests/test_water.py: 4 pass
    - export checks pass
    - test_api passes; its only leftover is a Windows sqlite teardown lock, which already existed
    - the frontend builds
  - E2E on EQ-1-1143 (115 ft): COLD 20.56, RO 0, RECLAIM 51.72, TOTAL 72.28 GPM. Tunnel detection on the 9 sample quotes: 1142/1143=115, 1145=82, 1146=70, 1200=112, 1202=86 (60 + 2.6×10). 1134/1140/1144 have no conveyor line.
  - FOUND: opentelemetry-api 1.46 breaks FastAPI telemetry (every request gives TypeError get_logger). Pinned `opentelemetry-api<1.46` in backend/requirements.txt. A fresh deploy without the pin could break production.

**End of session 2026-11-20: state to resume from**
- LIVE: deployment oysxq2zm3, built from equipmentx main @ f58d790.
  - Verified: the live bundle has no C.B., and health returns 200.
  - It includes the AVW50 Excel branding, the totals fix (2754b9a), C.B. removal and the 575 V amps.
- Work in C:\Users\ashe\Documents\projects\avw-electrical-schedule-equipmentx. Deploy = push to main. The old folder is retired (Vercel link disabled).
- Open to-dos:
  1. Ashe is sending Heri the email (drafted in chat). It asks for:
     - full 575 V + 400 V motor amps charts
     - the source of the amps (nameplate vs standard table)
     - whether 600 V = 575 V
     - Canada 1-ph stays at 120 V?
     - whether C.B. is still needed anywhere
     When the charts arrive, add rows to backend/data/motor_amps.csv (hp,volts,amps,source).
  2. Ask Ashe for the EQ-1-1160 Novi Clean QUOTE PDF, then compare the full totals with the drawing (336 HP / 358.2 A, 120V 22.9 / 575V 335.3).
  3. The equipmentx tests are stale: 637→642 Master groups, and test_engineer_rules.py + test_learning.py are missing. Port them from the old repo (476855b).
  4. Push the old repo's commit fe1743a? Not needed: it's superseded by 2754b9a in equipmentx.
  5. Earlier audit items are still open (sign-in on every route, backups, CI, the v1.1.6 site).
- A "5+" HP row (Master data) shows amps "-" at 575 V. It was in the Novi rebuild, so check it with the engineers.
- Test env: temp venv %TEMP%/claude/avw-venv (may be wiped). Recreate with `py -3.13 -m venv`, then pip install -r requirements.txt -r backend/requirements.txt pytest.
