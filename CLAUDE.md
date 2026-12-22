# Tomah client

The customer-facing web app: people browse restaurants, view menus, add to cart, order and pay. SvelteKit with Svelte 5, Tailwind CSS v4, lucide-svelte icons, zod for form validation. Package manager: bun.

## The Tomah repos

| Repo | What it is |
|---|---|
| `tomah-backend` | Django API that this app calls for everything |
| `tomah-client` (this one) | Customer web app |
| `tomah-dashboard` | Restaurant/admin web dashboard (SvelteKit) |
| `tomah-kitchen` | Kitchen tablet app (Electron + React) showing live orders |
| `tomah-ebarimt` | Service that issues Mongolian e-barimt VAT receipts |

## Layout

- `src/routes/` — pages. `src/routes/api/` — server endpoints that proxy to the backend (auth, orders, OTP, search, company check).
- `src/lib/components/` — UI grouped by area (`cart`, `menu`, `restaurant`, `search`, `profile`, `layout`, `common`).
- `src/lib/stores/` — app state and data queries. `src/lib/utils/` — API helpers (`apiFetch`, `apiEndpoints`), payment totals, opening hours.
- `src/lib/schemas/` — zod schemas. `src/lib/types/` — shared types.
- Brand colours live in `src/app.css` (`@theme`); Tailwind v4 ignores `tailwind.config.cjs`.
- `archive/` is old plans and guides; out of date, don't rely on it.

## Running locally

```bash
bun install
PUBLIC_BACKEND_URL=http://localhost:8000 bun run dev
bun run check   # type check
bun run lint    # formatting check
```

The local `.env` may point at the production backend. Override `PUBLIC_BACKEND_URL` to a local backend so testing doesn't create real orders. See `.env.example` for the variables.

## Conventions

- All UI text is Mongolian.
- Reuse existing components in `src/lib/components/common` (`Button`, `Input`, `Card`) before making new ones.
- Call the backend through `apiFetch` / `apiEndpoints`, not raw `fetch` with hardcoded URLs.
- Never put secrets in code. Server-only keys (like `EBARIMT_API_KEY`) come from `$env/dynamic/private` and must never be imported into browser code.

## Deployment

Builds with `@sveltejs/adapter-node` into a Docker image (`Dockerfile`). Deploys are manual — merging to `main` does not deploy anything.
