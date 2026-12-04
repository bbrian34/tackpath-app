# TackPath

Last-mile delivery for 3PLs: the dispatcher, the driver app, PathIQ (sorting, bins and staging), SmartSort (route
planning), package tracking and the operations agents. Served as static pages from this repository by GitHub Pages
at tackpath.com; the data lives in Supabase. The warehouse system, Keel, is a separate product.

| Area | Where |
|---|---|
| Pages and apps | `*.html` at the top level (`dispatcher.html`, `driver.html`, `stow.html`, `smartsort.html`, `compass.html`, `track.html`, ...) |
| Database changes | `supabase/security/NN_name.sql`, each with a rollback; order and steps in `supabase/security/README.md` |
| Edge functions | `supabase/functions/` |
| Operations backend | `operations/` (`operations/IMPLEMENTATION.md`) |
| Public demo films and walkthroughs | `f2d/`, `learn/` |
| Tests | `tests/`, grouped into areas by `tools/ci/areas.json` |

## Tests

```
npm ci --prefix tests && npm ci --prefix operations
node tools/ci/run-tests.mjs --check        # every test file belongs to an area
node tools/ci/run-tests.mjs <area>         # driver-pickup, driver-delivery, driver-session, dispatcher, pathiq,
                                           # route-planning, database, operations, website
```

CI runs every area on each pull request; one gate, "All tests passed", must be green to merge. A nightly run
repeats the suite with the clock moved forward, to catch tests that only pass near the day they were written.

## What is published

Only site files. `_config.yml` keeps notes, SQL, scripts and tests off tackpath.com, and the `website` tests fail if
anything else would be published or if any file holds a key. Every page except the home page asks search engines
not to list it. This repository itself is public: never commit keys or customer data.
