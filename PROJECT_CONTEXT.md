# PROJECT_CONTEXT.md

## Purpose

A web app to save, organize and upvote AI prompts. Signed-in users can improve a draft with a Gemini chat helper.

## Stack

- Next.js 16 App Router with Server Actions, React 19, TypeScript, Tailwind 4, shadcn and base-ui.
- Supabase for auth and Postgres with RLS.
- Google Gemini REST API for the enhancer.
- Vercel hosting at project-v66l5.vercel.app.

## Where things live

- Routes: `app/`. Server Actions: `app/prompts/actions.ts`, `app/prompts/enhance.ts`, `app/auth/actions.ts`.
- Session refresh: `proxy.ts` and `lib/supabase/proxy.ts`.
- Schema and RLS: `schema.sql`.

## Current state (2026-12-02)

- Parked. Last Vercel deploy 2026-06-15.
- The Supabase project is PAUSED. The feed, sign in and saving do not work until it is restored.
- Lint, typecheck, build and the redirect guard tests pass.

## Next work

1. Owner decides: restore the Supabase project or leave the app parked.
2. Add a per-user rate limit to the enhancer (a Supabase counter table is enough).
3. Pin or remove the `npx ...@latest` MCP server in `.mcp.json`.
