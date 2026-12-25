# RUNBOOK.md

## Start locally

1. Use Node 22 or newer. Run `npm ci`.
2. `cp .env.example .env.local` and fill in the values.
3. Run `schema.sql` in the Supabase SQL editor once.
4. `npm run dev`, then open http://localhost:3000

## Stop

Press Ctrl+C in the terminal.

## Deploy

Vercel builds `main` on push. Set the env vars from `.env.example` in Vercel, Project Settings, Environment Variables.

## Roll back

In Vercel, open Deployments, pick the last good one and choose Promote to Production.
In git, revert the bad merge commit on `main` and push.

## Check health

- Open the home page. The public feed should load.
- Sign in and create a prompt.
- In Supabase, check the project is Active, not Paused.

## Restore the paused database (owner step)

1. Open the Supabase dashboard and pick the promptvault project.
2. Choose Restore project and wait for it to finish.
3. Load the feed to confirm.

## Rotate a key (owner steps)

1. Gemini: make a new key in Google AI Studio, set `GEMINI_API_KEY` in Vercel, redeploy, then delete the old key.
2. Supabase anon key: rotate in Supabase, Project Settings, API. Update `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel and redeploy.

## Common errors

- Feed is empty or errors: the Supabase project is paused or the env vars are wrong.
- Confirm email link goes to localhost: `NEXT_PUBLIC_SITE_URL` is not set in Vercel.
- "The AI enhancer isn't configured yet": `GEMINI_API_KEY` is missing.
- Gemini 404: the model in `GEMINI_MODEL` was retired. Unset it to use the default.
