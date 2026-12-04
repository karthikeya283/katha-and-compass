# Katha & Compass — Coming Soon

React + Vite + Tailwind CSS. Single page, no extra dependencies.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```
Requires Node 18+.

## Add the official logo
Copy your file to `src/assets/` named `logo.png` (or `.svg`, `.webp`, `.jpg`). It is picked up automatically
in the header and footer, unrecoloured, at its original proportions. Until then a text wordmark shows.

## Replace the placeholder landscapes with photographs
Put photos in `public/images/` and change the `src` paths in `src/data/content.js`
(`hero.image` and each `inspiration.items[].src`). Use ~2400px wide JPG/WebP for the hero, ~1400px for the others.
Photos need no code changes because images are `object-cover`.

## Edit copy, nav, socials
Everything lives in `src/data/content.js`. Social icons render only when you add real links to `socials`.

## Growing the site later
Sections are independent components in `src/components/`. Add About / Destinations / Packages / Contact as new
components (or add `react-router-dom` for pages) and link them in the `nav` array.
