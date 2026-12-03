---
name: avw-logo-rollout
description: AVW logo + Santa-hat Christmas logo LIVE on 10 AVW apps since 2026-12-02 (auto-off Dec 27 2026); what was left out and open items
metadata:
  node_type: memory
  type: project
  originSessionId: a6572d9b-9c74-4e6b-9882-d21a9a56ab11
  modified: 2026-12-03T16:20:44.816Z
---

**Ask (2026-12-02):** every AVW app shows the real AVW logo on the browser tab + page; plus a Christmas Santa-hat version (option A3 "biggest hat", Ashe's pick), auto-off **Dec 27 2026** (on through Dec 26, viewer's local date; `?xmas=1/0` test switch). Xmas logo only on tab + on-screen logos — never invoices/quotes/PDFs/labels/badges/emails/OG/exports.

**How:** per app `XmasLogo.tsx` (useXmasLogo + XmasFavicon with MutationObserver; switches back without reload for kiosks) + `AvwLogo` component + `public/avw-logo-xmas.svg`, `-white.svg`, `-512.png`, `-180.png`. Safe to delete after Dec 27.

**LIVE 2026-12-02 (pushed, Vercel team-ashe deploys all Ready, public URLs verified):** invoice-generator, marketing-workspace, visitors, pnr-import-kiosk, site-analysis, av-waldo, smartcare, electrical-schedule (equipmentx repo → projects avw-electrical-schedule-v2 + avw-electrical-schedule), qb-sync (also pushed Ashe's unpushed docs commit addf4e7), quoting-tool (a578f91 on top of live 86020a9).
**Security (Ashe approved):** Next 16.4.6 in pnr (4f78237), invoice (e6fabe1), smartcare (85997e0) — live. Still open (need major bumps, not done): invoice `pdfjs-dist` high (→6.x), smartcare `csv-parse` moderate (→7.x).

**Not live / left out (Ashe's decisions):**
- SO Label Printer: leave out (commit 869d26f local only, no installer).
- Request Hub (avwforms): Ashe then said push → LIVE 2026-12-02 (5f62396 on top of live 11581d1, deploy Ready, avwforms.vercel.app verified). Form-card logos kept normal (Ashe didn't ask for hat there).
- Production Board: leave for now (AppShell.tsx has Ashe's uncommitted work).
- **Electrical schedule cleanup (Ashe OK, 2026-12-03):** ONLY folder kept = `avw-electrical-schedule-equipmentx` (equipmentx/avw-electrical-schedule main → Vercel avw-electrical-schedule-v2 + avw-electrical-schedule), Santa hat live + verified on both. Sent to Recycle Bin (node_modules deleted outright): `avw-electrical-schedule` (old copy), `electric-schedule-tool` (old ilashe app, unpushed xmas commit dropped), `electric-schedule-tool-ashe` (empty). **Nothing goes on ilashe ever again.** GitHub repos ashe-sule/avw-electrical-schedule + ashe-sule/electric-schedule-tool + ilashe/electric-schedule-tool still exist online (not touched).
- so-ship-label, arch-configurator: no git remote / no Vercel link — committed locally, how they're hosted is unknown; ask Ashe.

**Gotcha found:** the local `avw-quoting-tool` folder (branches qb-accounts/quickbook) has NO common history with GitHub `main` (live is pushed from elsewhere). Live main copy = worktree **`avw-quoting-tool-live`** (branch `live-main` tracking origin/main; renamed from avw-quoting-tool-xmas2 on 2026-12-03). Use it for live fixes; warn before any push from the old folder.

**Folder cleanup 2026-12-03 (Ashe: "don't want too many folders"):** removed worktrees avw-internal-request-hub-xmas + qb-sync-xmas (all pushed; hub node_modules junction unlinked first, real one intact). Ashe wants few folders — don't leave temp worktrees lying around; clean up after pushing.

**After Dec 27 (optional, needs Ashe OK):** remove XmasLogo.tsx + avw-logo-xmas* files from the 11 apps.

Related: [[avw-thanksgiving-banner]], [[production-board-gabi]], [[avw-quoting-tool]].
