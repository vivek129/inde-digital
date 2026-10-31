# INDE site experience implementation plan

**Goal:** Give the agency one coherent visual hierarchy and a usable service-to-project journey.
**Architecture:** Keep server-rendered Next pages, shared client navigation and GSAP motion. Rebuild the site layout stylesheet rather than add another override layer; retain component styles for service artwork and notes.
**Design:** Manrope display 600–800, body 400–500; navy #0B2347, orange #FF6200, paper #F7F7F5, white #FFFFFF, muted #667085. Wide campaign imagery and the original mark are the signature. One panoramic hero, service exploration, own-studio project, compact process, notes and enquiry invitation. Remove the repeated homepage journey section.
**Constraints:** Preserve brand silhouette and service content. No fictional clients or results. No delivery claim or invented recipient. Save personal information only after an explicit Save draft action. Support 320px, keyboard input and reduced motion.

- [x] Rebuild shared navigation with Next links, correctly ordered mobile disclosure, Escape/focus recovery and full-width sticky header.
- [x] Recompose the homepage, work index and shared route typography; remove superseded imagery layout import.
- [x] Add service-specific brief links and a contact brief builder: query preselection, details/review, native validation, explicit draft restore/delete, copy and download with honest status.
- [x] Verify service-to-brief flow, invalid form, saved draft recovery, keyboard menu, all route links, mobile overflow and motion; build and review the final result.

Review focus: invalid service query uses an empty selection; malformed or unavailable localStorage does not crash; copy failures keep the review available; review/back retains all fields; mobile menu never strands keyboard focus.

