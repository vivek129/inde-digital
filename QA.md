# Verification — 24 November 2026

## Connected studio redesign (current)

- Rebuilt the homepage and all public content routes around clear service discovery. Four services are visible, each with a business challenge, matching 3D illustration, description and detail link. Service details connect to the correctly preselected project brief.
- Replaced the previous live site override stylesheets with `src/website.css`. The owner-facing brand guide remains separate. The original logo silhouette, Manrope and INDE palette are preserved.
- Generated five cohesive assets with built-in ImageGen, inspected each original and optimized them into WebP: 211,088 bytes total. Original PNGs and the full prompt manifest are in `source-assets/generated/connected-studio/`.
- `verify-connected-studio.js` failed against the previous homepage, then passed against the replacement: new headline, visible services, interactive journey and service→detail→brief navigation.
- `verify-connected-layouts.js` passed on production: 50 layouts across 10 public routes at 1440, 1024, 768, 390 and 320px. One H1 per page, no document overflow, no nested anchors, no literal HTML in text, and decoded images. Mobile keyboard menu order/Escape recovery, same-page logo dismissal, 667×320 menu bounds, native FAQs and JavaScript-disabled navigation/services also passed. No captured page errors.
- `verify-connected-behavior.js` passed on production: four actual service journeys; all three demo stages using keyboard input; FAQ keyboard interaction; unknown service handling; required/email validation; explicit draft save/reload/restore/delete; review focus; downloaded brief contents; edit retention; article navigation and contents links. No captured console or page errors in those flows.
- `verify-connected-motion.js` passed on production: no 3D canvas before opt-in; live animation verified with different canvas screenshots; identical screenshots under reduced motion; live OS preference changes; off-screen pause/resume; clean teardown; unsupported-WebGL feedback with retained image and working services.
- Review found a WebGL lifecycle bug. `verify-3d-lifecycle.js` reproduced false failure on normal closure. The scene now removes the context-loss listener and cancels readiness RAF before renderer disposal. The test passes for closure and immediate reopening on production.
- Production build passed after retrying the framework's security notice. TypeScript passed. Next.js 16.4.2 reports a known security vulnerability; upgrade before public deployment. R3F emits a Three.Clock deprecation warning from its installed dependency; no WebGL runtime error was captured in the tested scene flows.
- Final screenshots are `connected-home-preview.png`, `connected-mobile-preview.png`, `connected-home-desktop.png`, `connected-home-mobile.png`, and `connected-{services,about,work,insights,contact,article}-{1440,390}.png` in `output/playwright/`.
- Contact delivery remains unconfigured. Local actions never claim that an enquiry was sent. No public deployment was performed.

Earlier verification below records superseded designs and scripts.
# Verification — 22 October 2026

## Complete site experience revision

- Rebuilt the homepage hierarchy with a panoramic campaign image; removed the repeated journey section; simplified the Work index; rebuilt shared navigation, headings, spacing and project brief layout.
- Production build passed. Contact is dynamically rendered to validate optional service search parameters; other public content remains prerendered.
- `verify-experience.js` failed against the previous build because service context was lost, then passed against the new production build: selected service, review/edit, explicit save/restore/delete, keyboard menu order and Escape focus recovery.
- `verify-experience-full.js` passed: four actual service-to-brief journeys; required fields, email and trimmed project validation; downloaded file contents; malformed drafts; clipboard/storage failure fallbacks; 44 route/width checks across 11 routes at 1440, 768, 390 and 320px. No runtime page errors in those flows.
- JavaScript-disabled mobile navigation and service fallback links remained available. Contact actions stay disabled without JavaScript, preventing accidental personal details in a GET URL.
- `verify-navigation-motion.js` passed on production: same-page logo/outside click dismissal; client navigation; reachable links at 667×320; GSAP service transitions; motion preference persistence and live system reduced-motion cleanup. Motion controls wait for preference initialization.
- Read-only review found logo/menu persistence and short-landscape menu overflow. Both were fixed and verified. No important brief-builder behavior defects were found.
- Final production regressions passed: all 16 service-panel checks and keyboard/motion/fallback checks, eight notes card layouts and six article layouts, with no captured console/runtime errors.
- Captured and visually reviewed loaded images at desktop/mobile widths. Current screenshots are `experience-home-preview.png`, `experience-home-desktop.png`, `experience-mobile-preview.png`, `experience-home-mobile.png`, `experience-services-desktop.png`, `experience-services-mobile.png` and `experience-contact-desktop.png` in `output/playwright/`.
- Enquiry delivery remains disconnected: no business recipient or delivery provider is configured. Save, review, copy and download do not claim to send an enquiry.

Earlier sections record the previous design iterations. The current whole-site checks are the experience scripts above.

## Notes editorial redesign

- Shared `InsightCards.tsx` and scoped `insights.css` replace the miniature diagrams and overlapping identity thumbnail on the homepage and Insights listing. Article pages use the same relevant artwork.
- Production build and a separate TypeScript check passed.
- `output/playwright/verify-notes.js`: eight card-layout checks across home/listing at 1440, 768, 390 and 320px. Consistent 3:2 covers; logo contained and separated from text; footer visible; no horizontal overflow.
- All three article links point to their correct slugs. Live client navigation and six article route/layout checks (three pages at desktop/mobile widths) passed.
- Campaign/CRM cover images decoded successfully. All three cards and brand artwork remained available with JavaScript disabled.
- System reduced motion disabled image hover zoom. No captured runtime/console errors in the tested flows.
- Narrowed the shared SVG sizing selector to direct scene children, preventing nested logos from being stretched. Read-only review found no important issues.
- Screenshots: `notes-editorial-desktop.png` and `notes-editorial-mobile.png` in `output/playwright/`.

## Editorial service showcase revision

- Replaced the homepage's four boxed service cards and oversized flowcharts with a four-tab service spotlight, large photography, shorter copy and compact three-step explanations.
- Production build passed, including TypeScript and all 13 generated pages.
- `output/playwright/verify-showcase.js`: all four panels checked at 1440, 768, 390 and 320px (16 panel checks). Correct selected states, headlines, image loading and no document overflow.
- Left/Right arrow wrapping and Home/End keyboard navigation passed. Service links resolve to their detailed anchors.
- Motion-off and live reduced-motion checks passed for the local GSAP tab transitions. No inline animation transforms remain when motion is disabled.
- Ten additional routes returned HTTP 200 without document overflow. No captured runtime or console errors in the tested flows.
- JavaScript-disabled browser confirmed the default service is visible and the other three services have fallback links.
- Screenshots: `showcase-growth-v3.png`, `showcase-automation-v3.png` and `showcase-mobile-v3.png` in `output/playwright/`.
- Read-only review found no important functionality/accessibility defects in tab selection, rapid switching, cleanup or fallback rendering.

Earlier service-card acceptance scripts below describe superseded layouts; use `verify-showcase.js` for the current homepage.

## Service alignment revision

- Replaced all live references to the abstract paper imagery with three generated service-specific images. Homepage and Services share the four service records, descriptions and matching visuals.
- Added accessible HTML/SVG conversion and CRM diagrams, consistent editorial diagrams, a cross-service journey, and service section anchors.
- Final production build and TypeScript check passed.
- Production checks covered 11 routes at 390, 768 and 1440px (33 route/layout checks), plus the homepage at 320px. No horizontal overflow or captured browser errors.
- All three new image instances loaded; all four service anchors resolved; mobile navigation and no-JavaScript service/diagram rendering passed.
- Motion-off, reload persistence, resume and live reduced-motion emulation passed against the revised build.
- Additional checks verified the About journey remains contained at 320, 390 and 768px after animations settle. Small service labels use #BF4900, measured at 5.04:1 against white.
- A review identified small-label contrast and a potentially constrained About diagram; both were addressed and checked before delivery.
- New screenshots: `output/playwright/services-hero-v2.png`, `services-mobile-v2.png`, `service-grid-v2.png` and `service-diagrams-v2.png`. Acceptance scripts: `verify-service-alignment.js`, `verify-diagram-layout.js` and `verify-motion.js` in that folder.

The previous imagery checks below describe the superseded first pass.

## Imagery and GSAP update

- `pnpm build`: successful Next.js production build; all 13 generated pages completed.
- `pnpm exec tsc --noEmit`: successful.
- Production Chromium checks across nine routes at 390, 768 and 1440 CSS pixels: 27 HTTP/layout checks passed, with no document horizontal overflow.
- Mobile navigation opened and followed the Services link successfully.
- All four homepage image instances loaded successfully. Three generated WebP assets total 347,344 bytes; original PNG masters and prompts are retained in `source-assets/`.
- GSAP ticker movement measured across frames; motion-off removed transforms, persisted across reload, and resumed correctly when enabled.
- Live system reduced-motion emulation reverted animation and updated the footer control correctly. A regression test first reproduced the stale footer label, then passed after the preference handler was corrected.
- Homepage heading and all four capabilities verified with JavaScript disabled.
- Desktop hero, editorial imagery, full page and mobile screenshots saved in `output/playwright/`.
- No browser runtime or console errors in the production checks. Chromium emitted image-preload warnings during repeated viewport changes; these did not affect image loading.
- Final read-only review found no important issues in the changed components.

Run the browser checks against port 4181 using Playwright CLI `run-code --filename output/playwright/verify-layout.js` and `run-code --filename output/playwright/verify-motion.js` with an open browser session. The local review server can be started with `pnpm exec next start --hostname 127.0.0.1 --port 4181` after building.

## Historical verification — 29 September 2026

The following records the earlier Vite delivery; current Next.js verification is above.

## Passed

- TypeScript type check and Vite client/server builds.
- Pre-rendered HTML generated for homepage, brand guide and 404.
- Compiled homepage and brand guide loaded with React hydration; no captured runtime warnings or errors in the tested flows.
- Homepage and brand-guide layout checks at measured CSS viewport widths of 320, 390, 768 and 1280px: no document horizontal overflow.
- Mobile Menu opens, reports its expanded state, navigates to Services, and closes.
- Native service disclosures open independently.
- Studio-project detail opens, closes with Escape and restores focus to its trigger.
- Editorial detail opens and closes.
- Required form fields prevent an empty submission.
- A valid local test brief produces a download and explicitly reports that nothing has been sent.
- Homepage anchor targets resolve.
- Brand-guide images loaded without broken-image indicators during responsive checks.
- 28 SVG files parsed as valid XML; outlined horizontal logo visually inspected.
- Brand pack contains 64 files and passes ZIP integrity validation.
- Key colour contrast ratios calculated from sRGB values; large orange text uses #E85600 against #F7F7F5 for 3.40:1 contrast.
- Motion-off control exercised; reduced-motion CSS is included and reviewed.

## Build size

Client JavaScript: 256.11KB, 81.03KB gzip. CSS: 29.93KB, 9.49KB gzip. Latin Manrope variable font: 24.83KB. Other language subsets are emitted but browser font matching loads only needed subsets. Brand assets load on demand; application thumbnails are lazy-loaded. Asset ZIP is approximately 1MB.

## Scope and limitations

Checks used the Codex in-app Chromium browser. Desktop sections and exported logo artwork were visually inspected. Browser screenshot scaling under the Windows device-pixel ratio clipped mobile captures; mobile layout verification therefore used measured element/document geometry and live control interaction. This is not a complete cross-browser, screen-reader or WCAG conformance audit.

Reduced-motion media rules were reviewed; OS preference emulation was not available through the documented browser interface. No Lighthouse or real-user Core Web Vitals scores are claimed. Public hosting, connected form delivery, email receipt, CMS integration and production analytics were not configured or tested because the requested deliverable is a local working preview.

The studio case study is INDE's own concept in development. Its result and impact copy explicitly avoid unverified commercial claims. Original perspectives remain editorial drafts for owner approval. Social/business templates require final verified contact/client details and printer/platform checks before use.


