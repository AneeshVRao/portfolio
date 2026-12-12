# Portfolio Audit — aneesh.codes

Audited 2026-12-11 on `main` @ `51041c6`. This was a read-only audit. The only file it adds is this one.

How it was done:
1. ponytail-audit (over-engineering pass).
2. systematic-debugging, phase 1 only (evidence, no fixes). The production build was served with `vite preview` and inspected in a real browser at 375, 768 and 1440 px, in both themes. I checked the console, broken images, horizontal overflow, the heading outline, computed contrast and element geometry.
3. verification-before-completion: `npm run build` and `npm run lint` were run fresh (output below).
4. requesting-code-review: an independent reviewer read src/components, src/data, src/styles, index.html, public/, deploy.yml and scripts/. I re-checked its key claims against the source before including them.
5. writing-plans: the fix plan is at the end.

I also checked every external URL with `curl -L`, checked GitHub with `gh` (repos and authored PRs), measured image dimensions with Pillow, and compared `public/resume.pdf` against `D:\Portfolio\Resume\Aneesh_Rao_NITW_ECE.pdf`.

---

## Summary

The site builds and lints cleanly. There are no console errors, no broken images and no horizontal overflow at 375, 768 or 1440 px, and the CSP allows everything the page actually loads. The structure is reasonable: content is mostly in `src/data`, scroll reveals respect reduced motion, and the modal handles Escape, scroll lock and focus return.

The problems are in what ships and what it claims:

1. **The contact form doesn't send anything in production.** It shows "Thank you!" and drops the message.
2. **Three project "GitHub" buttons go to 404s.** ShabdSetu is private; two others point to repos that don't exist under those names.
3. **Keyboard users can't follow the Live/GitHub links on project cards.** Enter opens the modal instead.
4. **Image weight is roughly 10x what it needs to be.**
   - Project screenshots are 1024² PNGs of 0.5–1 MB each, displayed at about 600×338.
   - Certificate PNGs are about 300 KB each, displayed at 220×110 and rendered three times in the marquee.
   - The hero photo is a 433×577 PNG renamed `.jpg` and upscaled to 800×1000.
5. **The mouse effects cost the most and show nothing.**
   - App.tsx re-renders the whole tree on every mouse move.
   - Both visual effects it drives are hidden by CSS: one `::after` rule overrides another, and the glow sits at `z-index: 0` under positioned sections.
6. **Content has drifted.**
   - "Sophomore" and "2nd Year" are out of date.
   - The repo and certification counts are wrong.
   - The Kubeflow claim has no PR behind it.
   - Project years disagree with the resume.
   - `public/resume.pdf` is the May version, without Uktam.ai.
7. **Accessibility gaps:**
   - Framer Motion ignores `prefers-reduced-motion` everywhere except FadeUp.
   - White-on-accent buttons are about 3.4:1 contrast.
   - The certification marquee exposes 45 cards and 39 "Verify" links to screen readers (3 copies).
   - The burger menu has no `aria-expanded`.

**Counts:** 1 Critical · 9 High · 14 Medium · 17 Low · 13 content items · 15 hygiene items.

**Ponytail net:** about −350 lines possible (dead CSS, the duplicate dark-token block, the mouse-effect plumbing, duplicate constants), with no dependency removed by necessity. framer-motion and playwright are optional cuts (see L1, L2).

---

## Critical

### C1. The contact form silently drops every message in production
- **Where:** `src/components/ContactFooter.tsx:33-45`, `.github/workflows/deploy.yml:36-37`.
- **What's wrong:** the Build step passes no `VITE_EMAILJS_*` env, so `publicKey` is `undefined` at build time. The "simulate sending" branch (lines 38-45) ships to production: it waits 800 ms, shows `alert("Thank you! Signed up with: …")` and sends nothing.
- **Evidence:** the fresh `dist/assets/index-*.js` contains the string `Signed up with: ${e}` and does **not** contain `api.emailjs.com`. The bundler removed the fetch branch as dead code. There is no `.env*` in the repo.
- **Why it matters:** the one conversion point on the site loses every lead and tells the visitor it worked.
- **Fix:**
  - Add `env:` with `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY` from `secrets.*` to the Build step.
  - Make a missing key fail the build in production (`if (import.meta.env.PROD && !publicKey)` should throw at module load), or fall back to a `mailto:` instead of faking success.
  - Remove the `|| 'service_default'` and `|| 'template_contact'` fallbacks at lines 33-34.
  - The EmailJS public key is designed to be public; inlining it into the bundle is fine.

---

## High

### H1. The mouse-move handlers re-render the whole app on every move and drive two invisible effects
- **Where:** `src/App.tsx:44-71`, `src/styles/global.css:269-280`, `1873-1884`, `1899-1911`, `2349-2364`.
- **What's wrong:**
  - **Listener 2 (`:63-71`)** calls `setCursor({x,y})`, which is a new object on every move. App re-renders, and so does every section, because none of them is memoized. It also calls `document.elementFromPoint`, which forces layout, on every move.
  - **Listener 1 (`:44-61`)** calls `getBoundingClientRect()` on `#hero` and `#contact` and writes CSS variables on every move. Interleaving those reads and writes causes layout thrashing.
  - **The hero spotlight never shows.** `.hero::after` is declared twice. The second rule (1873) replaces the grain `background`, but the first rule's `opacity: 0.035; mix-blend-mode: overlay` still applies. The spotlight renders at about 0.3% alpha. (The grain is also lost, though `.hero-overlay-grain` duplicates it anyway.)
  - **The cursor glow probably never shows.** `.cursor-glow` is `position: fixed; z-index: 0` and comes before `#hero` and `#contact` in the DOM. Both are `position: relative` with opaque backgrounds, so they paint over it. This comes from reading the stacking order; I didn't confirm it with a screenshot.
- **Why it matters:** this is the most expensive code on the page, it does nothing visible, and it hurts INP on mid-range laptops.
- **Fix:** delete both listeners, `cursor` and `isOnDark` state, the `.cursor-glow` markup and CSS, and the `--mouse-*` `::after` rules. If you want to keep a spotlight, use one rAF-throttled listener that only writes CSS variables on `document.documentElement` (no React state) and put the effect on `.hero::before`.

### H2. Three project repo links return 404 for visitors
- **Where:** `src/data/projects.ts:50`, `:74`, `:125`.
- **What's wrong:**
  - `AneeshVRao/ShabdSetu` exists but is **private** (`gh api` says `private=true`), yet the card says "Open Source".
  - `AneeshVRao/nexus-lb` doesn't exist. The real repo is `AneeshVRao/Nexus`.
  - `AneeshVRao/product-supplier-scraper` doesn't exist. `AneeshVRao/Product-Table` might be it; please confirm.
  - Every other URL returns 200: 13 Coursera verify links, PyPI, both Vercel apps, and the other repos. LinkedIn returns 999, which is its bot block and fine.
- **Why it matters:** a recruiter clicking "GitHub" on a featured card gets a 404.
- **Fix:** correct the two URLs. For ShabdSetu, either make the repo public or remove `repoUrl` and change `status` from `'open-source'` to `'shipped'`.

### H3. Keyboard users can't follow the Live/GitHub links inside project cards
- **Where:** `src/components/ui/ProjectCard.tsx:28-33`, `:24-37`.
- **What's wrong:** the card's `onKeyDown` handles Enter and Space that bubble up from the inner `<a>` elements, calls `preventDefault()` and opens the modal. The links only stop propagation for `click`. On top of that, `role="button"` with an `aria-label` on an `<article>` that contains links nests interactive controls and hides the card's text from screen readers.
- **Why it matters:** this fails WCAG 2.1.1 (Keyboard) and 4.1.2.
- **Fix:** minimal version: `if (e.target !== e.currentTarget) return`. Proper version: drop role and label from `<article>` and make the title a real `<button>` (stretched with `::after` if the whole card should be clickable).

### H4. Images are about 10x heavier than needed; the hero photo is low-resolution
- **Where:** `src/assets/images/projects/*`, `public/images/certifications/*`, `src/assets/images/hero-photo.jpg`, `public/og-image.jpg`.
- **Measured:**

  | Set | Source | Shown at | Bytes |
  |---|---|---|---|
  | 11 project PNG/JPG | 1024×1024 RGB | about 600×338 card, 800×450 modal | 513 KB – 1.04 MB each, 15 MB in `src/assets` |
  | 15 certification PNGs | 1024×536 RGBA (2 are 1024² RGB) | 220×110 | 290–870 KB each, 5.5 MB total, ×3 DOM copies |
  | hero-photo.jpg | **a PNG renamed .jpg** (magic bytes `89 50 4E 47`), 433×577 RGBA | `width=800 height=1000`, `scale(1.2)` | 254 KB |

- **Why it matters:** with the marquee in view, mobile users download several MB of PNG. The hero (the LCP element) is upscaled about 2.2x, so it's blurry on retina screens. The project images are square but displayed in 16:9 boxes, so they're cropped.
- **Fix:**
  - Export project images as 16:9 WebP (or AVIF) at 1200×675 with a 600w `srcset`. Target 40–80 KB each.
  - Export cert images as WebP at 440×220 (2x), about 15 KB each.
  - Re-export the hero from a higher-resolution original as a real JPEG/WebP, around 900×1200, under 120 KB.
  - Keep `loading="lazy"` (already present), and add `decoding="async"`.

### H5. The deployed resume is out of date
- **Where:** `public/resume.pdf` (7 KB, May 22 2026). It's linked from `Navbar.tsx:197`.
- **What's wrong:** it predates the Aug 2026 resume in `D:\Portfolio\Resume\Aneesh_Rao_NITW_ECE.pdf`. The old one has no Uktam.ai experience, no aneesh.codes link, and older bullets.
- **Fix:** replace it with the current PDF (and keep that one up to date).

### H6. The Open Graph image is the wrong shape
- **Where:** `public/og-image.jpg`, `index.html:46`, `:55`.
- **What's wrong:** it's 1024×1024, 546 KB. `summary_large_image` and LinkedIn expect 1200×630 (1.91:1), so the preview gets centre-cropped. There's no `og:image:width/height/alt`.
- **Fix:** make a 1200×630 JPEG under 300 KB. Add `og:image:width` 1200, `og:image:height` 630 and `og:image:alt`.

### H7. `prefers-reduced-motion` only reaches FadeUp and CSS
- **Where:**
  - `Hero.tsx` (photo scale-in and parallax, watermark slide, typewriter), `PageCurtain.tsx`.
  - `About.tsx:14-40` (rAF counter), `Navbar.tsx:111-129`.
  - The height animations in About, FAQ and Projects, and every `whileTap`.
- **What's wrong:** the CSS block at `global.css:2424` doesn't affect Framer Motion's JS-driven animations.
- **Why it matters:** this fails WCAG 2.3.3 and breaks the repo's own rule in `.claude/rules/motion.md`.
- **Fix:** wrap the tree in `<MotionConfig reducedMotion="user">` in `App.tsx` (one line). Separately, skip the typewriter and counter when `useReducedMotion()` is true.

### H8. Several text/background pairs fail AA contrast
- **Measured in the browser:**
  - **White on `--accent` #c0520a: 3.40:1.** This covers `.navbar__cta` (13 px), `.filter-pill--active`, `.project-btn--primary`, `.pain__checklist-btn` ("Ask a Question") and `.skip-link`. Status pills on tinted backgrounds measure about 3.3:1.
  - **Light theme:** `.skill-pill--featured` is **3.23:1**.
  - **Footer in light theme:** `.footer-bottom` uses `--text-secondary` #555 on #0d0d0d (global.css:955), about 2.6:1. `.footer-col__title` uses `--text-muted` #707070 on #0d0d0d (global.css:866), about 3.9:1 at 12 px.
- **Why it matters:** AA requires 4.5:1 for text under 18.66 px bold or 24 px.
- **Fix:**
  - Darken the light-theme `--accent` used behind white text to about #a3440a (that's `--accent-hover`, about 4.6:1), or add an `--accent-strong` token for filled buttons.
  - Footer text should use `--text-on-dark` with an opacity token, not the light-theme greys.

### H9. The marquee exposes three copies of every certification to assistive tech and keyboard users
- **Where:** `src/components/Certifications.tsx:75`, `:91`.
- **What's wrong:** the browser's heading outline lists all 15 certification `<h3>`s three times (45 total). The "Verify Credential" links appear three times each (39 tab stops). The IBM `<pattern id="ibm-stripes-component">` id is repeated (line 48).
- **Fix:** render copies 2 and 3 with `aria-hidden="true"` and `inert` (or keep one real list and build the loop with CSS on a duplicated, inert track). Give the pattern a unique id per instance, or move the IBM mark into `icons.tsx`.

---

## Medium

### M1. The curtain and the hero animations are out of sync
- **Where:** `App.tsx:20-42`, `Hero.tsx:49-53`, `Hero.tsx:74-117`.
- **What's wrong:**
  - The curtain covers the page for 1.2–1.5 s plus a 0.8 s exit on every visit, including repeat visits.
  - The hero entrance animations (photo 1.6 s, watermark 1.2 s with a 0.5 s delay, roles from 0.6 s) start on mount, so they mostly finish *behind* the curtain.
  - The typewriter start is hardcoded at 1800 ms and isn't tied to the curtain's exit.
  - `handleLoad` adds 500 ms, but the 1500 ms fallback is never cancelled when `load` fires first. That's harmless, but the timings are hard to follow. Measured `loadEventEnd` was about 4.2 s locally, so the 1.5 s fallback almost always wins.
- **Why it matters:** about 2 s of blocked first paint; LCP and FCP are counted after the curtain. The hero's best motion is wasted.
- **Fix:**
  - Show the curtain once per session (`sessionStorage`) or drop it.
  - Lift `isLoading` into context or a prop, and start the hero animations and the typewriter from the curtain's `onExitComplete`.
  - Skip the curtain entirely under reduced motion.

### M2. The mobile hero leaves a 37 px gap on the right
- **Where:** `src/styles/global.css:289` (`max-width: 90vw`), mobile override at `1426-1438`.
- **Root cause:** the mobile rule sets `width: 100%` but inherits `max-width: 90vw`. At 375 px the photo measured `left 0, right 338` (`.hero` is 0–375), leaving a visible vertical seam. The same seam shows at 768 px.
- **Fix:** add `max-width: none` to the mobile `.hero-photo` rule.

### M3. The typewriter `<h1>` changes one character at a time; the skip link jumps past it
- **Where:** `Hero.tsx:127-131`, `App.tsx:75`.
- **What's wrong:**
  - In the browser, the `<h1>` read "Hi, |" three seconds after load. The `sr-only` fallback only renders while `typedText === ''`, so screen readers and crawlers see a partial heading and a "|" character.
  - The skip link goes to `#about`, skipping the page's only `<h1>`.
- **Fix:**
  - Render the full phrase in a visually hidden span permanently. Mark the animated span and the cursor `aria-hidden`.
  - Give `<main id="main" tabIndex={-1}>` and point the skip link at it.

### M4. The navbar scroll handler does layout work and re-renders on every scroll event
- **Where:** `Navbar.tsx:33-86`.
- **What's wrong:**
  - Each scroll event runs 8 `getBoundingClientRect` calls, reads `scrollHeight`, and makes 4 `setState` calls, with no rAF throttle. The progress bar animates `width`.
  - The `[isDark]` dependency only exists because the handler reads `data-theme` from the DOM.
- **Fix:**
  - Use an IntersectionObserver for the active section.
  - Derive `theme = isDark ? 'dark' : sectionTheme` during render.
  - Drive the progress bar with `transform: scaleX()`, or use Framer's `useScroll().scrollYProgress`, which is already imported in Hero.

### M5. The burger menu isn't accessible
- **Where:** `Navbar.tsx:141-150`, `:153`.
- **What's wrong:**
  - There's no `aria-expanded` or `aria-controls`.
  - Escape and outside clicks don't close it, and focus doesn't move into it.
  - `menuActive` stays true after resizing past 768 px.
  - The theme toggles have no `aria-pressed`.
  - The two toggles both use the label "Toggle Dark Mode".
- **Fix:** add `aria-expanded={menuActive}` and `aria-controls="nav-menu"` and an `id` on the menu. Add an Escape listener and a `matchMedia` change listener that closes the menu. Add `aria-pressed={isDark}`.

### M6. The modal's focus trap can leak
- **Where:** `Projects.tsx:52-88`, `:240`.
- **What's wrong:** the Tab handler is attached to the modal element only, and the page behind isn't made `inert`. If you click non-focusable text inside the modal, focus moves to `<body>`, and Tab then walks the page behind. The backdrop is a plain clickable `<div>`.
- **Fix:** use a native `<dialog>` with `showModal()` (built-in focus trap, inert background and Escape), or set `inert` on `#root`'s other children while the modal is open.

### M7. The OS theme gets locked in on first visit
- **Where:** `Navbar.tsx:22-31`.
- **What's wrong:** the mount effect writes `theme` to localStorage even when the user never clicked the toggle, so a later OS theme change is ignored forever. There's no `prefers-color-scheme` change listener. There's no `color-scheme` CSS property, so native form controls stay light in dark mode.
- **Fix:** write to storage only in the click handler. While nothing is saved, follow `matchMedia(...).addEventListener('change')`. Add `color-scheme: light` or `dark` per `[data-theme]`.

### M8. 404.html is a soft 404 that does nothing useful
- **Where:** `public/404.html:5-16`.
- **What's wrong:** it redirects every unknown path to `/?p=<path>`, but nothing reads `p` (`grep` finds no reader). The site has no client router (hash anchors only), so the "SPA redirect" pattern doesn't apply. A mistyped URL silently becomes the homepage with a junk query string.
- **Fix:** replace it with a static 404 page in the site's style: a "Page not found" message and a link to `/`. No script needed. GitHub Pages serves it with a 404 status.

### M9. Fonts: three Google families on two extra origins, one used for a single 22 px heading
- **Where:** `index.html:58-63`, `tokens.css:42-44`.
- **What's wrong:**
  - The `preload` and `onload` swap keeps the fonts from blocking render (good), but costs FOUT and two extra connections.
  - **Dancing Script 700** is used only for the hero `<h1>` (`Hero.tsx:127`). The only other reference, `global.css:596`, is in the dead `.method-card__num` rule.
  - The `onload=` attribute is the only reason `'unsafe-inline'` is needed for event handlers.
- **Fix:**
  - Self-host the fonts as WOFF2 under `public/fonts`, with `font-display: swap` and `<link rel="preload">` for the two critical faces.
  - Subset Dancing Script to "Hi, I'm Aneesh" (or drop it and use Playfair italic).
  - Trim DM Sans weights to the ones actually used.
  - Once self-hosted, remove `fonts.googleapis.com` and `fonts.gstatic.com` from the CSP.

### M10. Framer Motion costs 46.7 KB gzip for mostly fades and height toggles
- **Where:** `dist/assets/vendor-motion-*.js` is 141.98 KB, 46.73 KB gzip, about 37% of the JS.
- **What's wrong:** most of the motion is opacity/y reveals, height toggles and `whileTap`. The heavier features (`layout`, `AnimatePresence mode="popLayout"`, `useScroll`) are used in two places.
- **Fix:** switch to `LazyMotion` + `m` + `domAnimation` (about 15–20 KB). That keeps the look, which is what you asked for, while cutting the cost. The bigger cut (CSS transitions and the native `<details>` element for FAQ) is optional; see L1.

### M11. The deploy workflow uses an end-of-life Node and only checks on main
- **Where:** `.github/workflows/deploy.yml:3-5`, `:30`.
- **What's wrong:**
  - Node 20 reached end of life in April 2026.
  - The only trigger is a push to `main`. There's no `pull_request` or `workflow_dispatch`, so a broken commit is already on `main` before CI catches it.
  - The build env has no secrets (that's C1).
- **Fix:** `node-version: '22'` (or 24). Add `workflow_dispatch` and a `pull_request` job that runs lint and build without deploying.

### M12. `.gitignore` will silently drop future images
- **Where:** `.gitignore:94-98`.
- **What's wrong:** global `*.png` and `*.jpg` rules only exempt `src/assets/**` and `public/og-image.jpg`. The current `public/images/certifications/*.png` files are tracked because they were added before the rule. A **new** certification image would be ignored, the build would pass locally, and production would show a broken image.
- **Fix:** add `!public/**/*.png` and `!public/**/*.jpg` (and `.webp`), or drop the global image ignore and ignore `docs/screenshots/` and `screenshots/` instead.

### M13. The pre-push hook can test the wrong server
- **Where:** `scripts/setup-hooks.cjs:16-43`.
- **What's wrong:**
  - `vite preview --port 5173` has no `--strictPort`. If the dev server is already on 5173, preview moves to another port and the tests run against the dev server, not `dist`.
  - `sleep 3` is a race.
  - Every push writes to `docs/screenshots`.
  - It needs Playwright browsers that nothing installs.
  - It overwrites existing hooks.
- **Fix:** see Repo hygiene RH7. Either delete the hook and test, or turn them into a `test:e2e` script that uses `--strictPort` and waits on the port.

### M14. The contact form UX relies on `alert()`
- **Where:** `ContactFooter.tsx:25`, `40`, `66`, `75`, `163`.
- **What's wrong:**
  - Results go through `alert()`, with no `aria-live` status.
  - The submit label is the vague "Submit Form".
  - The 30 s rate limit lives in React state, so a reload resets it.
  - The form only collects an email, so the message you receive is "New contact request from: x".
- **Fix:** add an inline status `<p role="status">`, label the button "Send", and consider a short message field so requests carry context.

---

## Low

Over-engineering lines are tagged ponytail-style (`delete:` / `shrink:` / `native:` / `yagni:`).

- **L1** `native:` FAQ accordion → `<details>`/`<summary>` with a CSS height transition (`interpolate-size`). This removes `AnimatePresence` and state from `FAQ.tsx`. Optional; the look stays.
- **L2** `delete:` `playwright` devDependency, if `test-portfolio.cjs` and `take_screenshots.cjs` go (RH7).
- **L3** `delete:` dead CSS, about 250 lines:
  - `.pain-grid`, `.pain-cards`, `.pain-card*` (`global.css:491-560`).
  - `.method-*` (`563-610`, including the only other `--font-script` use).
  - `.testimonial*` and `.testimonials__*` (`674-770`).
  - `.projects-reveal*` (`1236-1250`), `.cta-button`, `.dark-section` (`69-82`), `.faq-item__panel` (`801-805`).
  - **Keep `.pain__checklist-btn` (`498-519`).** `FAQ.tsx:29` uses it; rename it to `.btn-primary`.
- **L4** `shrink:` `tokens.css:62-94`, the `@media (prefers-color-scheme: dark)` block. It duplicates `[data-theme="dark"]` (97-126) exactly, and the inline script in `index.html` always sets `data-theme`, so the block only matters with JS off. For a JS-only SPA, delete it (−33 lines).
- **L5** `shrink:` `tokens.css` is imported twice: `main.tsx:3` and `global.css:1` (`@import`). Drop the `main.tsx` import.
- **L6** `shrink:` `STATUS_LABELS` is duplicated in `Projects.tsx:12-17` and `ProjectCard.tsx:7-12`. Move it to `src/data/projects.ts`. Also, its `'archived'` background `rgba(0,0,0,0.06)` is invisible in dark theme; use `var(--bg-tag)`.
- **L7** `delete:` `vite.config.ts:12-25` `manualChunks`. The `lucide-react` module id contains `react`, so lucide ends up in `vendor-react` and the `vendor-icons` branch never runs (the build output has no `vendor-icons` chunk). Vite's default splitting is fine for a single page: delete the block, or reorder it so lucide is checked first.
- **L8** `delete:` `src/utils/images.ts:2`. The eager glob over `assets/images/**` emits `certifications/*` (15 files that are exact copies of `public/images/certifications`; `cmp` confirms they're identical) plus the unused `ai-agent.jpg` and `azure-dashboard.jpg` into `dist/assets`. That's about 6.5 MB of deploy that is never requested. Narrow the glob to `projects/*` and delete the unused files.
- **L9** `yagni:` `SectionEyebrow.tsx:5-15` is all inline styles. Move them to a `.section-eyebrow` class; then the component is just `<span className>`.
- **L10** Inline SVG and raw hex in `Certifications.tsx:6-71` (Google, Meta and IBM marks, `#FF9900`, `#76B900`, `#0A84FF`, `#FFD700`, `#C0C0C0`).
  - This breaks `.claude/rules/icons.md` and `styling.md`.
  - `'sof'` (line 62) also matches "Microsoft".
  - The AWS, NVIDIA, deeplearning and freeCodeCamp branches match no current data (`yagni:`).
- **L11** Raw colours elsewhere in components: `Hero.tsx:127` (`#fff`), `Hero.tsx:132`, `PageCurtain.tsx:42`, `:49`. `global.css` has 23 raw hex and 65 `rgba()` lines; the worst are `#ffffff` text on accent (13 places, e.g. 116, 132-138, 503, 669, 762, 837, 894, 913, 933, 976-977, 1077, 1231, 1718, 2375, 2416) and `#10b981` at 1513. Add an `--on-accent` token.
- **L12** Animating layout properties:
  - Navbar progress `width` (`Navbar.tsx:98`, `:101`), logo `letterSpacing` (`:118`).
  - PageCurtain `left` (`:51-52`).
  - `transition: all` at `global.css:115`, role-line `font-size` (`392-394`), pulse `box-shadow` (`1520-1533`).
  - Use `transform` instead.
- **L13** `About.tsx`:
  - `div.stat-val` (234) wraps `StatCounter`'s `span.stat-val` (43), so the styles double up.
  - `aria-controls="github-contributions-panel"` points at an element that isn't mounted while collapsed.
  - The fallback total `500` (158) and the displayed `500+` (238) are made-up figures shown when the API fails.
- **L14** `index.html`:
  - `<meta name="title">` isn't a real meta tag.
  - There's no `<link rel="canonical" href="https://aneesh.codes/">` and no `theme-color`.
  - The CSP is missing `object-src 'none'`, `base-uri 'self'` and `form-action 'self'`.
  - `'unsafe-inline'` in `script-src` removes most of the XSS protection; hash the theme script (`'sha256-…'`) once the fonts' `onload` is gone (M9).
  - The CSP otherwise allows everything actually used: fonts, `plausible.io` script and event endpoint, `api.emailjs.com`, `github-contributions-api.jogruber.de`, and `data:` SVG backgrounds. No CSP violations appeared in the console.
- **L15** JSON-LD (`index.html:66-83`):
  - `jobTitle` "ECE Student & AI Systems Builder" is OK.
  - Consider `alumniOf`/`affiliation` plus `worksFor` (Uktam.ai), `image`, and `email`.
  - `sameAs` is correct.
- **L16** `public/sitemap.xml:5` `lastmod` is 2026-05-23. Update it on deploy (or drop `lastmod`). `robots.txt` is correct for aneesh.codes.
- **L17** Copy and labels:
  - `Projects.tsx:201` "For further more projects" is ungrammatical; try "More on GitHub".
  - `Certifications.tsx:137` shows "Distinction Award" for *any* cert without a URL.
  - `Certifications.tsx:84` subtitle ("product engineering, UX design, quantitative problem solving") doesn't match the list (UX, front-end, data science).
  - The `Experience.tsx:31` emoji icons aren't `aria-hidden`.
  - `ContactFooter.tsx:106-127`: "Reveal phone number" gives no protection (the number is plain text in the bundle), and focus is lost when the button unmounts.

**Hardcoded copy in JSX (against the CLAUDE.md data rule).** Each needs to move to `src/data/*`:
- `App.tsx:75`.
- `Navbar.tsx:40-50`, 121, 159-205 (link labels, section ids and themes duplicated).
- `Hero.tsx:5-11`, 78, 107, 115, 128, 133-134, 144 (roles, phrase, watermark, **bio**, location).
- `PageCurtain.tsx:45`.
- `About.tsx:108-142`, 162 (API URL and username), 193, 236, 244.
- `TechnicalToolkit.tsx:11-13`.
- `Experience.tsx:10-13`, 47, 58, 69, 72-82 (scholar ladder data, plus a special case on the id `'dps'`).
- `Projects.tsx:115-117`, 192, 201-207, 224, 228, 304, 315.
- `ProjectCard.tsx:72`, 84.
- `Certifications.tsx:81-84`, 111, 137.
- `FAQ.tsx:21-24`, 28, 32.
- `ContactFooter.tsx:89`, 101-109 (email and phone), 126, 134, 139, 143, 180, 184-202.

The highest-value moves are the Hero bio (it's the stale "Sophomore" text) and the contact details (duplicated in FAQ, Footer and index.html).

---

## Content accuracy

These are flagged only, not fixed. "Source" means where the correct value came from.

| # | Where | Says | Reality | Source |
|---|---|---|---|---|
| CA1 | `Hero.tsx:133` | "ECE **Sophomore**" | 3rd year | your note; the resume shows Aug 2024 start |
| CA2 | `experience.ts:20` | "(**2nd Year**)" | 3rd Year | same |
| CA3 | `about.ts:28`, `experience.ts:24`, `:41` | "**30+** repositories" (×3) | You said 16. `gh api users/AneeshVRao` reports **28 public, 4 of them forks → 24 own** (the count includes the profile README, DSA, coursework). Pick the number you want to defend; "20+" is safe on the API count, "15+" on yours. | GitHub API |
| CA4 | `about.ts:29`, `experience.ts:24` | "**10+** certifications" | **13** (the 13 Coursera entries in `certifications.ts`; the other 2 entries are awards). The resume also says 13. | data file, resume |
| CA5 | `experience.ts:40` | "Open source contributor — **Kubeflow docs-agent** · ImageLab" | **Kubeflow: no PR found.** `gh search prs --author AneeshVRao org:kubeflow` returns nothing; only a fork `AneeshVRao/docs-agent` exists. **ImageLab: backed.** [c2siorg/imagelab#256](https://github.com/c2siorg/imagelab/pull/256) "add Laplacian edge detection operator with unit tests" was **merged**. | GitHub search |
| CA6 | missing | Uktam.ai | Co-founder, Aug 2026 – present (resume). 15 merged PRs in `Uktam-ai/uktam-web`. Not mentioned anywhere on the site. | resume, GitHub |
| CA7 | missing | RiskMesh | Public repo `AneeshVRao/RiskMesh` exists; no project card. | GitHub |
| CA8 | missing | Stratos | No repo by that name under `AneeshVRao`. You'll need to supply the URL and description. | GitHub |
| CA9 | missing | Mixxx contribution | Only the fork `AneeshVRao/mixxx` and the repo `AneeshVRao/mixxx-tap-tempo-sim` exist. **No PR to `mixxxdj/*` found.** Don't call it a "contribution" until a PR is open or merged; describe it as a project for now. | GitHub search |
| CA10 | `projects.ts:35`, `:48`, `:61` | ContextCraft **2025**, ShabdSetu **2026**, Dev-Saarathi **2025** | Resume: ContextCraft Apr–May **2026**, ShabdSetu Sep–Dec **2025**, Dev-Saarathi Jan–Mar **2026** | resume |
| CA11 | `certifications.ts:19` | SIH "Selected from **75K+** Submissions" | Resume: "1,360 Grand Finale teams from **1.4 lakh+** (2,587 institutions)" | resume |
| CA12 | `projects.ts:46` | ShabdSetu stack lists **Clerk** | Resume lists **Firebase** (plus Whisper and IndicTrans2) | resume |
| CA13 | `About.tsx:158`, `:238` | "500+" GitHub contributions when the API fails | A made-up number. Show "—" or hide the card on error. | code |

Also:
- `projects.ts:7` comment "Portfolio is placed as the 10th project" is stale (it's 10th of 11, but the comment adds nothing).
- `experience.ts:38` describes ProdScrape as "product data aggregation across e-commerce sites"; `projects.ts:120` describes it as "suppliers from Indian trade portals". Pick one.

---

## Repo hygiene

| # | Item | What's wrong | Suggested action |
|---|---|---|---|
| RH1 | `BRAINSTORM.md` (tracked, 11 KB) | A roadmap for `everything-claude-code`. Unrelated to this repo; links to `file:///D:/Projects/Misc/...`. | Delete (move it to the ECC repo if you want to keep it). |
| RH2 | `CLAUDE.md` (tracked) | Stale: "React 18" (L24); `peaceiris/actions-gh-pages` (L30) and "`gh-pages` branch" (L14, deployment section), but the workflow uses `actions/deploy-pages`; deploy URL `aneesh-venkatesha-rao.github.io/portfolio` instead of `https://aneesh.codes`; references `Hero.css` (doesn't exist) and an `.agent/` folder that doesn't exist; skill categories `'AI & Cloud' \| 'Frontend' …` don't match `skills.ts`; "copy the commented template block at the bottom" of projects.ts (there isn't one); a generic "Behavioral guidelines" CLAUDE.md is pasted at the end. | Rewrite: about 40 lines covering stack (React 19, Vite 8), commands, the data rule, tokens, deploy = Actions → Pages → aneesh.codes. |
| RH3 | `AGENTS.md` (**untracked**) | A `sed`-renamed copy of CLAUDE.md with all the same staleness, plus broken paths (`everything-Codex`, `~/.Codex/`). | Either delete it, or make it a 1-line pointer to CLAUDE.md (or vice versa) so there's one source. |
| RH4 | `README.md` | Says React 18; lists a **Method** section (removed in `4aa7f83`); "deploys to `gh-pages` branch"; "4 → 12 → 4"; claims the EmailJS secrets are required "as GitHub Actions secrets" but the workflow never reads them (C1). | Update along with RH2. |
| RH5 | `.claude/rules/portfolio-conventions.md` | Contradicts the code: forbids lucide-react imports (8 components use them); its theme mapping (About/Experience/Projects/FAQ beige) disagrees with `Navbar.tsx:41-50` and the actual section backgrounds; mentions the removed Method section; uses `file:///d:/…` links. | Delete it (the other 4 rule files cover the same ground) or correct it. |
| RH6 | `.agents/` + `skills-lock.json` | `.gitignore:69` ignores `.agents/` but `.agents/skills/find-skills/SKILL.md` is **tracked**. 8 entries are symlinks to `D:\Projects\Misc\antigravity-awesome-skills\…`, which break on any other machine. `skills-lock.json` pins only `find-skills`. | `git rm -r --cached .agents skills-lock.json` and keep them local, or delete them. |
| RH7 | `test-portfolio.cjs`, `scripts/take_screenshots.cjs` | Only the pre-push hook runs `test-portfolio.cjs`; there's no npm script and it isn't linted. Its "desktop-dark" screenshot is actually light: `emulateMedia({colorScheme:'dark'})` can't override the `data-theme` set by the inline script and Navbar. `take_screenshots.cjs` isn't referenced anywhere. | Either delete both (and `playwright`, L2), or move them to `tests/e2e.cjs` with a `test:e2e` script and fix the dark screenshot by setting `localStorage.theme='dark'` before navigation. |
| RH8 | `scripts/setup-hooks.cjs`, `scripts/scan-credentials.cjs` | Run through the `prepare` script; hooks get installed on `npm install`. The scan covers all of `src` rather than staged files, and its allow-list exists to permit the `service_default` fallback that C1 removes. | Keep the credential scan if you like it; simplify the pre-push hook (M13). |
| RH9 | `public/icons.svg` | Leftover Vite template sprite (bluesky, discord, x). Not referenced. | Delete. |
| RH10 | `src/assets/hero.png` | Leftover Vite template image. Not referenced. | Delete. |
| RH11 | `src/assets/images/certifications/*` (15) | Exact copies of `public/images/certifications/*`. Only emitted because of the broad glob (L8). | Delete. |
| RH12 | `src/assets/images/projects/ai-agent.jpg`, `azure-dashboard.jpg` | Not referenced by `projects.ts`; still shipped (L8). | Delete. |
| RH13 | `screenshots/` (root, 4.5 MB) | Ignored, stale (May), duplicates `docs/screenshots`. | Delete locally. |
| RH14 | `docs/screenshots/` | `.gitignore:93` ignores it, but 3 of its 8 files are tracked (`fullpage`, `hero`, `projects`, all from May and showing the old layout). README doesn't reference them. | Either un-ignore and refresh, or `git rm --cached`. |
| RH15 | `.impeccable/hook.cache.json` | Untracked tool cache. | Add `.impeccable/` to `.gitignore`. |

---

## Build/lint output

Run 2026-12-11 in `D:\Projects\ML\portfolio`, Node v24.15.0, npm 11.12.1.

### `npm run build` → **exit 0**

```
> portfolio@0.0.0 build
> tsc -b && vite build

vite v8.0.14 building client environment for production...
✓ 2192 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                                             4.39 kB │ gzip:  1.50 kB
dist/assets/hero-photo-D4NRrDW_.jpg                       260.35 kB
dist/assets/meta-ar-foundations-BKr7PpvI.png              297.04 kB
dist/assets/ibm-python-ds-Cl_JRwp9.png                    301.34 kB
dist/assets/ibm-tools-ds-LEm7xh0W.png                     301.79 kB
dist/assets/ibm-ds-methodology-BA75cnBi.png               304.32 kB
dist/assets/ibm-what-is-ds-D2Jtn7c5.png                   304.69 kB
dist/assets/ibm-python-project-DWy7QUpe.png               305.30 kB
dist/assets/meta-version-control-CDRTvfLH.png             309.26 kB
dist/assets/meta-react-basics-Qkv_IzNP.png                309.26 kB
dist/assets/google-ux-foundations-DVa0MNQE.png            309.66 kB
dist/assets/google-wireframes-UC5Vta_k.png                309.87 kB
dist/assets/meta-js-caJMugU2.png                          310.22 kB
dist/assets/google-ux-process-IABFB-vV.png                310.57 kB
dist/assets/meta-intro-frontend-BzGE8Fwj.png              310.76 kB
dist/assets/portfolio-ZMPOtrT2.png                        525.55 kB
dist/assets/nexus-CG-_NnNH.png                            543.05 kB
dist/assets/shabdsetu-DaG64iWg.png                        548.82 kB
dist/assets/azure-dashboard-VjpBLbAD.jpg                  563.26 kB
dist/assets/dev-saarathi-Dr1tvp11.png                     564.89 kB
dist/assets/humanify-D7zAMYKT.png                         592.36 kB
dist/assets/prodscrape-ChGsFIgv.png                       605.23 kB
dist/assets/chrono-CJs6iS8u.png                           637.84 kB
dist/assets/contextcraft-DrzRKu1J.png                     656.60 kB
dist/assets/glyph-CZUlQacJ.png                            729.67 kB
dist/assets/sih-hackathon-Df4mu9lv.png                    809.87 kB
dist/assets/ai-agent-BAqxA1yu.jpg                         846.66 kB
dist/assets/fpga-brain-tumor-segmentation-CtlbipB2.png    860.28 kB
dist/assets/olympiad-awards-fAAtgfdp.png                  889.62 kB
dist/assets/bayesianimc-core-CbIwlHN5.png               1,068.40 kB
dist/assets/index-Bxo_DEIj.css                             39.64 kB │ gzip:  7.58 kB
dist/assets/rolldown-runtime-Cyuzqnbw.js                    0.82 kB │ gzip:  0.47 kB
dist/assets/index-DxSW_e0U.js                              63.63 kB │ gzip: 19.40 kB
dist/assets/vendor-motion-C2x-glp9.js                     141.98 kB │ gzip: 46.73 kB
dist/assets/vendor-react-B0qpcKde.js                      186.51 kB │ gzip: 59.20 kB

✓ built in 1.18s
```

How to read it:
- **JS total is about 126 KB gzip; CSS is 7.6 KB gzip.**
- The `dist/assets` cert PNGs are the duplicate copies from `src/assets` (L8). The live page loads the `public/images/certifications/*` copies instead.
- There's no `vendor-icons` chunk, which confirms L7.
- `dist/` is 21 MB.
- Note: this run overwrote the local, gitignored `dist/`.

### `npm run lint` → **exit 0, no output**

```
> portfolio@0.0.0 lint
> eslint .
```

### Browser check of `vite preview` (production build)

| Check | Result |
|---|---|
| Console | 1 entry: `[warn] Ignoring Event: localhost` (Plausible skipping localhost, expected). No errors. |
| Broken images, images without alt | 0 and 0 |
| Horizontal overflow at 375 / 768 / 1440 | none (`scrollWidth == innerWidth`) |
| Touch targets under 24 px at 375 | none |
| Mobile hero photo | 338 px wide in a 375 px hero → seam (M2) |
| Curtain | gone after about 1.5 s + 0.8 s exit; `loadEventEnd` about 4.2 s (M1) |
| `<h1>` 3 s after load | `"Hi, \|"` (M3) |
| Heading outline | h1 → h2 per section → h3 is fine, apart from the 45 tripled cert `<h3>`s (H9) and About's visible headline being an `<h3>` with an `sr-only` `<h2>` |
| Contrast failures | see H8 |

---

## Fix plan

> **For agentic workers:** REQUIRED SUB-SKILL when this is approved: superpowers:subagent-driven-development or superpowers:executing-plans. Steps use checkbox syntax. **Not started — waiting for approval.**

**Goal:** fix every Critical and High item and the cheap Medium items, without changing the visual theme.

**Approach:** small, independent commits, highest user impact first. There's no unit test framework in the repo, and adding one is out of scope (YAGNI). Each task's check is `npm run build && npm run lint` plus a specific browser or `grep` check named in the task. That check must fail before the change and pass after.

**Stack:** Vite 8, React 19, TypeScript 6, Framer Motion 12, plain CSS tokens, GitHub Actions → Pages.

### Global constraints
- The visual theme stays (palette, typography, layout, section order). Tokens may gain entries; none get restyled.
- All new copy goes in `src/data/*.ts`. No raw hex in components; add tokens to `tokens.css`.
- No new runtime dependencies.
- Content items (CA1–CA13) need your wording. Task 2 lists them, but its values come from you, not the plan.

### Review focus (what a person would hit that no task tests directly)
1. A message sent from the live site actually arrives in your inbox. Check it **after deploy**, not just locally (Task 1).
2. Keyboard only: Tab to a project card's GitHub link, press Enter, and the repo opens in a new tab (Task 4).
3. Screen reader on the certifications section announces 15 cards, not 45 (Task 6).
4. OS set to "reduce motion": no curtain slide, no typewriter, no parallax (Task 5).
5. Link preview on LinkedIn or X shows the full 1200×630 card (Task 8).

---

### Task 1 (P0): The contact form actually sends (C1)
**Files:** `.github/workflows/deploy.yml`, `src/components/ContactFooter.tsx:33-45`, `README.md`

- [ ] Confirm the three `VITE_EMAILJS_*` repo secrets exist (Settings → Secrets → Actions); create them if not. **You need to do this yourself.**
- [ ] Add `env:` to the Build step, mapping each secret to the same-named variable.
- [ ] In `ContactFooter.tsx`: remove the `||` fallbacks. Replace the simulate branch with: in `import.meta.env.DEV` keep the simulation; in production a missing key shows a `mailto:` fallback message, not a fake success.
- [ ] Check: `npm run build` with the three vars set in the shell, then `grep -c api.emailjs.com dist/assets/index-*.js` → `1` (it's currently `0`).
- [ ] Check after deploy: submit the live form and the email arrives.
- [ ] Commit: `fix(contact): pass EmailJS env to CI build and stop faking success`

### Task 2 (P0): Content corrections (CA1–CA13, H2, H5)
**Files:** `src/data/experience.ts`, `src/data/about.ts`, `src/data/projects.ts`, `src/data/certifications.ts`, `src/components/Hero.tsx:133` (move the bio into a new `src/data/hero.ts`), `src/components/About.tsx:158,238`, `public/resume.pdf`

- [ ] Year: "3rd Year" / "Third-year" in `experience.ts:20` and the hero bio.
- [ ] Counts: repos (your number) at `about.ts:28` and `experience.ts:24`, `:41`; certifications "13" at `about.ts:29` and `experience.ts:24`.
- [ ] Open source line `experience.ts:40`: keep ImageLab (link the merged PR #256). Remove Kubeflow unless a PR exists. Mixxx goes in only as a project unless a PR exists.
- [ ] Fix repo URLs: `projects.ts:74` → `https://github.com/AneeshVRao/Nexus`; `:125` → confirm the correct repo; ShabdSetu: make the repo public **or** remove `repoUrl` and set `status: 'shipped'`.
- [ ] Project years per the resume (CA10); SIH wording per the resume (CA11); ShabdSetu tags (CA12).
- [ ] Add Uktam.ai as an `experience.ts` entry (type `'work'`, Aug 2026 – Present) and RiskMesh / Stratos / Mixxx project entries with your text. Images are optional (`image?` already exists).
- [ ] Replace `public/resume.pdf` with the current resume.
- [ ] Contributions error state: show "—", not `500+`.
- [ ] Check: `grep -rn "Sophomore\|2nd Year\|30+\|10+\|Kubeflow\|nexus-lb" src` → no matches. Re-run the curl link check → every repo URL returns 200.
- [ ] Commit: `content: update year, counts, OSS claims, project dates and links`

### Task 3 (P1): Remove the mouse-move work (H1, L3 subset)
**Files:** `src/App.tsx:17-18,44-82`, `src/styles/global.css:1873-1884,1894-1911,2349-2368,2437-2439`

- [ ] Delete both `useEffect` mouse listeners, the `cursor`/`isOnDark` state and the `.cursor-glow` JSX.
- [ ] Delete the second `.hero::after` (the spotlight), `section#contact::after` and the `.cursor-glow` rules. The first `.hero::after` (grain) then works again.
- [ ] Check: `grep -n "mousemove" src -r` → no matches. In DevTools Performance, moving the mouse over the hero produces no React commits.
- [ ] Commit: `perf: drop per-mousemove re-render and invisible spotlight effects`

### Task 4 (P1): Project card keyboard and semantics (H3)
**Files:** `src/components/ui/ProjectCard.tsx:24-37`, `src/styles/global.css` (`.project-card` block)

- [ ] Remove `role`, `aria-label`, `tabIndex` and `onKeyDown` from `<motion.article>`. Wrap the title in `<button className="project-card__open">` that calls `onClick`, and stretch it with `::after { position:absolute; inset:0 }`. Inner links get `position:relative; z-index:1`.
- [ ] Check: keyboard only. Tab reaches "Open ContextCraft", then "Live", then "GitHub". Enter on GitHub opens the repo; Enter on the title opens the modal.
- [ ] Commit: `a11y(projects): real button for card, inner links keyboard-reachable`

### Task 5 (P1): Reduced motion everywhere (H7, M1)
**Files:** `src/App.tsx`, `src/components/Hero.tsx:49-69`, `src/components/About.tsx:14-40`

- [ ] Wrap the App return in `<MotionConfig reducedMotion="user">`.
- [ ] In Hero: when `useReducedMotion()` is true, set `typedText` to the full phrase immediately. Same for `StatCounter`: start at `target`.
- [ ] Curtain: don't render it when motion is reduced. Show it at most once per session (`sessionStorage`).
- [ ] Check: with DevTools Rendering → `prefers-reduced-motion: reduce`, reload → no curtain, the full `<h1>` is shown, stats show final values.
- [ ] Commit: `a11y(motion): respect prefers-reduced-motion in Framer and JS animations`

### Task 6 (P1): Marquee duplicates hidden from assistive tech (H9)
**Files:** `src/components/Certifications.tsx:75-143`

- [ ] Render the first copy normally and copies 2 and 3 inside a wrapper with `aria-hidden="true"` and `inert`. Pass a `copy` index to `getIssuerIcon` so the IBM pattern id is unique (or move the IBM mark to `icons.tsx` with a `useId()` id).
- [ ] Check: `document.querySelectorAll('#certifications h3:not([aria-hidden] h3)')` → 15. Tabbing through the section hits 13 "Verify" links.
- [ ] Commit: `a11y(certs): hide marquee clones from AT and tab order`

### Task 7 (P1): Contrast (H8)
**Files:** `src/styles/tokens.css`, `src/styles/global.css` (the 13 `#ffffff`-on-accent rules, `.skill-pill--featured`, `.footer-bottom:955`, `.footer-col__title:866`)

- [ ] Add `--accent-strong` (light ≈ `#a3440a`, dark keeps `#e06820`, already 4.5+ on its background) and `--on-accent: #fff`. Use them for filled buttons and pills.
- [ ] Footer: add `--text-on-dark-muted: rgba(245,240,235,.7)` and use it for `.footer-bottom` and `.footer-col__title`.
- [ ] Check: re-run the contrast scan snippet from this audit → no entries under 4.5 for text under 18.66 px bold.
- [ ] Commit: `a11y(color): AA contrast for accent buttons, featured pills, footer`

### Task 8 (P1): Images and OG (H4, H6, L8, RH10-12)
**Files:** `src/assets/images/**`, `public/images/certifications/**`, `public/og-image.jpg`, `src/utils/images.ts:2`, `src/data/projects.ts` (extensions), `src/data/certifications.ts` (extensions), `index.html:43-55`

- [ ] Convert project images to 16:9 WebP at 1200×675 (`cwebp -q 78 -resize 1200 675`), certs to 440×220 WebP, and the hero to a real JPEG/WebP at about 900×1200 from the original photo. **You need to supply a higher-resolution hero source.**
- [ ] Delete `src/assets/images/certifications/`, `ai-agent.jpg`, `azure-dashboard.jpg` and `src/assets/hero.png`. Narrow the glob to `'../assets/images/projects/*.{png,jpg,webp}'`.
- [ ] Make a new `og-image.jpg` at 1200×630 under 300 KB, and add `og:image:width`, `og:image:height` and `og:image:alt`.
- [ ] Check: `du -sh dist` goes from 21 MB to under 3 MB. No image in `dist/assets` is over 150 KB. `python -c "from PIL import Image;print(Image.open('public/og-image.jpg').size)"` → `(1200, 630)`. No broken images at 375 or 1440.
- [ ] Commit: `perf(images): WebP at display size, drop duplicates, 1200x630 OG`

### Task 9 (P2): Hero fixes (M2, M3)
**Files:** `src/styles/global.css:1426-1438`, `src/components/Hero.tsx:127-131`, `src/App.tsx:75`, `:87`

- [ ] Add `max-width: none` to the mobile `.hero-photo`.
- [ ] `<h1>`: a permanent `sr-only` full phrase, with the typed span and cursor `aria-hidden`. Move the inline h1 styles to a `.hero-greeting__title` class.
- [ ] `<main id="main" tabIndex={-1}>`; skip link `href="#main"`.
- [ ] Check: at 375 px, `.hero-photo` rect is `0..375`. The accessibility tree's h1 is "Hi, I'm Aneesh" at t = 0.
- [ ] Commit: `fix(hero): full-bleed mobile photo, stable h1, skip link target`

### Task 10 (P2): Navbar and modal a11y and performance (M4, M5, M6, M7)
**Files:** `src/components/Navbar.tsx`, `src/components/Projects.tsx:52-109`, `:238-323`, `src/styles/tokens.css`

- [ ] Navbar: IntersectionObserver for the active section; progress bar via `scaleX`; burger `aria-expanded`/`aria-controls`; close on Escape and on resize above 768; storage written only in the toggle handler; `matchMedia` change listener; `aria-pressed`.
- [ ] Modal: switch to a native `<dialog>` + `showModal()` and delete the manual focus-trap, Escape and scroll-lock effects (about −50 lines).
- [ ] `color-scheme` per `[data-theme]` in tokens.css.
- [ ] Check: scrolling shows 0 forced-layout warnings in the Performance panel. With the menu open, Escape closes it. In the modal, Tab cycles inside even after clicking its text.
- [ ] Commit: `a11y(nav,modal): aria-expanded, Escape, native dialog, cheaper scroll`

### Task 11 (P2): CI, 404, gitignore, fonts (M8, M9, M11, M12, L14, L16)
**Files:** `.github/workflows/deploy.yml`, `public/404.html`, `.gitignore`, `index.html`, `public/fonts/*` (new), `src/styles/tokens.css`

- [ ] Workflow: Node 22, `workflow_dispatch`, plus a `pull_request` job that runs lint and build only.
- [ ] 404.html: a static page with a "Page not found" message and a link to `/`.
- [ ] `.gitignore`: add `!public/**/*.{png,jpg,webp}` exemptions and `.impeccable/`.
- [ ] Fonts: self-host WOFF2 (Playfair 700/900, DM Sans in the used weights, Dancing Script 700 subset); remove the Google links and the `onload` handler; tighten the CSP (drop the Google origins; add `object-src 'none'; base-uri 'self'; form-action 'self'`); add a canonical link.
- [ ] Sitemap `lastmod` → the deploy date.
- [ ] Check: the network panel shows 0 requests to `fonts.g*`. `curl -I https://aneesh.codes/nope` → `404` with the new page. `git check-ignore public/images/x.png` → not ignored.
- [ ] Commit: `chore: node 22 + PR CI, real 404, self-hosted fonts, stricter CSP`

### Task 12 (P3): Cleanup (L3–L7, L9–L12, RH1–RH9, RH13–RH15)
**Files:** `src/styles/global.css`, `src/styles/tokens.css:62-94`, `src/main.tsx:3`, `vite.config.ts:9-27`, `src/components/{Projects,ui/ProjectCard,ui/SectionEyebrow,Certifications}.tsx`, the root docs, `.agents/`, `skills-lock.json`, `public/icons.svg`, `scripts/`, `test-portfolio.cjs`

- [ ] Delete the dead CSS listed in L3 (keep `.pain__checklist-btn`, renamed `.btn-primary`), the duplicate dark block, the duplicate tokens import and `manualChunks`.
- [ ] Move `STATUS_LABELS` to `projects.ts`; move the SectionEyebrow styles to a class; move the issuer icons into `icons.tsx` with tokens.
- [ ] Delete `BRAINSTORM.md` and `public/icons.svg`. Rewrite `CLAUDE.md` and README; fold `AGENTS.md` into a pointer; delete or fix `portfolio-conventions.md`; untrack `.agents/` and `skills-lock.json`.
- [ ] Decide on e2e: delete `test-portfolio.cjs`, `take_screenshots.cjs`, the pre-push hook and `playwright`, **or** move them to `npm run test:e2e` with `--strictPort` and fix the dark screenshot.
- [ ] Hardcoded copy → `src/data/*` (the list under Low), starting with Hero, Contact and Navbar.
- [ ] Check: build and lint exit 0. Visual comparison at 375 and 1440, light and dark, against before-screenshots: no visible change.
- [ ] Commit (split as you like): `chore: remove dead css/files, sync docs, move copy to data`

### Order and dependencies
- Tasks 1, 2, 3, 4, 6 and 7 are independent.
- Task 9 should follow Task 5 (both touch Hero).
- Task 8 touches the same data files as Task 2; do Task 2 first.
- Task 12 goes last because it touches the most files.
