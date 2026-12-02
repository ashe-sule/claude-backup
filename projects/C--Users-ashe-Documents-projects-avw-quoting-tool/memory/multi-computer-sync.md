---
name: multi-computer-sync
description: Ashe works from 2-3 computers — always fetch/pull GitHub and check live DB before building or pushing
metadata:
  node_type: memory
  type: feedback
  originSessionId: b1c44e96-6d06-45a5-8140-e69e913a9636
  modified: 2026-12-02T19:55:17.736Z
---

Ashe works on this project from 2–3 locations/computers. Before starting work, and before any push or migration: run `git fetch --all`, compare local vs origin branches (incl. main and quickbook), and check the live Supabase schema/data rather than trusting local migrations alone.

**Why:** 2026-12-02 the live DB had a new role `avw_sales` and new profile columns (first_name, last_name, phone, email) added from another computer; local code didn't know, and migration 0074 accidentally left avw_sales users unable to see accounts. Ashe: "YOU CAN CHECK BEFORE YOU ALWAYS PUSH THINGS AS I WORK FROM 2-3 LOCATIONS".

**How to apply:** at session start / before Step work: git fetch + log origin/* vs local; before writing migrations, inspect live schema. Roles today: admin, avw_sales, distributor (see [[project-status]]).
