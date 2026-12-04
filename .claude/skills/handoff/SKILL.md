---
name: handoff
description: Write or read the session handoff for TackPath work so the next session continues without re-explaining. Use at the end of a long task or session, when the owner says "hand off", "wrap up" or "new session", and at the start of a session.
---
# Session handoff (TackPath)

This repository is public. The handoff here holds only what is safe to publish; the full development memory
(decisions, mistakes, process log) is in the private Keel repository, `docs/dev/`, when it is in the session.

**Starting:** read `.claude/HANDOFF.md`. If it names open PRs, check their current state first.

**Ending:** rewrite `.claude/HANDOFF.md` (under one page): what was finished (PR links), what is open, what waits on
the owner, next steps, what did not work. No keys, no customer data, no security weaknesses that are not yet fixed.
If the Keel repository is in the session, also update its `docs/dev/` files.
