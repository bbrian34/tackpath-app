---
name: ship-it
description: Take a finished TackPath change (site pages, apps, tests) from the working branch to tackpath.com and prove it is live. Use when asked to "ship it", "merge", "publish", "push to tackpath.com" or "is it live?". Database migrations follow the db-migration skill instead.
---
# Ship a TackPath change

Merging to main publishes tackpath.com (GitHub Pages) within about a minute. **Merge only on the owner's word for
this change.** This repository is public: nothing sensitive in any file, ever.

1. **Locally:** `node tools/ci/run-tests.mjs --check`, then the areas the change touches
   (`node tools/ci/run-tests.mjs <area>`), and always `website` (it checks what Pages would publish and scans every
   file for keys). If the change involves dates, also run its area under `faketime -f '+35d'`.
2. **Publishing:** a new page that needs no login, or any notes, scripts or folders: decide whether it should be
   public. If not, add it to `_config.yml` exclude. Every page except the home page carries
   `<meta name="robots" content="noindex, nofollow">`.
3. **Branch hygiene:** `git fetch origin main && git merge --no-edit -X ours origin/main`, then
   `git diff origin/main --stat` lists only this change. Never force-push.
4. **PR** with `gh api repos/bbrian34/tackpath-app/pulls -f ...`; subscribe to its activity.
5. **Checks:** every area plus "All tests passed" green on the PR head. A red check is root-caused and fixed, even
   when it is not this change's fault (say so in the PR).
6. **Merge** on the owner's OK: `gh api -X PUT .../pulls/N/merge -f merge_method=squash -f sha=<head>`.
7. **Verify live:** the Pages run ("pages build and deployment") succeeds, then fetch the changed page from
   https://tackpath.com and check it (and that excluded paths still return the 404 page). Say what was verified.
8. **Log it** in the Keel repository's `docs/dev/PROCESS-LOG.md` when that repository is in the session; otherwise
   put the line in the PR description.
