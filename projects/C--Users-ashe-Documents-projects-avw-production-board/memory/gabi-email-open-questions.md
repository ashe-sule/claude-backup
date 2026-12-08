---
name: gabi-email-open-questions
description: "Running list of Ashe's and Claude's confusions for the next email to Gabi, plus where JobBOSS records received parts and dropships (2026-12-08)"
metadata:
  node_type: memory
  type: project
  originSessionId: 60715945-ac62-4386-a4f4-d0b4768de12e
  modified: 2026-12-08T15:48:17.522Z
---

On 2026-12-08 Ashe asked that BOTH Ashe's confusion and Claude's be noted as we go, because an email to Gabi will be sent. The full list is in the repo: NOTES-FOR-GABI.md, section "Approve → Mike → shipping" (A1–A3 = Ashe's questions, M1–M10 = Claude's). The email was DRAFTED on 2026-12-08 as EMAIL-DRAFT-GABI-2.html (18 numbered questions with our assumption and an answer column; 1-4 matter most). Not sent: Ashe reviews and sends it. When answers come back, match them by number.

Ashe's confusions: what Approve does; how Mike knows an order is to be shipped; whether "nothing to make" means Mike ships immediately.

JobBOSS check (read-only, 2026-12-08), for building Mike's cards:
- Received parts: vw_SOLnRelPOActionStatus.PO + POLn → PO_Detail (PO, Line) → SUM(Source.Act_Qty) by PO_Detail = received; POLnDueDate = expected. Reliable for the 115 of 260 unshipped Buy lines that have a PO; the other 145 have none.
- Stock: Material_Location.On_Hand_Qty is NOT trustworthy for Location_ID 'SHOP' (mostly exactly 500). Don't show it as "in stock".
- Dropship: PO_Header.Drop_Ship_Customer filled = PO ships to the customer (97 of 97 matched the SO customer). Better than the item-type rules in [[gabi-dropship-list]] once a PO exists.
- 50% down: 0 of 12 such open orders had shipments, which suggests paid in full is required. Not confirmed by Gabi.

Mike's cards were built on these findings on 2026-12-08 (local, see [[project-status]]); Gabi and Mike still have to confirm the rules.

**Why:** Ashe wants nothing lost between the chat and the email.
**How to apply:** Add each new confusion to NOTES-FOR-GABI.md as it comes up; draft the email from it when Ashe asks. See [[project-status]] and [[gabi-meeting-feedback]].
