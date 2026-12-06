---
name: trips-wiped-2026-12-06
description: 2026-12-06 Ashe wiped ALL 20 trips (all test/demo) for a clean start; backup in Documents
metadata:
  node_type: memory
  type: project
  originSessionId: 187f5f3b-4056-4f21-b09f-80fa5627e2d1
  modified: 2026-12-06T14:43:12.964Z
---

2026-12-06 Ashe said "delete all trips" and chose a permanent wipe. All 20 requests (Nov 11 to Dec 5) were test or demo.

- Deleted: requests, routes, stops, proofs, exceptions, documents, the trip status_history and the trip notifications.
- Deleted 6 photos from the request-documents bucket.
- Ashe ran scratchpad wipe.cjs; auto-mode blocks Claude's live deletes. The append-only triggers were disabled only inside that transaction and re-enabled (verified 0 left off).
- Kept: 10 users, 2 vehicles, 16 locations, shifts, GPS, settings (auto_schedule = true). One audit_log row 'data.wipe_test_trips'.
- BACKUP (rows + 6 photos): C:\Users\ashe\Documents\AV-Waldo-backup-trips-2026-12-06

Same day, Ashe also had the 15 demo/test locations removed (5 seed samples, 5 "DEMO Car Wash", 5 "DEMO Supplier"). Only AVW Equipment Co., Inc. (Maywood, id ...0a1, the avw_location_id setting) is left. Backup: demo-locations-backup.json in the same folder. Real locations get added as staff enter requests. Note: the seed/migration 0005 demo locations still exist in the test DB (the tests use them), which is fine.

The demo trips and TEST job AVW-261205-001 are gone, so that open decision is closed. Related: [[route-per-vehicle]], [[driver-history]].
