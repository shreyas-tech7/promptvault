# PromptVault

PromptVault is a web app for people who collect and reuse AI prompts. You can
browse a public feed, save your own prompts, and upvote useful ones.

Built with **Next.js 16 (App Router + Server Actions)**, **Supabase** (auth +
Postgres + RLS), **Tailwind CSS v4** and **shadcn/ui**.

## Features

- 🔐 **Authentication** — email/password sign up, log in, log out, with route
  protection via Next.js `proxy` (the Next 16 replacement for middleware).
- 📰 **Public feed** — anyone can browse and search prompts. Creating or
  upvoting requires an account (you're redirected to log in).
- ✍️ **Full CRUD** — create, edit and delete prompts through Server Actions with
  interactive toast notifications.
- ⬆️ **Upvotes** — one vote per user per prompt, enforced by a unique constraint.
- 🔎 **Live search & filtering** — instant client-side filtering by text and
  category tabs.

## Tech stack

| Layer        | Choice                                            |
| ------------ | ------------------------------------------------- |
| Framework    | Next.js 16 (App Router, Server Actions)           |
| Language     | TypeScript (strict)                               |
| Styling / UI | Tailwind CSS v4 + shadcn/ui                        |
| Backend / DB | Supabase (`@supabase/ssr` for SSR auth) + Postgres |

## Quick Start

### Prerequisites

- Node 22 or newer and npm. CI uses Node 22 (`.github/workflows/ci.yml`).
- A free Supabase project for auth and data.
- Optional: a Google Gemini API key for the prompt enhancer.

### 1. Install dependencies

```bash
npm ci
```

This reads `package-lock.json`.

### 2. Create a Supabase project & run the schema

1. Create a project at [supabase.com/dashboard](https://supabase.com/dashboard).
2. Open the **SQL Editor**, paste the contents of [`schema.sql`](./schema.sql),
   and run it. This creates the `profiles`, `prompts` and `upvotes` tables, all
   Row Level Security policies, and a trigger that auto-creates a profile on
   sign-up.

### 3. Configure environment variables

Copy `.env.example` to `.env.local` and fill in the values from
**Project Settings → API**:

```bash
cp .env.example .env.local
```

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (see
`.env.example`). `NEXT_PUBLIC_SITE_URL` defaults to `http://localhost:3000`.
`GEMINI_API_KEY` and `GEMINI_MODEL` are optional and only used by the enhancer.
`.env.local` is git-ignored and is not part of the repo.

`npm run build` passes with no env values set; auth and data need the two
Supabase values.

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To check the repo, run `npm test` (4 tests in `tests/safe-redirect.test.mjs`),
`npm run lint`, `npx tsc --noEmit`, and `npm run build`.

> **Email confirmation:** by default Supabase requires email confirmation on
> sign-up. For the smoothest local experience, disable it under
> **Authentication → Providers → Email → Confirm email**, or use the link sent
> to your inbox (handled by `/auth/callback`).

## Status

As of 2026-12-02 (`PROJECT_CONTEXT.md`): parked. The last deploy was 2026-06-15, and the Supabase project is paused, so the feed and sign in do not work until it is restored. See RUNBOOK.md.

## Testing

Run `npm test` for the 4 redirect guard tests in `tests/safe-redirect.test.mjs` (Node 22 or newer). Also run `npm run lint`, `npx tsc --noEmit` and `npm run build`. CI runs all of these plus a gitleaks secret scan (`.github/workflows/ci.yml`).

## Deploy

Vercel deploys `main` on push. Set these env vars there (names only): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`, `GEMINI_API_KEY`, and optional `GEMINI_MODEL`.

## Known issues

- The Gemini enhancer has no rate limit. It needs a signed-in user and caps input size.
- Usernames are not unique. If two users pick the same one, both profile pages show not found.
- `.mcp.json` runs an MCP server with `npx ...@latest`, which is not pinned.

## Project structure

```
app/
  (auth)/             # /login, /signup — centered auth layout
  (main)/             # feed + prompt pages, with navbar/footer
    page.tsx          # public, searchable prompt feed
    profile           # signed-in user's own profile
    profiles/[username] # public profile page
    prompts/new       # create (protected)
    prompts/[id]      # prompt detail (public)
    prompts/[id]/edit # edit (protected, owner only)
  auth/
    actions.ts        # login / signup / logout server actions
    callback/route.ts # email confirmation code exchange
  prompts/
    actions.ts        # create / update / delete / upvote server actions
components/
  ui/                 # shadcn/ui components
  prompts/            # feed, card, form, upvote, copy, delete
  auth/               # login & signup forms
  layout/             # navbar + user menu
lib/
  supabase/           # browser, server & proxy clients
  data.ts             # prompt data-access helpers
  safe-redirect.ts    # same-site redirect guard
  types.ts            # shared types & categories
proxy.ts              # session refresh + route protection (Next 16)
schema.sql            # full Postgres schema + RLS
tests/                # node --test tests (safe-redirect)
```

## Scripts

| Command         | Description               |
| --------------- | ------------------------- |
| `npm run dev`   | Start the dev server      |
| `npm run build` | Production build          |
| `npm run start` | Run the production build  |
| `npm run lint`  | Lint with ESLint          |
| `npm test`      | Run the redirect guard tests |
