# Handoff (TackPath)

Last updated 2026-12-04. Public repository: nothing sensitive here.

## Where things stand
- Site: only the home page is listed by search engines; pages that need no login are unpublished (kept in the
  repository, see `_config.yml`); unknown addresses go to the home page. Zelurco and pricing are deleted.
- Development: `CLAUDE.md`, skills (`ship-it`, `db-migration`, `handoff`), a website test that blocks publishing
  notes, scripts or keys, and a nightly run of the whole suite with the clock 35 days and 7 months ahead.
- Two test fixes (2026-12-04): `ops-loop` no longer uses a fixed date (it failed from 2026-12-02); `driver-calm`
  waits for the "Can't continue" button instead of a fixed pause.

## Next steps
- The driver page adds "Can't continue" from a background check that skips until the sign-in is ready and then
  runs every 20 seconds, so after a slow sign-in the button can take up to 20 seconds to appear. Worth a small
  product fix (run the check when the sign-in completes); owner's call.
- Database changes: follow `db-migration`; applying one to production is the owner's decision.
