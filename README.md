# Mahad Naseem — Portfolio

Personal portfolio website for Mahad Naseem, BI Analyst and Data & AI Engineer based in Karachi, Pakistan. Built with a dark editorial aesthetic — think Bloomberg Terminal meets luxury design portfolio.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion v12 |
| Fonts | Cormorant Garamond + IBM Plex Mono (via next/font/google) |
| Deployment | Vercel |

## Packages

```json
{
  "next": "16.2.1",
  "react": "19.2.4",
  "framer-motion": "^12.38.0",
  "tailwindcss": "^4",
  "typescript": "^5"
}
```

## Sections

- **Hero** — Full-screen display with animated name, stats, social links, and floating role card
- **About** — Bio, career highlights metrics, and currently-building snapshot
- **Experience** — Editorial timeline: Swich (Numbers Pvt. Ltd.), Liberty Books, Marketlytics
- **Skills** — Categorized skill grid across Data & Viz, ML/AI, Backend & Cloud, and Data Engineering
- **Projects** — Project cards with image reveals: Weather Predictor, Skin Type Prediction, Global Terrorism Analysis, Chat with Multiple PDFs, Heart Attack Analysis
- **Contact** — CTA, contact links, and resume download

## Design

- Dark background (`#080808`) with electric teal accent (`#00c8b8`)
- Cormorant Garamond for display/heading text — editorial, luxury feel
- IBM Plex Mono for UI and body text — data terminal aesthetic
- Scroll-triggered entrance animations and staggered page load sequence
- Fixed navbar with blur-on-scroll and active section tracking
- Fully responsive with mobile hamburger menu

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view in the browser.

```bash
npm run build   # production build
npm run lint    # ESLint check
```
