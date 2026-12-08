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
- `/login` — sign-in UI preview
- `/register` — registration UI preview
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
