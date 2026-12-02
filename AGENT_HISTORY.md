# Agent Work History

> **Mandatory Rule:** Every agent that modifies code, configuration, documentation, or database state in this repository **must** prepend a new entry under **Log Entries** (newest first) before completing its task. Keep entries factual and concise—only record files, database changes, and checks you directly observed.

## Entry Template

```markdown
### YYYY-MM-DD HH:MM (IST) — <Short Task Title>
- **Summary:** <1–2 sentences describing what was implemented or fixed>
- **Files Changed:** `<path1>`, `<path2>` (or `None`)
- **Database / Infra Changes:** <Supabase SQL/RLS/RPC/Env changes, or `None`>
- **Verification:** <Exact commands/checks run and observed results>
```

---

## Log Entries

### 2026-12-02 20:50 (IST) — Replace Mobile Modal Thumbnail Box with Seamless Blended Banner
- **Summary:** Replaced the boxed mobile thumbnail inside `WelcomeLeadModal.tsx` with a full-bleed blended mobile promo header using `PRODUCT_ALT_IMAGES.ariaAlt` behind a left-to-right terracotta gradient (keeping the vertical arch layout on `md:`+). Image generation quota was exhausted (`429`), so existing studio photography was blended seamlessly.
- **Files Changed:** `src/components/WelcomeLeadModal.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-02 20:46 (IST) — Optimize Welcome Lead Popup (`WelcomeLeadModal.tsx`) for Mobile Devices
- **Summary:** Compacted the mobile promo header into a side-by-side banner (`~120px` instead of a tall stacked block), added `max-h-[92dvh] overflow-y-auto` + body scroll lock, set `16px` mobile input text to prevent iOS zoom, added `enterKeyHint`, and disabled auto-focus on `< 768px` viewports so the virtual keyboard doesn't obscure the popup on open.
- **Files Changed:** `src/components/WelcomeLeadModal.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-02 20:42 (IST) — Remove Mobile Category Strip Under Navbar
- **Summary:** Removed the mobile & tablet horizontal category strip beneath the navbar in `Navbar.tsx` and adjusted the fixed navbar spacer (`h-[56px] sm:h-[64px] lg:h-[74px]`) and pill rounding so mobile categories remain accessible via the slide-in drawer and page sections without extra bar clutter.
- **Files Changed:** `src/components/Navbar.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-02 20:03 (IST) — Expand Catalogue Categories & Add Products Across All Categories
- **Summary:** Expanded `CATALOGUE_CATEGORIES` and matching logic in `catalogueCategories.ts` from 6 to 10 categories (`All`, `Living`, `Sofas`, `Bedroom`, `Mattress`, `Dining`, `Study Room`, `Storage`, `Coffee Table`, `Outdoor`), wired all 8 **Shop by Categories** tiles in `CatalogSection.tsx` to `#catalogue/<id>`, and added 6 new products (`Sienna 3-Seater Sofa`, `Aether Latex Mattress`, `Tara Teak Study Desk`, `Veranda Teak Balcony Set`, `Alora Four-Poster Bed`, `Meera 3-Door Wardrobe`) with full detail metadata in `productDetails.ts`.
- **Files Changed:** `src/data/catalogueCategories.ts`, `src/data/catalog.ts`, `src/data/productDetails.ts`, `src/components/CatalogPage.tsx`, `src/components/CatalogSection.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`); verified via `npx tsx` that all 10 categories match >= 1 product (`all: 12`) and `MISSING_DETAILS: 0`.

### 2026-12-02 19:52 (IST) — Mobile Right Slide-In Menu Drawer, Section Compactness & Policy Updates
- **Summary:**
  - Converted the mobile navigation drawer in `Navbar.tsx` into a full-height (`h-dvh`) right slide-in panel (`w-[86vw] max-w-[360px]`) with backdrop blur, body-scroll lock, compact category accordions, and a slim horizontal scrollable mobile category strip.
  - Added all 8 navbar categories & multi-column mega-menus (`navigation.ts`), built `CustomiseStudioPage.tsx` (`#customise`) with `OptionVisual.tsx` and generated/cropped category assets (`src/assets/customise/*`), updated `Shop by Categories` (`CatalogSection.tsx`) to a 5+3 desktop / 3-column mobile grid (`cat_mattress.webp`, `cat_outdoor.webp`), compacted `HeroSection.tsx`, `CustomiseFurnitureSection.tsx`, and `AboutManufacturingSection.tsx` (single-row 5-thumbnail filmstrip), and standardized 3-year warranty, removal of Free Pan-India Delivery, and 24-hour-only order cancellation (`orders.ts`, `CartDrawer.tsx`, `UtilityModals.tsx`).
- **Files Changed:** `src/components/Navbar.tsx`, `src/components/CatalogSection.tsx`, `src/components/AboutManufacturingSection.tsx`, `src/components/HeroSection.tsx`, `src/components/CustomiseFurnitureSection.tsx`, `src/components/CustomiseStudioPage.tsx`, `src/components/OptionVisual.tsx`, `src/components/CartDrawer.tsx`, `src/components/UtilityModals.tsx`, `src/components/CatalogPage.tsx`, `src/components/ProductDetailPage.tsx`, `src/components/Footer.tsx`, `src/data/navigation.ts`, `src/data/customiseOptions.ts`, `src/data/catalog.ts`, `src/data/productDetails.ts`, `src/lib/orders.ts`, `src/App.tsx`, `src/assets/customise/*`, `src/assets/images/cat_mattress.webp`, `src/assets/images/cat_outdoor.webp`, `src/assets/images/hero_*_bedroom_*.webp`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None in this final pass (client-side `.env` / `supabase/schema.sql` already synced with live `pnxoqswelandysjvpbpt` schema).
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-02 19:49 (IST) — Use Winter Banner Image & Trim Mobile Copy on Catalogue Page
- **Summary:** Added `src/assets/images/catalogue_winter_banner.jpg` as the catalogue page banner, removed the descriptive paragraph below the heading to keep mobile view heading-first and clutter-free, and added the **Mobile Copy Discipline** convention to `AGENTS.md`.
- **Files Changed:** `src/assets/images/catalogue_winter_banner.jpg`, `src/components/CatalogPage.tsx`, `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-02 19:40 (IST) — Redesign Catalogue Page (`CatalogPage.tsx`) for Compact Mobile Grid & Bottom Filter/Sort Bar
- **Summary:** Updated `CatalogPage.tsx` to match the reference catalogue layout: added a compact top offer strip, inline category heading + product count, slim quick-category pills, a 2-column mobile product grid (`grid-cols-2`) with top-left `BESTSELLER`/`NEW`/`POPULAR` pills and uncluttered mobile card bodies, and a sticky bottom Filters + Sort bar (`lg:hidden`) while keeping the desktop sidebar and action buttons intact.
- **Files Changed:** `src/components/CatalogPage.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-02 19:25 (IST) — Enable Row Level Security on `private.admin_credentials`
- **Summary:** Enabled RLS on `private.admin_credentials` in Supabase as defense-in-depth and updated `supabase/schema.sql` and `AGENTS.md` Section 4 to reflect `RLS: enabled`.
- **Files Changed:** `supabase/schema.sql`, `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** Executed `alter table private.admin_credentials enable row level security;` on Supabase project `pnxoqswelandysjvpbpt`.
- **Verification:** `list_tables` (`public`, `private`) confirmed `rls_enabled: true` on both `public.customer_leads` and `private.admin_credentials` with no RLS advisory; live `/rest/v1/rpc/admin_get_leads` check with `admin` / `5522` returned `RPC_LEADS_COUNT:2`.

### 2026-12-02 19:22 (IST) — Document Database Structure & Schema Sync Rules in `AGENTS.md`
- **Summary:** Inspected live Supabase tables, columns, indexes, RLS policies, extensions, and RPC functions for `pnxoqswelandysjvpbpt` and added Section 4 (**Database Structure & Schema Reference**) plus strict schema-tracking rules to `AGENTS.md`.
- **Files Changed:** `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None (read-only schema inspection)
- **Verification:** Verified schema details against live Supabase (`list_tables`, `pg_indexes`, `pg_proc`) and confirmed `AGENTS.md` remains under the `24,000`-byte rule limit.

### 2026-12-02 19:20 (IST) — Add Project Guidance (`AGENTS.md`), Agent History (`AGENT_HISTORY.md`), & Restore Footer Leads Link
- **Summary:** Analyzed the repository structure, routing, styling, build config, and Supabase setup; created `AGENTS.md` (always-active project guide & mandatory rules) and `AGENT_HISTORY.md` (agent activity log). Also caught and restored `onOpenLeads` / the **Leads** button in `Footer.tsx` after a concurrent edit reverted it.
- **Files Changed:** `AGENTS.md`, `AGENT_HISTORY.md`, `src/components/Footer.tsx`
- **Database / Infra Changes:** None
- **Verification:** `AGENTS.md` size checked (`6,678` bytes, well under `24,000`-byte limit); `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-02 19:03 (IST) — Remove CSV Export in Favor of Formatted Excel Export
- **Summary:** Removed the **Export CSV** button and unused CSV serialization helpers from the Leads Dashboard so **Export Excel (`.xlsx`)** is the single export path.
- **Files Changed:** `src/components/LeadsDashboardPage.tsx`, `src/lib/exportLeads.ts`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-02 18:56 (IST) — Add Formatted Excel (`.xlsx`) & Fixed CSV Exports
- **Summary:** Fixed Excel scientific notation (`9.19E+11`) and narrow column clipping by building `src/lib/exportLeads.ts` (phone formatting `+91 XXXXX XXXXX`, readable IST timestamps and source labels, and a zero-dependency OOXML `.xlsx` generator with auto-fitted columns and frozen headers).
- **Files Changed:** `src/lib/exportLeads.ts`, `src/components/LeadsDashboardPage.tsx`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` and `npm run build` passed; verified generated `.xlsx` ZIP/OOXML structure via `System.IO.Compression.ZipFile`.

### 2026-12-02 18:47 (IST) — Add Footer Leads Button, Username/Password Auth, & Customer Name Capture
- **Summary:**
  - Fixed `401` (`42501: permission denied for table customer_leads`) by granting `USAGE` on `public` and `INSERT` on `public.customer_leads` to `anon, authenticated`.
  - Added nullable `name` column to `public.customer_leads` and updated `WelcomeLeadModal.tsx` + `saveCustomerLead` to capture and validate customer full names.
  - Built `LeadsDashboardPage.tsx` (`#leads` route in `App.tsx`, accessible via the **Leads** button in `Footer.tsx`) backed by `private.admin_credentials` (`pgcrypto` bcrypt hash) and `public.admin_get_leads(p_username, p_password)`.
- **Files Changed:** `supabase/schema.sql`, `src/lib/supabase.ts`, `src/components/WelcomeLeadModal.tsx`, `src/components/LeadsDashboardPage.tsx`, `src/components/Footer.tsx`, `src/App.tsx`
- **Database / Infra Changes:** Live Supabase project `pnxoqswelandysjvpbpt`: granted `public` usage + `customer_leads` insert privileges; added `name text` column and `customer_leads_created_at_idx`; added admin RLS policies; created `private.admin_credentials` and `public.admin_get_leads`.
- **Verification:** `npm run lint` and `npm run build` passed; verified rolled-back `anon` insert and live `/rest/v1/rpc/admin_get_leads` auth rejection (`401`) and success (`200`).

### 2026-12-02 (Baseline) — Storefront Foundation & Category/Subcategory Refactor
- **Summary:** Initialized Aswan Furniture & Interiors storefront (`React 19`, `Vite 8`, `Tailwind CSS v4`, Cloudflare Worker `worker.js`), customisation studio (`CustomiseStudioPage`), product detail pages, cart/wishlist/orders, and ongoing category/navigation updates (`CatalogSection.tsx`, `Navbar.tsx`, `catalogueCategories.ts`, `navigation.ts`).
- **Files Changed:** Baseline repository (`src/*`, `worker.js`, `wrangler.jsonc`, `index.html`, `package.json`, `vite.config.ts`)
- **Database / Infra Changes:** Initialized `public.customer_leads` table with RLS enabled
- **Verification:** Observed via `git log -n 10 --oneline` and `git status --short`.
