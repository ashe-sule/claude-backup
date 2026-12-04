---
name: workflow-preferences
description: "How Ashe wants to work on AVW changes (approval, saving every 30 min, Windows PowerShell, scripts with rollback)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 05fc8812-7b60-4c9b-8ad1-384745aff4d3
  modified: 2026-12-04T15:09:26.794Z
---

- **Save often:** Ashe asked (2026-12-04) for everything to be saved **every 30 minutes**, and after every change, decision or answer. Update [[project-status]], [[change-log-and-undo]] and the project's PROJECT-LOG.md.
  - **Why:** Ashe wants to come back later and have Claude undo or continue anything without losing context.
  - **How to apply:** save as you go. A 30-min in-session reminder (cron) was set up 2026-12-04; it only runs while a session is open.
- **Approval:** ask before every change. Read-only checks are fine to run. Ashe often asks "explain X" or "show me a sample" before approving, so offer a visual preview (artifact page) for user-facing changes.
- **Scripts:** Ashe runs change scripts in **Windows PowerShell 5.1** with interactive sign-in. Always include before/after, a verify step, rollback.ps1, `-WhatIf`, and an ASCII-only file.
  - Never connect EXO and Graph in one 5.1 process; run Graph in a child powershell.exe.
  - Graph can't run from Claude's background shell. EXO device-code can.
- **Style:** short, friendly, bullet points, simple tables, emojis OK. Explain the "why" in plain words with an analogy.
