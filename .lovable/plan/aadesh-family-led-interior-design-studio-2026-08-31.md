# Aadesh — Family-Led Interior Design Studio

An editorial, cinematic studio site: legacy, experience, next generation. Art direction over template structure.

## Defaults I'm assuming (say the word to change any)

- Studio: **Aadesh Interiors**. Designer (son): **Aadesh, Interior Designer**. Father: **founder, 30+ years**, named in a placeholder I'll flag.
- Photography: AI-generated, art-directed interior + portrait imagery as stand-ins, treated as real editorial assets and easy to swap later.
- Scope this pass: full home experience as chapters, a projects index, one real case-study route template driven by data, and the contact chapter.
- Numbers/contact: clearly marked placeholders — I will not invent client statistics.
- Stack note: this project runs on TanStack Start (React + TypeScript + Tailwind v4), not Next.js. Same architecture and component structure; routing is file-based under `src/routes`.

## Art direction

- Palette: deep black, soft white, warm off-white, charcoal, stone, warm grey; one muted antique-bronze accent used sparingly. No gradients, no glass, minimal radius.
- Type: high-contrast editorial serif for statements (Cormorant Garamond), clean grotesque for navigation, metadata and forms (Inter/DM Sans). Strong hierarchy, large type used strategically.
- Composition: asymmetric grids, full-bleed and overlapping photography, floating captions, vertical labels, generous architectural whitespace.
- Motion: GSAP + ScrollTrigger. Masked text reveals, 1.05→1 image scale, parallax, timeline progression, hover image previews. 0.6–1.2s, restrained, `prefers-reduced-motion` respected.

## Page chapters (home)

1. Cinematic hero — full-viewport interior, composed portrait, oversized name, load sequence.
2. Manifesto — large editorial statement, Function / Material / Light / Proportion / Comfort / Identity.
3. The Designer — editorial portrait, scroll-revealed text blocks, metadata.
4. Our Legacy — father's chapter, monochrome portrait, archival treatment.
5. Experience × Vision × Design — overlapping father/son composition with scroll-driven reveal and continuity line.
6. Transition slab — full-width architecture, "Selected Work".
7. Projects — scroll-controlled horizontal chapter sequence with number, title, location, category, year.
8. Services — hover-driven editorial list with cursor-following project preview; accordion on mobile.
9. Philosophy — image with typography layered into the composition.
10. Process — vertical scroll-linked timeline, 6 steps, image changes per step.
11. Achievements — restrained editorial figures (placeholder values, marked).
12. Testimonials — full-width quote cross-fade.
13. Gallery — rhythmic masonry + fullscreen lightbox (keyboard + swipe).
14. Contact — "Let's create something extraordinary", refined enquiry form, studio details.
15. Minimal footer.

## Routes

- `/` home experience
- `/projects` filtered index (minimal typographic filters, animated indicator)
- `/projects/$slug` case study: Introduction → Idea → Concept → Planning → Materials → Visualization → Execution → Final Result → Details → next project

## Technical

- Projects as typed data (`src/data/projects.ts`) with title, slug, location, category, year, area, concept, services, heroImage, gallery, materials — new projects need no redesign.
- Components: Navigation, Hero, Manifesto, DesignerProfile, LegacySection, LeadershipSection, ProjectShowcase, ProjectFilter, Services, Philosophy, ProcessTimeline, Achievements, Testimonials, Gallery, Contact, Footer.
- Design tokens in `src/styles.css` (oklch), fonts loaded via `<link>` in the root route.
- Per-route `head()` metadata incl. Open Graph/Twitter, JSON-LD for the studio, semantic headings, alt text, lazy-loaded responsive images, keyboard focus states.
- Contact form is front-end only in this pass (validation + success state). Say the word if you want submissions stored and emailed — that needs Lovable Cloud.

## Not included this pass

Real photography, real statistics, real client testimonials, form persistence.
