# Ceylon Weaves

Ceylon Weaves is an online storefront for Sri Lankan handloom textiles, connecting customers with traditional craftsmanship and artisan-made clothing and home goods. The site combines a product catalogue and shopping experience with customer accounts, secure checkout, and tools for managing the shop.

## Features

- Browse products by category, filter the catalogue, and sort by newest or price
- View product details, choose available variants, and manage a persistent shopping cart
- Create an account, sign in, and access customer account pages
- Check out with Stripe, with prices verified against the product catalogue on the server
- Manage products, orders, customers, contact enquiries, and newsletter subscribers in the admin area
- Collect contact enquiries and newsletter subscriptions, with optional Cloudflare Turnstile verification
- Explore brand, craft, shipping, size, FAQ, and policy information

## Tech stack

- [Next.js](https://nextjs.org/) App Router, [React](https://react.dev/), and TypeScript
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Supabase](https://supabase.com/) for authentication and data storage
- [Stripe Checkout](https://stripe.com/payments/checkout) for payments
- [Vitest](https://vitest.dev/) and Testing Library for tests

## Getting started

### Prerequisites

- Node.js and npm
- A Supabase project
- A Stripe account for checkout and order processing

### Install and configure

```bash
npm ci
```

Create `.env.local` in the project root and set the variables below.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Public Supabase key used by the app |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server-only key for privileged admin and form operations; never expose it to the browser |
| `STRIPE_SECRET_KEY` | Yes for checkout | Stripe secret API key |
| `STRIPE_WEBHOOK_SECRET` | Yes for order processing | Signing secret for the Stripe webhook |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical site origin used for checkout return URLs, e.g. `http://localhost:3000` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Optional | Cloudflare Turnstile site key for contact and newsletter forms |
| `TURNSTILE_SECRET_KEY` | Optional | Matching server-side Turnstile secret; configure together with the site key to enable verification |

Do not commit `.env.local` or share secret keys. Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser and must not contain secrets.

### Prepare Supabase

Apply the SQL files in `supabase/migrations/` to your Supabase project in ascending filename order. These migrations create the application tables and configure row-level security. Add product records to the `products` table (or use the admin product tools) before expecting the storefront to show catalogue items.

To grant an account access to `/admin`, set its Supabase user metadata to identify it as an administrator, for example `app_metadata: { "role": "admin" }` or `app_metadata: { "is_admin": true }`. Keep the service-role key server-side.

### Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stripe setup

Configure a Stripe webhook endpoint pointing to:

```text
https://<your-domain>/api/webhooks/stripe
```

Subscribe it to the `checkout.session.completed` event and set the endpoint's signing secret as `STRIPE_WEBHOOK_SECRET`. Checkout is configured for card payments and UK shipping in GBP. The app applies standard shipping below £50 and free shipping above £50.

## Useful commands

```bash
npm run dev     # Start the local development server
npm run lint    # Run ESLint
npm test        # Run the test suite once
npm run build   # Create a production build
npm start       # Serve the production build
```

## Project structure

```text
src/
  app/                 Storefront pages, API routes, and admin pages
  components/          Shared layout, shop, and admin components
  lib/                 Supabase, Stripe, authentication, and utilities
  store/               Shopping cart state
  types/               Shared TypeScript types
supabase/
  migrations/          Ordered database migrations
  schema.sql           Database schema reference
```
