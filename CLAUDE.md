# TackPath: notes for Claude

TackPath is last-mile delivery for 3PLs: the dispatcher, the driver app, PathIQ (sorting, bins and staging), SmartSort
(route planning) and the operations agents. Its warehouse system, Keel, is a separate repository (tackpath-keel).
Read this before any task.

## Start of every session
- Read `.claude/HANDOFF.md`. Skills (`.claude/skills/`): `ship-it`, `db-migration`, `handoff`. Fuller development
  memory (decisions, mistakes, process log) is in the private Keel repository, `docs/dev/`.
- **This repository is public on GitHub.** Every file, including this one and `.claude/`, can be read by anyone.
  Never commit keys, customer data, or details of a security weakness that is not fixed yet.
- Rules learned the hard way: tests never depend on today's date (derive the clock; a nightly run checks the suite
  35 days and 7 months ahead); new notes, scripts or folders go in `_config.yml` exclude (the `website` tests fail
  otherwise); production is tackpath.com (Pages) and keel.tackpath.com (Keel, separate repository).

## Ask first, every time
- **Merging to main publishes tackpath.com** (GitHub Pages) within about a minute.
- **Database migrations are applied to production by hand** (below). Never apply one without the owner's go-ahead.
- Production data or settings, anything that spends money, anything public (tackpath.com, posts, emails).
- Never work around a blocked network host, a denied permission or a refused command. Say what is blocked.
- Push only to the session's working branch. No force-push.

Without asking: branches, commits on the working branch, pull requests, local test runs, anything easily undone.

## How it runs
- **Site and apps:** static HTML on GitHub Pages at **tackpath.com** (`CNAME`). Apps: `dispatcher.html`,
  `driver.html` (also the Android app's page), `stow.html` (PathIQ), `smartsort.html`, `compass.html`,
  `customer.html`, `portal.html`, `track.html` / `tracking.html`, `labels.html`. They call Supabase project
  `hofijsiphyjpdvujjzfi` through one gateway, `tp_org` (company session) and the other `tp_*` functions.
- **What is published:** only the home page is listed by search engines; every other page carries `noindex`.
  `_config.yml` keeps the repository's notes and code off the site (`exclude`), and also unpublishes pages that need
  no login (kept in the repository; remove a line to publish one again). `404.html` sends unknown addresses home.
  Check `_config.yml` before adding a page or a folder of notes.
- **Database:** `supabase/security/NN_name.sql`, each with `NN_name.rollback.sql` and a precondition check that stops
  with "Nothing was changed" if applied out of order. Applied by hand in the Supabase SQL editor, in order
  (`supabase/security/README.md`, "Deploy order"). The `tp_org` gateway is wrapped per migration (`tp_org_vNN`).
- **Edge functions:** `supabase/functions/` (deployed with `supabase functions deploy`). `swarm-watch` runs the
  operations loop on a schedule.
- **Operations agents (migration 70):** server-side in `tp_sec.ops_tick`: SmartTrack (Todd), SmartComms (Mario), Ruby,
  the Swarm Coordinator and promise watch. Every action is claimed first in `tp_sec.agent_actions` (exactly once).
  Decisions and their measured outcomes: `public.ops_decisions`; summary: `tp_org 'ops_insights'`.
  Route changes always need a person's approval. Compass shows the agents, decisions and insights.

## Tests
- `node tools/ci/run-tests.mjs <area>` (areas in `tools/ci/areas.json`: driver-pickup, driver-delivery,
  driver-session, dispatcher, pathiq, route-planning, database, operations, website); `--check` confirms every test
  file belongs to an area. CI runs every area and one gate, "All tests passed"; nothing merges without it.
- `website` area: `website-published-files.test.js` fails if Pages would publish notes, SQL, scripts or
  Claude's files, or if any file holds a key. `.github/workflows/time-travel.yml` runs every area nightly with the
  clock moved forward.
- `tests/KNOWN_ISSUES.md`: skipped tests and the real bug each one exposes. Un-skip in the PR that fixes it.
- Every fix comes with a test that fails without it.

## Writing (code comments, docs, UI, commits, PRs)
- Plain, professional English. **No em dashes.** No hype, no claims beyond what was checked.
- Say "simulated" wherever something is simulated.

## Public pages
- `f2d/`: the narrated demo videos (Keel and TackPath), one after another. Narration is voiced by Grok; filmed on
  demo data only. `learn/`: public copy of Keel's walkthroughs, built by `tools/build-learn.cjs` from a tackpath-keel
  checkout; rebuild it when Keel's walkthroughs change.
- Zelurco was a client; its page is deleted. Do not bring it back.
