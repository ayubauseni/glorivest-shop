# GLORIVEST.SHOP

International single-seller retailer for brand-new gadgets. Minimalist monochrome visual direction.

## Current status

This repository is the initial application foundation and visual storefront prototype. The catalogue data is editorial preview data, cart is not connected, checkout is disabled, and no payments are accepted. Do not deploy as a live store or represent preview products as available inventory.

## Stack

- Next.js App Router + React + TypeScript
- Tailwind CSS v4
- Supabase (planned database/auth/storage integration)
- Vitest (test infrastructure planned)

## Setup

1. Copy `.env.example` to `.env.local`.
2. Add the Supabase project URL and publishable/anon key when the project is provisioned.
3. Run `npm install`.
4. Run `npm run dev`.

## Next engineering milestones

1. Confirm legal merchant entity, fulfilment origin, shipping coverage and returns policy.
2. Provision Supabase and implement schema, RLS, admin roles and migrations.
3. Replace preview catalogue with database-backed products and secure admin CRUD.
4. Implement cart and atomic checkout with inventory reservations.
5. Select payment provider(s) based on merchant-country eligibility and supported customer markets; implement verified webhooks and reconciliation.
6. Integrate shipping rates/tracking and destination-specific duties/tax disclosure.
7. Implement customer accounts, transactional email, automated tests and production observability.

## International commerce constraints

Worldwide shipping is a business goal, not a guarantee that every product can be delivered to every country. Checkout must only offer destinations and shipping methods supported by contracted carriers. Currency display, payment currency and settlement currency must be modelled separately. Tax and customs responsibilities must be disclosed per destination.
