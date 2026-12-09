---
name: verify-dont-assume
description: "Ashe's rule (2026-12-09) - verify every suggestion/claim against evidence or official docs; never assume, on any task"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 63920c0c-13d0-45ec-b3ea-99a61392116c
  modified: 2026-12-09T16:40:07.473Z
---

Ashe said on 2026-12-09: "everything you have suggested, i need you to check and not assume for anything no matter what we are working on."

**Why:** this is a live production tenant (AVW). Ashe acts on what Claude says, and wrong assumptions could break mail flow, sync or access.

**How to apply:**
- Before stating any fact (what an account does, what a change affects, licence needs, prices, Microsoft behaviour), check it in the evidence files, a read-only command or official docs (Microsoft Learn, vendor docs).
- Cite where it came from.
- If something can't be verified yet, label it "NOT VERIFIED" and say how it will be checked (e.g. the script pre-check). Never present it as fact.
- Scripts must verify their own assumptions at runtime: pre-check, then stop if wrong.
- Applies to every project and every topic, not just security.

Related: [[workflow-preferences]], [[project-status]]
