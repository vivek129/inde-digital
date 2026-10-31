# Focused service showcase

User feedback: the two-column service cards looked like a technical document. Oversized diagrams, repeated descriptions and small labels did not create a persuasive agency website.

- [x] Replace the homepage card grid with a four-tab editorial showcase.
- [x] Present one clear headline, concise description, large service image and a compact three-step explanation per service.
- [x] Add performance campaign and CRM workspace photographs; preserve source PNGs and generation prompts.
- [x] Keep brand colours, Manrope, original mark and meaningful GSAP transitions.
- [x] Add keyboard navigation, ARIA tab semantics, motion cleanup and no-JavaScript service links.
- [x] Verify production build, tab states, all images, keyboard controls, mobile overflow, reduced motion and route health.

Implementation: `ServiceSpotlight.tsx` owns selection and local transitions. `ServiceVisual.tsx` uses relevant photography for all four service keys. `service-showcase.css` defines the focused composition and simplifies the cross-service journey. Detailed service pages retain the full offering list.
