# INDE DIGITAL

Brand system and working local website preview, prepared for developer handoff.

Start with [`START-HERE-DEVELOPER.md`](START-HERE-DEVELOPER.md). It maps every editable area, explains how to add case studies and media, documents the contact-form integration, and lists the remaining launch work.

## Open

- Website: http://127.0.0.1:4173/
- Work: http://127.0.0.1:4173/work/
- Services: http://127.0.0.1:4173/services/
- About: http://127.0.0.1:4173/about/
- Insights: http://127.0.0.1:4173/insights/
- Contact: http://127.0.0.1:4173/contact/
- Brand guide: http://127.0.0.1:4173/brand/
- Asset pack: `public/brand-assets/INDE-brand-kit.zip`
- Brand rules and reference analysis: `public/brand-assets/brand-guidelines.md`

The preview server must be running for the local links to work. No site has been publicly deployed.

## Run and build

Node 22.12+ recommended; dependencies are pinned by pnpm-lock.yaml.

```sh
pnpm install --frozen-lockfile
pnpm run dev
pnpm run build
pnpm run start
```

This is a Next.js App Router project. `pnpm run dev` and `pnpm run start` both serve http://127.0.0.1:4173/. `pnpm run build` produces the production server in `.next/`.

Routes are `/`, `/work/`, `/services/`, `/about/`, `/insights/`, `/contact/`, `/brand/`, and the App Router 404 for unknown paths. Preview pages stay `noindex,nofollow`.

## Deploy on Netlify

Connect the repository in Netlify. The build is defined in `netlify.toml`:

- Build command: `pnpm run build`
- Publish directory: `.next`
- Node: 22

Netlify detects `pnpm-lock.yaml` and applies its Next.js runtime automatically. Do not add `@netlify/plugin-nextjs`. Remove `noindex,nofollow` in `src/app/layout.tsx` only when the public site is approved for search.

## Structure

- `src/app/`: Next.js routes, root layout and page metadata.
- `src/app/(site)/`: homepage, work, services, about, insights and contact routes.
- `src/components/site/`: navigation, footer, optimized brand imagery, GSAP motion and project-brief form.
- `src/content.ts`: typed case-study and editorial data. Replace with a CMS adapter when needed; no live CMS is connected.
- `src/BrandGuide.tsx`: visual identity guide and asset downloads.
- `src/styles.css`, `sections.css`, `brand.css`: responsive token-based styling.
- `scripts/brand-assets.cjs`: source-derived vector tracing, outlined Manrope lockups and export generation.
- `source-assets/`: supplied symbol/banner, generated image masters and image prompts.
- `public/brand-assets/`: ready-to-use vector and raster exports, plus usage rules.

To regenerate the vector and raster assets, run `pnpm run assets` after dependency installation. The script uses the project-local `sharp`, `@napi-rs/canvas` and `potrace` packages. Run `python scripts/package-kit.py` to refresh the downloadable asset pack after editing assets or guidelines.

## Content and behaviour

The only work example is INDE's own brand development, explicitly labelled as a studio project in development. No fabricated clients, credentials or results are included. Three original editorial drafts are included for review. The brand guide is deliberately owner-facing and can be omitted from a public launch.

The form carries service selections into the brief, validates required fields and email, and provides a review/edit step with copy and text-file download. Visitors can explicitly save a draft on this device, restore it or delete it; details are not saved automatically. It never transmits an enquiry or falsely reports that one was sent. Before launch, connect a real server-side delivery endpoint with validation, rate limiting, spam protection, a recipient configured through secrets, and accurate privacy copy. Show the supplied “Got it. Let's make it move.” response only after confirmed delivery.

The site stores the local motion preference and, only after an explicit Save draft action, a project brief containing the supplied contact details. The contact page provides restore and delete controls. It ships without analytics. An analytics adapter should emit consented events for project CTA, case-study open and successful enquiry delivery, without including form contents or other personal data.

## Launch requirements

Confirm legal business details and contact destinations; approve copy and identity; replace editorial drafts as needed; connect enquiries; configure production domain/canonical URLs and social card; add appropriate privacy information; supply approved case studies and evidence. Preview pages are `noindex,nofollow`; remove this only for the intended public pages on launch. Do not index the owner brand guide by default.

This is a working preview and production build foundation, not a fully connected production deployment. Browser checks and build results are recorded in `QA.md`.

## Service imagery and motion — 22 October 2026

The live site uses five service-specific images: a coordinated website/social campaign, a brand strategy workspace, social/video creative, a performance campaign workspace and a CRM workflow workspace. `source-assets/generated/` contains PNG masters; `source-assets/service-image-prompts.json` and `source-assets/showcase-image-prompts.json` record the built-in ImageGen prompts. Optimized WebP files in `public/media/` total approximately 629 KiB and are served through `BrandImage.tsx` and Next.js Image. Earlier abstract paper visuals are retained in source history but are no longer referenced by live components. Campaign imagery is illustrative; the studio identity showcase uses the original vector mark.

`ServiceSpotlight.tsx` presents the homepage services as a four-tab editorial showcase, with one focused headline, photograph and three-step explanation per service. It supports Left/Right/Home/End keyboard navigation, labelled panels and no-JavaScript links to the detailed services. `src/service-showcase.css` owns that composition. `ServiceVisual.tsx` shares the same service photography with the detail pages; service links resolve to the corresponding section anchors. `src/service-visuals.css` retains shared imagery/detail styles, and `ServiceDiagram.tsx` provides the cross-service journey.

`SiteMotion.tsx` lazily loads GSAP and ScrollTrigger for headline entrances, section reveals, journey sequencing and a restrained hero entrance. The spotlight adds scoped image/copy transitions when selecting a service. Animations revert on navigation, tab changes, motion-off and system reduced-motion changes. `motion.tsx` persists the explicit motion preference; the system reduced-motion setting takes precedence. Default service content and links to all other practices remain available without JavaScript. Manrope is loaded from the included local font.

## Editorial notes

`InsightCards.tsx` shares article cards and artwork across the homepage, Insights listing and article pages. Strategy and systems articles use relevant campaign/CRM photography; the identity article uses an isolated vector brand poster. `src/insights.css` owns the consistent 3:2 covers, heading styles, categories, calculated reading times and reading links. Article body copy is unchanged. Hover and scroll motion respect the existing motion preference.

The legacy `.creative` SVG sizing rule is limited to direct SVG children, preventing nested brand symbols from being stretched by scene styles.

## Complete site experience revision

The homepage now uses a wide typographic introduction and panoramic campaign image, a focused service explorer, a studio project, one process section, notes and a project invitation. The repeated homepage journey section has been removed. Mobile service choices use a visible two-column grid. The Work index presents the own-studio project without duplicating the same artwork in a sidebar.

`src/site.css` owns the shared site layout, navigation, route typography and brief builder. The superseded `imagery.css` layout is no longer imported. `service-showcase.css`, `service-visuals.css` and `insights.css` own their respective components. The owner brand guide retains its dedicated styling.

Mobile navigation supports keyboard order, Escape, outside-click dismissal, focus exit, route changes and a scrollable menu in short landscape viewports. Internal navigation uses Next Link. Services link to `/contact/?service=strategy`, `creative`, `growth` or `automation`; unknown service values are ignored. No recipient or delivery provider has been configured, so the brief explicitly remains a local preview.

The active preview in this editing session is http://127.0.0.1:4181/. For an explicit alternate port, run `npx next dev --hostname 127.0.0.1 --port 4180` or `npx next start --hostname 127.0.0.1 --port 4181` after building.
