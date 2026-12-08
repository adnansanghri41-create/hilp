# Hilal Invest

A Next.js App Router recreation project using a premium emerald, ivory and gold visual system.

## Requirements

- Node.js 20.9 or newer
- npm

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Routes

- `/` — public marketing page
- `/auth/sign-in` — Supabase email/password sign-in
- `/auth/sign-up` — account registration with email confirmation
- `/auth/callback` — confirmation callback
- `/dashboard` — investor overview with illustrative sample data
- `/dashboard/portfolio` — portfolio allocation preview
- `/dashboard/transactions` — sample activity history
- `/dashboard/profile` — temporary profile form preview
- `/admin` — administrative interface concept (not access controlled)

## Important safety status

This repository currently contains a front-end demonstration only. It is not connected to a database, authentication provider, bank, wallet, broker, payment processor, custody provider, identity verification service or financial data source.

All portfolio values, allocations, plan amounts and activity records are fictional placeholders. No deposits, withdrawals, trades, investment products, profit claims or guaranteed returns are offered or enabled.

Do not enter real personal, identity, banking or financial information into this preview. The admin route is intentionally unprotected at this stage and must not be treated as a production admin console.

## Production work still required

1. Confirm the legal entity, jurisdictions, licenses and permitted business model.
2. Select a supported authentication provider and implement server-side session and role checks.
3. Add a database schema, access policies, migrations and audit logging.
4. Implement account and portfolio data only from verified authorized providers.
5. Add secure operational workflows and testing.
6. Complete security, privacy, compliance and deployment reviews.

For Next.js authentication, follow the official guide and enforce authorization close to the data source and in every mutation or route handler: https://nextjs.org/docs/app/guides/authentication


## Supabase backend setup

The repository includes Supabase SSR clients, email/password sign-in and registration, session refresh middleware, a confirmation callback, route-level dashboard/admin checks, and an initial database migration. With Supabase environment variables configured, dashboard access requires a signed-in user and `/admin` additionally requires the `admin` profile role. Without credentials, the visual demo remains available.

1. Create a Supabase project.
2. In the Supabase SQL Editor, run `supabase/migrations/202612080001_initial_schema.sql`.
3. Copy `.env.example` to `.env.local` for local development.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from your Supabase project's API settings.
5. Add the same two variables in Vercel → Project → Settings → Environment Variables, then redeploy.

The publishable key is intended for browser use. Never expose a secret/service-role key in a `NEXT_PUBLIC_*` variable or commit credentials to Git.

The migration enables row-level security. Investor records are read-only from the client API; users can only read their own records, while admin reads are role-gated. Admin role assignment and any transaction-writing workflow must be handled through a separately authorized, audited server-side process.

**Important:** this is an application foundation, not a live investment platform. It does not verify financial products, calculate guaranteed returns, or execute deposits, withdrawals, trades, or payouts. Do not enter real customer or financial data until the business, compliance, security, and operational controls have been independently reviewed.
