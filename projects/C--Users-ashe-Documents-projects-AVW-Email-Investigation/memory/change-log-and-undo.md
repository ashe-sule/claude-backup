---
name: change-log-and-undo
description: "Where every AVW change since 3 Dec 2026 is logged and how to undo it (rollback.ps1 per evidence folder, PROJECT-LOG.md)"
metadata:
  node_type: memory
  type: reference
  originSessionId: 05fc8812-7b60-4c9b-8ad1-384745aff4d3
  modified: 2026-12-04T21:50:10.017Z
---

Full chronological log of every change, decision and open item: `C:\Users\ashe\Documents\projects\AVW Email Investigation\PROJECT-LOG.md`. Read it first when Ashe asks to undo something or asks "where did we stop?". Keep it updated after every change.

**Undo rule:** each change has `evidence\<change-folder>\rollback.ps1`. Run only the needed lines in Windows PowerShell 5.1. Exchange lines need Connect-ExchangeOnline; Graph lines need Connect-MgGraph; AD lines use ADSI. Never run EXO and Graph in the same process ([[workflow-preferences]]).

**Change folders, newest first:**
- change-timezone-20261204-1549: V-WIN-2022 time zone Pacific to Central. To undo, rollback.ps1 sets 'Pacific Standard Time' (needs a domain admin credential).
- change-signinwatch-20261204-1419: AVW Sign-in Watch.
  - Contents: cert on V-WIN-2022; app e2c8ce8f-e2ba-43f5-96a1-1b505bae2599 with read-only Graph; EXO RBAC scoped to security-alerts@; task \AVW\AVW Sign-in Watch.
  - Undo with rollback.ps1, in this order: Exchange lines, then Graph DELETE, then the server task/files/cert. Server lines may need -Credential.
- change-allusers-20261204-1240: allusers@ senders expanded to 12. rollback.ps1 restores the 4-person list.
- change-allusers-20261204-1113: allusers@ (AD group CN=All Users,OU=Distribution Groups,OU=MyBusiness) restricted to 4 senders via authOrig. To undo, rollback.ps1 clears authOrig (AD).
- change-portalmailer-20261204-0931: Portal Mailer locked to updates@ (EXO RBAC scope). Wide Graph Mail.Send removed. To undo, run the Graph re-grant line at the bottom of rollback.ps1 FIRST, then the Exchange lines.
- change-batch3r-20261204-0903: C4 first-contact tip, C1 no app/tenant creation, C2 no user consent.
- change-batch3-20261204-0859: C3 MailTips, C5 spam-block notifications.
- change-nomfa-20261204-0755: 12 accounts disabled, Tati/liv/diaz signed out.
- change-batch2-20261203-1425: 11 guests deleted (restore by ~2 Jan 2027).
- change-batch2-20261203-1422: Global Admin removed from elizabeth and psmadmin.
- change-batch2-20261203-1319: Michael and Alexandra disabled.
- change-batch1-20261203-1152: R-03, R-05 (audit), R-12.
- change-alerts-b-20261203-1144: 5 alert policies.
- change-alerts-20261203-1140: security-alerts@ mailbox and Ashe's inbox rule.
- change-outbound-limit-20261203-1137: 100 external recipients/hour (before 0). No rollback file.
- containment-20261203-1117..1119: Marty/Scott reset (not reversible).
- R-04 MX = Mimecast only was a DNS change Ashe made at Network Solutions.

Related: [[project-status]]
