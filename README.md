# Okes Marketing Site

Next.js implementation of the **homepage alt softer V2** design from Figma.

## Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- Embla Carousel, Radix Accordion, Framer Motion (installed; motion can be added incrementally)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `src/components/ui` — atoms (Button, Badge, Logo, etc.)
- `src/components/patterns` — reusable cards and controls
- `src/components/sections` — page sections
- `src/data` — static copy and content

## Notes

- Branding uses **Okes** throughout.
- CTA buttons are wired with no destinations yet.
- Photography uses temporary Unsplash placeholders; replace with exported Figma assets in `public/images/`.
