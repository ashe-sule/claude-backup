---
name: project-status
description: "AVW email/security investigation + Zero Trust/Secure Score programme status (latest 2026-12-09) — done, open, decisions, questions"
metadata:
  node_type: memory
  type: project
  originSessionId: 05fc8812-7b60-4c9b-8ad1-384745aff4d3
  modified: 2026-12-10T23:26:34.288Z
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

**Session 2026-12-09: Zero Trust / Secure Score programme, Phase 0 (read-only, no changes).**
- Ashe pasted a big CISO brief (aim: Secure Score 90%+, Zero Trust, read-only first, approve every change, full deliverables A-L later).
- Output: report\AVW-ZeroTrust-Initial-Findings-2026-12-09.html (local only, sensitive). Built from the 3-4 Dec evidence.
- Score 82.5% on 3 Dec; est. ~86% after the 4 Dec fixes. Plan B gets ~91% with current licences; ceiling ~94% (needs P2/E5 for the rest).
- Licences: Business Premium 70 (62 used, 8 spare), E3 x5, EXO Plan 1 x3 (no P1, under CA), Purview Discover&Respond x6. No Entra P2.
- Top new findings: FIDO2 off; 1 break-glass only; hybrid hard/soft-match takeover blocks off; Backupify (Datto) app with huge permissions; old ExchangeServerApp full_access_as_app; 1 DC; LAPS 0; 64 Win10.
- scripts\21-security-baseline-refresh.ps1 written (READ-ONLY refresh, since 4 Dec). Waiting for Ashe to run it.
- Waiting on Ashe: run 21; what uses Admin/psmuser; is Backupify the live backup; is Exchange hybrid retired; approve Plan B (B1 B2 B4 B5); Teams lobby; break-glass #2 + hybrid block flags; R-05 enforce (~10 Dec); Mimecast read-only access.

**Ashe's answers, 2026-12-09:**
- psmuser = the account used to log in to the Entra Connect VM (V-WIN-2022). "Admin" = the main AD admin account (in daily admin use).
- V-EXCHANGE1 / Exchange hybrid is RETIRED, so ExchangeServerApp + the Exchange AD groups can be cleaned up (with approval).
- Asked where Backupify was seen: g-app-permissions / g-oauth2-grants. SP created 22 Apr 2026, owner tenant 8ebde5a4 (Datto). Still waiting: is it the live backup?
- Asked for an explanation of R-05 before the enforce decision.
- Refresh run 1 (evidence\baseline-20261209-1010), Graph part only: **Secure Score 85.4% (236.61/277) on 9 Dec**; 19 members have no MFA; 0 of 6 admins use a phishing-resistant method; 205 Entra devices, 0 managed or compliant; peer average 54%.
  - It stalled: PIM 400 (needs P2), plus a managedDevices bug (ownerType). Fixed: retry only on 429/5xx, managedDeviceOwnerType. Also added an R-05 audit-hit check (x-r05-hits.csv). Exchange part not run yet.
- NEW to confirm: app **"AV-WALDO Mail"** (appId 0e28a174), created 7 Dec 19:21Z, with a secret "AV-WALDO Vercel" (expires Dec 2027) and only Graph User.Read requested. Probably Ashe's Vercel project; ask Ashe.

**Ashe's decisions, 2026-12-09 (later):**
- AV-WALDO Mail is Ashe's own app (Vercel). Closed.
- APPROVED: psmuser goes from Domain Admin to local admin on V-WIN-2022 only.
  - scripts\22-psmuser-local-admin.ps1 written and handed over, not run yet.
  - It runs pre-checks first (is psmuser the ADSync connector account? any service or task runs as psmuser on V-WIN-2022/V-SERVER/V-JOBBOSS/V-VAULT?) and STOPS if so.
  - Then: add the local admin, remove from Domain Admins, remove from domain BUILTIN\Administrators. Supports -WhatIf; rollback.ps1 in evidence\change-psmuser-*.
- DECLINED for now: changing the "Admin" AD password. Don't push; re-raise only with the passkeys/AD work.
- Exchange hybrid clean-up, explained only (not approved yet):
  - ExchangeServerApp has full_access_as_app.
  - 4 "Exchange Server Auth Certificate" keys sit on the Microsoft "Office 365 Exchange Online" SP (the CVE-2025-53786 hybrid pattern). All 5 certs EXPIRED 30 Jul 2026, so it's low risk now; clean-up is hygiene.
  - Leave the AD Exchange groups/schema alone (synced recipients may need the Exchange management tools).
- R-05: Ashe asked to protect KnowBe4.
  - KnowBe4 IPs verified on 2026-12-09 (support.knowbe4.com article 203645138): 147.160.167.0/26, 23.21.109.197, 23.21.109.212.
  - scripts\23-r05-knowbe4-exception.ps1 adds them to R-05's exceptions and keeps Audit mode. Written, awaiting Ashe's OK/run.
  - The 3 Dec R-05 build already excepts the office IP 50.218.74.54 and myflexaccount 162.142.76.0/24 (a benefits provider that delivers direct = a "partner system" example).

**Verified on 2026-12-09 (full refresh evidence\baseline-20261209-1028 incl. Exchange):**
- Mail flow does NOT depend on psmuser.
  - Inbound: only "Mimecast to Microsoft 365" (partner, EFC on) and "SMTP Relay" (on-prem type, IP 50.218.74.54 = office, uses no account).
  - Hybrid connectors to/from 893c5ef4 are DISABLED.
  - psmuser mailbox: SMTP AUTH off, no forwarding, last cloud sign-in May 2026.
- Sync account: AD user MSOL_10b5d20be24a, created by Entra Connect on V-WIN-2022 (from its AD description). Script 22's pre-check confirms the live connector account.
- Script 22 now also adds psmuser to the ADSyncAdmins local group (Microsoft Learn: ADSyncAdmins is needed for the sync tools and upgrades).
- No compromise signs since 4 Dec:
  - 0 Defender alerts or incidents.
  - 0 foreign successful sign-ins.
  - 0 device-code sign-ins.
  - 0 attacker-like or external-forward inbox rules.
  - Sensitive directory changes are all Ashe's (Sign-in Watch, AV-WALDO, Graph CLI consent), plus Milos registering Authenticator from the office IP on 4 Dec 20:53Z (benign).
  - The "spray" WARN on the office IP = 5 typos across 4 users. The script threshold is too low for a shared office IP.
- Intune: 0 devices enrolled. Entra: 205 devices, 0 hybrid-joined. Device-based CA is a long road.
- R-05: 0 would-be rejects in 7 days. NOT yet proven the report captures audit hits, so I added a banner-rule control check to script 21; re-run to prove it.

**Main baseline = evidence\baseline-20261209-1028** (Ashe confirmed). 1010 is also complete; it differs only by the Intune bug and 1 message in the counts.
- VERIFIED, no compromise:
  - Set-Mailbox x6 were Microsoft system jobs (SPO arbitration mailboxes).
  - Outbound policy edits and Graph CLI consents were Ashe's.
  - Scott is still under a rotating-IP spray (US/GB/RO/CA/MX/AE, ~38 failures, all 50126/50053). Successes only from the office.
  - Scott's La Grange Park IL 50133 = his own home Comcast (in his baseline, 715 sign-ins); MU-SSO-Checkmarq isn't an AVW app.
  - 9 Dec 172.59.187.241 Chicago T-Mobile 50053 = unclear (failed either way).
- NEW verified risk: cloud user **Admin@avwequipment.com** (synced from AD "Admin").
  - Enabled, no licence, NO MFA registered, NOT excluded from "MFA for all users", password from 2013, last cloud sign-in 23 Feb 2026, has FullAccess to Mira@'s mailbox.
  - So anyone with the AD password could sign in and register THEIR OWN MFA.
  - Options (need approval): CA block for Admin@ in the cloud only (no AD impact), remove the Mira FullAccess, or remove it from sync.
- Ashe's personal Graph CLI delegated grant has write scopes (RoleManagement.ReadWrite.Directory, User.ReadWrite.All, Application.ReadWrite.All, AppRoleAssignment.ReadWrite.All, Policy.ReadWrite.Authorization). Hygiene item: trim later.
- Unresolved, so scripts\24-followup-checks.ps1 (READ-ONLY) was written:
  - Q1: who released 20 quarantined messages.
  - Q2: who the "Allow Forwarding" outbound policy (AutoForwardingMode=On) applies to.
  - Q3: 6 successful SharePoint sign-ins with client "Unknown" and CA notApplied from the office IP (legacy SPO auth?).
  - Q4: R-05 report control.
- Intune: 0 enrolled (confirmed, no error). Bai Wu has FullAccess to security-alerts@ and ittest@.

**Follow-up 24 results (evidence\followup-20261209-1102), verified:**
- Q1: 20 quarantine releases. 19 by ashe@, 1 by the system (a Smartsheet bulk email).
  - 18 of Ashe's were "Remember to take the Security Awareness Proficiency Assessment" from do-not-reply@avwequipment.com, flagged Phish (own-domain spoof). Probably KnowBe4 training notifications, but NOT VERIFIED: check the sender IP via message trace.
  - The other 2 were ncswash.com auto-replies.
- Q2: the "Allow Forwarding" outbound policy covers Parts@, techsupport@ (HubSpot, expected), ashe@ and Nina@. Ashe and Nina have no external forwarding today, so ask whether they still need it. DECIDED 9 Dec: ashe@ keeps forwarding; Nina@ to be removed (script 34 RUN 14:58, verified, DONE).
- 9 Dec ~15:05: script 23 KnowBe4 R-05 exception DONE (14:46). Next = R-05 proof: wrote read-only scripts\35-r05-proof-check.ps1 (live exception list + MessageTraceV2 FromIP CIDR check, 6h windows, flags 5000-cap). CIDR logic unit-tested in PS7 and 5.1. RAN 15:05 (evidence\r05proof-20261209-150551, 7d, no cap hit): 222 external msgs bypassed Mimecast. 196 = Microsoft system mail (142 quarantine@messaging.microsoft.com, 54 Office365Alerts@microsoft.com, + 2 Office365Reports) via Microsoft IPs -> ENFORCING R-05 NOW WOULD BLOCK QUARANTINE NOTICES + ALERTS. Rest ~26: direct-to-MX bypass (185.225.161.x marketing spam delivered: theequipmenthub, brackemfg, machinefactoryoutlet; soneden/hrcompliance/fineeng/useclearteam quarantined) + a few legit-looking (smartsheet 199.15.212.139, momentumcarwash 173.45.18.121, chicagosteelhockeyteam). Own-domain 846 = internal users/rooms (authenticated, R-05 FromScope n/a). Next: find a SAFE way to exempt Microsoft system mail (not all M365 IPs - attackers use M365 tenants); research before proposing. R-05 stays Audit. Ashe asked "does R-05 make sense": verdict given = yes in principle (real side-door gap), not as transport rule today; likely better = inbound connector restricted to Mimecast IPs (UNVERIFIED, research later); priority medium.
- 10 Dec: next = review report-only results of CA e9a784b7. Wrote read-only scripts\36-ca-reportonly-review.ps1 (beta signIns interactive+nonInteractive per policy user since 9 Dec 11:00, shows this policy's result). RAN 10 Dec 08:56 (evidence\ca-review-20261210-085633): 0 sign-ins (success or fail, interactive or non-interactive) for all 15 since 9 Dec 17:00Z; all-time lastSuccess: none except Admin (23 Feb 2026) and psmuser (18 May 2026). AVWUpdates@ (synced, never signed in) != updates@ (cloud-only, display "AvwUpdates", CA/MFA-excluded sender, NOT on block list). Ashe confirmed 10 Dec: updates@ sends mail from the distributor portal and more (critical; never block it). Verified live policy: updates@ id 7d6ef8c8 NOT in includeUsers, no groups/roles included. DONE 10 Dec 09:07: switched ON via script 30 -Enforce (evidence change-cablock-20261210-0907, verified state=enabled). Watch for any breakage reports 10-11 Dec. Secure Score 10 Dec morning = 85.42% (unchanged; BCC/audit +6 not yet counted, re-check 11 Dec).
- 10 Dec: labels proposal given (4 labels, optional, no encryption, pilot Ashe) - awaiting 3 decisions. Ashe then asked: why do quarantined emails get delivered without Ashe releasing? (doesn't want that). Wrote read-only scripts\37-quarantine-release-review.ps1 (quarantine policies/perms, verdict->tag mapping, released msgs 30d, audit who released, tenant allow list). Note: trace "Resolved" = alias resolution, NOT release. Also must check Mimecast held queue/digest release settings (console, Ashe). RAN 10:18 (evidence\quarantine-review-20261210-101806): 1312 quarantined/30d, 23 RELEASED. SPAM verdict (717, biggest) uses DefaultFullAccessPolicy = users CAN self-release (no notification); all other verdicts use AVWEquipment-Custom-Quarantine (request-release only) or AdminOnly (malware/SafeAtt). No Junk-folder actions. Allow list empty. Audit: releases by ashe (31) + 1 "System release"; users only REQUEST. BUT audit returned exactly 100 rows (maybe truncated) -> script fixed to page (ReturnLargeSet); also fixed my bug where RELEASED filter matched NOTRELEASED (printed 1295). Side finding: do-not-reply@avwequipment.com mail to staff daily flagged Phish (own-domain sender failing auth?) and many self-to-self HighConfPhish. Next: Ashe to give a concrete example of "delivered without release" + Mimecast check; proposed fix = Spam tag -> AVWEquipment-Custom-Quarantine (needs approval). DECISION 10 Dec: Ashe wants NO user self-release in Microsoft AND Mimecast. Mimecast docs (mimecastsupport.zendesk.com) return 403 to fetch -> exact Mimecast settings UNVERIFIED; search snippets only: digest/notification sets control user actions; Admin Hold = no digest/user access; Personal Portal + Outlook add-in also let users act on held mail. Ashe to change Mimecast in console (I have no Mimecast access); asked Ashe to paste/screenshot the settings screens so I can guide. Ashe chose Microsoft side first: wrote scripts\38-spam-no-self-release.ps1 (Default anti-spam SpamQuarantineTag -> AVWEquipment-Custom-Quarantine; pre-checks release=False; verifies other fields unchanged). DONE 10:55, verified (all 5 anti-spam verdicts now AVWEquipment-Custom-Quarantine). Still to do: re-run fixed script 37 for full audit; check whether already-quarantined spam keeps old permissions (unverified); Mimecast side: Ashe reported 10 Dec ~11:00 "disabled release in digest set" (done by Ashe in console, not verified by me; Personal Portal / Mimecast for Outlook on-hold release still to be tested). Ashe approved removing "Allow sender": wrote scripts\39-quarantine-no-allow-sender.ps1 (bit-mask value, self-verifies bit map against live policy before changing; expected 107 -> 75). v1 -WhatIf STOPPED safely: policy's EndUserQuarantinePermissionsValue = 0 (stored as named flags). v2 rewritten: New-QuarantinePermissions copying all 8 flags, AllowSender false, Set-QuarantinePolicy -EndUserQuarantinePermissions, verify all flags. v2 RAN 11:06, verified, DONE. Ashe wants staff to have ONLY preview, delete, request release. MS Learn (quarantine-policies, quarantine-end-user, checked 10 Dec): Download "isn't used (0 or 1 does nothing)"; preview = HTML "with all links disabled" or plain text; bit values ViewHeader128/Download64/AllowSender32/BlockSender16/RequestRelease8/Release4/Preview2/Delete1; page ALSO says "PermissionToAllowSender ... in PowerShell isn't used" (contradiction) -> Ashe to visually confirm no "Allow sender" button on a staff quarantine view. Offered optional cosmetic Download=False; Ashe said "ok" to recommendation = LEAVE Download as is (no change).
- 10 Dec ~11:20: next = do-not-reply@avwequipment.com flagged Phish daily. Wrote read-only scripts\40-donotreply-investigation.ps1 (recipient exists?, 7d trace by IP/subject/status, 30d quarantine, auth header lines from 3 newest quarantined). Awaiting run. Ashe says 10 Dec: do-not-reply@ = KnowBe4 phishing trainings. Evidence prereq-20261203-1126: PhishSimOverridePolicy exists (Enabled, created Jul 2026) but phishsim RULES = [] (no domains/IPs) -> Advanced Delivery not effective. Plan: run 40 to prove FromIP = KnowBe4 IPs + get MailFrom/DKIM domain, then New-ExoPhishSimOverrideRule (domain + KnowBe4 IPs) with approval. Script 40 RAN 11:41 (evidence\donotreply-20261210-114157): no such recipient; 61 msgs/7d all "Remember to take the Security Awareness Proficiency Assessment", internal only, 44 quarantined; via Mimecast (170.10.x); original IP 147.160.167.14/.15 (KnowBe4 range), smtp.mailfrom=psm.knowbe4.com SPF pass, DKIM d=training.knowbe4.com FAIL (body hash; likely Mimecast modifies body), DMARC fail CAT:SPOOF. Enhanced filtering evidently works (SPF evaluated on original IP). Wrote scripts\41-knowbe4-advanced-delivery.ps1 (adds 1 rule: domains psm/training.knowbe4.com + 3 KnowBe4 IP ranges; stops if a rule already exists). RAN 11:48, verified, DONE. Check after ~12:50: new KnowBe4 mail Delivered not Quarantined (re-run script 40, section 1 status). Quarantine lockdown complete on Microsoft side. Remaining on topic: Ashe to test Mimecast Personal Portal/Outlook On Hold for Release button; re-run script 37 later (full audit + confirm old spam picks up new perms). Then back to list: Secure Score check 11 Dec, labels (3 decisions pending), do-not-reply@ phish flags, baseline 21, Tati/diaz TAP, psmuser test.
- Idea from 9 Dec report: mdo_blockmailforward +5 possible if HubSpot forwards moved to transport-rule redirects (not yet proposed/verified). Next candidates: check Secure Score (+6 expected from BCC + audit), Tati/diaz TAP, psmuser sync test, labels (+2), re-run 21, R-05 connector research.
- Q3: the 6 SharePoint "Unknown client" sign-ins are browser sign-ins (Edge/Chrome, interactive, legacy store not used, auth requirement MFA), NOT legacy auth. appliedConditionalAccessPolicies is empty, so the reason for CA notApplied is unverified (low priority; check in the portal).
- Q4: Get-MailDetailTransportRuleReport returned 0 for R-05, the banner rule AND KnowBe4, so the report gives no data. R-05's "0 hits" is NOT proven, so do NOT enforce R-05 on that basis. Need another method.
- APPROVED 2026-12-09: remove Admin@'s FullAccess on Mira@. scripts\25-admin-cloud-lockdown.ps1 -Part Mailbox, handed over (not run yet).
- Proposed, awaiting OK: 25 -Part CA creates CA "AVW - Block cloud sign-in - Admin (AD-only account)" targeting only Admin@ (c6dbf708), report-only by default, -Enforce for on.
  - A cloud "Block sign-in" would be overwritten by sync (Microsoft Q&A), so CA is used instead.

**CORRECTION 2026-12-09 11:15 (25 -Part Mailbox -WhatIf, evidence\change-admincloud-20261209-1115-Mailbox-whatif):**
- Admin@'s entry on Mira is **Deny=True**, so Admin@ is BLOCKED from Mira's mailbox and does NOT have access. My earlier "Admin has Full Access to Mira" was WRONG: script 21's x-fullaccess.csv didn't record Deny.
- Told Ashe NOT to run the real removal. Removing it would drop a protection.
- Fixed: script 21 now records Deny; script 25 only removes ALLOW entries and leaves DENY.
- Other x-fullaccess.csv rows may also be Deny. Don't trust that CSV until 21 is re-run.
- Next (one by one as Ashe asked): step 2 = CA block for Admin@ (25 -Part CA). Ashe still to choose report-only or -Enforce.

**DONE 2026-12-09 11:27:** the Admin@ cloud-block CA policy was created in REPORT-ONLY (Ashe chose A), id e9a784b7-a6a4-486b-b3eb-512704c7b09a, verified.
- What If test PASSED 2026-12-09 (Admin, Office 365, Windows, Browser): applies "MFA for all users" (On) + "AVW - Block cloud sign-in - Admin" (Block, Report-only).
- ~10 Dec: check the report-only results (sign-in logs > Report-only tab), then switch it On (portal or Graph PATCH state=enabled).
- Still queued, one by one: script 22 psmuser (-WhatIf first), 23 KnowBe4 exception (awaiting OK), R-05 needs a new proof method (do NOT enforce yet), verify KnowBe4 assessment reminders' sender IP, re-run 21 (Deny-aware delegation).

**psmuser pre-check 2026-12-09 11:35 (evidence\change-psmuser-20261209-1135-whatif): STOPPED, no changes.**
- Sync is safe: NT SERVICE\ADSync + MSOL_10b5d20be24a.
- psmuser is already a direct local admin on V-WIN-2022.
- psmuser groups: Domain Admins + "Recipient Management EMT" (Exchange management tools recipient group; leave it).
- BUT V-SERVER (the DC) has the "SharePoint Migration Service" (Stopped) and the task \User_Feed_Synchronization-{680866FF...} running as psmuser. So psmuser IS used on the DC, contrary to "only the VM".
- scripts\26-psmuser-vserver-check.ps1 (READ-ONLY) written: service exe/version, task actions and last run, SPMT folder activity, psmuser profiles on the 4 servers. Waiting for Ashe to run it.
- Script 26 results (evidence\psmuser-check-20261209-1138):
  - SPMT service on V-SERVER: Auto start, currently Stopped. Exe in C:\Users\psmuser\AppData\Roaming\Microsoft\SPMigration (v2.9.1.45, Dec 2025).
  - User_Feed_Synchronization task = C:\Windows\system32\msfeedssync.exe sync (Windows feed sync), last ran 30 Jun 2026. Harmless.
  - psmuser profiles: V-SERVER last used 15 Nov 2026; V-WIN-2022 in use now (loaded).
  - Not on V-JOBBOSS or V-VAULT.
- Ashe: no migration is running now, but Ashe sometimes logs on to V-SERVER as psmuser to move files with SPMT.
- Removing Domain Admin would stop psmuser logging on to the DC (by default only Administrators and operator groups have logon rights; our GPO isn't checked yet).
- Recommended: run SPMT from Ashe's own PC as ashe@, reading \\V-SERVER shares (needs read access; SPMT needs Win10+ and .NET 4.6.2). Then run 22 with -Force and later remove SPMT from the DC. Awaiting Ashe's choice.
- Ashe 2026-12-09: "before now I only ran it from V-SERVER", always logged in as AVW\Admin. Verified there is no "avwadmin" account; Admin = Domain/Enterprise/Schema Admin, last logon 30 Nov.
  - Conflict with the evidence: SPMT is installed in psmuser's profile, the service runs as psmuser, and psmuser's V-SERVER profile was last used 15 Nov. So someone used psmuser on V-SERVER.
  - Gave Ashe a read-only paste listing all V-SERVER profiles with SPMT presence and last activity. Waiting for the output.
- DECISION 2026-12-09: Ashe said "let's remove psmuser as admin and if we have to undo, we will". Run 22 with -Force, accepting the 2 V-SERVER items (SPMT in psmuser's profile; feed-sync task).
  - Script 22 fixed first: the step 1 rollback is written only if the script actually added the local admin (psmuser was already a local admin).
- **DONE 12:04** (evidence\change-psmuser-20261209-1204): psmuser is out of Domain Admins (verified live) and added to ADSyncAdmins.
  - Pending: Ashe tests psmuser log off/on on V-WIN-2022 and opens Synchronization Service Manager.
  - Watch for sync errors, and check that the next sync cycle runs (~30 min).
  - Remaining Domain Admins: Milan (password 2018, never expires), Admin, plus 3 disabled accounts.
  - Still unknown: who used psmuser on V-SERVER around 15 Nov (Ashe uses AVW\Admin there).
- Note: the NoTypeInformation "obsolete" warning in 26 suggests that run was in PowerShell 7, not 5.1 (harmless).

**Session 2026-12-08:** only a helpdesk question, Goran's Excel merge conflict (open, see [[goran-excel-merge-conflict]]). No investigation work or system changes; the 4 Dec open list below was not reviewed.

**Next-steps plan given 2026-12-09 ~12:20 (verified from baseline-1028 + followup-1102):** score 236.61/277; 90% needs +12.7.
- Step 1 (no user impact):
  - mdo_spam_notifications (+3): BccSuspiciousOutboundMail=False; NotifyOutboundSpam is already True (security-alerts@, ashe@).
    - Per MS Learn, the BCC option works ONLY in the DEFAULT outbound policy, so change Default only.
    - APPROVED 2026-12-09: copies go to security-alerts@ ONLY (Ashe first said security + ashe, then "send to security alone"). DONE 12:18 with script 27 (evidence\change-spambcc-20261209-1218); diff verified. Check Secure Score for +3 around 10-11 Dec. Next 1-by-1 item: mailbox auditing on the 7 resource/discovery mailboxes.
  - APPROVED 2026-12-09: turn auditing on, AND delete MeetingsWithAroon completely (Bookings scheduling mailbox, forwards to aroon@).
  - scripts\28-audit-and-remove-aroon-bookings.ps1: -Part Audit / -Part Delete, each with -WhatIf first.
    - Delete stops if not a SchedulingMailbox or if dir-synced.
    - Rollback = restore from Deleted users within 30 days; Bookings data may be lost (per MS).
  - Audit part DONE 12:24 (evidence\change-audit-20261209-1224); verified. Only MeetingsWithAroon is still off.
  - Delete DONE 12:27 (evidence\change-delete-20261209-1227); soft-deleted copy confirmed. Restore window ends ~8 Jan 2027.
  - SPO, 2026-12-09: Ashe says no scanners or old apps save to SharePoint.
    - Baseline: isLegacyAuthProtocolsEnabled=True, idleSessionSignOut off.
    - Per MS techcommunity, IDCRL was fully retired 1 May 2026, so flipping it to False is effectively zero-risk (score only).
    - Idle timeout length not yet chosen (suggested 1 h).
    - DECISION 2026-12-09: Ashe said "leave 1" (do NOT change legacy auth) and "work on 2" (idle sign-out).
      - scripts\29-spo-idle-signout.ps1 uses Graph PATCH /admin/sharepoint/settings; defaults: warn 55 min, sign out 60 min; -WhatIf first.
      - SPO module is not installed on Ashe's PC.
      - MS doc: browser only; signs the user out of M365 web-wide; skipped if "Stay signed in" or on a managed/compliant device; ~15 min to apply.
      - MFA review 2026-12-09 (baseline-1028 g-registration-details + g-users): 28 enabled accounts are not MFA-registered.
        - Staff: diaz (no licence, last sign-in 3 Sep), Tati (licensed, never signed in), liv (never).
        - reports@: licensed, excluded from MFA CA, last sign-in 6 Nov.
        - AD-only/service accounts: QBDataServiceUser x10, MimecastLDAP, flatlaser1, Parts, AVWUpdates, psmuser, Admin. All synced; none signed in except psmuser (May) and Admin (Feb).
        - Guests x9, incl. Ashe's own yahoo guest; 7 never signed in.
        - Proposed: extend the Admin cloud-block CA to the AD-only accounts; remove stale guests; get staff registered.
        - DECISIONS (Ashe, 2026-12-09):
          - liv@ is a ROOM, so block it too.
          - Tati and diaz still work here but haven't signed in since the migration.
          - Block cloud sign-in for: 9 QB accounts, MimecastLDAP, flatlaser1, Parts, AVWUpdates, psmuser, liv.
          - reports@ is EXCLUDED (Ashe sends reports with it).
          - Guest clean-up approved.
        - scripts\30-ca-block-ad-only-accounts.ps1: PATCHes CA e9a784b7 (renamed "AD-only accounts"), stays report-only; pre-checks: synced, no roles, no sign-in in the last 30 days.
        - Note: updates@ (CA-excluded) is a DIFFERENT account from AVWUpdates@.
        - DONE 13:20 (evidence\change-cablock-20261209-1320): 16 users, report-only, verified.
          - ~10 Dec: check the report-only results for all 16, then switch On.
          - Next: guests read-only list (inviter + last sign-in); then the Tati/diaz MFA onboarding advice.
        - Guest review 13:22 (evidence\guests-20261209-1322): 18 guests, NONE in any group/Team (access is via direct SharePoint sharing), 7 never accepted.
          - Personal accounts: savwdoo@gmail, boban.savwdoo@gmail, ehardey1@gmail (invited by Danka via SPO 16 Nov), z1974474@students.niu.edu. Ask who they are.
          - Ashe: keep rdevries (mikescarwash); remove the NIU student plus the 6 never-accepted.
            - Student z1974474 DELETED 13:30, verified (evidence\change-guests-20261209-1330; rollback restores id d93a994a).
            - The 6: CONFIRMED gone at 13:32 (0 accounts found); their evidence was overwritten. Restore via Entra Deleted users if ever needed.
          - Ashe 2026-12-09: savwdoo@gmail, boban.savwdoo@gmail, ehardey1@gmail are LEGIT (Serbia-based). Keep them.
          - Tati/diaz MFA: TAP is ALREADY ENABLED (baseline authmethods: all_users, default 60 min, max 480, reusable, length 8). Gave Ashe the portal steps; Ashe does it in person and must never paste the code to Claude.
            - Script 32 now stamps folders to the second.
          - scripts\32-remove-guests.ps1: default = the 7 never-accepted guests; pre-checks; rollback = restore deletedItems. Waiting for Ashe's dry run.
        - Ashe 2026-12-09: "dont add parts to the block list".
          - Parts was already added at 13:20 (report-only, no effect).
          - scripts\33-ca-remove-user-from-block.ps1 removed it. DONE 13:37, verified: 15 users.
          - Script 30 now lists Parts as never-add.
        - Hybrid clean-up re-checked from baseline-1028:
          - ExchangeServerApp-893c5ef4 (appId 408944d9, 1 key).
          - EXO SP has 4 (not 5) expired "Exchange Server Auth Certificate" keys, ended 30 Jul 2026.
          - Inbound and outbound connectors "...893c5ef4" are disabled (outbound smarthost mail.avwequipment.com).
        - Hybrid clean-up DEFERRED by Ashe 2026-12-09 ("save this step for later").
          - Plan: (1) delete the disabled 893c5ef4 connectors; (2) delete ExchangeServerApp (full_access_as_app, cert expired); (3) remove the 4 expired certs from the EXO SP.
          - Step 3's method without an Exchange server is still unverified.
        - CLOSED: Ashe changed the Parts@ password on 13 Nov 2026 themself.
        - (was open) Parts@ password was changed 13 Nov 2026 (who?), and a failed interactive cloud sign-in on 27 Feb 2026.
      - **SKIPPED by Ashe 2026-12-09 ("I will skip this")**. Script 29 was never run. Don't re-propose unless asked.
      - OneDrive sync / File Explorer isn't mentioned in the doc (my inference: not affected; test after).
  - Next in the Step 2 list: SPO legacy auth + idle sign-out (need Ashe's answers on scanners/old apps and the timeout), MFA list of ~19, HubSpot forwarding decision, Teams lobby.
  - Open question: what uses Tesla@ (room, excluded from Block legacy auth)?
    - MS's own recommended-settings table leaves it unticked; Secure Score wants it on. Low value apart from the points and evidence copies.
  - exo_mailboxaudit (+3): 5 room + 1 scheduling + 1 discovery mailbox have AuditEnabled=False (names not listed yet).
- mdo_blockmailforward (5): techsupport@ and Parts@ forward to *.hs-inbox.com (HubSpot inbox, CONFIRMED by Ashe 9 Dec as AVW's HubSpot account, keep) via the "Allow Forwarding" policy (ashe@, Nina@ also in scope).
- Waiting for Ashe's decisions on: Step 1 OK + BCC address; HubSpot forwarding; Teams lobby; MFA user contact; SPO legacy auth/idle timeout.

**WHERE WE STOPPED (2026-12-10 ~12:00, Ashe said "save and close"):** see PROJECT-LOG §5 "END OF SESSION 10 Dec".
- Baseline 21 command given but NOT run yet: `.\21-security-baseline-refresh.ps1 -Since '2026-12-09T16:00:00Z'`; compare with baseline-20261209-1028.
- Then: re-run 40 (KnowBe4 Delivered?), Ashe's Mimecast/quarantine button tests, re-run 37, Secure Score 11 Dec (~87.6%), labels decisions.

**WHERE WE STOPPED (2026-12-09 ~12:10):** see the PROJECT-LOG.md §5 "END OF SESSION 9 Dec" list (11 open items).
- Immediate next steps:
  - psmuser log off/on + sync console test, then the read-only sync-check paste (~12:35+).
  - The V-SERVER profile-list paste (who used psmuser ~15 Nov).
  - ~10 Dec: switch the Admin CA policy (e9a784b7) from report-only to On.
- Do NOT enforce R-05: its report returns no data.

**WHERE WE STOPPED (end of session 2026-12-04, older):**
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
