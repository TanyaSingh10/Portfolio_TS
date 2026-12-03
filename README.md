# Tanya Singh - DevOps & Cloud Engineering Portfolio

An editorial, Swiss-typography-driven personal portfolio for **Tanya Singh**, Computer Science graduate targeting **DevOps, Cloud Engineering, and Site Reliability Engineering** opportunities.

## Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (`<MotionConfig reducedMotion="user">`)
- **Lucide React**
- **Vercel-compatible** static SPA configuration (`vercel.json`)

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## Customisation

All portfolio copy, links, projects, experience, technical skills, education, certifications, courses, and exhibition metadata live in one centralized file:

- `src/data/portfolioData.js`

### Updating Media & Résumé

- **Images & Artwork**: Replace or add files in `public/media/` and update their paths in `src/data/portfolioData.js` (`ABOUT_CONTENT`, `EXHIBITION_WORKS`, `DRAGGABLE_POLAROIDS`).
- **Résumé PDF**: Replace `public/Tanya_Singh_Resume.pdf` with an updated PDF of the same filename (or update `SITE_CONFIG.resumeUrl` / `resumeFilename` in `src/data/portfolioData.js`).
- **Personal Growth & Aspirations**: Visitors/you can edit aspirations directly in the **Beyond the Code** section (stored in browser `localStorage`), or edit `DEFAULT_ASPIRATIONS` in `src/data/portfolioData.js`.

## Visual System

- **Paper**: `#EDECE6`
- **Ink**: `#171717`
- **Ultramarine**: `#253BEE`
- **Vermilion**: `#FF5733`
- **Muted Lilac**: `#B9B2CE`
- **Typography**: `Space Grotesk`, `Inter Tight`, `IBM Plex Mono`

## Deploying to Vercel

1. Push this repository to GitHub (`TanyaSingh10`).
2. Import the project in [Vercel](https://vercel.com).
3. Keep the default Vite preset (`Build Command: npm run build`, `Output Directory: dist`).
4. `vercel.json` is already included for clean SPA rewrites.

## Link: https://portfolio-ts-one-iota.vercel.app/