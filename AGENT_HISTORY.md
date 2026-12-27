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

### 2026-12-27 11:35 (IST) — Clean PDP Heading (Remove Variant Suffix) & Remove Storefront Italics
- **Summary:** Removed the parenthetical `({titleVariantSuffix})` (colour, size, storage) from the product `<h1>` in `ProductDetailPage.tsx` so product titles stay clean and editorial (selections remain clearly shown in the pickers below and carry into bag/checkout). Removed `italic` styling across public storefront headings and labels (`CustomiseFurnitureSection.tsx`, `CustomiseStudioPage.tsx`, `FestiveBanner.tsx`, `PoliciesPage.tsx`) in favour of upright serif typography.
- **Files Changed:** `src/components/ProductDetailPage.tsx`, `src/components/CustomiseFurnitureSection.tsx`, `src/components/CustomiseStudioPage.tsx`, `src/components/FestiveBanner.tsx`, `src/components/PoliciesPage.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** Confirmed `0` remaining `italic` classes across public storefront components (only architectural SVG annotations in `AtelierSvgs.tsx` and the admin empty-name fallback in `LeadsDashboardPage.tsx` remain); `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`, `3.13s`).

### 2026-12-27 11:25 (IST) — Remove PDP `SPECS` Blueprint Slide & Route All Customise Actions to `#customise` Page
- **Summary:** Filtered out the `type: 'blueprint'` (`SPECS`) slide from `activeGallery` and removed the `Size Blueprint` shortcut link in `ProductDetailPage.tsx` (leaving the full Specifications tab below untouched). Updated `handleOpenCustomCraft` in `src/App.tsx` to infer the matching piece category (`Sofas`, `Beds`, `Dining Sets`, `Storage`, `Center Tables`, or `Lounge Chairs`) from the product/label and navigate directly to `#customise` (`CustomiseStudioPage`) instead of opening the `CustomCraftModal` popup.
- **Files Changed:** `src/components/ProductDetailPage.tsx`, `src/App.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`, `3.04s`).

### 2026-12-27 11:12 (IST) — Replace PDP Photo Variant Thumbnails with Rounded Color Swatch Boxes
- **Summary:** Updated product color selectors on `ProductDetailPage` from photo-thumbnail cards to tactile rounded-edge square color swatch boxes (`rounded-xl`, `w-10 h-10 sm:w-11 sm:h-11`) with automatic light/dark checkmark contrast, active forest-green ring, selected shade indicator pill in the header, and a subtle made-to-order helper line. Added `ASWAN_STANDARD_COLOR_SWATCHES` (`12` curated shades) and `enrichColorVariantGroup` in `src/data/productVariants.ts` so all `75` products filter out duplicate pseudo-shades (e.g. `Suite View` / `Living Room View`) and offer up to `10` distinct deduplicated color boxes without needing separate product photos — while preserving full gallery photo swapping on products that have real `variantGalleries` color sets (indicated by a subtle corner dot).
- **Files Changed:** `src/data/productVariants.ts`, `src/components/ProductDetailPage.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `check_swatches.mjs` confirmed all `75` products render clean deduplicated swatch boxes with `0` fake room-view labels; `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`, `8.65s`).

### 2026-12-26 22:16 (IST) — Replace Manufacturing Gallery with 5 Cohesive Branded Aswan Factory Photos (`*_v2.webp`)
- **Summary:** Generated a cohesive 5-photo branded documentary set for `AboutManufacturingSection` anchored to Slide 1 (`Workshop Floor`, `Carpentry & Joinery`, `Tailoring`, `Hand Finishing`, `Inspection & Dispatch`) depicting the exact same facility architecture (dark charcoal steel trusses, skylights, left clerestory windows, alabaster walls with `#244237` forest-green dado band & brass trim, yellow floor aisle lines, matching `#244237` collared polos with gold Aswan `A` chest crest, tan canvas aprons, and the `ASWAN FURNITURE & INTERIORS — Custom Design. Perfectly Yours.` back-wall sign). Composited Slide 5's crisp sign interior onto Slide 1 to fix a soft `"Yourt."` spelling artifact, encoded all `5` to `1344×756` WebP (`690.5 KB` total), saved them to `src/assets/images/factory_*_v2.webp`, removed the `5` superseded `factory_*_179612829*.webp` files, updated `IMAGES.factory*` in `src/data/catalog.ts`, and uploaded all `5/5` to Supabase Storage `assets` bucket.
- **Files Changed:** `src/data/catalog.ts`, `src/assets/images/factory_{overview,joinery,tailoring,polishing,dispatch}_v2.webp` (added), `src/assets/images/factory_{overview,joinery,tailoring,polishing,dispatch}_179612829*.webp` (removed), `AGENT_HISTORY.md`
- **Database / Infra Changes:** Uploaded `5` cache-busted WebPs (`images/factory_*_v2.webp`) to Supabase Storage `assets` bucket on project `pnxoqswelandysjvpbpt` (`114956`–`159920` bytes each).
- **Verification:** Visual inspection of Slide 1 patched sign (`s1_sign_fixed.png`) and 5-thumbnail horizontal strip (`factory_final_strip.jpg`); Supabase MCP `execute_sql` confirmed all `5` objects in `storage.objects` (`bucket_id = 'assets'`); `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`, `3.21s`).

### 2026-12-26 19:04 (IST) — Compress, Upload & Wire Batch 2 Product Catalogue (`53` Folders, `317` WebPs → `50` New Living Products)
- **Summary:** Audited all `317` PNGs across `53` folders in `public/Product images/` (`2045.59 MB`, zero misplaced images; folder `#48` has `5` angles without `06_Lower_Corner_Leg_Detail-clean.png`), compressed all `317` images to `1360×1360` WebP (`67.71 MB` total, `96.7%` saved) into `.local-catalogue-cache/catalogue/` and uploaded all `317/317` to Supabase Storage `products` bucket, added `50` distinct Living models (`3` twin colorway pairs wired via `variantGalleries`: `#11/#12`, `#13/#14`, `#51/#52`) with exact `23.pptx` slide prices (`Slides 1–4, 7–14`), added `'1-seater'` SVG armchair diagram support in `OptionDiagramSvg.tsx`, excluded raw `public/Product images/` from git/Cloudflare assets/`dist/`, and synced all `75` active catalog rows (`14` Bedroom, `61` Living) to `public.products`.
- **Files Changed:** `src/data/catalogueBatch2.ts` (new), `src/data/catalog.ts`, `src/data/productDetails.ts`, `src/data/variantsLiving.ts`, `src/data/catalogueCategories.ts`, `src/components/OptionDiagramSvg.tsx`, `.gitignore`, `public/.assetsignore`, `vite.config.ts`, `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** Uploaded `317` WebPs to Supabase Storage `products` bucket (`catalogue/<slug>/*`, `286/317` first pass + `31/31` retry succeeded); upserted all `75` rows (`14` Bedroom, `61` Living) into `public.products` on Supabase project `pnxoqswelandysjvpbpt`.
- **Verification:** Supabase MCP `execute_sql` confirmed `public.products` (`Bedroom: 14`, `Living: 61`, total `75`); `verify_catalog.mjs` confirmed `TOTAL: 75`, `BATCH2: 50`, `UNIQUE_CATALOGUE_URLS: 485`, `MISSING_IN_LOCAL_CACHE: 0`, and exact subcategory counts; confirmed `dist/Product images` and `dist/products catalogue` are excluded (`False`); `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-24 16:37 (IST) — Compress Client Presentation `23.pptx` into `23-compressed.pptx` (`166.47 MB` → `17.91 MB`)
- **Summary:** Created `23-compressed.pptx` alongside `23.pptx` by converting all `75` opaque embedded PNG slides/media (`166.36 MB`) at full native pixel resolution into progressive `quality=84` JPEGs (`ppt/media/*.jpeg`), updating all `.rels` targets and re-packing with level-9 DEFLATE compression (reducing size by `89.2%` with virtually identical visual clarity for manual upload to Gemini).
- **Files Changed:** `23-compressed.pptx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `zipfile.testzip()` returned `None` with `75` media assets and `0` broken relationships; `read_file` rendered `23-compressed.pptx` (`51` slides) cleanly.

### 2026-12-10 15:37 (IST) — Align Catalogue Category Tabs 1-to-1 with Navbar Categories & Remove Extra `Coffee Table` Tab
- **Summary:** Removed the stray `'coffee-table'` top-level category tab from `src/data/catalogueCategories.ts` (which matched `teal-fluted-lounge-sofa-set` via its title and was absent from the main `Navbar`) and restored all Navbar-matched categories (`All`, `Living`, `Sofas`, `Bedroom`, `Mattress`, `Dining`, `Study Room`, `Storage`, `Outdoor`) in `src/components/CatalogPage.tsx` tabs instead of hiding categories without stocked items.
- **Files Changed:** `src/data/catalogueCategories.ts`, `src/components/CatalogPage.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-10 15:26 (IST) — Fix Swapped Azura/Noora Bed Photos & Isolate Per-Color Variant Galleries (`variantGalleries`)
- **Summary:** Visually audited all `168` product images across the `28` folders and found `2` misplaced Noora taupe scalloped petal closeup/leg photos inside `azura-navy-wing-bed` (`04_headboard_quilting_closeup.webp` and `06_footboard_gold_leg_detail.webp`), moved them to `noora-scallop-petal-bed` locally and in Supabase Storage `products` bucket, and added `variantGalleries` support in `ProductExtendedInfo` (`productDetails.ts`, `newCatalogueProducts.ts`, `ProductDetailPage.tsx`) so multi-colorway items (`serena-channel-bed`, `modena-modular-corner-set`, `marigold-hairpin-channel-sofa`) display only the active colorway's `6` angles in the gallery strip and switch galleries cleanly when another shade is clicked.
- **Files Changed:** `src/data/newCatalogueProducts.ts`, `src/data/productDetails.ts`, `src/components/ProductDetailPage.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** Moved `04_headboard_quilting_closeup.webp` and `06_footboard_gold_leg_detail.webp` from `products/catalogue/azura-navy-wing-bed/` to `products/catalogue/noora-scallop-petal-bed/` in Supabase Storage; upserted updated `25` rows in `public.products`.
- **Verification:** Contact-sheet visual audit across all `168` images, Supabase Storage `POST`/`DELETE` (`200`), `seed_products.mjs` upsert (`25` rows), `npm run lint` (`tsc --noEmit`), and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-10 15:12 (IST) — Add Architectural Vector Diagrams to All Product Option Cards (`OptionDiagramSvg`)
- **Summary:** Created `src/components/OptionDiagramSvg.tsx` rendering crisp, color-coded architectural SVG floorplans and elevation diagrams for every product size, seating layout, and storage option (Bed Sizes `72"×78" King` / `60"×78" Queen` / `36"×78" Single`, Bed Storage `Platform Open Base` / `Box Compartments` / `Hydraulic Lift`, Sofa Alignments `Left Chaise` / `Right Chaise` / `6-Seater L-Shape` / `Left-Return` / `Right-Return` / `Corner + Table + 2 Ottomans`, Sets `3+1+1 + Table` / `3+1+1` / `3+2` / `3+1` / `Pair of Armchairs`, and `2/3/4-Seater` widths) and integrated it into the variant option grid in `src/components/ProductDetailPage.tsx` (updating `AGENTS.md`).
- **Files Changed:** `src/components/OptionDiagramSvg.tsx`, `src/components/ProductDetailPage.tsx`, `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-10 15:02 (IST) — Remove Horizontal Subcategory Pill Strip Below Catalogue Tabs
- **Summary:** Removed the horizontal quick Subcategory pill strip beneath the category underline tabs in `src/components/CatalogPage.tsx`, keeping subcategory filtering inside the top category dropdown menus and the left Filters sidebar / mobile Filters drawer.
- **Files Changed:** `src/components/CatalogPage.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-10 14:56 (IST) — Fix Empty "Top Trending Products" Default Tab & Unify Homepage Subcategory Filtering
- **Summary:** Fixed `resolveTabs` in `src/data/newCatalogueProducts.ts` so `Best Seller` and `Most Popular` products (`12` models: `6` Living, `6` Bedroom) include `'bestseller'` in `product.tabs` (fixing the empty state on the homepage `Top Trending Products` section where `App.tsx` defaults `activeTab` to `'bestseller'`), and replaced duplicate substring subcategory filtering in `src/App.tsx` with `matchesCatalogueSubcategory` from `src/data/catalogueCategories.ts`.
- **Files Changed:** `src/data/newCatalogueProducts.ts`, `src/App.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** Confirmed `12` bestseller-tabbed products (`6` Living, `6` Bedroom) across all `25` products; `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-10 14:50 (IST) — Remove 12 Initial Placeholder Products & Enforce Exact Subcategory Filtering
- **Summary:** Removed all 12 initially seeded sample/placeholder products from `catalog.ts`, `productDetails.ts`, `variantsBedroomStorage.ts`, `variantsLiving.ts`, and `public.products` (leaving only the `25` curated catalogue products: `14` Bedroom beds and `11` Living sofas/sectionals/sets), repointed `ROOM_HOTSPOTS` and `App.tsx` default wishlist ID safely, replaced substring-matching `matchesCatalogueSubcategory` with `canonicalSubcategory` exact normalization in `catalogueCategories.ts`, refined per-product `subcategories` in `newCatalogueProducts.ts`, filtered empty categories/subcategories out of dropdowns and `CatalogSection.tsx` trending tabs, and added clickable Subcategory filter pills below the header tabs + inside `CatalogPage.tsx` Filters sidebar/drawer (plus shade filters matched against real upholstery tones).
- **Files Changed:** `src/data/catalog.ts`, `src/data/catalogueCategories.ts`, `src/data/newCatalogueProducts.ts`, `src/data/productDetails.ts`, `src/data/variantsBedroomStorage.ts`, `src/data/variantsLiving.ts`, `src/components/CatalogPage.tsx`, `src/components/CatalogSection.tsx`, `src/App.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** Deleted the `12` removed initial product rows and synced refined `subcategories`, `description`, and `display_order` across all `25` rows (`14` Bedroom, `11` Living) in `public.products` on Supabase project `pnxoqswelandysjvpbpt`.
- **Verification:** Subcategory matching script confirmed exact per-subcategory counts across all `25` products; Supabase `execute_sql` confirmed `25` rows; `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-10 14:35 (IST) — Bypass ISP `*.supabase.co` Timeouts via Same-Origin Storage & REST Proxies
- **Summary:** Diagnosed `net::ERR_CONNECTION_TIMED_OUT` on `pnxoqswelandysjvpbpt.supabase.co` from the local ISP connection and routed all Storage and PostgREST requests through same-origin `/__supabase_storage/*` and `/__supabase_rest/*` paths (`src/lib/storage.ts`, `src/lib/supabase.ts`, `index.html`). Added `supabase-local-storage-proxy` in `vite.config.ts` (serving immediately from `src/assets/` and gitignored `.local-catalogue-cache/`, falling back upstream), edge-cached `/__supabase_storage/*` and `/__supabase_rest/*` reverse proxies in `worker.js` and `wrangler.jsonc`, and `onError` skeleton fallback guards on hero images in `HeroSection.tsx`.
- **Files Changed:** `src/lib/storage.ts`, `src/lib/supabase.ts`, `index.html`, `src/components/HeroSection.tsx`, `vite.config.ts`, `worker.js`, `wrangler.jsonc`, `.gitignore`, `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None (uses existing Supabase Storage buckets & tables via edge/local proxy)
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`), and live `http://localhost:3000/__supabase_storage/...` checks returned `200` (`image/webp`).

### 2026-12-10 14:12 (IST) — Compress & Upload 28 Catalogue Product Folders to Supabase & Wire 25 Categorized Models
- **Summary:** Compressed all `168` studio and lifestyle PNGs across all `28` folders in `public/products catalogue/` (`2048×2048`, `1056.88 MB` total) to crisp `1400×1400` `.webp` (`34.01 MB`, `96.8%` size reduction), uploaded every asset to Supabase Storage bucket `products` (`catalogue/<slug>/*`), created and seeded the `public.products` table (`37` total catalog rows synced in `supabase/schema.sql`), added `src/data/newCatalogueProducts.ts` organizing `14` Bedroom beds (`#1–#15`, pairing `#3`/`#4` as `serena-channel-bed` colorways) and `11` Living sofas/sectionals/sets (`#16–#28`, pairing `#22`/`#23` as `modena-modular-corner-set` and `#25`/`#26` as `marigold-hairpin-channel-sofa` colorways) with multi-angle galleries and variant configurators across `catalog.ts`, `productDetails.ts`, `variantsBedroomStorage.ts`, `variantsLiving.ts`, and `catalogueCategories.ts`, and excluded raw unoptimized PNGs from git/Cloudflare/Vite `dist` via `.gitignore`, `public/.assetsignore`, and `vite.config.ts`.
- **Files Changed:** `src/data/newCatalogueProducts.ts`, `src/data/catalog.ts`, `src/data/productDetails.ts`, `src/data/variantsBedroomStorage.ts`, `src/data/variantsLiving.ts`, `src/data/catalogueCategories.ts`, `supabase/schema.sql`, `.gitignore`, `public/.assetsignore`, `vite.config.ts`, `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** Uploaded `168` `.webp` objects (`34.01 MB`) to Supabase Storage `products` bucket (`catalogue/*`); created `public.products` table (with `products_category_display_order_idx`, RLS policy `"Allow public catalog reads"`, `SELECT` for `anon, authenticated`, and `ALL` for `service_role`) and upserted all `37` catalog products (`17` Bedroom, `17` Living, `1` Dining, `2` Storage).
- **Verification:** All `168` uploaded Supabase Storage public URLs returned `HTTP 200`; `list_tables` confirmed `public.products` (`rls_enabled: true`, `rows: 37`); `get_advisors` checked security/performance; `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`, with `dist/products catalogue` excluded) passed (`exit code 0`).

### 2026-12-04 15:46 (IST) — Replace Low-Res Raster Catalogue Banner with Crisp Vector/HTML `FestiveBanner`
- **Summary:** Replaced the blurry `1024×192` raster JPEG promotional banner in `CatalogPage.tsx` with a dedicated `src/components/FestiveBanner.tsx` component rendering razor-sharp HTML/SVG typography, botanical pine/holly/gold foliage SVG corners, Festive Additional Offers slab table (`2%–5% Off`), NO Cost EMI bank badges (`ICICI Bank`, `YES BANK`, `AXIS BANK`), fixed `Home Refresh` spelling, and a clickable **Register Now** button wired to open `WelcomeLeadModal` in `App.tsx`.
- **Files Changed:** `src/components/FestiveBanner.tsx`, `src/components/CatalogPage.tsx`, `src/App.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-04 15:33 (IST) — Update Catalogue Promotional Banner to Christmas & New Year Banner
- **Summary:** Saved the new Christmas & New Year promotional banner to `src/assets/images/catalogue_festive_banner.jpg`, uploaded it to the Supabase Storage `assets` bucket (`images/catalogue_festive_banner.jpg`), and updated `CatalogPage.tsx` (`festiveBannerImg` and `alt` text) so all browsers immediately load the fresh banner without stale cache.
- **Files Changed:** `src/assets/images/catalogue_festive_banner.jpg`, `src/components/CatalogPage.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** Uploaded `images/catalogue_festive_banner.jpg` (`38.6 KB`) to Supabase Storage `assets` bucket on project `pnxoqswelandysjvpbpt`.
- **Verification:** Supabase Storage `HEAD` returned `HTTP 200`; `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 18:35 (IST) — Add `SessionStart` Hook to Auto-Load `AGENT_HISTORY.md` for New Agents
- **Summary:** Created `.agents/hooks.json` and `.agents/load-history.mjs` (`SessionStart` hook) so Antigravity automatically injects the latest up to 6 entries from `AGENT_HISTORY.md` into every new conversation's startup context without requiring manual reminders, and documented `.agents/` in `AGENTS.md`.
- **Files Changed:** `.agents/hooks.json`, `.agents/load-history.mjs`, `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** Executed `node ./load-history.mjs` from `.agents/` with a `SessionStart` stdin payload (`HOOK_VALID= true`, `CHARS= 4577`); `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 18:20 (IST) — Compress 11 New Customise JPEGs & Upsert to Supabase Storage (`products/customise/*`)
- **Summary:** Resized and compressed all 11 newly generated customisation photographs (`dining_edge_*.jpg`, `storage_doors_drawers.jpg`, `storage_sliding.jpg`, `hw_brass.jpg`, `hw_black.jpg`, `table_top_travertine.jpg`, `chair_lumbar.jpg`, `chair_cane_panel.jpg`, `chair_swivel.jpg`) from `1376×768` (`7.72 MB` total) down to `1100×614` progressive JPEGs (`0.98 MB` total, `59.0–123.5 KB` each, saving `6.75 MB` to match existing compressed assets), visually inspected compressed samples, and re-uploaded (`x-upsert: true`) all 11 to Supabase Storage bucket `products` under `customise/*`.
- **Files Changed:** `src/assets/customise/{dining_edge_chamfer,dining_edge_bullnose,dining_edge_matte_seal,storage_doors_drawers,storage_sliding,hw_brass,hw_black,table_top_travertine,chair_lumbar,chair_cane_panel,chair_swivel}.jpg`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** Upserted 11 compressed `.jpg` objects into Supabase Storage `products` bucket (`customise/*`); verified HTTP `200` and compressed `Content-Length` (`60,394–126,486` bytes) on every public CDN URL.
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`); all 11 Supabase public `HEAD` checks returned `200`.

### 2026-12-03 18:04 (IST) — Generate, Upload & Wire 11 Remaining Customise Studio Photographs (`customiseOptions.ts`)
- **Summary:** Generated and visually verified 11 title-accurate 16:9 studio photographs via `image-generator` (`dining_edge_chamfer.jpg`, `dining_edge_bullnose.jpg`, `dining_edge_matte_seal.jpg`, `storage_doors_drawers.jpg`, `storage_sliding.jpg`, `hw_brass.jpg`, `hw_black.jpg`, `table_top_travertine.jpg`, `chair_lumbar.jpg`, `chair_cane_panel.jpg`, `chair_swivel.jpg`), saved them locally under `src/assets/customise/`, uploaded all 11 to the Supabase Storage `products` bucket (`customise/*.jpg`), and wired them into `src/data/customiseOptions.ts` using `productUrl(...)`. The remaining 2 non-dimension items (`carved-wood` / `hw-wood` and `pair-of-2` / `chair-pair`) hit the free image-generation quota limit (`429 RESOURCE_EXHAUSTED`, ~4h57m cooldown) after the first 11 completed and remain on their dedicated schematic SVGs until quota resets.
- **Files Changed:** `src/assets/customise/{dining_edge_chamfer,dining_edge_bullnose,dining_edge_matte_seal,storage_doors_drawers,storage_sliding,hw_brass,hw_black,table_top_travertine,chair_lumbar,chair_cane_panel,chair_swivel}.jpg`, `src/data/customiseOptions.ts`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** Uploaded 11 `.jpg` objects to Supabase Storage `products` bucket under `customise/*` (all verified HTTP `200` on public URLs).
- **Verification:** `npm run lint` (`tsc --noEmit`), `npm run build` (`vite build`), and all Supabase Storage public `HEAD` checks returned HTTP `200`.

### 2026-12-03 17:31 (IST) — Add Lenis Smooth Scrolling, GPU Parallax Depth & Top Editorial Progress Bar
- **Summary:** Installed `lenis` (`package.json`, `bun.lock`) and created `src/lib/smoothScroll.ts` (`initSmoothScroll` with weighted easing, `MutationObserver` body-overflow lock awareness, `data-lenis-prevent` support for nested scrollable panels, and `prefers-reduced-motion` guard) plus `src/components/Parallax.tsx` (`ParallaxLayer` and `ScrollProgressBar` updating via `requestAnimationFrame` without React re-renders). Added parallax depth to `HeroSection.tsx`, `CustomiseFurnitureSection.tsx`, `AboutManufacturingSection.tsx`, and `CraftsmanshipAndFaq.tsx`, smoothed `Reveal.tsx` pacing, removed `scroll-smooth` from `index.html`, and updated `AGENTS.md`.
- **Files Changed:** `package.json`, `bun.lock`, `index.html`, `src/index.css`, `src/lib/smoothScroll.ts`, `src/components/Parallax.tsx`, `src/components/Reveal.tsx`, `src/components/HeroSection.tsx`, `src/components/CustomiseFurnitureSection.tsx`, `src/components/AboutManufacturingSection.tsx`, `src/components/CraftsmanshipAndFaq.tsx`, `src/components/CatalogPage.tsx`, `src/components/Navbar.tsx`, `src/App.tsx`, `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`), `npm run build` (`vite build`), and `npx --yes bun install --frozen-lockfile --dry-run` passed (`exit code 0`).

### 2026-12-03 17:08 (IST) — Add GPU-Accelerated Scroll Reveals, Hotspot Pulses & Drawer/Modal Animations
- **Summary:** Added architectural GPU-composited animations in `src/index.css` (`aswan-fade-in`, `aswan-fade-up`, `aswan-modal-pop`, `aswan-drawer-right`, `aswan-toast-up`, `aswan-hotspot-ring`, and hover `.aswan-card-lift` with `prefers-reduced-motion` safety) and created `src/components/Reveal.tsx` (`IntersectionObserver` viewport reveals). Wired staggered reveals, hover lifts, slide cross-fades, pulsing `ShopTheRoom` hotspots, FAQ answer fades, category dropdown entrances, modal/drawer entrances, toast animations, and updated `AGENTS.md`.
- **Files Changed:** `src/index.css`, `src/components/Reveal.tsx`, `src/components/CatalogSection.tsx`, `src/components/CustomiseFurnitureSection.tsx`, `src/components/ShopTheRoom.tsx`, `src/components/AboutManufacturingSection.tsx`, `src/components/CraftsmanshipAndFaq.tsx`, `src/components/CatalogPage.tsx`, `src/components/CartDrawer.tsx`, `src/components/WelcomeLeadModal.tsx`, `src/components/CustomCraftModal.tsx`, `src/components/SearchAndWishlistModals.tsx`, `src/components/UtilityModals.tsx`, `src/App.tsx`, `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 16:33 (IST) — Remove Category Section from Catalogue Filters & Replace Quick Pills with Dropdown Tabs
- **Summary:** Removed the Category & Subcategory list from `CatalogPage.tsx`'s shared Filters panel (`desktop sidebar` and `mobile Filters drawer`) and replaced the top category pills with interactive dropdown underline tabs (`All`, `Living`, `Sofas`, `Bedroom`, `Mattress`, `Dining`, `Study Room`, `Storage`, `Coffee Table`, `Outdoor`) that select categories and open grouped subcategory dropdown menus on demand.
- **Files Changed:** `src/components/CatalogPage.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 16:27 (IST) — Collapse Mobile Menu Categories by Default & Remove Track Order Button from Mobile Drawer
- **Summary:** Updated `Navbar.tsx` so `mobileExpandedCat` starts collapsed (`null` instead of `'Living'`) whenever opening the mobile menu drawer, and removed the **Track Order** button from the mobile drawer while keeping **Account** cleanly full-width.
- **Files Changed:** `src/components/Navbar.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 16:24 (IST) — Make Non-Sofa `#customise` Option Grids 2-Column with Compact Mobile Images
- **Summary:** Updated all non-sofa category steps (`Beds`, `Dining Sets`, `Storage`, `Center Tables`, `Lounge Chairs`) in `CustomiseStudioPage.tsx` (plus shared Step 4 upholstery cards and `OptionVisual.tsx`) to use 2-column mobile grids (`grid-cols-2`), compact `h-24` image thumbnails (`h-24 sm:h-auto sm:aspect-[16/10]`), and trimmed mobile spacing/text clamping so mobile `#customise` tabs match the compact Sofas layout.
- **Files Changed:** `src/components/CustomiseStudioPage.tsx`, `src/components/OptionVisual.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 16:19 (IST) — Remove Sticky Step Ribbon & Move Category Tabs Below Hero Image in `CustomiseStudioPage`
- **Summary:** Removed the sticky top step-jump/price ribbon (`jumpLinks`, `Est.` pill bar) from `CustomiseStudioPage.tsx`, added a subtle inline **Back to Storefront** link at the top of the hero, and converted the furniture category buttons (`Sofas`, `Beds`, `Dining Sets`, `Storage`, `Center Tables`, `Lounge Chairs`) into accessible underline tabs (`role="tablist"` / `role="tab"`) placed cleanly below the showcase image.
- **Files Changed:** `src/components/CustomiseStudioPage.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 16:15 (IST) — Remove "Why Choose Made-to-Order" 3-Card Strip from `CustomiseStudioPage`
- **Summary:** Removed the 3-card value-pillars strip (`Created Your Way`, `Fits Your Needs`, `Designed with Ease`) and unused icon imports (`Armchair`, `Scissors`, `SlidersHorizontal`) from `CustomiseStudioPage.tsx` so the hero banner flows directly into the interactive customiser builder.
- **Files Changed:** `src/components/CustomiseStudioPage.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 16:10 (IST) — Update Privacy Policy, Terms & Conditions & Official Policy Copy Across Storefront
- **Summary:** Created `src/data/policies.ts` and lazy-loaded `src/components/PoliciesPage.tsx` (`#policies/<section>` route + `PoliciesPageSkeleton`) covering all 8 Customer Policies & Terms of Service sections (Effective Date: 3 December 2026: Shipping & Delivery, Cancellation, Return & Refund, Warranty, Customised Furniture, Privacy Policy, Terms & Conditions, and Customer Support & Grievance Redressal). Updated `Footer.tsx` (all policy links wired to `#policies/<id>` plus updated Banjara Hills, Road No. 12, 3rd Floor showroom & support details), `WelcomeLeadModal.tsx` (**Terms & Conditions** and **Privacy Policy** links), `catalog.ts` `FAQ_CATEGORIES`, `HeroSection.tsx`, `CartDrawer.tsx`, `UtilityModals.tsx`, `ProductDetailPage.tsx`, and `AGENTS.md`.
- **Files Changed:** `src/data/policies.ts`, `src/components/PoliciesPage.tsx`, `src/components/Skeletons.tsx`, `src/App.tsx`, `src/components/Footer.tsx`, `src/components/WelcomeLeadModal.tsx`, `src/components/HeroSection.tsx`, `src/components/CartDrawer.tsx`, `src/components/UtilityModals.tsx`, `src/components/ProductDetailPage.tsx`, `src/data/catalog.ts`, `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 14:18 (IST) — Add Skeleton Loaders, Route/Vendor Code Splitting & LCP Performance Optimizations
- **Summary:**
  - Added architectural shimmer skeletons in `src/components/Skeletons.tsx` (`SkeletonBlock`, `CatalogPageSkeleton`, `ProductDetailSkeleton`, `CustomiseStudioSkeleton`, `LeadsDashboardSkeleton`, `LeadsTableSkeletonRows`) and wired `aswan-skeleton` / `.cv-auto` (`content-visibility: auto`) utilities in `src/index.css`.
  - Upgraded `ResilientImage.tsx` (`loading="lazy"`, `priority` opt-in, `.aswan-skeleton` shimmer while loading, `.complete` cache check) and `HeroSection.tsx` (skeleton underlay, LCP-safe `opacity-100`, next-slide prefetch).
  - Updated `AboutManufacturingSection.tsx` (adjacent workshop slide preload + `cv-auto`), `ShopTheRoom.tsx` / `CraftsmanshipAndFaq.tsx` (`cv-auto`), `LeadsDashboardPage.tsx` (`LeadsTableSkeletonRows`), `index.html` (viewport-scoped `rel="preload" as="image"` for Slide 1), `App.tsx` (`React.lazy` + `Suspense` route/modal splitting & idle prefetch), and `vite.config.ts` (`codeSplitting` vendor chunks for `react` and `lucide-react`).
- **Files Changed:** `src/components/Skeletons.tsx`, `src/components/ResilientImage.tsx`, `src/components/HeroSection.tsx`, `src/components/AboutManufacturingSection.tsx`, `src/components/ShopTheRoom.tsx`, `src/components/CraftsmanshipAndFaq.tsx`, `src/components/LeadsDashboardPage.tsx`, `src/App.tsx`, `src/index.css`, `index.html`, `vite.config.ts`, `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`), confirming split chunks with zero >500 kB bundle warning.

### 2026-12-03 14:05 (IST) — Sync `bun.lock` After Removing `@google/genai` for Cloudflare Builds
- **Summary:** Regenerated `bun.lock` via `npx --yes bun install --lockfile-only` so it matches `package.json` (removing `@google/genai` and its unused transitive dependencies) and unblocks `bun install --frozen-lockfile` in Cloudflare Workers Builds.
- **Files Changed:** `bun.lock`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npx --yes bun install --frozen-lockfile --dry-run`, `npm run lint` (`tsc --noEmit`), and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 13:43 (IST) — Migrate All Storefront & Product Images to Supabase Storage Buckets (`products`, `assets`)
- **Summary:** Compressed 10 oversized `.jpg` files (`bed_*.jpg`, `dining_*seater.jpg`, `welcome_mobile_banner.jpg`, saving ~`6.25 MB` across ~`637–922 KB -> ~69–159 KB` progressive JPEGs), uploaded all `95` image files from `src/assets/` (`72` into public bucket `products`, `23` into public bucket `assets`), created `src/lib/storage.ts` (`storageUrl`, `productUrl`, `assetUrl`), added `preconnect`/`dns-prefetch` for `pnxoqswelandysjvpbpt.supabase.co` in `index.html`, updated all image references across `catalog.ts`, `customiseOptions.ts`, `productDetails.ts`, `variantsLiving.ts`, `variantsBedroomStorage.ts`, `CatalogSection.tsx`, `CatalogPage.tsx`, `WelcomeLeadModal.tsx`, and `OptionVisual.tsx`, and documented the storage module and buckets in `AGENTS.md`.
- **Files Changed:** `src/lib/storage.ts`, `src/data/catalog.ts`, `src/data/customiseOptions.ts`, `src/data/productDetails.ts`, `src/data/variantsLiving.ts`, `src/data/variantsBedroomStorage.ts`, `src/components/CatalogSection.tsx`, `src/components/CatalogPage.tsx`, `src/components/WelcomeLeadModal.tsx`, `src/components/OptionVisual.tsx`, `src/assets/customise/bed_*.jpg`, `src/assets/customise/dining_*seater.jpg`, `src/assets/images/welcome_mobile_banner.jpg`, `index.html`, `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** Populated Supabase Storage buckets `products` (`72` objects, `3954.0 KB`) and `assets` (`23` objects, `1839.4 KB`) on project `pnxoqswelandysjvpbpt`.
- **Verification:** `npm run lint` (`tsc --noEmit`), `npm run build` (`vite build`), and live HTTP checks against all referenced Supabase Storage public URLs passed (`HTTP 200`, `0` missing).

### 2026-12-03 13:32 (IST) — Remove Unused Gemini API Dependency & Configuration
- **Summary:** Removed `GEMINI_API_KEY` from `.env` and `.env.example`, and uninstalled unused `@google/genai` (`38` packages removed from `package.json` / `package-lock.json`) since no billing-based API is needed and the storefront does not use `@google/genai` at runtime. Remaining customisation visuals will wait for free built-in image generation quota reset.
- **Files Changed:** `.env` (gitignored), `.env.example`, `package.json`, `package-lock.json`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 13:25 (IST) — Configure `GEMINI_API_KEY` & Test Nano Banana Image Generation (Blocked by Free Tier Quota)
- **Summary:** Added `GEMINI_API_KEY` to local `.env` (gitignored) and tested Nano Banana image generation against both `v1beta/interactions` and `v1beta/models/*:generateContent` using a temporary script outside the repo. Key authentication succeeded (`GET /v1beta/models` returned 200), but all Nano Banana image models (`gemini-nano-banana-2.1`, `gemini-3.1-flash-lite-image`, `gemini-3.1-flash-image`, `gemini-3-pro-image`, `gemini-2.5-flash-image`) returned HTTP `429` with `limit: 0` on the Free Tier, so the remaining 13 `customiseOptions.ts` visuals remain untouched until billing/Tier 1 is enabled or quota resets.
- **Files Changed:** `.env` (gitignored), `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `GET /v1beta/models` returned HTTP `200`; image generation calls to `v1beta/interactions` and `v1beta/models/*:generateContent` returned HTTP `429` (`limit: 0 ... on Free Tier`).

### 2026-12-03 13:12 (IST) — Move Compact "Custom Furniture For Every Space" Picker into Hero Right Zone
- **Summary:** Replaced the standalone bottom strip in `CustomiseFurnitureSection.tsx` by placing the 6 **Custom Furniture For Every Space** category tiles (`Sofas`, `Beds`, `Dining Sets`, `Storage`, `Center Tables`, `Chairs`) into a compact translucent card (`max-w-[268px]`/`288px`, 2×3 grid on desktop, single 6-tile row on tablet, compact 3×2 grid on mobile) in the right showcase zone so the bespoke living room background stays open and unobstructed.
- **Files Changed:** `src/components/CustomiseFurnitureSection.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 12:59 (IST) — Remove Floating Fabric, Wood Finish & Style Option Cards from Storefront Customisation Banner
- **Summary:** Removed the unused `Choose Fabric`, `Choose Wood Finish`, and `Choose Style` selector cards, inline style silhouettes, and `"Your brief"` summary line from `CustomiseFurnitureSection.tsx` (desktop, tablet, and mobile) so the section highlights the bespoke studio showcase, **Start Customising** CTA, and bottom space-category cards (`Sofas`, `Beds`, `Dining Sets`, `Storage`, `Center Tables`, `Chairs`) without confusing visitors.
- **Files Changed:** `src/components/CustomiseFurnitureSection.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 12:55 (IST) — Remove Mismatched Reused Images in `customiseOptions.ts` Pending Image Quota Reset
- **Summary:** Reverted 5 mismatched reused image mappings in `customiseOptions.ts` (`doors-drawers`, `sliding-wardrobe`, `pair-of-2`, `matching-lumbar`, `cane-side-inlay`) back to their dedicated `visualKey` graphics so no option card shows an inaccurate photo while waiting for the `429 RESOURCE_EXHAUSTED` image-generation quota reset (~4h20m).
- **Files Changed:** `src/data/customiseOptions.ts`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`).

### 2026-12-03 12:46 (IST) — Enforce Logical Compatibility Rules & Wire Remaining Studio Photos (`customiseOptions.ts`, `CustomiseStudioPage.tsx`)
- **Summary:** Audited every customisation path across Sofas, Beds, Dining Sets, Storage, Center Tables, and Lounge Chairs to eliminate impossible combinations, and mapped Lounge Chair Pair, Lumbar Pillow, and Sliding Wardrobe options to existing studio photography (image generation remains on a ~4h20m `429 RESOURCE_EXHAUSTED` cooldown).
- **Files Changed:** `src/data/customiseOptions.ts`, `src/components/CustomiseStudioPage.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`); exhaustive invariant check (`npx tsx verify_customise_logic.ts`) passed (`ALL_LOGIC_INVARIANTS_PASSED`).

### 2026-12-03 12:07 (IST) — Replace Vector Schematics with Generated Studio Photographs (`customiseOptions.ts`, `WelcomeLeadModal.tsx`)
- **Summary:** Generated 10 studio photographs (`bed_platform.jpg`, `bed_hydraulic.jpg`, `bed_drawers.jpg`, `bed_headboard_42.jpg`, `bed_headboard_50.jpg`, `bed_rounded_corner.jpg`, `dining_4seater.jpg`, `dining_6seater.jpg`, `dining_8seater.jpg`, and `welcome_mobile_banner.jpg`), wired them into `customiseOptions.ts` (Beds & Dining) and `WelcomeLeadModal.tsx` (mobile full-bleed terracotta/Sheesham banner), mapped 4 additional `customiseOptions.ts` items to existing studio photography, and updated `OptionVisual.tsx` to render `.jpg` lifestyle scenes with `object-cover`. Remaining close-up/size schematics hit the 4h54m `429 RESOURCE_EXHAUSTED` quota cap and remain as clean vector diagrams.
- **Files Changed:** `src/assets/customise/bed_*.jpg`, `src/assets/customise/dining_*seater.jpg`, `src/assets/images/welcome_mobile_banner.jpg`, `src/data/customiseOptions.ts`, `src/components/OptionVisual.tsx`, `src/components/WelcomeLeadModal.tsx`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`); verified via `npx tsx` that all `image` paths in `CATEGORY_CONFIGS` exist on disk (`MISSING_ASSETS: 0`).

### 2026-12-02 21:55 (IST) — Add WoodenStreet-Style Category-Specific Product Variants via Parallel Subagents
- **Summary:** Modeled WoodenStreet's product configurators across all 12 products using 3 parallel subagents: defined `ProductVariantGroup` / `ProductVariantOption` in `src/data/productVariants.ts`, authored Living/Sofa/Study/Outdoor variants in `src/data/variantsLiving.ts` (including `Plain Fabric` & `Premium Velvet` sub-groups and `Left Align`/`Right Align` orientation), authored Bedroom/Dining/Storage/Mattress variants in `src/data/variantsBedroomStorage.ts` (including `Color & Finishes`, `Size`, `Storage` with `Without Storage`/`With Box Storage`/`Hydraulic Storage`, `Thickness`, `Comfort Feel`, `Seating Capacity`, `Doors & Width`, and `Mirror Option`), and upgraded `ProductDetailPage.tsx` with visual thumbnail swatch cards, live per-option price calculation, dynamic title suffixes, image preview overrides, and cart/review configuration summaries.
- **Files Changed:** `src/data/productVariants.ts`, `src/data/variantsLiving.ts`, `src/data/variantsBedroomStorage.ts`, `src/components/ProductDetailPage.tsx`, `AGENTS.md`, `AGENT_HISTORY.md`
- **Database / Infra Changes:** None
- **Verification:** `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build`) passed (`exit code 0`); verified via `npx tsx` that all `12` products resolve custom variant groups with valid `defaultOptionId`s (`ALL_VARIANTS_VALID: 12`).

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
