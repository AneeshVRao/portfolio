# CLAUDE.md: aneesh.codes portfolio

Personal portfolio of Aneesh Venkatesha Rao, live at https://aneesh.codes.

## Stack
- React 19 + TypeScript, Vite 8, Framer Motion, lucide-react icons.
- Plain CSS: `src/styles/tokens.css` (design tokens, light + `[data-theme="dark"]`) imported by `src/styles/global.css`. No Tailwind, no CSS-in-JS.
- Fonts: Playfair Display (display), DM Sans (body), Dancing Script (hero greeting).

## Commands
```bash
npm run dev          # http://localhost:5173
npm test             # data-integrity tests (node --test, Node 24 type stripping)
npm run test:links   # checks every external link returns 200 (network)
npm run lint
npm run build        # tsc -b && vite build → dist/
```

## Rules
1. **All visitor-facing copy lives in `src/data/*`.** Components render data; they never hard-code text, URLs or contact details. Shared strings go in `src/data/site.ts`, section strings in that section's data file.
2. **Colours come from tokens.** Fills behind white text use `--accent-strong`; accent text on tints uses `--accent-text`. Keep WCAG AA (4.5:1 body text).
3. **Don't invent facts.** Years, counts, roles and awards must match the résumé (`public/resume.pdf`); `tests/data.test.ts` pins the important ones.
4. Images: project images are WebP in `src/assets/images/projects/` (16:9, 1024×576, ≤150 KB); certificate images are WebP in `public/images/certifications/`.
5. Motion respects `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">`; marquees have pause buttons.
6. Keep the look: burnt-orange palette, Playfair + DM Sans, blended hero photo, light/dark modes.

## Layout
```
src/components/     one file per section, ui/ for primitives
src/data/           all content
src/styles/         tokens.css + global.css
src/utils/          small pure helpers (format, links, images)
tests/              node:test suites
public/             CNAME, og-image.jpg, resume.pdf, robots.txt, sitemap.xml, 404.html
```

## Deploy
Push to `main` → `.github/workflows/deploy.yml` (lint, test, build) → GitHub Pages → aneesh.codes.
Pull requests run the same checks without deploying.
