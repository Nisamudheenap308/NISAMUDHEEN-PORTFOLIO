# Nisamudheen A – Executive Portfolio

A single-page Next.js (App Router) + TypeScript + Tailwind CSS portfolio. No database, no API keys, free to host on Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. To test a production build: `npm run build && npm start`.

## Things to edit

All editable details are in **`lib/content.ts`**:

| What | Where |
| --- | --- |
| Phone, email, WhatsApp | `site` object |
| LinkedIn URL (icon hidden while empty) | `site.linkedin` |
| Employment dates | `site.employmentDates` (currently `[Add employment dates]`) |
| Your Vercel URL (for SEO / social previews) | `site.url` |
| Section text, responsibilities, cards | rest of the file |

### CV download
Put your CV in `public/` named exactly **`Nisamudheen-A-Parking-Operations-CV.pdf`**. The "Download CV" buttons appear automatically when the file exists and are hidden when it does not. No code change needed.

### Images
The site ships with four illustrated scenes in `public/images/` (`hero.svg`, `hospitality.svg`, `mall.svg`, `commercial.svg`) and your portrait (`portrait.jpg`).

To use real photos instead, add JPG files to `public/images/` and change the file names in `imageFiles` inside `lib/content.ts` (for example `hospitality: "hotel-valet.jpg"`). Use only images you own or that are licensed for web use (Unsplash, Pexels).

## Deploy on Vercel (free)

1. Create a GitHub repository and push this folder to it.
2. Go to https://vercel.com, sign in with GitHub, and click **Add New → Project**.
3. Import the repository. Keep the default Next.js settings and click **Deploy**.
4. After deployment, set `site.url` in `lib/content.ts` to your live address, commit and push; Vercel redeploys automatically.

## Notes
- The contact section uses direct call, email and WhatsApp links (no backend form).
- Statistics are approximate and self-reported, and are labelled as such on the page.

## Photo credits
Car park photographs are from Unsplash (free licence): Sean Nufer, John Matychuk, Laryssa Ares and Hamza Erbay.
