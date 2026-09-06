# SUMAIR // CYPHER GHOST — Personal Hub

«Building in the open. Experimenting in the dark.»

The personal hub of **Sumair**, also known as **Cypher Ghost** — a premium, single-page
portfolio and project index exploring software, AI, creative technology, calisthenics,
and experimental projects.

Dark old-money × modern editorial × quiet luxury: warm charcoal and coffee backgrounds,
ivory typography, restrained antique-brass accents, Cormorant Garamond display serifs,
and a full premium motion layer (smooth scroll, custom cursor, staggered reveals).

---

## Features

- **Single-page hub** with 16 editorial sections — Hero, About, The Ghost, 7 Labs
  (Physical, Digital, AI, Visual Ops, Aerial & Tech, Music, Operations Hub),
  Agent Cypher feature, Project Directory, Currently Building, Approach, Future,
  Connect and Footer.
- **Data-driven architecture** — every piece of copy, all labs, projects and links live
  in one typed registry (`src/data/site.ts`). Add a project = add an entry.
- **Premium motion layer** — Lenis smooth scrolling, desktop custom cursor with magnetic
  hover, word-mask heading reveals, staggered scroll animations. Fully disabled under
  `prefers-reduced-motion`.
- **Responsive** — mobile-first; directory table becomes stacked cards, navigation
  becomes a full-screen serif menu. No horizontal overflow from 320px up.
- **Accessible** — semantic HTML, keyboard navigation, visible focus states, ARIA
  labels, skip-friendly structure, 44px+ touch targets.
- **SEO ready** — exact title/description, Open Graph + Twitter cards, JSON-LD
  structured data, `robots.txt`, `CG` monogram favicon.

## Tech Stack

| Layer      | Choice                                              |
| ---------- | --------------------------------------------------- |
| Framework  | Next.js 16 (App Router) + TypeScript 5              |
| Styling    | Tailwind CSS 4 + shadcn/ui (New York)               |
| Motion     | Framer Motion 12 + Lenis smooth scroll              |
| Fonts      | Cormorant Garamond · Manrope · IBM Plex Mono (next/font) |
| Icons      | Lucide                                              |
| Database   | Prisma ORM (optional — not required to run the site) |

## Quick Start

Requires **Node.js 18.18+** (20+ recommended). Bun, npm, pnpm and yarn all work.

```bash
# install (pick one)
bun install        # fastest — uses the committed bun.lock
npm install
pnpm install

# start the dev server
bun run dev        # → http://localhost:3000
# or: npm run dev
```

No environment variables are required — the site is fully static content.

## Production Build & Deploy

```bash
bun run build      # or: npm run build
bun run start      # or: npm run start   (serves on :3000)
```

**Vercel (recommended — zero config):**

1. Push this folder to a GitHub repository.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js. Click **Deploy**. Done.

**Any Node host / VPS:**

```bash
npm run build
npm run start            # or run behind nginx/caddy as a reverse proxy
```

**Static-friendly hosts:** the site renders as a single route; any platform that runs
Next.js (Netlify, Railway, Fly.io, Coolify, Docker) works out of the box.

## Customization

Everything lives in **`src/data/site.ts`** — the central content registry:

| What                       | Where                              |
| -------------------------- | ---------------------------------- |
| All copy, labs, projects   | `src/data/site.ts`                 |
| Agent Cypher project link  | `AGENT_CYPHER_URL` in `site.ts` — set to `null` (disabled "link available upon release" state) or a real URL string |
| Your public domain (OG/sitemap metadata) | `SITE.url` in `site.ts` |
| Social links (GitHub / Instagram / Email) | `SOCIALS` in `site.ts` |
| Colors / design tokens     | `src/app/globals.css` (`@theme` block) |
| Fonts                      | `src/app/layout.tsx` (next/font)   |
| Background textures        | `public/images/*.png`              |
| Favicon                    | `src/app/icon.svg`                 |

### Adding a project

Add an entry to the `projects` array in `src/data/site.ts`:

```ts
{
  id: "my-project",
  title: "My Project",
  description: "What it is.",
  category: "Software",
  status: "IN PROGRESS",
  technologies: ["Next.js", "AI"],
  url: "https://github.com/sumairghost/my-project", // or null → disabled state
  image: null,
  year: 2026,
  featured: false,
}
```

New projects automatically appear in the Project Directory and any connected sections.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Fonts, SEO/OG metadata, JSON-LD
│   ├── page.tsx          # Single hub page — assembles all sections
│   ├── globals.css       # Design tokens, grain, scrollbar, keyframes
│   └── icon.svg          # CG monogram favicon
├── components/
│   ├── chrome/           # Navbar (scrollspy + mobile menu), Footer
│   ├── sections/         # All 16 page sections
│   ├── primitives/       # SectionHeader, StatusBadge, ButtonLink, LabHead…
│   ├── motion/           # SmoothScroll, CustomCursor, Reveal, HeadingReveal, Magnetic
│   └── ui/               # shadcn/ui component library
├── data/site.ts          # ★ Central content registry — edit this first
└── lib/                  # Utilities
public/
├── images/               # Generated editorial textures
├── logo.svg
└── robots.txt
prisma/                   # Optional DB schema (not required for the site)
```

## Quality Checklist (already verified)

- ✅ Responsive: 320px → 4K, no horizontal scroll
- ✅ Navigation: smooth scroll, active-section highlight, mobile menu
- ✅ Real links: [GitHub @sumairghost](https://github.com/sumairghost),
  [Instagram @cypher.ghost_](https://www.instagram.com/cypher.ghost_/),
  [cypherghost456@gmail.com](mailto:cypherghost456@gmail.com)
- ✅ Animations respect `prefers-reduced-motion`
- ✅ Accessibility: semantics, focus states, contrast, ARIA
- ✅ SEO: title, meta description, Open Graph, JSON-LD, favicon

---

© 2026 Sumair. All rights reserved.
Build something worth remembering.
