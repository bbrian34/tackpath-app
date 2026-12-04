# Handoff (TackPath)

Last updated 2026-12-04. Public repository: nothing sensitive here.

## Where things stand
- Site: only the home page is listed by search engines; pages that need no login are unpublished (kept in the
  repository, see `_config.yml`); unknown addresses go to the home page. Zelurco and pricing are deleted.
- Development: `CLAUDE.md`, skills (`ship-it`, `db-migration`, `handoff`), a website test that blocks publishing
  notes, scripts or keys, and a weekly run of the whole suite with the clock 35 days and 7 months ahead.
- Two test fixes (2026-12-04): `ops-loop` no longer uses a fixed date (it failed from 2026-12-02); `driver-calm`
  waits for the "Can't continue" button instead of a fixed pause.

## Next steps
- Driver "Can't continue" now follows the driver's state (screen changes), and the first full check runs at
  sign-in (2026-12-04). The Android app carries the same change in tackpath-driver; phones get it with the next
  app build.
- Database changes: follow `db-migration`; applying one to production is the owner's decision.
