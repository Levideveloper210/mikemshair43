# Mikems Hair — Premium Hair Extension Supplier Website

A complete, premium, fully responsive website for **Mikems Hair**, a hair extensions supplier in Owerri, Imo State, Nigeria.

## Business Information

- **Address:** Maris Junction, 273 Ikenegbu Layout, Owerri 460112, Imo State, Nigeria
- **Phone / WhatsApp:** 0813 507 9396
- **Email:** mikemshair@gmail.com
- **Google rating:** 5.0 stars (1 review) — displayed accurately, no fabricated testimonials
- **Hours:** Opens 9 AM on Monday (other hours not invented)
- **Plus Code:** G22R+PP Owerri

## What’s included

- React + Vite + Tailwind CSS + Lucide React
- Hero using the real Mikems Hair shop photo (`public/images/hero.png`)
- About, Collections (with working filters), Why Choose Us, Gallery (with lightbox), Reviews, Contact / Enquiry form, Footer
- Floating WhatsApp button
- Every enquiry button opens WhatsApp with a pre-filled message including the product name
- Enquiry form builds a WhatsApp message from name + style + message — no backend needed
- No invented prices, stock, history, awards, or testimonials

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub

```bash
git init
git add .
git commit -m "Mikems Hair website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/mikems-hair.git
git push -u origin main
```

## Deploy to Vercel

Option A — From GitHub:
1. Go to vercel.com → Add New → Project
2. Import your GitHub repo `mikems-hair`
3. Framework: Vite (auto-detected)
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Click Deploy

Option B — Vercel CLI:
```bash
npm i -g vercel
vercel
```

No environment variables are required.

## WhatsApp

Number used: `2348135079396`
All links use `https://wa.me/2348135079396?text=...` with `encodeURIComponent`.

## Images

All images are in `public/images/` and are referenced as `/images/...` so they work on Vercel without extra config.
- `hero.png` — real Mikems Hair shop photo (provided by client)
- `bone-straight.jpg`, `body-wave.png`, `deep-wave.png`, `water-wave.png`, `curly.png`, `wavy.png`, `straight.png`, `premium-bundles.png`, `gallery-back.png`, `gallery-salon.jpg`

## Notes

- Collections are styles to enquire about — the site does not claim confirmed stock or prices.
- Reviews section shows the real Google rating (5.0 / 1 review) and leaves room for genuine reviews.
