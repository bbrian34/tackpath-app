---
name: db-migration
description: Write a TackPath database migration (supabase/security/NN_name.sql with its rollback) the way this repository requires. Use for any change to TackPath tables, the tp_org gateway, tp_sec functions, cron jobs or row security.
---
# Write a TackPath migration

TackPath migrations are applied **by hand** in the Supabase SQL editor, in order (`supabase/security/README.md`,
"Deploy order"). Merging the PR does not apply them. Applying one to production is the owner's decision.

1. **Files:** `supabase/security/NN_short_name.sql` and `NN_short_name.rollback.sql`. Header: what changes, why,
   what stays compatible, what the rollback loses.
2. **Precondition guard** at the top of both: refuse with "Apply NN first. Nothing was changed." / "Migration NN was
   not applied. Nothing was changed." when run out of order. Wrap in `begin; ... commit;`.
3. **Gateway:** `tp_org` is wrapped per migration: rename the current one to `tp_sec.tp_org_vNN-1`, the new one
   answers its new actions and passes every other action through. The rollback restores the previous one.
4. **Company isolation:** every row carries `org_id`; every action checks the company session
   (`tp_sec.session(p_token, 'org')`). Server agents claim actions in `tp_sec.agent_actions` before acting.
5. **Tests** in `tests/security/` (PGlite, no network): the new behaviour, isolation between two companies, the
   rollback, and the full chain applying in order. Add the file to an area in `tools/ci/areas.json`.
   **No fixed dates against real-clock windows:** derive the clock (see `ops-loop.test.mjs`), and run the file under
   `faketime -f '+35d'` before the PR.
6. **README:** add the migration to "Deploy order" with the exact steps and the expected result of each.
7. **Applying it** (owner's go-ahead only): run the read-only check if one exists, then the migration, then confirm
   the expected result; keep the rollback ready.
