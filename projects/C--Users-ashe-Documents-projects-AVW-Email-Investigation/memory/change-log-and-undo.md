---
name: change-log-and-undo
description: "Where every AVW change since 3 Dec 2026 is logged and how to undo it (rollback.ps1 per evidence folder, PROJECT-LOG.md)"
metadata:
  node_type: memory
  type: reference
  originSessionId: 05fc8812-7b60-4c9b-8ad1-384745aff4d3
  modified: 2026-12-10T17:48:35.179Z
---

Full chronological log of every change, decision and open item: `C:\Users\ashe\Documents\projects\AVW Email Investigation\PROJECT-LOG.md`. Read it first when Ashe asks to undo something or asks "where did we stop?". Keep it updated after every change.

**Undo rule:** each change has `evidence\<change-folder>\rollback.ps1`. Run only the needed lines in Windows PowerShell 5.1. Exchange lines need Connect-ExchangeOnline; Graph lines need Connect-MgGraph; AD lines use ADSI. Never run EXO and Graph in the same process ([[workflow-preferences]]).

**Change folders, newest first:**
- change-caremove-20261209-133755: Parts@ removed from the AD-only block CA (now 15 users, report-only). Verified. Undo with rollback.ps1.
- change-r05kb4-20261209-1446 (9 Dec 14:46): R-05 transport rule got the 3 KnowBe4 IPs as exceptions (14 -> 17), still Audit mode. Undo with rollback.ps1.
- change-phishsim-20261210-114802 (10 Dec 11:48): KnowBe4 Advanced Delivery phish-sim rule added (psm/training.knowbe4.com + KnowBe4 IPs). Verified. Undo with rollback.ps1 (Remove-ExoPhishSimOverrideRule).
- change-qallow-20261210-110620 (10 Dec 11:06): AVWEquipment-Custom-Quarantine AllowSender -> False (other perms unchanged). Verified. Undo with rollback.ps1.
- change-spamtag-20261210-105555 (10 Dec 10:55): Default anti-spam Spam tag -> AVWEquipment-Custom-Quarantine (no user self-release). Verified. Undo with rollback.ps1.
- change-cablock-20261210-0907 (10 Dec 09:07): CA e9a784b7 "Block cloud sign-in - AD-only accounts" switched ON (enforced), 15 users. Verified. Undo with rollback.ps1 (back to report-only).
- change-fwdnina-20261209-145848 (9 Dec 14:58): Nina@ removed from "Allow Forwarding" rule (now Parts, ashe, techsupport). Verified. Undo with rollback.ps1.
- change-guests-20261209-1330: deleted 7 guests (NIU student + 6 never-accepted), verified gone. Student rollback in the folder; the 6 must be restored via Entra Deleted users (their evidence was overwritten).
- change-cablock-20261209-1320: CA e9a784b7 is now "AD-only accounts" with 16 users, report-only. Verified. Undo with rollback.ps1 (back to Admin only).
- change-delete-20261209-1227: deleted the MeetingsWithAroon Bookings mailbox (cloud-only). Restore from Deleted users by ~8 Jan 2027; Bookings data may be lost.
- change-audit-20261209-1224: mailbox auditing ON for 5 rooms + the Discovery mailbox. Verified. Undo with rollback.ps1.
- change-spambcc-20261209-1218: Default outbound spam policy BCC is ON, copies to security-alerts@ only. Diff verified (only 2 fields changed). Undo with rollback.ps1.
- change-psmuser-20261209-1204: psmuser removed from Domain Admins and added to ADSyncAdmins on V-WIN-2022 (already a local admin there). Verified live. Undo with rollback.ps1 (AD line first).
- change-admincloud-20261209-1127-CA: new CA policy "AVW - Block cloud sign-in - Admin (AD-only account)", id e9a784b7-a6a4-486b-b3eb-512704c7b09a.
  - Targets only Admin@ (c6dbf708), all apps, Block, REPORT-ONLY.
  - Undo with rollback.ps1 (Graph DELETE).
  - The 1115-Mailbox-whatif folder is a dry run only: Admin@'s entry on Mira is DENY, so nothing was removed.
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
