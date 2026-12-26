# Aswan Furniture & Interiors — Agent Guide & Mandatory Rules

> **Mandatory for every agent:** Read this file and the latest entries in [`AGENT_HISTORY.md`](./AGENT_HISTORY.md) before making any changes. All rules below are always active for this repository.

---

## 1. Project Overview

- **Brand:** Aswan Furniture & Interiors (handcrafted solid-wood furniture & bespoke interiors in Sheesham, Burma Teak, and Indian Walnut).
- **Stack:** React 19, TypeScript, Vite 8 (`@tailwindcss/vite` / Tailwind CSS v4), Lucide React, Supabase (Postgres + PostgREST), Cloudflare Worker (`worker.js` + `wrangler.jsonc`).
- **Package Manager / Scripts (`package.json`):**
  - `npm run dev` — Vite dev server on `http://localhost:3000`
  - `npm run lint` — TypeScript check (`tsc --noEmit`)
  - `npm run build` — Production build to `./dist`
  - `npm run deploy` / `npm run cf:preview` — Build and deploy/preview via Wrangler

---

## 2. Architecture & File Map

### Entry & Routing (`src/App.tsx`)
Client-side navigation uses URL hash routes (no React Router):
- `/` (no hash) — Storefront landing page (`HeroSection`, `CatalogSection`, `CustomiseFurnitureSection`, `ShopTheRoom`, `AboutManufacturingSection`, `CraftsmanshipAndFaq`)
- `#product/<id>` — `ProductDetailPage`
- `#catalogue/<category>` — `CatalogPage` (`all`, or category IDs from `src/data/catalogueCategories.ts`)
- `#customise` — `CustomiseStudioPage`
- `#leads` — `LeadsDashboardPage` (auto-suppresses `WelcomeLeadModal` when opened directly)
- `#policies` / `#policies/<section>` — `PoliciesPage` (`shipping`, `cancellation`, `returns`, `warranty`, `customised`, `privacy`, `terms`, `support`)

### Key Directories & Files
- **Core UI (`src/components/`):**
  - `Navbar.tsx`, `Footer.tsx` (includes the **Leads** button opening `#leads`)
  - `HeroSection.tsx`, `CatalogSection.tsx`, `CatalogPage.tsx`, `FestiveBanner.tsx`, `ProductDetailPage.tsx`
  - `CustomiseFurnitureSection.tsx`, `CustomiseStudioPage.tsx`, `CustomCraftModal.tsx`, `OptionVisual.tsx`, `OptionDiagramSvg.tsx`
  - `ShopTheRoom.tsx`, `AboutManufacturingSection.tsx`, `CraftsmanshipAndFaq.tsx`
  - `CartDrawer.tsx`, `SearchAndWishlistModals.tsx`, `UtilityModals.tsx`, `ResilientImage.tsx`, `Reveal.tsx`, `Parallax.tsx`, `Skeletons.tsx`, `AtelierSvgs.tsx`
  - `WelcomeLeadModal.tsx` — Welcome promo popup capturing customer **Full Name** + **10-digit Indian Mobile (`+91`)** into Supabase and `localStorage` (`aswan_customer_name`, `aswan_customer_phone`)
  - `LeadsDashboardPage.tsx` — Protected admin view for captured leads (`#leads`), with search, source filter, phone copy, and **Export Excel (`.xlsx`)**
  - `PoliciesPage.tsx` — Full 8-section **Customer Policies & Terms of Service** page (`#policies/<section>`)
- **Static & Catalog Data (`src/data/`):**
  - `catalog.ts`, `catalogueBatch2.ts`, `catalogueCategories.ts`, `customiseOptions.ts`, `navigation.ts`, `newCatalogueProducts.ts`, `policies.ts`, `productDetails.ts`, `productVariants.ts`, `variantsLiving.ts`, `variantsBedroomStorage.ts`
- **Client Helpers (`src/lib/`):**
  - `storage.ts` — `storageUrl`, `productUrl`, and `assetUrl` helpers resolving Supabase Storage objects through same-origin `/__supabase_storage/<bucket>/<path>` (served locally from `src/assets` + `.local-catalogue-cache` in Vite dev/preview, and edge-cached via `worker.js` in production to prevent Indian ISP `*.supabase.co` timeouts)
  - `supabase.ts` — `saveCustomerLead` (`POST /__supabase_rest/v1/customer_leads`) & `fetchAdminLeads` (`POST /__supabase_rest/v1/rpc/admin_get_leads`)
  - `exportLeads.ts` — `formatLeadPhone`, `formatLeadSource`, `formatLeadDateTime`, and zero-dependency OOXML `.xlsx` generator (`buildLeadsXlsx`)
  - `orders.ts` — `localStorage`-backed recent order helpers (`aswan_recent_orders`, 24h cancellation window)
  - `smoothScroll.ts` — Weighted Lenis smooth-scroll controller (`initSmoothScroll`, `smoothScrollToTop`, `smoothScrollToElement`, `subscribeScrollFrame`) with reduced-motion and overlay scroll-lock awareness
- **Database & Deployment:**
  - `supabase/schema.sql` — Authoritative Postgres schema, `GRANT`s, RLS policies, and RPC functions for Supabase project `pnxoqswelandysjvpbpt`
  - `vite.config.ts` — Includes `supabase-local-storage-proxy`, `/__supabase_rest` dev proxy, `copy-unbundled-src-assets` plugin, and `DISABLE_HMR` guards (do not remove)
  - `worker.js`, `wrangler.jsonc` — Cloudflare Workers static asset serving, edge-cached `/__supabase_storage/*` and `/__supabase_rest/*` reverse proxies, and Open Graph / canonical URL `HTMLRewriter`
- **Workspace Automation (`.agents/`):**
  - `hooks.json` & `load-history.mjs` — `SessionStart` hook that automatically injects the latest `AGENT_HISTORY.md` entries into every new conversation's startup context

---

## 3. Design System & Coding Conventions

- **Palette (`src/index.css`):**
  - Background / Surface: `#FAF9F7` (`alabaster`), `#F2EFEA` / `#EFECE6` (`stone-surface`), `#FFFFFF`
  - Borders: `#E6E2DA` (`stone-border`), `#D4CFC5`
  - Text: `#1A1D1B` (`ink`), `#4E5551` (`ink-muted`), `#6C736F` (`ink-subtle`)
  - Brand Accents: `#244237` (`forest`), `#1B332A` (`forest-hover`), `#EBF1EE` (`forest-tint`), `#9A7B4F` (`champagne`)
- **Typography:** `Playfair Display` (`font-serif`) for headings, `Plus Jakarta Sans` (`font-sans`) for UI/body, `Red Hat Display` (`font-redhat`) where configured, `.tabular-nums` for prices/phone numbers/dates.
- **Mobile Copy Discipline:** Keep mobile views visual and lightweight—prefer crisp headings over long descriptions or multi-line paragraphs so mobile pages stay clean and never text-heavy.
- **State Persistence Keys:**
  - `localStorage`: `aaranya_bag`, `aaranya_wishlist`, `aswan_customer_name`, `aswan_customer_phone`, `aswan_recent_orders`
  - `sessionStorage`: `aswan_welcome_dismissed`, `aswan_admin_creds`

---

## 4. Database Structure & Schema Reference

- **Supabase Project:** `pnxoqswelandysjvpbpt` (**webaswan-netizen's Project**, Postgres `17`, region `ap-northeast-1`)
- **Authoritative Schema File:** `supabase/schema.sql`
- **Extensions:** `pgcrypto` (`1.3`, installed in `extensions` schema)

### Tables

1. **`public.customer_leads`** (`RLS: enabled`)
   - `id uuid PRIMARY KEY DEFAULT gen_random_uuid()`
   - `name text NULL`
   - `phone text NOT NULL`
   - `source text NOT NULL DEFAULT 'welcome_popup'`
   - `page_url text NULL`
   - `created_at timestamptz NOT NULL DEFAULT now()`
   - **Indexes:** `customer_leads_pkey` (`id`), `customer_leads_created_at_idx` (`created_at DESC`)
   - **Grants:** `USAGE` on `public` to `anon, authenticated`; `INSERT` on `public.customer_leads` to `anon, authenticated`; `SELECT, DELETE` to `authenticated`
   - **RLS Policies:**
     - `"Allow public lead inserts"` (`INSERT`, `TO anon, authenticated`, `WITH CHECK (char_length(trim(phone)) >= 10)`)
     - `"Allow admin lead reads"` (`SELECT`, `TO authenticated`, `USING (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')`)
     - `"Allow admin lead deletes"` (`DELETE`, `TO authenticated`, `USING (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')`)

2. **`public.products`** (`RLS: enabled`)
   - `id text PRIMARY KEY`
   - `name text NOT NULL`
   - `category text NOT NULL` (`CHECK (category IN ('Living', 'Bedroom', 'Storage', 'Dining'))`)
   - `subcategories text[] NOT NULL DEFAULT '{}'::text[]`
   - `wood text NOT NULL`
   - `price integer NOT NULL CHECK (price > 0)`
   - `compare_at_price integer NOT NULL CHECK (compare_at_price >= price)`
   - `image_url text NOT NULL`
   - `gallery_urls jsonb NOT NULL DEFAULT '[]'::jsonb`
   - `variants jsonb NOT NULL DEFAULT '[]'::jsonb`
   - `tag text NULL`
   - `dimensions text NOT NULL`
   - `lead_time text NOT NULL`
   - `description text NOT NULL`
   - `display_order integer NOT NULL DEFAULT 100`
   - `created_at timestamptz NOT NULL DEFAULT now()`
   - `updated_at timestamptz NOT NULL DEFAULT now()`
   - **Indexes:** `products_pkey` (`id`), `products_category_display_order_idx` (`category, display_order`)
   - **Grants:** `USAGE` on `public` to `anon, authenticated`; `SELECT` on `public.products` to `anon, authenticated`; `ALL` to `service_role`
   - **RLS Policies:**
     - `"Allow public catalog reads"` (`SELECT`, `TO anon, authenticated`, `USING (true)`)

3. **`private.admin_credentials`** (unexposed `private` schema, `RLS: enabled`, no public/client policies — accessed only by `SECURITY DEFINER` RPCs)
   - `username text PRIMARY KEY`
   - `password_hash text NOT NULL` (bcrypt via `extensions.crypt(..., extensions.gen_salt('bf'))`)
   - `updated_at timestamptz NOT NULL DEFAULT now()`
   - **Indexes:** `admin_credentials_pkey` (`username`)

### RPC Functions
- **`public.admin_get_leads(p_username text, p_password text)`** (`SECURITY DEFINER`, `set search_path = ''`, `EXECUTE` granted to `anon, authenticated`): verifies `p_username` + `p_password` against `private.admin_credentials` and returns `id, name, phone, source, page_url, created_at` from `public.customer_leads` ordered by `created_at DESC` (limit `1000`).

### Storage Buckets (`storage.buckets`)
- **`products`** (`public: true`): Product photography, product alt detail views, category thumbnails, product variant images (`catalogue/*`, `images/*`), and `#customise` visual option assets (`customise/*`).
- **`assets`** (`public: true`): Storefront hero slides, brand emblem/lockup graphics, workshop manufacturing gallery, bespoke showcase backgrounds, catalogue winter banner, and welcome banner (`images/*`).

---

## 5. Supabase & Security Rules

1. **Never expose secrets in client code:** Only `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` may be accessed in `src/`. Never expose `SUPABASE_SECRET_KEY` or plaintext admin passwords in `src/`, `.env.example`, or `supabase/schema.sql`.
2. **Keep `public.customer_leads` insert-only for `anon`:**
   - `anon` must only have `INSERT` privilege (enforced by RLS policy `"Allow public lead inserts"`). Never grant `SELECT`, `UPDATE`, or `DELETE` to `anon` on `public.customer_leads`.
   - When creating SQL tables/policies, always include explicit schema `USAGE` and table `GRANT` statements alongside RLS policies.
3. **Keep `supabase/schema.sql` & Section 4 in sync:** Any live SQL change (tables, columns, types, constraints, indexes, grants, RLS policies, extensions, or RPC functions) made via Supabase MCP or SQL Editor **must** also be reflected idempotently in `supabase/schema.sql` and documented in **Section 4** of `AGENTS.md` in the same task.

---

## 6. Mandatory Agent Workflow & Maintenance Rules

Every agent working in this repository **must** follow these rules:

1. **Orient first:** Read `AGENTS.md` (including Section 4 database schema) and the top/latest entries of `AGENT_HISTORY.md` before editing files or running database changes.
2. **Coordinate scope:** Respect active changes in the working tree (`git status`). Avoid editing files outside your assigned feature unless required for wiring, and never overwrite unrelated work.
3. **Verify before finishing:** Run `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) after any TypeScript/UI/build change, and verify database changes directly (`list_tables`, SQL checks, `get_advisors`) when modifying Supabase.
4. **Keep `AGENTS.md` up to date on time:** Whenever you add, rename, or remove pages/routes, components, `src/lib/*` modules, `localStorage`/`sessionStorage` keys, environment variables, build configs, or **any database structure (tables, columns, indexes, RLS policies, grants, functions)**, update the relevant section of `AGENTS.md` in the same task.
5. **Mandatory History Reporting (`AGENT_HISTORY.md`):** Before concluding **any** task that modifies files, dependencies, configuration, or the Supabase database, **prepend a new entry at the top of the Log section in `AGENT_HISTORY.md`** following the exact template in that file (date/time, task summary, files/DB changes made, and verification checks run).
