# Aneesh Venkatesha Rao — Portfolio

> Live at **[aneesh.codes](https://aneesh.codes)**

Personal portfolio website built with Vite + React + TypeScript.
Deployed on GitHub Pages with a custom domain.

---

## Stack

| Layer       | Technology                                  |
|-------------|---------------------------------------------|
| Framework   | React 19 + TypeScript                       |
| Build       | Vite 8                                      |
| Animation   | Framer Motion                               |
| Styling     | Plain CSS with CSS custom properties        |
| Icons       | Lucide React                                |
| Testing     | node:test (data integrity, link check)      |
| Deploy      | GitHub Pages · GitHub Actions               |
| Domain      | aneesh.codes (name.com)                     |

---

## Sections

- **Hero** — Animated photo blend, typewriter greeting, role badges, watermark
- **About** — Bio, stats, GitHub contribution heatmap
- **Technical Toolkit** — Skills grouped by category
- **Experience** — Uktam.ai, NIT Warangal, freelance and open source, DPS
- **Projects** — Four featured projects plus a filterable grid and modal details
- **Certifications** — Awards plus a pausable marquee of verified course certificates
- **FAQ** — Accordion
- **Contact** — mailto link, marquee footer

---

## Local Development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → /dist
npm run preview    # preview production build
```

---

## Testing

```bash
npm test             # data-integrity checks (facts, images, copy rules, meta)
npm run test:links   # every external link returns 200 (needs network)
```

---

## Deployment

Push to `main` → GitHub Actions lints, tests and builds → deploys to GitHub Pages →
served at `aneesh.codes`. Pull requests run the same checks without deploying.

```
main  →  lint + test + build  →  GitHub Pages  →  aneesh.codes
```

---

## Project Structure

```
src/
  components/     # One file per section + ui/ sub-folder for primitives
  data/           # All content lives here — edit data files, not components
  styles/         # tokens.css (design tokens) + global.css
  assets/         # Hero photo and project images (WebP)
tests/            # node:test suites
public/           # Static files: CNAME, og-image, resume, robots.txt, sitemap
.github/
  workflows/
    deploy.yml    # PR checks; build + deploy to Pages on push to main
```

**To add a project:** edit `src/data/projects.ts` only — copy an existing entry.
**To update skills:** edit `src/data/skills.ts` only.
**To change colours:** edit `src/styles/tokens.css` only.

---

## License

MIT
