# INDE DIGITAL — Developer Handoff

This package contains the editable Next.js website, the original supplied artwork, and the complete brand asset library.

## 1. Start the project

Requirements: Node.js 22.12 or newer and pnpm.

```bash
pnpm install --frozen-lockfile
pnpm run dev
```

Open:

- Homepage: `http://127.0.0.1:4173/`
- Brand guide: `http://127.0.0.1:4173/brand/`

Production check:

```bash
pnpm run build
pnpm run start
```

The app uses the Next.js App Router. Production output is the `.next/` server build. `/` and `/brand/` are real routes, and unknown paths render `src/app/not-found.tsx`.

## 2. Where to make changes

| Change | File |
| --- | --- |
| Header, footer and motion preference | `src/components/site/SiteFrame.tsx` |
| Homepage, work, services, about, insights and contact | `src/app/(site)/` |
| 3D mark | `src/components/site/FlowMark.tsx` |
| Project-brief form | `src/components/site/ContactForm.tsx` |
| Services, process, case studies and insight/article copy | `src/content.ts` |
| Core tokens, header, hero and shared UI styles | `src/styles.css` |
| Homepage section layouts and responsive rules | `src/sections.css` |
| Final accessibility/readability overrides | `src/refinements.css` |
| Brand-guide page | `src/BrandGuide.tsx` and `src/brand.css` |
| Logo SVG path used inside React | `src/mark.json` |
| Browser title, meta description and preview `noindex` | `src/app/layout.tsx` |
| Ready-to-use logos and brand templates | `public/brand-assets/` |
| Original supplied logo and banner | `source-assets/` |

## 3. Content changes

Most repeatable copy lives in `src/content.ts`.

- `services`: four service groups and their deliverables.
- `process`: the four-stage INDE process.
- `caseStudies`: structured challenge, insight, idea, execution, result and impact fields.
- `insights`: article titles, summaries and body sections.

The current Work UI displays the first case study only. When real approved work is supplied, build a project grid from `caseStudies.filter(project => project.published)` and add a route such as `/work/:slug` for each project. Keep unapproved projects as `published: false`.

Do not publish invented clients, metrics, testimonials, awards or project outcomes. Store the source and verification date with every metric.

## 4. Adding project images and video

Create a predictable structure such as:

```text
public/media/work/<project-slug>/cover.webp
public/media/work/<project-slug>/01.webp
public/media/work/<project-slug>/02.webp
public/media/work/<project-slug>/reel.webm
public/media/insights/<article-slug>.webp
public/media/team/<name>.webp
```

Recommended delivery formats:

- AVIF or WebP for photography and mockups.
- WebM with MP4 fallback for short muted loops.
- SVG for diagrams and interface-independent graphics.
- Explicit `width` and `height` on media to prevent layout movement.
- Responsive `srcset` for large project photography.
- Useful alt text for informative images; empty alt text for purely decorative images.
- Lazy-load media below the first viewport. Do not lazy-load the primary hero asset.

Keep original high-resolution client artwork outside `public/`; place only optimized web exports in the public folder.

## 5. Brand rules to preserve

- Primary orange: `#FF6200`.
- Navy: `#0B2347`.
- Accessible orange display text: `#E85600` on off-white.
- Typeface: Manrope.
- Preserve the supplied flowing symbol's proportions and silhouette.
- Use orange as an energy signal, with navy providing structure and off-white providing space.
- Motion should communicate connection, movement and impact.
- Respect `prefers-reduced-motion` and retain the footer motion toggle.
- Avoid generic AI brains, purple/blue gradients, 3D blobs and stock office photography.

Detailed rules and contrast guidance are in `public/brand-assets/brand-guidelines.md`.

## 6. Current functional status

Working now:

- Responsive homepage and brand guide.
- Mobile navigation.
- Accessible service disclosures.
- Work and insight dialogs with keyboard close and focus restoration.
- Motion preference stored in local storage.
- Project-brief form validation and local text-file download.
- Homepage, brand guide and 404 routes.

Required before a public launch:

1. Connect the contact form to a real server-side endpoint.
2. Add spam protection, server validation, rate limiting and a privacy notice.
3. Replace the local download success message with a confirmed-delivery response.
4. Add approved client case studies, visuals, testimonials and verified results.
5. Add business email, location, social links and legal pages.
6. Add production canonical URLs and a 1200×630 social-sharing image.
7. Remove `noindex,nofollow` only when the public site is approved for indexing.
8. Decide whether `/brand/` remains private/internal or is excluded from the public deployment.
9. Add consent-aware analytics if required; never include form contents in analytics events.
10. Complete final testing in current Chrome, Edge, Safari and Firefox, plus a screen-reader pass.

## 7. Contact form integration contract

Add a delivery action to the review step in `src/components/site/ContactForm.tsx` with an asynchronous request to a server endpoint. Keep local draft and download actions distinct from enquiry delivery. Service-specific links preselect the brief through the contact page service query. Drafts are stored only by the explicit Save draft action under `inde-project-draft`, and can be restored or deleted in the UI. The server should accept:

```json
{
  "name": "string",
  "company": "string | optional",
  "email": "string",
  "project": "string",
  "needs": ["string"]
}
```

Disable the submit button during submission. Show the success copy only after a 2xx response. Keep entered data after a failure, show an accessible error message, and never place the recipient email or service credential in browser code.

## 8. Suggested next implementation order

1. Add three approved case studies with optimized media.
2. Create `/work` and individual case-study routes.
3. Add the client-logo/testimonial proof layer.
4. Add the founder/team story and photography.
5. Connect the contact form.
6. Add dedicated About and Insights pages.
7. Add a short, accessible showreel and richer project transitions.
8. Complete SEO, analytics, legal and deployment work.

## 9. Package contents

- `src/`: editable website source, including the Next.js App Router in `src/app/`.
- `public/`: public brand and website assets.
- `source-assets/`: original supplied source images.
- `scripts/`: brand-export and packaging utilities.
- `QA.md`: checks already completed and known verification limits.
- `README.md`: project overview and technical commands.
- `pnpm-lock.yaml`: reproducible dependency versions.

Use `python scripts/package-source.py` after changes to rebuild the developer handoff ZIP.

