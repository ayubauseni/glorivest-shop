# GLORIVEST.SHOP — Architecture and delivery plan

## Product definition

- Single-seller retailer.
- New gadgets only.
- International customer ambition; shipping only to destinations supported by contracted carriers and product restrictions.
- Minimalist black/monochrome visual identity.
- USD reference pricing for initial catalogue design. Payment and settlement currencies are not yet selected.

## System boundaries

- Next.js App Router: storefront, account UI, admin UI, server endpoints.
- Supabase Auth: customer identity and sessions.
- Supabase PostgreSQL: catalogue, inventory, orders, payments, customer-owned addresses.
- Supabase Storage: product media, with public read for published assets and restricted write.
- Payment provider adapter: provider-specific initialise/verify/webhook logic.
- Shipping provider adapter: country coverage, serviceability, rate quote and tracking.
- Resend: transactional email.

## Trust boundaries

The browser is untrusted. Prices, discounts, stock, shipping eligibility, taxes, payment state and order transitions must be recomputed or verified on the server. Service-role credentials must never be shipped to the browser. Webhook events must be signature-verified and idempotently processed.

## International commerce model

Model product base price separately from the customer's display currency. Persist the currency and integer minor-unit amounts used for each order. Never recompute historical order totals using current FX rates. Payment currency and settlement currency depend on merchant-country eligibility and provider capabilities. Shipping coverage is an explicit allowlist/serviceability result, not an assumption that every country is supported. Duties, import taxes, local taxes, returns obligations and consumer-law requirements need jurisdiction-specific policy review before launch.

## Current implementation status

- [x] Next.js application skeleton and TypeScript configuration.
- [x] Monochrome responsive storefront visual foundation.
- [x] Product listing and product detail preview routes.
- [x] Initial SQL schema draft and baseline RLS policies.
- [x] Supabase browser/server client helpers and session-refresh proxy.
- [ ] Real catalogue queries and admin CRUD.
- [ ] Admin identity, roles and authorisation policies.
- [ ] Cart persistence and server-side cart validation.
- [ ] Atomic stock reservation and checkout RPCs.
- [ ] Payment provider selection, verified webhooks and reconciliation.
- [ ] Carrier integration and destination-specific shipping rates.
- [ ] Tax/duty policy and international compliance.
- [ ] Customer account flows and order history.
- [ ] Resend templates and delivery events.
- [ ] Automated unit/integration/E2E tests.
- [ ] Production security review, monitoring and deployment.

## Critical launch blockers

1. Merchant legal entity and country of incorporation.
2. Fulfilment origin(s), carrier contracts and supported destination list.
3. Payment provider eligibility, payment currencies and settlement currencies.
4. Tax, duties, returns and warranty policy per market.
5. Product sourcing, authentic product data, stock and product photography.
