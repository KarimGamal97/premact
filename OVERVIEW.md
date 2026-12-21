# PREMACT — Project Overview & Status

## Stack
- **Framework:** Nuxt 4 (`app/` directory convention) + Vue 3 `<script setup lang="ts">`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` + `@theme` tokens in `app/assets/css/main.css`)
- **State:** Pinia (`@pinia/nuxt`)
- **i18n:** `@nuxtjs/i18n` (`en` default LTR + `ar` RTL via `app/shared/i18n/locales/`)
- **Icons:** SVG components imported via `?component` (`vite-svg-loader`) from `app/shared/icons/`

---

## Completed
- [x] `nuxt.config.ts` configured with Tailwind v4, Pinia, `@nuxtjs/i18n` (`en`/`ar` RTL/LTR), `@nuxt/fonts` (`IBM Plex Sans Arabic`), `@nuxt/image`, `@vueuse/nuxt`, and `vite-svg-loader`.
- [x] Tailwind v4 `@theme` design tokens, global `IBM Plex Sans Arabic` typography, RTL logical styles, sticky-safe `overflow-x: clip` on `body`, chamfer clip-paths (`.chamfer-card`, `.chamfer-thumb`, `.chamfer-dropdown`), and marquee animations in `app/assets/css/main.css`.
- [x] Dual localized dictionaries in `app/shared/i18n/locales/en.json` and `app/shared/i18n/locales/ar.json`.
- [x] Core API client (`app/core/api/client.ts`) and site/navigation config (`app/core/config/site.ts`, 7 active services with Consumer Insights removed).
- [x] Shared UI primitives (`UButton`, `UInput`, `USectionEyebrow`, `UBadge`, `UChip`, `UModal`) and shared composables (`useLocaleSync`, `useRotatingText`, `useContactForm`).
- [x] Shared chrome & sections (`SiteNavbar` with Services chamfered outline dropdown `75:4082`, 44×44 mobile menu toggle & locale routing, `SiteFooter` with `pattern-bg.png`, `ContactSection` on `#020202` + pattern + radial glows with mobile-stacked channels and full-width submit, `FramedPhoto` shared across Home, Services, and Work with `work-row` and `case-hero` variants).
- [x] Shared SVG icon registry (`app/shared/icons/index.ts`) with all Figma UI icons (`MenuIcon`, `ChevronDownIcon`, `ArrowRightIcon`, etc.), `stripe-bar.svg`, and 16 client marks.
- [x] Home feature vertical slice (`app/features/home/`) matching desktop (`22:2330`) and mobile (`26:977`) Figma designs (`types.ts`, `constants.ts`, `mock/`, `services/`, `store/`, `integrate.md`, `useHomeShowcase`, top 3 hero showcase projects = `Al Tahhan Dates`, `Linah Farms`, `Wee Cheese` using `/images/home/{tahan,lina,we}-cover.png`, `#020202` + `pattern-bg.png` dark bands, elliptical Impact bottom glow, 39 real client logos in `public/images/clients/` visible on both mobile and desktop with numbered priority clients `1`–`15` appearing first, 2-page 6-case `HomeWorkSection` carousel linking directly to `/work/[slug]` + `VIEW ALL WORK` tile, 7 numbered services, `HomeView.vue`, `app/pages/index.vue`).
- [x] About feature vertical slice (`app/features/about/`) with `types.ts`, `constants.ts`, `mock/`, `services/`, `store/`, `integrate.md`, `AboutWhoWeAreSection`, `AboutWhatWeDoSection`, `AboutHowWeWorkSection` (interactive 6-node E diagram), `AboutView.vue`, and `app/pages/about.vue`.
- [x] Dedicated Contact page (`app/pages/contact.vue`) rendering `ContactSection` exclusively (removed from Home, About, Services, Service Detail, Work, and Work Case Study pages to eliminate duplicate sections and extra scrolling); all navbar and CTA links now route directly to `/contact`.
- [x] Services feature vertical slice (`app/features/services/`) with `types.ts`, `constants.ts`, `mock/`, `services/`, `store/`, `integrate.md`, `useServicesIndex`, `ServicesIndexSection` (7 services, `Consumer Insights` removed, `VIEW SERVICE` label removed, each row directly links to `/services/[slug]` with hover/focus live preview showing all real projects + true project counts), `ServiceDetailView` (`/services/[slug]` covering 7 service detail pages with exact real projects mapped per service: Brand Strategy [3], Brand Identity [6], Production [9 including Al Tahhan, Linah Farms, Dr. Amina], Studio [3: Mega Lab & Scan, DioCast, Dr. Amina], Social [7 including Hlayel], Performance [5], Digital Solutions [5], chaining back to `brand-strategy`), `ServicesView.vue`, `app/pages/services/index.vue`, and `app/pages/services/[slug].vue`.
- [x] Work feature vertical slice (`app/features/work/`) populated with **35 real projects** and WebP-optimized assets in `public/images/work/<slug>/` (`types.ts`, `constants.ts`, `mock/`, `services/`, `store/`, `integrate.md`, `useWorkFilter` with combined Service + Location query filtering, `WorkHeroFilterSection`, `WorkStickyFilterBar` pinned under the navbar with `ALL SERVICES` + `ALL LOCATIONS` [`Egypt`, `Gulf`, `Regional`], redesigned `WorkProjectRow` using 14 industry categories, location tag, pill chips, and `FramedPhoto`, `WorkView.vue`, `app/pages/work/index.vue`), plus dedicated Case Study detail page (`app/pages/work/[slug].vue`, `WorkCaseDetailView.vue`, `WorkCaseHeroSection`, `WorkCaseStorySection`, `WorkCaseVideoSection` full-width YouTube embeds wired for `go-cheese`, `mega-production` [2 videos], `flexbox-production`, and `dr-amina-store`, `WorkCaseResultsSection` rendering real metrics when provided and CTA-only otherwise, `WorkCaseGallerySection` with vertical uncropped stack for `<= 2` images and peeking uncropped slider for `> 2` images, `WorkCaseNextSection`).

---

## Queued / Next
- [ ] Connect live backend endpoints (`GET /api/home`, `GET /api/about`, `GET /api/services`, `GET /api/services/:slug`, `GET /api/work`, `GET /api/work/:slug`, `POST /api/contact/enquiries`) and flip mock flags (`USE_HOME_MOCK`, `USE_ABOUT_MOCK`, `USE_SERVICES_MOCK`, `USE_WORK_MOCK`, `USE_CONTACT_MOCK`) to `false`.
- [ ] Optional: add dedicated cover/gallery stills for `dr-amina-store`, `diocast`, and `mega-production` when supplied.
