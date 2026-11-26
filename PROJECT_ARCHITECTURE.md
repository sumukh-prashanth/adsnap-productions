# ADSNAP PRODUCTIONS — Project Architecture (Phase 01)

## 1. Technology Stack

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| Framework | Next.js (App Router) | `16.4.6` | Routing, SSR/SSG, SEO metadata, font & image optimization |
| UI Runtime | React / React DOM | `19.3.0` | Component architecture |
| Language | TypeScript | `^5` | Strict static typing across routes, data, and UI |
| Styling | Tailwind CSS | `4.3.3` | Utility styling + `@theme inline` CSS design tokens |
| Motion (Scroll/Timeline) | GSAP (`gsap` + `ScrollTrigger`) | `^3.15.1` | Advanced scroll-triggered timelines and creative sequences |
| Motion (UI/Transitions) | Framer Motion | `^14.14.0` | Layout transitions, mobile drawer choreography, `whileInView` reveals |
| 3D Graphics | Three.js (`three`, `@types/three`) | `^0.187.0` | Reserved for genuine 3D WebGL experiences in future phases |
| Icons | Lucide React | `^1.80.0` | Crisp, consistent interface iconography |
| Class Utilities | `clsx`, `tailwind-merge` | `^2.1.1`, `^3.7.1` | Conditional class merging via `cn()` |

---

## 2. Folder Structure

```text
public/
  images/
    brand/
      adsnap-logo.png                # Official ADSNAP PRODUCTIONS logo
      adsnap-hero-reference.jpg      # Official hero/reveal visual reference
src/
  app/
    layout.tsx                       # Root layout, Geist fonts, MotionProvider, Navbar, Footer
    globals.css                      # Tailwind v4 entry, tokens, typography, accessibility rules
    page.tsx                         # Phase 01 Design System & Foundation overview
    not-found.tsx                    # Custom branded 404 page
    error.tsx                        # Client error boundary
    services/
      page.tsx                       # Services index route
      [slug]/page.tsx                # Dedicated dynamic route for the 6 confirmed services
    work/
      page.tsx                       # Portfolio index route
      [slug]/page.tsx                # Dedicated dynamic route for project case studies
    contact/
      page.tsx                       # Contact & project enquiry route
    privacy-policy/
      page.tsx                       # Legal privacy policy route
    terms/
      page.tsx                       # Legal terms and conditions route
  components/
    layout/                          # Navbar, Footer, Section wrapper
    motion/                          # MotionProvider, ScrollReveal, PageTransition
    portfolio/                       # ProjectCard & future gallery components
    sections/                        # Reserved for Phases 02+ homepage sections
    services/                        # ServiceCard & future service detail modules
    team/                            # Reserved for sketch-inspired team presentation
    contact/                         # Reserved for interactive enquiry form
    ui/                              # Typography (Text), Button, ButtonLink, Card, BrandLogo
    web/                             # Signature orange web visual language (WebStrand, WebBackdrop)
  data/
    site.ts                          # Brand config, navigation, confirmed team, marked placeholders
    services.ts                      # 6 confirmed services and deliverables
    projects.ts                      # Editable portfolio slots (no invented case studies)
  hooks/
    useReducedMotion.ts              # SSR-safe prefers-reduced-motion subscription
    useGsapContext.ts                # React 19 GSAP lifecycle & ScrollTrigger cleanup hook
  lib/
    motion/
      config.ts                      # Shared Framer Motion curves, durations, distances, variants
      gsap.ts                        # SSR-safe GSAP + ScrollTrigger registration & reveal helpers
    utils/
      cn.ts                          # Tailwind class merge helper
  styles/
    tokens.css                       # Centralized color, spacing, motion, and web motif tokens
    typography.css                   # Named editorial text styles (heading-1..6, title-1..5, body-1..6, etc.)
  types/
    index.ts                         # Domain TypeScript interfaces
```

---

## 3. Design System

### A. Color Tokens (`src/styles/tokens.css`)
- **Brand Accent:** ADSNAP Orange (`#F47736`), Hover (`#E06626`) — used selectively for primary actions, active indicators, and signature web strands.
- **Primary Light Surfaces:** White (`#FFFFFF`), Warm White (`#FAF9F6`), Light Grey (`#F1F1EF`).
- **Ink:** Black (`#111111`), Charcoal (`#292929`), Muted (`#5C5C59`).
- **Dark Surfaces:** `#000000`, `#111111`, `#181818`, `#1F1F1F`, `#272727`, `#313131`, `#131209`.
- **Rule:** Flat backgrounds only (no background gradients). Borders go all the way around cards or not at all (no single-sided borders).

### B. Typography (`src/styles/typography.css` & `src/components/ui/Typography.tsx`)
- **Fonts:** `Geist` (`--font-geist-sans`) for UI/editorial copy and `Geist Mono` (`--font-geist-mono`) for indices, hex tokens, and technical metadata.
- **Constraints:** No italics anywhere in the interface; no ultra-bold (`900`) weights (capped at Semibold `600`); no hyphens inside prose/headings; `text-wrap: balance` on headings and `text-wrap: pretty` on body copy.
- **Named Styles:** `heading-1` through `heading-6`, `title-1` through `title-5`, `body-1` through `body-6`, `button-lg`/`md`/`sm`/`xsm`, `caption-1` through `caption-5`.

### C. Spacing & Radii
- Spacing adheres strictly to the defined scale (`0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96px`).
- Main buttons use `8px` vertical (`py-2`) and `12px` horizontal (`px-3`) padding.
- Nested radii follow `inner radius = outer radius - gap` when gap `< 32px` and result `> 2px`.

### D. Signature Orange Web Visual Language (`src/components/web/`)
- Fine `#F47736` catenary silk strands (`WebStrand`, `WebBackdrop`) supporting both light and dark surfaces.
- Positioned in container corners/bridges so editorial typography remains unobstructed.
- Strictly no spiders, no black webs, and no Halloween aesthetics.

---

## 4. Animation Conventions

- **Base Curve:** `cubic-bezier(0.22, 1, 0.36, 1)` (`MOTION_EASE`).
- **Durations:** `300ms` for hover/opacity/color transitions, `500ms` for layout/position changes, `700ms` for scroll reveals.
- **GPU Compositing:** Animate only `transform` and `opacity`. Never animate `top`, `left`, `width`, or `height`.
- **Scroll Reveals:** Implemented via `IntersectionObserver` (`ScrollReveal` with Framer Motion `whileInView`) or GSAP `ScrollTrigger` (`once: true`) inside `useGsapContext` for automatic `ctx.revert()` cleanup. No unthrottled `window.addEventListener("scroll")`.
- **Reduced Motion:** `MotionProvider` sets `reducedMotion="user"`, `useReducedMotion()` and `prefersReducedMotion()` downgrade movement to opacity-only fades, and `globals.css` provides a CSS media query fallback.

---

## 5. Routing Strategy

- `/` — Studio homepage (currently displaying Phase 01 Design System foundation)
- `/services` — Index of the 6 confirmed services
- `/services/[slug]` — Statically generated routes for:
  - `web-development`
  - `app-development`
  - `performance-marketing`
  - `social-media`
  - `content-creation`
  - `ui-ux-design`
- `/work` — Portfolio index
- `/work/[slug]` — Dynamic case study route architecture
- `/contact` — Project enquiry route
- `/privacy-policy` & `/terms` — Legal routes linked from the footer
- `not-found.tsx` & `error.tsx` — Branded 404 and error recovery boundaries

---

## 6. Future Implementation Roadmap

- **Phase 02:** Cinematic ADSNAP logo reveal featuring the supplied character reference (`adsnap-hero-reference.jpg`)
- **Phase 03:** Immersive homepage hero & interactive tagline word-by-word scroll reveal
- **Phase 04:** Client logo showcase (with verified client assets)
- **Phase 05:** Five-step process overlay grid animation & six interactive service cards
- **Phase 06:** Full individual service pages
- **Phase 07–08:** Inverted-wall interactive portfolio gallery & individual case studies
- **Phase 09–10:** Verified testimonials & Why Choose ADSNAP section
- **Phase 11–12:** Sketch-inspired team presentation (`Sumukh Prashanth`, `Harshith Prasad`, `Pranav`, `Ikram`) & impact statistics
- **Phase 13–15:** Contact & project enquiry form, responsive polish, and creative end-credits footer
