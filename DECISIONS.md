# DECISIONS.md

What we chose and why. Newest entry on top, right after the --- line.
Never delete an entry. If a choice changes, add a new entry and mark the old one
`Status: Replaced by D-00X`.

Entry format:

```
## D-00X: Title
- Date: YYYY-MM-DD
- Status: Accepted | Replaced by D-00X
- Decision: what we chose
- Why: the reason
- Options we skipped: what else we looked at, and why not
- Undo cost: low | medium | high, and what undoing would take
```

---

## D-002: README and docs match the repo
- Date: 2026-12-25
- Status: Accepted
- Decision: README uses `npm ci`, lists Node 22 as a prerequisite, drops the fake env values and the false `.env.local` placeholder note, and names `npm test`. The Status section is dated and sourced to PROJECT_CONTEXT.md. CLAUDE.md points at the real route handler and notes that Supabase MCP tools are not in `.mcp.json`.
- Why: A stranger could not follow the old Quick Start, and it claimed a git-ignored file ships in the repo.
- Options we skipped: Changing the test runner or dev dependencies. Out of scope and the lockfile stays fixed.
- Undo cost: low, revert the docs commit

## D-001: December 2026 cleanup
- Date: 2026-12-02
- Status: Accepted
- Decision: December 2026 cleanup: standard files, CI checks, fixes listed in PR
- Why: No CI, a critical Next.js advisory, and a redirect check that let "/\host" through.
- Options we skipped: Moving `shadcn` to devDependencies (its CSS is imported at runtime, needs a check of the Tailwind setup). A rate limiter for the enhancer (needs a store, and the database is paused).
- Undo cost: Revert the merge commit
