# Connected studio implementation plan

**Goal:** Replace the rejected visual system and unclear flow across public pages.
**Spec:** ../specs/2026-11-24-connected-studio-design.md
**Architecture:** Server-rendered Next routes and shared service data; narrow client islands for navigation, journey demo and opt-in 3D. One website stylesheet replaces the accumulated site override imports. The owner brand guide retains its original styles.
**Stack:** Existing Next 16, React 19, GSAP, Three.js and React Three Fiber. No new dependency required.

- [x] Generate, inspect and optimize five related 3D assets; keep originals/prompts in source-assets.
- [x] Create shared page, image, service and CTA components; rebuild homepage content and visible service choices.
- [x] Add the keyboard-operable connected journey demo and optional WebGL scene with image/error fallback and motion/visibility controls.
- [x] Rebuild Services, Work, About, Insights/article and Contact composition; preserve contact capabilities and service context.
- [x] Replace global website styling with a coherent responsive system and purposeful GSAP transitions.
- [x] Verify actual service-to-brief links, demo changes, WebGL fallback, forms, keyboard navigation, responsive pages, reduced motion and production build. Capture current desktop/mobile screenshots and review the changes.

Review focus: absent WebGL; rapid demo switching; malformed draft storage; missing/invalid service query; narrow/short screens. Test these on the final implementation.
