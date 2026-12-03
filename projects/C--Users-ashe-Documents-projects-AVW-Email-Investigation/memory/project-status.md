---
name: project-status
description: "AVW email/security investigation status as of 2026-12-03 — what's done, what's open, open questions"
metadata:
  node_type: memory
  type: project
  originSessionId: 05fc8812-7b60-4c9b-8ad1-384745aff4d3
  modified: 2026-12-03T22:52:46.444Z
---

AVW Email Investigation (rebuilt from project files 2026-12-03; no memory was saved during the 3 Dec session).

**Done 2026-12-03** (scripts 01–11, evidence + rollback.ps1 per change under evidence\):
- Phishing/BEC hit only Marty and Scott (19 Oct, Marty again 2 Dec). Both contained: password/sessions/MFA reset, attacker inbox rules removed, Marty unblocked from sending.
- Whole-tenant compromise review (all users, 90 days): no other compromised accounts found.
- Security alerts go to the "AVW Security Alerts" mailbox. 5 new alert policies added. Outbound limit set to 100 external/hr.
- R-03 EXTERNAL banner can't be faked. R-04 MX is Mimecast only. R-05 "via Mimecast" rule is in AUDIT mode. R-12 DMARC reports go to dmarc-reports@.
- Michael@ and Alexandra@ disabled. Global Admin removed from Elizabeth and psmadmin. 11 stale guests deleted (restorable until ~2 Jan 2027).
- Deep audit of AD, M365 and Secure Score done (82.5%).
- Reports: report\AVW-Security-Summary-2026-12-03.html (plain-English) and report\AVW-Email-Investigation-Report.html (technical).

**Health check 2026-12-03 (script 13, read-only):**
- Evidence is in evidence\health-20261203-1643 (Entra) and the earlier health-* folder (Exchange).
- All of today's fixes are still in place. MX and DMARC are good. Quarantine and Defender are catching threats: 282 phish/spam in 7 days, none released.
- Safe Links: 566 clicks scanned, 0 bad.
- All 3 MFA Conditional Access policies are enforcing. 0 password-only sign-ins, no foreign successful sign-ins, no password spray.
- Scott: attacker still trying from GB, Jordan and Seychelles (Azure Portal and AAD PowerShell), all blocked by smart lockout. Many failures from his own US devices, probably still using the old password.
- Forwarding: techsupport@ and Parts@ forward to *.hs-inbox.com (HubSpot inbox), probably legit, needs Ashe to confirm.
- "Block legacy auth" Conditional Access policy got 0 hits: no legacy attempts were seen.
- Gaps: risky users need Entra ID P2 (not licensed). DMARC reports not arrived yet (check 4-5 Dec). R-05 has 0 hits so far (too new).
- 31 users still have no MFA. Secure Score still 82.5%.
- Running Graph from Claude's background shell fails (device code times out after 120s; no window for a WAM pop-up). Ashe runs Graph scripts in Windows PowerShell 5.1 (Ashe thinks pwsh 7 isn't installed, although Claude's shell runs pwsh 7.7 from WindowsApps; Graph module 2.42 is in 5.1).

**Decision 2026-12-03 (P1 #5):**
- Ashe approved disabling 12 no-MFA accounts: APC, avwitsupport, JBTest, Laser, Ljiljana, miguelm, Purchasing, Shop, Slavko, testmuh, testuser and MeetingsWithAroon.
- 11 of them live in on-prem AD (synced), so they must be disabled in AD. MeetingsWithAroon is cloud-only.
- Tati, liv and diaz: force MFA setup (revoke sessions; the "all users" MFA policy makes them register).
- Service accounts: report only, change nothing.
- Script: scripts\14-disable-nomfa-force-mfa.ps1, written and handed to Ashe to run in Windows PowerShell. Check whether it ran (look for evidence\change-nomfa-*).
- None of these 15 signed in during the 7 days before 3 Dec.
- Still open: service-account review (what each is used for).

**Next / open P1s (each needs Ashe's approval):**
- "Admin" account (2013 password, Kerberoastable, synced, no MFA)
- psmuser Domain Admin
- AD lockout threshold is 0
- Passkeys for admins
- 31 accounts with no MFA
- AVW Portal Mailer can send as anyone

**Dates:**
- ~10 Dec 2026: switch the R-05 rule from audit to enforce.
- ~3 Jan 2027: move DMARC to p=reject.

**Open questions for Ashe:**
- Safe list of 12 accounts to disable, plus Tati, liv and diaz.
- What uses Admin and psmuser?
- The 19 Oct password changes: were they made by Bai?
- Scott VPN? Goran and Alan travelling?
- Trust Mimecast's ARC seal?
- Did AVW buy Windows 10 ESU?
- Viviana's Mimecast fix: screenshots or Chrome?
- Did the test alert arrive?
