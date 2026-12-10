---
name: gabi-meeting-2026-12-10
description: "Change requests from the Dec 10 2026 meeting with Gabi (notes sent to Ashe): L drive drawings back, gray-out done lines, queue/role changes, order PDF, sticky calendar"
metadata:
  node_type: memory
  type: project
  originSessionId: dffc009f-3186-4f4c-9a15-61d8355dc8a3
  modified: 2026-12-10T17:21:58.966Z
---

Notes from the Dec 10 2026 meeting (pasted by Ashe; author probably Lauren or Gabi). NOTHING built yet; Ashe has not approved a build.

- Done lines: GRAY OUT, don't remove.
- Drawings from the L drive again (reverses the 2026-12-02 switch to T:\Job Boss\IMAGES). Remove the "Drawing" column title. Rev needs a link to the drawing. "Get L drive linked to the cloud" = connector uploads L:\ PDFs (old scanDrawings code is in git before 34248cc).
- Ship queue: remove the "Approved" column. "Order palletized" is done by Dane/Milos. Mike Perkins reviews palletized orders and moves them to "Ready to ship". Add "Shipped, not closed" to Mike's board.
- Roles: Sales, Parts, Purchasing = view only (talk to Nina). Dane/Milos = view, click done, see drawings (+ palletized). Mike Perkins = only the shipping queue.
- PDF of an order.
- Shipping page: the calendar disappears on scroll; it must follow (sticky).
- Ashe to ask Michael Keefe about payment exports in AVW Forward.
- SO 18521 "was on hold": explains why it was never released for production (see [[project-status]]).

Ashe's decisions (2026-12-10, same day):
- KEEP the IMAGES picture column but REMOVE its "Drawing" header. Rename the "Rev" column to "Drawings": a link to the LATEST revision PDF from L:\Drawings.
- Make the Shipping calendar bigger (and sticky).
- Order PDF = the REAL production card (AVW Forward has a "ProdCardPrn" box), opened in an in-browser PDF viewer. Need a sample + where it comes from.
- Findings: L:\Drawings has 2634 PDFs; 189 of the 644 parts on open orders match (171 with a rev), 211 MB. The cloud DB is already 328 MB (pictures 92 MB, attachments 211 MB) and Neon's free plan is ~0.5 GB, so the PDFs won't fit: propose moving files to private Vercel Blob or a paid Neon plan.

**Why:** this replaces parts of [[gabi-meeting-feedback]] and the current queue design.
**How to apply:** confirm the open questions with Ashe before building; L drive vs IMAGES pictures is a reversal, so ask whether to keep the pictures too.
