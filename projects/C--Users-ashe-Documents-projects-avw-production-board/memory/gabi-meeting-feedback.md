---
name: gabi-meeting-feedback
description: "Gabi's feedback from the board review meeting (pasted 2026-12-02) — requested changes, decisions, open questions"
metadata:
  node_type: memory
  type: project
  originSessionId: 7392fc6c-39ef-4325-b7f8-5cddf3231124
  modified: 2026-12-04T21:19:21.692Z
---

Meeting notes pasted by Ashe on 2026-12-02 (meeting was on or before that date). Decisions/requests:

- Only show orders with 50% down or paid in full (hide orders with no deposit).
- Shipping page: add an "In 3 weeks" column (so Overdue / This week / Next week / In 2 weeks / In 3 weeks).
- Shipping page: a faint calendar with today circled (she uses the Windows calendar in meetings and it blocks Trello).
- Due soon stays at 3 days. Use it to EMAIL Gabi reminders when an order is almost due.
- Shipped-in-full-but-open: not late (confirms P7). She wants the info, but not on the board.
- All SOs come in; Gabi sees a summary and approves what goes on the production board.
- Weekly meeting Tuesdays, done by 1:30pm: email Gabi a summary of every board change she made during the meeting.
- History: record who changed an SO in JobBOSS (audit JobBOSS user logs), and detect changes on each refresh, e.g. "Qty of line 1 changed, was 15 now 20", partial shipments.
- Production board "not useful right now".
- Board for Mike (shipping): Gabi moves ready orders into a queue: "Order palletized" → "Ready to ship". Column named "Palletized".
- Milos (production): a checkbox on each order line to mark production done. Checking needs a 4-digit PIN that each shop manager picks (users: Milos, Dane). A checked line drops off the view; unchecked lines stay; checked line stays on the "excel sheet" until JobBOSS marks it shipped.
- DECIDED 2026-12-02 (Ashe): Mike's ship queue has 3 columns, Approved → Order palletized → Ready to ship. Gabi AND Mike can move cards. Gabi's Approve button covers "only 50% down / paid in full", so no separate deposit filter is needed.
- DECIDED 2026-12-04 (Ashe): only Gabi approves (not Mike). Mike's login uses a 6-digit code, not a password. Column name "Order palletized" is fine. Built, see [[project-status]].
- DECIDED 2026-12-04 (Ashe), PIN checkboxes: the Production list shows only APPROVED orders, MAKE lines only. The "excel sheet" = the Shipping page + its Excel/CSV download (done lines show there until shipped); Gabi has not confirmed this yet. Milos and Dane each get a code login like Mike and pick their own 4-digit PIN on the Account page.
- Gabi will send a list of dropship items (feeds the Purchasing suggestion, P4).
- Work with Engineering on finding the correct drawings.
- DECIDED by Ashe 2026-12-02: the "drawings" the shop means are the pictures in T:\Job Boss\IMAGES, NOT the PDFs in L:\Drawings. This replaces the old decision D3 (L:\Drawings only). The IMAGES folder holds pictures only (no drawing PDFs; its PDF subfolder has just one report).
- (Added by Ashe 2026-12-02) Filter or sort orders by the date Accounting released them, newest first. The data already has `released_at` (connector/jobboss.mjs uses MinReleaseDate, the earliest release among the lines). DECIDED 2026-12-02: use the NEWEST release date, so the connector must switch to the max release date.
- DECIDED 2026-12-02: the Tuesday meeting starts at 1:30pm and the summary email must arrive by 2:10pm. My assumption is that it covers Gabi's changes from 1:30 to 2:10pm; Ashe has not confirmed this yet.

**Why:** These replace placeholders P1–P12 and set the next build scope. See [[project-status]].
**How to apply:** Ask Ashe to approve before building any item. Open questions are listed in [[project-status]].
