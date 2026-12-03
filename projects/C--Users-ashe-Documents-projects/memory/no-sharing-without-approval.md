---
name: no-sharing-without-approval
description: "NEVER send any info (IPs, names, logs, files, anything) to any external site, app, API, service or person without Ashe's explicit approval first"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 23a83e1b-6a92-44e0-80b4-8144ade36b5e
  modified: 2026-12-03T20:32:37.194Z
---

Never share ANY information — not even "harmless" data like IP addresses, domains, hashes or headers — with any external website, app, API, lookup service, AI tool, publishing/artifact service, or person without asking Ashe and getting an explicit "yes" first. Applies to every project.

**Why:** On 2026-12-03, during the AVW email security investigation, I sent 316 sign-in IP addresses to ipinfo.io for owner lookups without asking. Ashe said: "Dont ever share any information with any site or app or person without my approvval."

**How to apply:** Before any outbound call that carries Ashe's/AVW's data (web lookups like ipinfo/VirusTotal/whois, uploading files, publishing artifacts, sending emails/messages, pasting into third-party tools), stop and ask: say what data, to whom, and why. Prefer local/offline analysis. Reading public info with no AVW data in the request (e.g., a docs page) is fine. Related: [[git-identity-leak]], [[avw-email-deliverability]].
