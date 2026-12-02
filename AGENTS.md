# AGENTS.md

Every agent (Claude Code, Cowork, Codex, Hermes) reads this file before it does anything.
Confirm with this first line in your reply: "Read AGENTS.md (version <date>)."

AGENT-RULES START (version 2026-11-30)
These are stand-in rules. The agents-kit installer replaces everything between the
START and END lines with the current shared rules. Do not edit this block by hand.

1. Do not ask questions. If something is not clear, write your assumption and continue.
2. Do not stop until you have a deliverable result.
3. Use free tools and free tiers only. Do not spend money.
4. Skip any step that needs a key, a sign-in or a payment. List it under "Manual steps".
5. Never commit secrets. Keys go in .env (git ignored). List every key in .env.example.
6. Ask before you delete files, rewrite history or change anything you cannot undo.
7. Write the least code that works. Test each step before the next step.
8. Record each real choice (stack, service, data model) in DECISIONS.md.
9. Keep README.md and PROJECT_CONTEXT.md true when setup or commands change.
10. End with a plain recap: what works, what is left, Manual steps.
AGENT-RULES END

## Project notes

Put rules that are only for this project below this line. The installer keeps them.

- Read PROJECT_CONTEXT.md next, then DECISIONS.md.
- Every Server Action re-checks the signed-in user. Keep it that way: Server Actions are reachable by direct POST.
- Redirect targets go through `lib/safe-redirect.ts`. Only same-site paths pass. Keep `tests/safe-redirect.test.mjs` green.
- `schema.sql` is the source of truth for tables and RLS.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

### Commands

| Job | Command |
| --- | --- |
| Install | `npm ci` |
| Lint | `npm run lint` |
| Typecheck | `npx tsc --noEmit` |
| Test | `npm test` (node --test on `tests/*.test.mjs`) |
| Build | `npm run build` |
| Run | `npm run dev` then open http://localhost:3000 |

### Folder map

- `app/`: routes. `(main)` holds the feed, prompt pages and profiles. `(auth)` holds login and signup. `auth/` holds the auth actions and the email callback. `prompts/` holds the prompt and enhancer Server Actions.
- `components/`: UI by area (ui, auth, layout, prompts).
- `lib/`: Supabase clients and the session proxy helper, data loaders, types.
- `proxy.ts`: Next.js 16 proxy (the old middleware) that refreshes the session.
- `schema.sql`: tables, RLS policies and the profile trigger.
- `public/`: static icons.
