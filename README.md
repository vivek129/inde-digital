# INDE DIGITAL

Next.js website and original INDE brand system. The current website direction was rebuilt on 24 November 2026 around clear service discovery, tactile 3D illustrations and a connected project journey.

## Local preview

The preview for this session runs at http://127.0.0.1:4181/.

```sh
npm install
npx next dev --hostname 127.0.0.1 --port 4181
```

For a production preview:

```sh
npm run build
npx next start --hostname 127.0.0.1 --port 4181
```

The package's default dev/start commands use port 4173. Preview content remains `noindex,nofollow`. Nothing has been deployed publicly.

## Current design and visitor flow

Homepage → choose one of four visible service challenges → service details and deliverables → service-specific project brief. The homepage also includes a three-stage campaign/website/CRM demonstration, the own-studio identity project, three editorial notes and practical FAQs.

Services, Work, The studio, Insights, article pages and Contact share the same framing and navigation. Long-form notes have in-page navigation. The only work example is INDE's own identity, labelled as a studio project in development. No fabricated clients, awards or measured results are presented.

## Main editing points

- `src/app/(site)/`: public route content and composition.
- `src/content.ts`: service scope, process, case-study and editorial body data.
- `src/components/site/studio-content.ts`: service outcomes, need labels and FAQs.
- `src/components/site/StudioParts.tsx`: shared page framing, service artwork/cards, process and identity board.
- `src/components/site/JourneyDemo.tsx`: interactive customer-journey example.
- `src/components/site/GrowthHero.tsx`: static hero artwork, optional scene loading and fallback.
- `src/components/site/GrowthScene.tsx`: actual Three.js scene, lifecycle cleanup and animation.
- `src/components/site/SiteMotion.tsx`: lazy GSAP entrances and section reveals.
- `src/components/site/SiteFrame.tsx`: navigation, menu, footer and motion control.
- `src/components/site/ContactForm.tsx`: validated local project brief with review/edit, draft save/restore/delete, copy and download.
- `src/website.css`: the single public website stylesheet. Earlier site/imagery/service/insight override files remain as source history and are not imported by the live layout.
- `src/BrandGuide.tsx`, `src/brand.css`, `public/brand-assets/`: owner-facing guide and original logo/identity exports.

## Images and motion

Five related 3D stills were made with the built-in ImageGen tool, inspected and optimized into WebP. The hero connects a brand arch, digital panel and campaign bars. Four service images depict identity tools, content formats, search/conversion and CRM hand-offs. They use INDE orange, navy, white and clear acrylic; the original logo remains a separate vector.

- Optimized website assets: `public/media/inde-*-3d.webp` (about 206 KiB total).
- Original PNGs and complete generation prompts: `source-assets/generated/connected-studio/`.
- Prompt manifest: `source-assets/generated/connected-studio/prompts.json`.

The hero shows the still immediately. “Explore in 3D” lazy-loads a real React Three Fiber scene. It animates only while visible and motion is allowed. System reduced motion and the footer preference are respected. Unsupported WebGL or a failed scene retains the still image. Scene listeners and readiness frames are cleaned up before renderer disposal.

Manrope is self-hosted. GSAP reveals use small transform/opacity changes. Navigation and service selection never depend on motion or WebGL. Mobile navigation has Escape/focus recovery and a bounded scrollable menu on short screens. Native FAQs work without JavaScript.

## Contact and launch status

The brief is local preview functionality. Nothing is transmitted to INDE. Contact delivery needs a verified recipient and a configured server-side provider before launch. Show a delivery success only after actual acceptance by that endpoint.

Personal details are stored only after the explicit Save draft action, under `inde-project-draft`, with restore/delete controls. The motion preference uses `inde-motion`. No analytics are configured.

Before public launch: approve the copy and artwork, configure business contact details and delivery, add privacy/legal content, verify the production domain and metadata, and supply approved client work if available. The brand guide and downloadable brand kit are owner-facing resources.

See `QA.md` for current validation and `START-HERE-DEVELOPER.md` for the original brand handoff. Current component locations above supersede its older website layout references.
