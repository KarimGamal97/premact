# PREMACT — Project Overview & Status

## Stack
- **Framework:** Nuxt 4 (`app/` directory convention) + Vue 3 `<script setup lang="ts">`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` + `@theme` tokens in `app/assets/css/main.css`)
- **State:** Pinia (`@pinia/nuxt`)
- **i18n:** `@nuxtjs/i18n` (`en` default LTR + `ar` RTL via `app/shared/i18n/locales/`)
- **Icons:** SVG components imported via `?component` (`vite-svg-loader`) from `app/shared/icons/`

---

## Completed
- [x] `nuxt.config.ts` configured with Tailwind v4, Pinia, `@nuxtjs/i18n` (`en`/`ar` RTL/LTR), `@nuxt/fonts` (`Jost`, `Inter`, `Cairo`), `@nuxt/image`, `@vueuse/nuxt`, and `vite-svg-loader`.
- [x] Tailwind v4 `@theme` design tokens, typography, RTL logical styles, chamfer clip-paths (`.chamfer-card`, `.chamfer-thumb`, `.chamfer-dropdown`), and marquee animations in `app/assets/css/main.css`.
- [x] Dual localized dictionaries in `app/shared/i18n/locales/en.json` and `app/shared/i18n/locales/ar.json`.
- [x] Core API client (`app/core/api/client.ts`) and site/navigation config (`app/core/config/site.ts`).
- [x] Shared UI primitives (`UButton`, `UInput`, `USectionEyebrow`, `UBadge`, `UChip`, `UModal`) and shared composables (`useLocaleSync`, `useRotatingText`, `useContactForm`).
- [x] Shared chrome & sections (`SiteNavbar` with Services chamfered outline dropdown `75:4082`, 44×44 mobile menu toggle & locale routing, `SiteFooter` with `pattern-bg.png`, `ContactSection` on `#020202` + pattern + radial glows with mobile-stacked channels and full-width submit, `FramedPhoto` shared across Home and Services).
- [x] Shared SVG icon registry (`app/shared/icons/index.ts`) with all Figma UI icons (`MenuIcon`, `ChevronDownIcon`, `ArrowRightIcon`, etc.), `stripe-bar.svg`, and 16 client marks.
- [x] Home feature vertical slice (`app/features/home/`) matching desktop (`22:2330`) and mobile (`26:977`) Figma designs (`types.ts`, `constants.ts`, `mock/`, `services/`, `store/`, `integrate.md`, `useHomeShowcase`, `#020202` + `pattern-bg.png` dark bands, elliptical Impact bottom glow, 2-page 6-case `HomeWorkSection` carousel + `VIEW ALL WORK` tile, and shared `ContactSection`, `HomeView.vue`, `app/pages/index.vue`).
- [x] About feature vertical slice (`app/features/about/`) with `types.ts`, `constants.ts`, `mock/`, `services/`, `store/`, `integrate.md`, `AboutWhoWeAreSection`, `AboutWhatWeDoSection`, `AboutHowWeWorkSection` (interactive 6-node E diagram), shared `ContactSection`, `AboutView.vue`, and `app/pages/about.vue`.
- [x] Services feature vertical slice (`app/features/services/`) with `types.ts`, `constants.ts`, `mock/`, `services/`, `store/`, `integrate.md`, `useServicesIndex`, `ServicesIndexSection` (interactive 8-service index + chamfered 2-column project work pane + link to service detail), `ServiceDetailView` (`/services/[slug]` covering all 8 Figma service detail frames: `75:2282` Consumer Insights, `75:2369` Brand Strategy, `75:2456` Brand Identity, `75:2543` Production, `75:2630` Studio, `75:2717` Social, `75:2804` Performance, and `75:2891` Digital Solutions with framed deliverables, light how-it-works steps, selected projects, and next service banner), shared `ContactSection`, `ServicesView.vue`, `app/pages/services/index.vue`, and `app/pages/services/[slug].vue`, wired from `SiteNavbar` dropdown and Home service rows.
- [x] Work feature vertical slice (`app/features/work/`) with `types.ts`, `constants.ts`, `mock/`, `services/`, `store/`, `integrate.md`, `useWorkFilter`, `WorkHeroFilterSection` (service filter dropdown + live count), `WorkProjectRow` (alternating P-frame cards + expanding orange stem), project preview `UModal`, shared `ContactSection`, `WorkView.vue`, and `app/pages/work.vue`, wired from `SiteNavbar` and Home work cards.

---

## Queued / Next
- [ ] Connect live backend endpoints (`GET /api/home`, `GET /api/about`, `GET /api/services`, `GET /api/services/:slug`, `GET /api/work`, `POST /api/contact/enquiries`) and flip mock flags (`USE_HOME_MOCK`, `USE_ABOUT_MOCK`, `USE_SERVICES_MOCK`, `USE_WORK_MOCK`, `USE_CONTACT_MOCK`) to `false`.
- [ ] Add dedicated Case Study detail pages when designs are provided.
