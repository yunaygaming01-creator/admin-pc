# ADMIN PC — E-commerce Website

Premium, dark, red-accent gaming/computer store website for **ADMIN PC**, built for the Uzbekistan market.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom design tokens: `#0B0B0B` background, `#FF2D2D` red primary, 18px `premium` radius)
- Framer Motion (scroll reveals, hover/float micro-interactions)
- Lucide React (icons)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Project structure

```
app/
  layout.tsx        Fonts (Sora / Inter / JetBrains Mono) + global metadata
  page.tsx           Assembles all homepage sections
  globals.css        Glassmorphism, RGB edge glow, scrollbar, tokens
components/
  Navbar.tsx         Sticky glass navbar, search drawer, mobile menu
  Hero.tsx           Hero copy + CTAs + trust badges
  PCVisual.tsx        Abstract animated RGB gaming-PC hero graphic (pure CSS/SVG, no stock photos)
  Categories.tsx     8 category cards
  FeaturedProducts.tsx  Filterable product grid
  ProductCard.tsx    Reusable product card (badge, rating, wishlist, add-to-cart)
  ProductVisual.tsx  Reusable abstract product thumbnail
  Brands.tsx         Infinite brand marquee
  Stats.tsx          Company stats strip
  Testimonials.tsx   Customer quotes
  Newsletter.tsx     Email capture
  Footer.tsx         Company / help / contact columns + socials
lib/
  data.ts            Typed mock data (products, categories, brands, stats, testimonials)
```

## Notes
- All product/hero imagery is generated with CSS/SVG gradients rather than stock photography — swap in real product photos by replacing `ProductVisual.tsx` / `PCVisual.tsx` with `next/image` once you have official assets.
- Copy is in Uzbek (Latin script) per the brief; update `lib/data.ts` and component strings for other locales.
- Reduced-motion is respected globally (`prefers-reduced-motion`) in `globals.css`.
