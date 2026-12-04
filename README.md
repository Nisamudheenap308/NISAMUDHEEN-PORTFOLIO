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
Drop files into `public/images/` using these names (JPG, ideally 1600px wide or more). Missing images fall back to an elegant dark panel.

| File | Used for |
| --- | --- |
| `portrait.jpg` | Hero portrait (your photo is already included) |
| `hero.jpg` | Optional faint hero background (luxury hotel driveway) |
| `hospitality.jpg` | Luxury Hospitality card |
| `mall.jpg` | Shopping Malls card |
| `commercial.jpg` | Commercial Facilities card |

Use only images you own or that are licensed for web use (for example Unsplash or Pexels). Filenames can be changed in `imageFiles` inside `lib/content.ts`.

## Deploy on Vercel (free)

1. Create a GitHub repository and push this folder to it.
2. Go to https://vercel.com, sign in with GitHub, and click **Add New → Project**.
3. Import the repository. Keep the default Next.js settings and click **Deploy**.
4. After deployment, set `site.url` in `lib/content.ts` to your live address, commit and push; Vercel redeploys automatically.

## Notes
- The contact section uses direct call, email and WhatsApp links (no backend form).
- Statistics are approximate and self-reported, and are labelled as such on the page.
