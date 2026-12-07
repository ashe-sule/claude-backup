---
name: project-status
description: "Where work on the AVW request hub stopped, what is tested/deployed, and open to-dos"
metadata:
  node_type: memory
  type: project
  originSessionId: ac06acd4-d90e-4aa8-b1b0-d7c03339db14
  modified: 2026-12-07T17:15:10.277Z
---

As of 2026-12-07:

- Ashe decided: Part Number Request > Change Existing Part (CEP) > Make (For Sale or Not For Sale) > Update GL Account Mapping: Buy-Side and Updated Buy-Side Account are optional. Buy parts still require all four accounts.
- Edited in `src/components/ECNForm/PartNumberForm.tsx` on local branch `fix/npr-category-101` (tracks origin/main). Typecheck, build and 8 temporary mocked form tests passed. Committed as 0766d64 and pushed to origin/main on 2026-12-07 with Ashe's OK; Vercel production deployment succeeded (https://avwforms.vercel.app, pushes to main auto-deploy). No real HubSpot submission tested yet.

**Why:** parts AVW manufactures usually have no buy-side account, and the locked blank field blocked submission.

**How to apply:** check git log/status first to see whether this has since shipped.

Verified 2026-12-07: the live form at https://avwforms.vercel.app/forms/ecn_form serves the new code. Rollback = revert 0766d64.

Open to-dos:
- NEXT: Ashe to submit one real CEP > Make > Update GL Account Mapping request with buy-side blank and confirm the ticket lands in HubSpot. "Unable to submit" probably means HubSpot still requires the buy-side fields.
- Confirm the HubSpot form does not mark buyside_account / updated_buyside_account as required (no HubSpot env locally, not checked).
- Sell-Side Account is also locked and required, so parts with none in QuickBooks get stuck; raised with Ashe, no decision yet.
- Local `main` has diverged from origin/main (157 ahead, 180 behind); do not work from or push it before reviewing.
- A git stash holds an obsolete Thanksgiving greeting print-CSS line; asked Ashe whether to drop it.
