---
name: project-status
description: "AVW email/security investigation status as of 2026-12-03 — what's done, what's open, open questions"
metadata:
  node_type: memory
  type: project
  originSessionId: 05fc8812-7b60-4c9b-8ad1-384745aff4d3
  modified: 2026-12-08T22:42:19.662Z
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
- DONE 2026-12-04 07:55: script 14 ran, all 27 steps OK.
  - 11 accounts disabled in AD, plus all 12 blocked in Entra and signed out.
  - Tati, liv and diaz signed out (they had password only). They must register MFA at next sign-in.
  - Evidence and rollback.ps1 are in evidence\change-nomfa-20261204-0755.
- APC's AD display name is "AVW Parts Customer": watch for complaints from a parts portal.
- The "MFA for all users" policy excludes three accounts:
  - AVW_BGA_EME_COMPANY (break-glass Global Admin, an intended exclusion)
  - reports@ and updates@ (SMTP service accounts, item #21)
- None of these 15 signed in during the 7 days before 3 Dec.
- Still open: service-account review (what each is used for).

**Lockout (#3) discussion 2026-12-04:**
- Ashe says locking a user on the server also locks them in M365, which suggests pass-through auth (PTA, not confirmed yet). That means cloud failures can count against AD.
- Plan agreed in principle, not yet approved to run:
  1. Entra smart lockout first: 8 tries, 16-minute lock (currently default 10 tries / 60 s; no custom "Password Rule Settings").
  2. Then AD lockout: 20 tries / 15 min / reset counter after 15 min.
- Read-only pre-check done 2026-12-04 08:20 (scripts\15a-lockout-precheck.ps1, evidence\lockout-precheck-20261204-0820). Results:
  - NO pass-through auth: the agent is not installed on sync server V-WIN-2022. So it's Password Hash Sync, and cloud failures do NOT touch the AD lockout.
  - Ashe's "lock on server = locked in M365" is probably about disable syncing, not lockout.
  - Only DC: v-Server.avw.local.
  - Policy now: threshold 0, duration and window 30 min (inactive), min length 8, max age 180, complexity on. No fine-grained password policies.
  - Only Marty had bad passwords in the last 24h (2).
- Marty's 2 bad AD passwords at 04 Dec 05:04 can't be traced to a device: the v-Server Security log has NO 4771/4776/4625 events, so logon-failure auditing is off. The log is also full (20 MB, only ~16 h of history).
  - Marty's AD password was last set 3 Dec 09:17 (our reset). Likely his own device still using the old password.
  - TODO: turn on failure auditing and enlarge the log (1 GB) alongside the lockout change.
- New recommendation: AD 10 tries / 15 min / 15 min via Default Domain Policy (GPO, not direct LDAP). The cloud smart-lockout change is now optional.

**Gabriela + Danka attempts (UAL, 5 Oct - 3 Dec), from evidence\tenant-review-20261203-1212\ual-logins-90d.json:**
- Gabriela: 914 failed from other locations (870 IPs). Danka: 2177 (2032 IPs). Mostly US/GB residential IPs: a slow, rotating-IP password attack.
- About 87% were stopped by smart lockout (IdsLocked). Only 127 (Gabriela) and 196 (Danka) reached the password check; peak was 2-3 per 15 min.
- So an AD lockout at 20 would NOT lock them. Both have MFA. All successful sign-ins came from the office IP or US mobile/home carriers (no sign of compromise).
- The 3 Dec spray check missed this because each IP tries only once or twice.

**Cloud batch 3 (approved 2026-12-04), scripts\16-cloud-batch3.ps1, handed to Ashe to run:**
- Discovery: which mailbox AVW Portal Mailer (appId a84a8007) sends from (UAL Send, 90 days). Then step 16b locks it via Exchange RBAC for Applications (same as AVW Visitor) and removes its tenant-wide Graph Mail.Send.
- Changes:
  - Block users from creating apps and tenants.
  - Block user app consent (admin-consent workflow is on, with reviewer user c4fa072f).
  - MailTips on.
  - First-contact safety tip on.
  - Outbound spam notifications go to security-alerts@.
- Ashe said NO for now to: guest invite restriction, SharePoint Anyone-link changes, Teams lobby.
- Run 2026-12-04 08:59 (evidence\change-batch3-20261204-0859):
  - D1 OK: Portal Mailer sends as **updates@avwequipment.com** (113 mails, facilities work-request portal; last 2 Dec).
  - C3 OK (external-recipient MailTip turned on). C5 OK (both outbound policies notify ashe@ and security-alerts@).
  - C4 skipped every policy (bug: RecommendedPolicyType is 'Custom' on custom policies).
  - Graph failed: the ExchangeOnlineManagement 3.11 and Graph 2.42 MSAL clash in one PS 5.1 session (RefreshCacheAsync TypeLoadException).
  - Rollback written by hand from the transcript.
- DONE 2026-12-04 09:03 via scripts\16r-cloud-batch3-rerun.ps1 (evidence\change-batch3r-20261204-0903, rollback.ps1 is there):
  - C4: first-contact tip ON (Office365 AntiPhish Default).
  - C1: app and tenant creation OFF.
  - C2: user consent OFF (Teams/chat RSC owner-consent kept). App requests go to ashe@ as the only reviewer.
- Batch 3 is complete.
- RULE: never connect EXO and Graph in the same 5.1 process; run the Graph part in a child process.
- 2026-12-04: Ashe approved the Portal Mailer lock. Script scripts\17-lock-portal-mailer.ps1 written and handed over (Graph lookup child, then EXO RBAC scope on updates@, test, then Graph child removes the wide Mail.Send). Check evidence\change-portalmailer-*.
- Run 09:31 (evidence\change-portalmailer-20261204-0931):
  - Exchange part OK: SP registered, objectId e116f4c9-08fd-42c4-84ab-53cc1253ff97; scope and role assignment created; test updates@ True, ashe@ False.
  - Script bug: InScope comes back as the string "False", which the script treated as true, so it stopped. Fixed with string compare.
  - The wide Graph Mail.Send (assignment yfQW4f0IxEKEq1PMElP_lxk4twhBFjBPioXf1iJo18Q) is still there.
  - Next: Ashe runs `17-lock-portal-mailer.ps1 -Part GraphRemove -Out <that folder>`, then tests the portal about 2h later.
- DONE about 09:40: step 3 removed the wide Graph Mail.Send. Portal Mailer can now send only as updates@ (P1 #6 complete).
  - Open: Ashe to test a portal work request around 11:40; if mail fails, run rollback (Graph line first).
- (was) NEXT: 16b, lock Portal Mailer to updates@ (RBAC for Applications + remove Entra Graph Mail.Send). Needs Ashe's OK. The SP object id isn't in the evidence, so look it up at runtime.

**Ashe's corrections to the report (2026-12-04):**
1. The HR/Jasmina/Viviana junk-mail issue has NOTHING to do with the phishing. Never present it as how the incident was found; keep it as a separate issue.
2. Start the report/story on **2 Dec** (the phishing blast). The 19 Oct initial compromise goes in as an investigation finding, not the opening.

**Request 2026-12-04: alert on successful sign-in from an unusual location.**
- Data (30 days): 4,037 successful sign-ins, 63 users. 46 users and 140 IPs are outside the office IP 50.218.74.54, so an "office-only" rule would flood.
- Marty's normal: office, Cox home Las Vegas/Henderson NV, T-Mobile phone. Zac's normal: Overland MO (Spectrum 2600:6c40).
- The attacker's sign-ins were US datacenters (Plano TX servinga, Secaucus NJ Hyonix), so country and state rules would MISS them. Use a per-user known network (ASN) list.
- Proposed: free watcher script (Graph beta signIns, interactive + non-interactive, ASN + country, every 15 min, email ashe@ + security-alerts@), or Entra ID P2 risk detections (paid).
- DECIDED 2026-12-04: Option A (free watcher) on **V-WIN-2022**. Phases:
  1. 18a baseline, read-only. Written and handed to Ashe. Output: evidence\signin-baseline-*\baseline.json + baseline-review.csv for Ashe to review.
  2. App "AVW Sign-in Watch": certificate in V-WIN-2022 LocalMachine\My; Graph AuditLog.Read.All + Directory.Read.All; Mail.Send via EXO RBAC scoped to security-alerts@ only.
  3. Watcher: module-free REST + cert JWT, scheduled task as SYSTEM every 15 min. Alert on a successful sign-in with a new ASN or a non-US country. Email ashe@ + security-alerts@.

**Request 2026-12-04: restrict allusers@avwequipment.com.**
- Only Jasmina, Ashe, Lauren and Viviana may send; outside senders blocked.
- Saved traces show the 2 Dec phish from Marty went to allusers@, and Jasmina sends to it regularly.
- scripts\19-restrict-allusers.ps1 written: it detects the group type; for an AD-synced group it sets authOrig + msExchRequireAuthToSendTo in AD, otherwise uses Set-*Group in EXO. Handed to Ashe; not run yet.
- 2026-12-04 PM: Ashe asked to ADD 8 senders: ilya, danka, mira, scottg (Scott Grajeda), maja, gabi (= Gabriela@, no gabi@ alias exists), jennie, nina (Angelina Djordjevic).
  - Script 19 now takes -Senders "a,b,..." and REPLACES the whole list.
  - DONE 12:40: authOrig is now 12 users (evidence\change-allusers-20261204-1240).
- 18a baseline v3 (run 12:29) is resuming fine: at 12:45, 30 interactive days + 3 non-interactive days are cached.
- DONE 11:13: AD-synced DL, authOrig set to the 4 users. Require-auth was already True. Test once sync has run (~11:45).
- 18a baseline first run (11:17) FAILED: "A task was canceled" (Graph 100 s timeout on a 30-day query).
  - Fixed: per-day windows, $top=500, errorCode filtered client-side, 6 retries with backoff, Set-MgRequestContext -ClientTimeout 300.
  - Ashe to re-run it.
- Second run (11:32) got through 30 days interactive, then non-interactive was throttled ("Too many retries") after 62k rows and lost everything.
  - Fix v3: per-day CSV cache in evidence\signin-baseline-cache (re-runs RESUME), $select to cut payload (falls back if refused), 10 tries with up to 300 s backoff, 0.7 s between pages, non-interactive cut to 7 days (about 25k rows/day).

**18a baseline DONE (evidence\signin-baseline-20261204-1229): 72 users, 152 user+provider pairs, 13 flagged.**
- Marty's attacker networks (ASN 931 Secaucus, ASN 219399 Plano/Dallas incl. new IP 95.133.229.238) were active on 2 Dec only and are excluded.
- "WeveAgave" app is used company-wide from the office, so it's benign.
- The office IP sits on Comcast ASN 7922.
- NEW, needs Ashe to confirm:
  - **Danka**: Costa Rica (200.5.58.172, ASN 263762), 81 sign-ins on 4 Dec 04:53–16:48Z. Windows laptop apps; her phone shows Hallsville TX on Verizon (likely roaming).
  - **Dane + Velimir**: Vilnius, Lithuania, both on the same IP 88.216.164.206 (ASN 33922), from 3 Dec 22:15Z. Phones and mail; their phones also show Chicago T-Mobile (likely roaming).
  - **Scott**: Westminster CO, 8.48.69.111, 2 Dec 16:55Z, Apple Internet Accounts. 3 minutes after the attacker first used Marty, so suspicious.
  - Minor: mariad Virginia Beach ASN 46475 (18 Nov); zac Valparaiso IN AT&T; nick Chicago Verizon. Synnex guest accounts (Zscaler) and the NIU student guest should be excluded from the watcher.

- Ashe CONFIRMED (4 Dec PM): all flagged locations are genuine travel (Danka CR, Dane+Velimir LT, Scott CO 2 Dec, mariad VA, etc.). They stay in the baseline.
- Phases 2+3 built and handed to Ashe, not run yet:
  - scripts\18-signin-watch.ps1: the watcher. Cert JWT, no modules, state/approved/log files, 24 h dedupe, daily check-in after 7 am, -Test and -ApproveUser/-ApproveAsn.
  - scripts\18b-setup-signin-watch.ps1 does four things:
    1. remote cert on V-WIN-2022
    2. Graph app in a child process
    3. EXO RBAC scoped to security-alerts@
    4. copy files to C:\ProgramData\AVW-SigninWatch, task \AVW\AVW Sign-in Watch (SYSTEM, every 15 min), -Test email
  - Ashe's PC account got "Access denied" on WinRM/C$ to V-WIN-2022, so 18b prompts for a domain admin credential.
- **LIVE 4 Dec ~14:30 CT.**
  - All 4 steps OK. Test email received. 24k sign-ins over 24 h, 0 unusual. App e2c8ce8f-e2ba-43f5-96a1-1b505bae2599.
  - Open: the V-WIN-2022 local time is 2 h behind CT (likely Pacific time zone; UTC is right, since the token worked). Email times are labelled "Texas" and the 7 am check-in actually runs about 9 am CT. Ask Ashe whether to fix the server time zone or the script.
  - Open: confirm the first SYSTEM run (daily check-in email should arrive).
  - Zac's Valparaiso IN / AT&T sign-in (1 Dec) was confirmed genuine by Zac. Closed.
  - **Renewal due by ~Nov 2028:** the watcher certificate expires **4 Dec 2028**. Re-run 18b to make a new one. Told Ashe.

**Session 2026-12-08:** only a helpdesk question, Goran's Excel merge conflict (open, see [[goran-excel-merge-conflict]]). No investigation work or system changes; the 4 Dec open list below was not reviewed.

**WHERE WE STOPPED (end of session 2026-12-04):**
- Last output: report\AVW-Security-Hardening-Timeline-2026-12-04.pdf/.html.
  - 2 pages, AVW logo, "Prepared by Ashe Sule" (no "IT Manager").
  - Timeline: 2 Dec = attack + same-day response (Ashe says the first fixes were on 2 Dec), 3 Dec = investigate/verify, 4 Dec = lockdown.
  - The final short email to Lauren was given in chat; Ashe to send it with the PDF attached.
- Open next session:
  1. Portal Mailer live test (updates@ email arrives?).
  2. allusers@ bounce test.
  3. First Sign-in Watch daily check-in arrived?
  4. V-WIN-2022 time zone: Ashe DECIDED to change it to Central (Chicago). DONE 15:49: it was Pacific, now Central. Only updater tasks have fixed times there. Closed.
  5. Should PROJECT-LOG dates for the "03 Dec" changes be corrected to 2 Dec? (asked, no answer)
  6. Optional: an "add attacker network" command for the watcher (offered).
  7. Then P1s: passkeys / compliant-device CA, AD lockout + auditing, Admin/psmuser.
  8. Dates: ~10 Dec R-05 enforce, ~2 Jan guest-restore window ends, ~3 Jan DMARC reject.

**DMARC reports (2026-12-04):**
- rua -> dmarc-reports@ is live. Ashe still sees the reports via Full Access automapping, and some late reports went to the old address.
- Ashe DECIDED to keep seeing them ("tells me my account is still live"). No change.

**Management report 2026-12-04:** report\AVW-Security-Incident-Report-2026-12-04.pdf (6 pages; made from HTML with headless Edge, because reportlab and poppler aren't installed). Ashe also asked for an email to Lauren (role unknown, probably management) summarising the incident, with the PDF attached.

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
