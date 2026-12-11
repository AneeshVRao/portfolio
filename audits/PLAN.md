# Portfolio Polish (`polish/unslop`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (chosen by the owner). Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** fix every item in COMBINED.md §1–7, plus the approved owner calls, without changing the theme.

**Architecture:**
- Copy and facts live in `src/data/*.ts`. Components render them; tokens live in `src/styles/tokens.css`.
- Two Node test files use the built-in test runner (Node 24 strips TypeScript types natively, so no new dependencies):
  - an offline data-integrity suite (TDD for every data and copy rule);
  - a network link checker.
- UI behaviour is checked in the built-in browser with the scripted assertions given per task. Each must fail before the change and pass after.

**Tech Stack:** Vite 8, React 19, TypeScript ~6.0, Framer Motion 12, lucide-react, plain CSS tokens, `node --test`, Pillow (image conversion, run from the scratchpad), and `puppeteer-core` (global) plus Chrome for screenshots.

**Spec:**
- `DECISIONS.md` wins over everything.
- `audits/COMBINED.md` §1–7. The item IDs (B1, C4, X1…) are used below.
- The owner's Phase 3 approval message (owner calls O4, O5, O6, O7, O9, O10, C11, R10, X1/X12, and the P6/P7 rule).

## Global Constraints

- **No theme change:** palette, fonts, layout, section order, hero blend, and the curtain (except that reduced motion may make it instant).
- **All copy goes in `src/data/*.ts`.** Don't invent stats, roles or achievements. A fact that isn't settled gets a `// TODO(Aneesh): …` comment and goes on the owner list at the end, not into the copy.
- **Numbers:** 3rd year, **20+** repos, **13** certifications, contributions fallback **"—"**.
- **No new runtime dependencies.** No new devDependencies (tests use `node:test`).
- **Images:** no image generation. Re-encode or crop existing files only.
- **Commits:** small, one per task (or per sub-item where noted), staged with explicit paths. **Never stage** `.claude/skills/**`, `.claude/agents/**`, `skills-lock.json`, `.hallmark/`, `AGENTS.md` (until R5 rewrites it), `AUDIT.md`, `DECISIONS.md`.
- **Don't push or merge.**
- **Every task:** `npm run build` and `npm run lint` exit 0, and `npm test` passes, before its commit.
- **DO_NOT_TRACK=1** in every shell.

## Correction carried in from the audits (affects X1)

- **What was wrong:** AUDIT/COMBINED reported white on `#c0520a` as 3.40:1. Recomputed, it's **4.71:1, which passes AA.**
- **Where 3.40:1 really is:** white on the **dark-mode** accent `#e06820` (3.40:1). That covers the navbar CTA everywhere (the navbar flips to dark tokens over the hero and footer) and every filled button in dark mode.
- **Approved fix, as applied:**
  - `--accent-strong: #a3440a` in **light** mode, as approved (6.2:1).
  - Dark mode gets its own AA shade, **`#c0520a`** (4.71:1 with white; it's the light theme's own accent, so nothing new enters the palette).
  - **Flag:** the light-mode change to `#a3440a` isn't required for AA, since `#c0520a` already passes. It's approved, so the plan applies it, but if you'd rather keep light buttons at `#c0520a` (no visible change), say so before Task 9.

## Review Focus

1. **Contributions API down or blocked:** the stat card shows "—" and the panel says it couldn't load. No invented number. Test: `formatContributions(null)` in Task 1, plus a browser check with the request blocked in Task 6.
2. **Keyboard on a project card:** Tab to "GitHub" and press Enter; the repo opens and the modal does not. Browser check in Task 7.
3. **Reduced motion on:** the curtain exits instantly, the h1 shows "Hi, I'm Aneesh" at once, counters show final values, the location pulse is still, and the marquees don't run. Browser check in Task 5.
4. **390 px phone:** the hero card holds the bio, availability line and both pills without overlapping the role lines, the watermark or the nav. "Download résumé" fits the navbar at 820 and 1024 without pushing the theme toggle out. Screenshot checks in Tasks 4 and 8.
5. **Dark mode:** filled buttons, status pills, featured skill pills and footer text all reach ≥4.5:1 (or 3:1 for large text). Contrast script in Task 9, run in both themes.

---

### Task 0: Baseline: commit the audit docs and capture "before" screenshots

**Files:**
- Commit: `audits/**`, `PRODUCT.md`, `DESIGN.md`
- Modify: `.gitignore` (add `.hallmark/`, `.impeccable/`)
- Create (scratch only, not committed): `<scratch>/shots.mjs`

- [ ] **Step 1:** In `.gitignore`, add `.hallmark/` and `.impeccable/`.
- [ ] **Step 2:** Write `<scratch>/shots.mjs` (puppeteer-core plus the system Chrome).
  - **Arguments:** `<url> <outDir> <label>`.
  - For each width in `[390, 768, 1440]` × theme in `['light','dark']`: set `localStorage.theme` before load; emulate `prefers-reduced-motion: reduce` (this freezes the marquees and typewriter so diffs are stable); wait for `.page-curtain` to detach; save a full-page PNG to `<outDir>/<label>-<w>-<theme>.png`.
- [ ] **Step 3:** Run it against `http://localhost:5173` with label `before`. Expect 6 PNGs.
- [ ] **Step 4:** Commit:
  ```bash
  git add .gitignore audits PRODUCT.md DESIGN.md
  git commit -m "docs: add audit reports, PRODUCT.md and DESIGN.md"
  ```

### Task 1: Test harness and data-integrity suite (TDD backbone)

**Files:**
- Modify: `package.json` (scripts)
- Create: `tests/data.test.ts`, `tests/links.test.ts`
- Create: `src/utils/format.ts`, `src/utils/links.ts`

**Interfaces (produced):**
- `formatContributions(total: number | null | undefined): string`. Returns `'—'` for null/undefined, otherwise `total.toLocaleString('en-US')`. No "+".
- `liveLinkLabel(url: string): string`. Returns `'PyPI ↗'` when the host is `pypi.org`, `'Play Store ↗'` for `play.google.com`, otherwise `'Live ↗'`.
- `collectUrls(): { where: string; url: string }[]` in `tests/links.test.ts`. Walks the `projects`, `experienceData` (including `links`), `certifications`, `awards` and `hero` exports.

- [ ] **Step 1:** Add the npm scripts:
  ```json
  "test": "node --test tests/data.test.ts",
  "test:links": "node --test tests/links.test.ts"
  ```
- [ ] **Step 2:** Write `tests/data.test.ts`. Each `test()` below is named exactly as shown; later tasks turn them green. It imports with `.ts` extensions from `../src/data/*.ts` and `../src/utils/*.ts`, and reads files with `node:fs`.
  - `every project image exists`: for each project with an `image`, `src/assets/images/${image}` exists.
  - `every certification and award image exists`: `public/images/certifications/${image}` exists for each.
  - `ids are unique`: across projects, experience, certifications and awards.
  - `counts`: `certifications.length === 13`; `awards.length === 2`; `aboutData.stats` contains the values `'20+'` and `'13'`.
  - `featured projects`: the ids where `featured` is true are exactly `['uktam', 'contextcraft', 'riskmesh', 'shabdsetu']`, in that order.
  - `featured skills`: at most 6 skills have `featured: true`.
  - `resume facts`: years are contextcraft 2026, shabdsetu 2025, dev-saarathi 2026; shabdsetu has no `repoUrl`, has status `'shipped'`, and its tags include `'Firebase'` and not `'Clerk'`; nexus repoUrl is `https://github.com/AneeshVRao/Nexus`; prodscrape repoUrl is `https://github.com/AVR-codes/ProdScrape`.
  - `banned copy`: the concatenated text of every `src/data/*.ts` file and every `src/components/**/*.tsx` file contains none of: `Sophomore`, `2nd Year`, `30+`, `10+`, `Kubeflow`, `coordinator`, `500+`, `state-of-the-art`, `Yes!`, `For further more`, `Click Here`, `Click here`, `75K+`, `EmailJS`, `emailjs`, `alert(`.
  - `no emoji in data`: no `/\p{Extended_Pictographic}/u` match in `src/data/*.ts`.
  - `imagelab PR linked`: some experience `links[].href === 'https://github.com/c2siorg/imagelab/pull/256'`.
  - `mixxx wording`: the mixxx project's text contains `proposed on the Mixxx issue tracker` and not `contribut`.
  - `availability`: `hero.availability === 'Open to AI / backend internships in 2027'`, and some FAQ answer contains that same string.
  - `index.html meta`: `index.html` doesn't contain `api.emailjs.com`; contains `object-src 'none'`, `base-uri 'self'`, `rel="canonical" href="https://aneesh.codes/"`, `name="theme-color"`, `og:image:width" content="1200"`, `og:image:height" content="630"`; and doesn't contain `name="title"`.
  - `resume pdf`: the sha256 of `public/resume.pdf` equals the sha256 of `D:/Portfolio/Resume/Aneesh_Rao_NITW_ECE.pdf` (skip with `t.skip` if the source file is absent).
  - `formatContributions`: `null` → `'—'`, `undefined` → `'—'`, `2909` → `'2,909'`.
  - `liveLinkLabel`: `https://pypi.org/project/contextcraft-py/` → `'PyPI ↗'`; a `play.google.com` URL → `'Play Store ↗'`; `https://x.vercel.app` → `'Live ↗'`.
- [ ] **Step 3:** Write `tests/links.test.ts`. A single test, `every data URL returns 200`, which:
  - for every `collectUrls()` entry, `fetch(url, { method: 'GET', redirect: 'follow' })` with a 15 s `AbortSignal.timeout`;
  - accepts `status === 200`, and `999` only for `linkedin.com`;
  - collects the failures and asserts that the list is empty, printing `where url status`.
- [ ] **Step 4:** Run `npm test`. **Expected: FAIL**, many cases (the utils don't exist yet; copy and counts are still old).
- [ ] **Step 5:** Implement `src/utils/format.ts` and `src/utils/links.ts` per the Interfaces above. Run `npm test` again: the two util tests pass and the rest still fail.
- [ ] **Step 6:** Run `npm run test:links`. **Expected: FAIL** on the ShabdSetu, nexus-lb and product-supplier-scraper URLs.
- [ ] **Step 7:** Run lint and build. Make sure eslint accepts `tests/*.ts`: if the config errors on them, add `tests` to its `files` glob rather than ignoring them.
- [ ] **Step 8:** Commit: `test: add data-integrity and link-check suites`.

### Task 2: Content corrections and links (C1–C5, C7, C11, C13, B2, O6 FAQ, O10 data)

**Files:**
- Modify: `src/data/about.ts`, `src/data/experience.ts`, `src/data/projects.ts`, `src/data/certifications.ts`, `src/data/faqs.ts`, `public/resume.pdf`

The exact values come from the resume (`D:\Portfolio\Resume\Aneesh_Rao_NITW_ECE.pdf`) and DECISIONS.md:

- [ ] **Step 1:** `about.ts`: the stats become `'20+'` Repositories and `'13'` Certifications; `'4+'` Years is unchanged.
- [ ] **Step 2:** `experience.ts`:
  - **nitw:** subtitle `(3rd Year)`.
  - **SIH highlight:** `Smart India Hackathon 2025 National Finalist: selected among 1,360 Grand Finale teams from 1.4 lakh+ nationwide (2,587 institutions); ranked Top 5 within our problem statement. Built ShabdSetu.`
  - **Repos/certs highlight:** `20+ GitHub repositories and 13 professional certifications.`
  - **Coordinator line:** delete it.
  - **freelance:** the open-source highlight becomes `Open source: merged a Laplacian edge-detection operator with unit tests into ImageLab (c2siorg/imagelab#256)`; `30+` → `20+`.
  - **`TimelineItem`:** add `links?: { label: string; href: string }[]`. Freelance gets `[{ label: 'ImageLab PR #256', href: 'https://github.com/c2siorg/imagelab/pull/256' }]`. Task 3 renders it.
- [ ] **Step 3:** `projects.ts`:
  - **Years:** contextcraft 2026, shabdsetu 2025, dev-saarathi 2026.
  - **shabdsetu:**
    - Drop `repoUrl`; `status: 'shipped'`.
    - Tags: `['Next.js', 'FastAPI', 'IndicTrans2', 'Whisper', 'Firebase']`.
    - Description rewritten from the resume facts only: 10 Indian languages; 3-tier translation fallback (local IndicTrans2 → Hugging Face API → Google Translate); 95%+ accuracy across 800+ curated phrases; auto-romanization and pronunciation scoring. No "state-of-the-art".
  - **nexus:** `repoUrl: 'https://github.com/AneeshVRao/Nexus'`.
  - **prodscrape:** `repoUrl: 'https://github.com/AVR-codes/ProdScrape'`. Tagline and description from that repo's README (read it with `gh api repos/AVR-codes/ProdScrape/readme --jq .content | base64 -d`). Make `experience.ts`'s ProdScrape line agree with it.
  - Delete the stale header comment line "Portfolio is placed as the 10th project".
- [ ] **Step 4:** `certifications.ts`: the SIH award's skills become `['National Finalist', '1,360 finalists of 1.4 lakh+ teams', 'Top 5 in problem statement']`. Keep `'Team Lead'` only if the resume or the owner backs it. **The resume doesn't mention it:** remove it and flag it with a TODO.
- [ ] **Step 5:** `faqs.ts`:
  - **faq-2:** `Open to AI / backend internships in 2027. I'm also interested in research on hardware/AI systems; email is the fastest way to reach me.`
  - **faq-3:** a plain answer with no claims beyond the existing ones: `Fixed coding blocks after classes and on weekends, and CI (lint, type checks, tests) so mistakes surface before I do.`
  - **faq-1, faq-4:** remove the em dashes; keep the facts.
- [ ] **Step 6:** `copy public/resume.pdf` from `D:\Portfolio\Resume\Aneesh_Rao_NITW_ECE.pdf`.
- [ ] **Step 7:** Run `npm test`. Expect the `counts` (stats), `resume facts`, `imagelab PR linked` and `resume pdf` cases to pass. Run `npm run test:links`: expect the 3 former 404s to pass now (the ShabdSetu repo is no longer listed).
- [ ] **Step 8:** Commit: `content: 3rd year, 20+/13, resume facts, link fixes, plain FAQ`.

### Task 3: New entries, featured four, DPS and the awards split (C6, O1-alt, O4)

**Files:**
- Modify: `src/data/projects.ts`, `src/data/experience.ts`, `src/data/certifications.ts`, `src/components/Experience.tsx`, `src/components/Certifications.tsx`, `src/styles/global.css`

**Interfaces:**
- `certifications.ts` exports `awards: Certification[]` (sih-2025, olympiad) and `certifications: Certification[]` (the 13 courses).
- `TimelineItem.links` comes from Task 2.

- [ ] **Step 1:** Read the READMEs first:
  ```bash
  gh api repos/<r>/readme --jq .content | base64 -d
  ```
  for `Uktam-ai/uktam-web`, `AneeshVRao/RiskMesh`, `ashb155/fifa-ibm` and `AneeshVRao/mixxx-tap-tempo-sim`. Also check the Play Store URL returns 200.
- [ ] **Step 2:** In `projects.ts`, add four projects. Each has 1–2 plain sentences and real numbers only, with `// TODO(Aneesh): …` on any unsettled fact (team vs solo, dates):
  - **`uktam`:** title `Uktam.ai`; `featured: true`; `year: 2026`; `status: 'shipped'`; `liveUrl` is the Play Store URL; `repoUrl: 'https://github.com/Uktam-ai/uktam-web'`. Facts: offline on-device speech-to-speech translation for 8 Indian languages; Sherpa-ONNX, llama.cpp / Sarvam Translate; Android live, iOS port in progress.
  - **`riskmesh`:** `featured: true`. Built for the Razorpay AI Buildathon (Track 02, AI Risk Manager). Detects coordinated payment-abuse rings from graph signals; a rule-based baseline was tested before ML.
  - **`stratos`:** `featured: false`; `repoUrl: 'https://github.com/ashb155/fifa-ibm'`. For the IBM AI Builders Challenge: a football tactics explainer (D3 timeline) plus chat in 6 languages; IBM Granite on watsonx.ai, Docling, ChromaDB, Langflow. Described as a team project.
  - **`mixxx-tap-tempo`:** `featured: false`. A simulation and real tapping data for Mixxx issue #10010 (BPM tap accuracy), "proposed on the Mixxx issue tracker".
- [ ] **Step 3:** Set the featured flags. The order is `uktam, contextcraft, riskmesh, shabdsetu` first, then the standard cards with `dev-saarathi` and `nexus` leading them.
  - The new projects have no images: leave `image` unset. `ProjectCard` already skips the image well when `image` is missing.
  - **Check:** a featured card without an image must not leave an empty frame. Verify at 1440 and 390 in Step 9.
  - **Owner question:** may I use screenshots from your own repos or the Play Store listing instead? That's a download, so I'll only do it with your yes.
- [ ] **Step 4:** In `experience.ts`, add a `uktam` entry first:
  - type `'work'`; period `Aug 2026 — Present`; title `Uktam.ai`; subtitle `Co-founder · Bengaluru (remote)`.
  - **Highlights**, from the resume and DECISIONS:
    - `Co-founded an Indic AI startup shipping offline, on-device speech translation built on Sarvam and AI4Bharat models.`
    - `Lead QA for the Android app: pre-merge code review and 20+ filed issues (bugs, performance, accessibility, security).`
    - `Built the company website; scoped the iOS port.`
  - `links: [{ label: 'Play Store', href: <url> }, { label: 'Website repo', href: 'https://github.com/Uktam-ai/uktam-web' }]`.
- [ ] **Step 5:** In `experience.ts`, the `dps` entry becomes:
  - title `Delhi Public School, Modern Indian School (DPS-MIS), Doha`; subtitle `CBSE, PCM with Computer Science`; period `Apr 2024`.
  - One highlight: `Special Scholar Award (6 consecutive years); subject topper in Computer Science and English.`
  - No description list beyond that, no tags, no emoji.
- [ ] **Step 6:** In `Experience.tsx`:
  - Delete the `'dps'` special case and the scholar-ladder block (lines ~10-13, 69-82) along with its CSS (`.scholar-ladder*`).
  - Render `item.links` as small text links after the highlights, `target="_blank" rel="noopener noreferrer"`, styled with the existing `.project-btn--ghost` class at its current size.
- [ ] **Step 7:** In `certifications.ts`, split out the `awards` export.
- [ ] **Step 8:** In `Certifications.tsx`, render `awards` as a static row of the existing `.certifications-card` (two cards, not in the marquee) above the marquee, inside the section's container. The marquee maps `certifications` only.
- [ ] **Step 9:** Run `npm test`: `counts`, `featured projects`, `mixxx wording` and `no emoji in data` pass. Run `npm run test:links`: all pass.
  - Browser: Projects at 1440/390 show 4 featured cards in this order, with no empty image frame.
  - Experience shows the Uktam card and the short DPS card, with no ladder.
  - Certifications shows 2 static award cards above a marquee of 13.
- [ ] **Step 10:** Commit (2 commits):
  - `content: add Uktam.ai, RiskMesh, Stratos, Mixxx; new featured four`
  - `content: short DPS entry; split awards from course certificates`

### Task 4: Hero (O6, O7, X12, B5, B7, V4, C12-hero)

**Files:**
- Create: `src/data/hero.ts`
- Modify: `src/components/Hero.tsx`, `src/App.tsx` (skip link and `main`), `src/styles/global.css`

**Interfaces (produced):** `hero: { greeting: string; bio: string; availability: string; roles: string[]; location: string; watermark: [string, string]; ctas: { resume: { label: string; href: 'resume.pdf' }; email: { label: string; href: string } } }`

- [ ] **Step 1:** Create `src/data/hero.ts`:
  - `greeting: "Hi, I'm Aneesh"`.
  - `bio: 'Third-year ECE student at NIT Warangal. Developing full-stack web applications and AI-driven tools, while bridging software systems with hardware design in Verilog.'`
  - `availability: 'Open to AI / backend internships in 2027'`.
  - `roles`: the existing three.
  - `location: 'Warangal, India'`. Drops the repeated "(NIT Warangal)" from C33; "Location:" becomes the visually-hidden label.
  - `watermark: ['ANEESH', 'VENKATESHA RAO']`.
  - `ctas.resume.label: 'Résumé'`; `ctas.email: { label: 'Email me', href: 'mailto:aneeshvrao2017@gmail.com' }`.
- [ ] **Step 2:** Browser check (should fail before the change):
  - In the a11y tree, the h1 name at t=0 is "Hi, I'm Aneesh".
  - `.hero-photo` `getBoundingClientRect().right === innerWidth` at 390.
  - The hero contains `a[href$="resume.pdf"]` and `a[href^="mailto:"]`.
  - The active `.role-line` text color is `rgb(255, 255, 255)`.
- [ ] **Step 3:** In `Hero.tsx`, render from `hero`:
  - Move the inline h1 and `p` styles to `.hero-greeting__title` and `.hero-greeting__bio`. The values stay the same except the bio text, which goes from 13 px to 14 px (X9).
  - The h1 holds a permanent `<span className="sr-only">{hero.greeting}</span>`, plus an `aria-hidden` typed span and cursor.
  - Below the bio: an availability `<p className="hero-greeting__availability">` and a `.hero-greeting__actions` row with:
    - `<a className="project-btn project-btn--primary" href={BASE_URL + 'resume.pdf'} target="_blank" rel="noopener noreferrer">Résumé</a>`
    - `<a className="project-btn project-btn--ghost">Email me</a>`
    - If the ghost pill's text or border fails 4.5:1 / 3:1 on the glass card, add `.hero-greeting .project-btn--ghost { color: var(--text-on-dark); border-color: … }` using existing tokens only.
- [ ] **Step 4:** Active role line (X12): the label text becomes `#fff` (via the token `--text-on-dark` or white), and `.role-num` stays accent at `opacity: 1`.
- [ ] **Step 5:** `global.css`: add `max-width: none` to the mobile `.hero-photo` rule (B5).
- [ ] **Step 6:** `App.tsx`:
  - `<main id="main" tabIndex={-1}>`.
  - The skip link `href="#main"`, with its label moved to `src/data/site.ts` (`site.skipLink`).
- [ ] **Step 7:** Re-run Step 2's checks: they pass. Take screenshots at 390/768/1440 in both themes and compare with the before set:
  - the only differences are the hero card contents, the role-line colour, and the 390 seam closing;
  - the card doesn't overlap the roles, watermark or nav at 390.
- [ ] **Step 8:** `npm test` (the `availability` case passes once Task 2's FAQ is in), lint, build.
- [ ] **Step 9:** Commit: `feat(hero): data-driven card with résumé/email pills, availability, stable h1, mobile seam`.

### Task 5: App motion and performance (X4, P1, B14, V2, P8)

**Files:** `src/App.tsx`, `src/components/About.tsx`, `src/components/Hero.tsx`, `src/styles/global.css`

- [ ] **Step 1:** Browser check (should fail before):
  - With `prefers-reduced-motion: reduce` emulated and a reload, the curtain is gone within 100 ms of `isLoading=false`;
  - the h1 visible text is the full greeting immediately;
  - `.stat-val` shows the final numbers;
  - `getComputedStyle(.location-pulse).animationName === 'none'`.
  - Without reduced motion: moving the mouse 50 times over the hero triggers 0 React commits (React DevTools profiler, or a `console.count` in `App` render temporarily).
- [ ] **Step 2:** Wrap the `App` return in `<MotionConfig reducedMotion="user">`.
- [ ] **Step 3:** Delete both mousemove `useEffect`s, the `cursor`/`isOnDark` state, `.cursor-glow` (JSX and CSS), the second `.hero::after` block, the `section#contact::after` rule, and the related `--mouse-*` rules.
- [ ] **Step 4:** In `Hero.tsx`, when `useReducedMotion()` is true, initialise `typedText` to the full greeting and skip the timer. In `About.tsx` `StatCounter`, render `valueString` in the markup and animate only when motion is allowed. With reduced motion, the final value renders at once (B14).
- [ ] **Step 5:** `global.css`:
  - Add `.location-pulse { animation: none }` inside the existing `prefers-reduced-motion` block.
  - Replace the 5 `transition: all` declarations with their actually-changing properties (read each rule's `:hover` state).
  - Change the navbar progress bar to `transform: scaleX()` with `transform-origin: left` (done with Task 8's scroll rewrite if it's simpler there; note it in that commit).
- [ ] **Step 6:** Re-run Step 1: everything passes. Compare the screenshots with the before set: no visible change.
- [ ] **Step 7:** Commit: `perf/a11y: MotionConfig reduced motion, drop mousemove re-renders, named transitions`.

### Task 6: About and GitHub activity (B3, B10, B15)

**Files:** `src/components/About.tsx`, `src/data/about.ts`

- [ ] **Step 1:** Browser check (should fail before): with `github-contributions-api.jogruber.de` blocked (javascript: override `fetch` to reject for that host before load, or a DevTools request block), the card shows "—" and no "500".
- [ ] **Step 2:** Remove the `500` fallback and the `500+` literal, and use `formatContributions(total)` (Task 1). Labels go to `about.ts`:
  - `githubCard.label: 'GitHub contributions'`
  - `githubCard.panelTitle: 'Contributions'`
  - `githubCard.panelCaption: (n) => \`${n} contributions since first activity\``. A string template with `{n}` keeps the data file free of functions if preferred.
  - The card and the panel describe the same total over the same period (the API's all-time `total`).
- [ ] **Step 3:** Keep the panel mounted with `hidden` when collapsed so `aria-controls` resolves (B15).
- [ ] **Step 4:** Re-run Step 1: passes. `npm test` passes the `banned copy` case for `500+`.
- [ ] **Step 5:** Commit: `fix(about): no invented contributions fallback; consistent activity labels`.

### Task 7: Projects (B4, B9, B11, C8, R4-status, C12-projects)

**Files:** `src/components/Projects.tsx`, `src/components/ui/ProjectCard.tsx`, `src/data/projects.ts`, `src/styles/global.css`

**Interfaces:** `STATUS_LABELS` moves to `src/data/projects.ts` as `export const STATUS_LABELS: Record<ProjectStatus, { label: string; color: string; bg: string }>`, using token `var(...)` strings. The `archived` background is `var(--bg-tag)`.

- [ ] **Step 1:** Browser check (should fail before):
  - Focus a featured card's GitHub link and dispatch Enter: `window.open` or navigation is triggered and no `.project-modal` appears.
  - ContextCraft's live button reads "PyPI ↗".
  - In the modal, click on its paragraph text, then Tab 10 times: `document.activeElement` stays inside the dialog.
- [ ] **Step 2:** `ProjectCard.tsx`:
  - Drop `role`, `aria-label`, `tabIndex` and `onKeyDown` from the article.
  - Render the title as `<button type="button" className="project-card__open">` that calls `onClick`, stretched with `.project-card__open::after { content:''; position:absolute; inset:0 }`.
  - Give the inner links `position: relative; z-index: 1`.
  - Live label: `liveLinkLabel(liveUrl)`.
- [ ] **Step 3:** In `Projects.tsx`, convert the modal to a native `<dialog>` with `showModal()`/`close()`, the `cancel` event and a backdrop click (`e.target === dialog`). Delete the manual focus-trap, Escape and scroll-lock effects; keep focus restore. Keep the existing classes and animations: wrap the motion content inside the dialog, and style `dialog::backdrop` with the current backdrop values.
- [ ] **Step 4:** Copy into `projects.ts` (`projectsSection`):
  - the GitHub card: `title: 'More on GitHub'`, `body: '20+ repositories, including coursework and experiments.'`, `cta: 'Open GitHub ↗'`;
  - the hint: `'Tap or click a card for details'`;
  - the section eyebrow, heading and sub, and the "More Projects" button labels currently in the JSX.
  - Add the filter tags for the new projects to the existing filter list so each new card appears under at least one filter.
- [ ] **Step 5:** Re-run Step 1: passes. `npm test` passes (`liveLinkLabel`, `banned copy` for the click labels).
- [ ] **Step 6:** Commit: `a11y(projects): real card button, keyboard-safe links, native dialog, data labels`.

### Task 8: Navbar (X7, X11, B6, B8, B16, P5, O9, O10)

**Files:** `src/components/Navbar.tsx`, `src/data/site.ts`, `src/styles/global.css`, `src/styles/tokens.css`

- [ ] **Step 1:** Browser check (should fail before):
  - The burger has `aria-expanded="false"`, then `"true"` after a click; Escape closes it.
  - A Contact link `a[href="#contact"]` exists.
  - The CTA text is "Download résumé".
  - At 820 the theme toggle's rect is inside `nav.navbar--scrolled`'s rect.
  - Scrolled to the bottom, `#contact`'s link is `.navbar__link--active`.
  - With localStorage cleared, a reload leaves `localStorage.theme` null.
  - Tab to the logo: its outline contrast is ≥ 3:1.
- [ ] **Step 2:** Move the nav items into `site.ts`: `nav: { id, label }[]` for about, skills (label "Toolkit"), experience, projects, certifications, faq and **contact** (label "Contact"). Also `navCta: 'Download résumé'` and `themeToggle: { toDark: 'Switch to dark theme', toLight: 'Switch to light theme' }`. Render the links from that array.
- [ ] **Step 3:** Burger: `aria-expanded`, `aria-controls="nav-menu"` and `id="nav-menu"`; Escape closes it; a `matchMedia('(min-width: 769px)')` change closes it. Toggles: `aria-pressed={isDark}` and distinct labels.
- [ ] **Step 4:** Theme: write to storage only in the toggle handler. While nothing is stored, follow `matchMedia('(prefers-color-scheme: dark)')` changes. In `tokens.css`, add `color-scheme: light` / `dark` per `[data-theme]`.
- [ ] **Step 5:** Scroll handling: an IntersectionObserver sets the active section and the section theme. At `scrollY + innerHeight >= scrollHeight - 2`, the last section is active (B16). Progress bar via `scaleX` (if not done in Task 5). rAF-throttle whatever scroll reading remains.
- [ ] **Step 6:** At 820 px, fix the toggle overflow: find the cause in DevTools first (the systematic-debugging rule), then apply the smallest CSS fix.
- [ ] **Step 7:** Add a `:focus-visible` outline of 2px `var(--accent)` with a 3px offset on `.navbar__logo`, `.skip-link` and the nav links (X11).
- [ ] **Step 8:** Re-run Step 1: passes. Screenshots at 820/1024/1440: "Download résumé" and "Contact" fit, and nothing else moved.
- [ ] **Step 9:** Commit: `a11y(nav): aria-expanded, Escape, contact link, OS theme follow, cheaper scroll`.

### Task 9: Contrast, sizes and touch targets (X1, X2, X3, X8, X9, X10, X13)

**Files:** `src/styles/tokens.css`, `src/styles/global.css`, `src/components/ContactFooter.tsx` (footer logo `aria-hidden`), `src/components/Experience.tsx` (emoji are gone after Task 3/10)

**Tokens (exact values):**

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--accent-strong` | `#a3440a` | `#c0520a` | **fills only behind white text:** `.navbar__cta`, `.filter-pill--active`, `.project-btn--primary`, `.pain__checklist-btn`, `.skip-link`; hover darkens to `#8a3a09` (light) / `#a3440a` (dark) |
| `--on-accent` | `#ffffff` | `#ffffff` | text on those fills |
| `--accent-text` | `#a3440a` (4.7–5.3:1) | `#e06820` (4.7:1) | `.skill-pill--featured` text on `--accent-light` |
| `--icon-teal-text` | `#136155` (5.9:1) | `#3fb39f` (6.1:1) | teal pill text |
| `--color-oss-text` | `#4f46e5` (5.6:1) | `#a5b4fc` (7.3:1) | OSS pill text |
| `--text-on-dark-muted` | `rgba(245,240,235,0.72)` | same | `.footer-bottom`, `.footer-col__title` |

- [ ] **Step 1:** Write a contrast snippet, `<scratch>/contrast.js`, for `javascript_exec`. For every visible text element, it computes the WCAG ratio of the computed `color` against the first opaque ancestor background, composited for rgba. It lists the elements under 4.5:1 (or 3:1 when ≥ 24px, or ≥ 18.66px bold). Run it at 1440 and 390 in both themes. **Expected: FAIL** entries matching X1–X3 and X8.
- [ ] **Step 2:** Add the tokens and switch the listed selectors to them.
- [ ] **Step 3:** Text floors (X9), sizes only:
  - `.cert-card__skill-tag` 9→11px;
  - `.cert-card__credential-id` 10→11px;
  - `.location-text` 11→12px;
  - `.timeline-card__highlights li` 13→14px.
- [ ] **Step 4:** Touch targets (X10): `min-height: 44px` (with `display: inline-flex; align-items: center`) on `.filter-pill`, `.project-btn`, `.cert-card__link-btn`, mobile `.navbar__link`, and the footer links. **Check the 1440 screenshot:** if the pills visibly grow, use a transparent `::before` hit-area of 44px instead, so the drawn size is unchanged.
- [ ] **Step 5:** Add `aria-hidden="true"` to `.footer-logo` (X13).
- [ ] **Step 6:** Re-run the contrast snippet in both themes at both widths: **0 entries**, except the decorative watermark (`aria-hidden`). Then compare screenshots: the colour shifts appear only on the listed elements.
- [ ] **Step 7:** Commit: `a11y(color): accent-strong fills, AA pills and footer text, text and target floors`.

### Task 10: Experience icons and certifications accessibility (V1, X5, X6, V3, C9, C10, C12-certs)

**Files:** `src/data/experience.ts`, `src/components/Experience.tsx`, `src/components/Certifications.tsx`, `src/components/ui/icons.tsx`, `src/data/certifications.ts`, `src/styles/global.css`

- [ ] **Step 1:** Browser check (should fail before):
  - `document.querySelectorAll('#certifications h3').length` counting only the non-`aria-hidden` ones is **15** (13 + 2 awards); Verify tab stops = 13.
  - A `button[aria-label^="Pause"]` exists in `#certifications`, and clicking it sets `animation-play-state: paused` on the track.
  - No emoji characters in the `#experience` text.
- [ ] **Step 2:** Change `experience.ts` `icon` to a Lucide name union: `icon?: 'graduation-cap' | 'briefcase' | 'school' | 'rocket'`. In `Experience.tsx`, map it to `GraduationCap`, `Briefcase`, `School` and `Rocket` at 18px, `aria-hidden`. Uktam uses `rocket`; freelance uses `briefcase`.
- [ ] **Step 3:** Certifications:
  - Render copies 2 and 3 of the track inside a wrapper with `aria-hidden="true"` and `inert`.
  - Make the IBM pattern id unique with `useId()` (move the IBM mark into `icons.tsx`).
  - Add a pause/play button (Lucide `Pause`/`Play`, 18px, `.project-btn--ghost` look, label from data) that toggles a `.is-paused` class setting `animation-play-state: paused` on the track. It's only rendered when motion is allowed.
  - The footer "Contact Me" marquee is already `aria-hidden` and stops under reduced motion; it gets the same pause-on-click wrapper: one `button` with the same label pattern.
- [ ] **Step 4:** Copy:
  - The "Distinction Award" button is replaced by a quiet `<span className="cert-card__badge">Award</span>` on the `awards` only (C9).
  - The section subtitle becomes `certificationsSection.sub: 'Coursework in UX design, front-end development and data science, plus national and international awards.'` (C10).
  - The section labels move to data.
- [ ] **Step 5:** Fix the cert card right-edge crowding (V3): `padding-inline: 16px` on `.cert-card__body`, and the title clamps to 2 lines with ellipsis.
- [ ] **Step 6:** Re-run Step 1: passes. `npm test` (`no emoji in data`) passes.
- [ ] **Step 7:** Commit: `a11y(certs,experience): inert marquee clones, pause control, Lucide icons, award labels`.

### Task 11: Contact footer becomes mailto (B1, S3, R5-README, C12-footer)

**Files:** `src/components/ContactFooter.tsx`, `src/data/site.ts`, `index.html`, `README.md`, `src/styles/global.css`

- [ ] **Step 1:** Browser check (should fail before):
  - `#contact form` is absent;
  - `#contact a[href="mailto:aneeshvrao2017@gmail.com"].project-btn--primary` exists with the text "Email me";
  - `grep -c "emailjs\|alert(" src/components/ContactFooter.tsx` → 0.
- [ ] **Step 2:** Delete the form, the honeypot, `email`/`status`/`lastSubmit` state, `handleSubmit`, all `alert()`s, every `import.meta.env.VITE_EMAILJS_*`, and the `ArrowRight` import if unused.
  - Under `footer-col__headline`, render `<a className="project-btn project-btn--primary" href={site.email.href}>{site.email.cta}</a>` with `site.email = { address: 'aneeshvrao2017@gmail.com', href: 'mailto:aneeshvrao2017@gmail.com', cta: 'Email me' }`.
  - The headline text, the marquee text, the column titles, the copyright line and the social labels move to `site.ts`.
  - **Leave the phone reveal markup and behaviour as is.**
- [ ] **Step 3:** Delete the `.footer-form`, `.footer-input` and `.footer-submit` CSS.
- [ ] **Step 4:** `index.html` CSP:
  - remove `https://api.emailjs.com` from `connect-src`;
  - add `object-src 'none'; base-uri 'self'; form-action 'self'`.
- [ ] **Step 5:** `README.md`: remove the EmailJS secrets section and any `VITE_EMAILJS_*` mention. Delete the `.env*` example lines if present. Remove the `service_default` allow-list entry in `scripts/scan-credentials.cjs`.
- [ ] **Step 6:** Re-run Step 1: passes. `npm test` (`banned copy` EmailJS/alert, and the `object-src`/`base-uri` part of the `index.html meta` case) passes.
- [ ] **Step 7:** Commit: `fix(contact): replace fake-success form with mailto; tighten CSP`.

### Task 12: Skills (O5)

**Files:** `src/data/skills.ts`

- [ ] **Step 1:** Set `featured: true` on exactly these 6 (picked for AI/backend roles; **owner flag, swap any**): **Python, LLMs, RAG, FastAPI, PostgreSQL, Docker**. Remove `featured` from all the others.
  - Runner-up alternates if you want to swap: TypeScript, PyTorch, AWS.
- [ ] **Step 2:** `npm test` (`featured skills`) passes. Screenshot the Toolkit at 1440: 6 accent pills.
- [ ] **Step 3:** Commit: `content(skills): six featured skills for AI/backend roles`.

### Task 13: Images and meta (P2, P3, P4, S1, S2, S4, S5)

**Files:**
- `src/assets/images/projects/*`, `public/images/certifications/*`, `src/assets/images/hero-photo.*`
- `src/components/Hero.tsx` (import), `src/data/projects.ts` and `src/data/certifications.ts` (extensions)
- `src/utils/images.ts`, `public/og-image.jpg`, `index.html`, `public/sitemap.xml`
- Script: `<scratch>/convert.py` (Pillow; not committed)

- [ ] **Step 1:** Record `du -sh dist` after `npm run build` (21 MB).
- [ ] **Step 2:** Projects: each 1024² source becomes a centre crop to 16:9 at 1024×576 WebP q80 (the visible area is unchanged; the card and modal use `object-fit: cover`, centre). Update the `image` extensions in `projects.ts` and delete the PNG/JPG originals.
- [ ] **Step 3:** Certs: each source becomes WebP at width 440 (aspect kept), q80. Update the `image` extensions in `certifications.ts` and delete the PNGs.
- [ ] **Step 4:** Hero: read the PNG's alpha extrema.
  - If alpha is fully 255: write `hero-photo.jpg` as a real JPEG q90 at 433×577.
  - Otherwise: write `hero-photo.webp` with alpha at q90 and update the import.
  - Keep the `width`/`height` attributes and the CSS as they are (no upscale change; reducing it risks a visible shift, which DECISIONS forbids).
- [ ] **Step 5:**
  - Delete `src/assets/images/certifications/`, `projects/ai-agent.jpg`, `projects/azure-dashboard.jpg` and `src/assets/hero.png`.
  - Narrow the glob in `images.ts` to `'../assets/images/projects/*.{png,jpg,jpeg,webp}'`.
  - Keep `getImageUrl(path)` taking `projects/<file>`.
  - Add `decoding="async"` to the project and cert `<img>`s.
- [ ] **Step 6:** OG image: crop `public/og-image.jpg` rows y=222–760 (1024×538, with the name, subtitle, rule and glow), resize to 1200×630 with Lanczos, and save as JPEG q85 under 300 KB.
- [ ] **Step 7:** `index.html`:
  - add `og:image:width` 1200, `og:image:height` 630, `og:image:alt` `"Aneesh Venkatesha Rao: Full-Stack & AI Engineer"`;
  - add `<link rel="canonical" href="https://aneesh.codes/">` and `<meta name="theme-color" content="#0d0d0d">`;
  - remove `<meta name="title">`;
  - in JSON-LD, add `worksFor: { "@type": "Organization", "name": "Uktam.ai" }` and `image: "https://aneesh.codes/og-image.jpg"`.
- [ ] **Step 8:** `sitemap.xml` lastmod → `2026-12-11`.
- [ ] **Step 9:** Checks:
  - `npm test` (images exist, `index.html meta`) passes.
  - `npm run build`, then `du -sh dist` is < 3 MB and no `dist/assets` image is > 150 KB.
  - `python -c "from PIL import Image;print(Image.open('public/og-image.jpg').size)"` → `(1200, 630)`.
  - The screenshot diff against before shows no visible change in the hero or the cards.
- [ ] **Step 10:** Commit (2 commits):
  - `perf(images): WebP at display size, real hero encode, drop duplicates`
  - `seo: 1200x630 OG, canonical, theme-color, JSON-LD worksFor, sitemap date`

### Task 14: Repo hygiene (R1–R9, B12, C12-remainder, R3)

**Files:**
- `.github/workflows/deploy.yml`, `.gitignore`, `public/404.html`
- `src/styles/global.css`, `src/styles/tokens.css`, `src/main.tsx`, `vite.config.ts`
- `src/components/ui/SectionEyebrow.tsx`, the remaining components with hard-coded copy
- `CLAUDE.md`, `AGENTS.md`, `README.md`, `.claude/rules/portfolio-conventions.md`
- `BRAINSTORM.md`, `public/icons.svg`, `.agents/`
- `scripts/setup-hooks.cjs`, `test-portfolio.cjs`, `scripts/take_screenshots.cjs`, `docs/screenshots/`

- [ ] **Step 1:** CI (R1):
  - `node-version: '22'`;
  - add `workflow_dispatch`;
  - add a `pull_request` job: `npm ci && npm run lint && npm test && npm run build` (no deploy);
  - the deploy job also runs `npm test` before building.
- [ ] **Step 2:** `.gitignore` (R2): add `!public/**/*.png`, `!public/**/*.jpg` and `!public/**/*.webp` after the global rules. Check: `git check-ignore public/images/x.png` → not ignored.
- [ ] **Step 3:** Dead CSS (R3): delete `.pain-grid`, `.pain-cards`, `.pain-card*`, `.method-*`, `.testimonial*`, `.testimonials__*`, `.projects-reveal*`, `.cta-button`, `.dark-section` and `.faq-item__panel`. Before deleting each selector, `grep -rn` it in `src`: it must have 0 hits in TSX. **Keep** `.pain__checklist-btn`.
- [ ] **Step 4:** Duplicates (R4):
  - delete the `@media (prefers-color-scheme: dark)` token block in `tokens.css` (the inline script always sets `data-theme`);
  - drop the `tokens.css` import from `main.tsx`;
  - delete the `manualChunks` block in `vite.config.ts`.
- [ ] **Step 5:** SectionEyebrow and the remaining copy (V4, C12):
  - move the eyebrow's inline styles to a `.section-eyebrow` class with the same values;
  - move every remaining hard-coded visitor-facing string from AUDIT's "Hardcoded copy" list into `src/data/*` (`site.ts` for shared strings, one export per section otherwise). Keep `aria-label`s with the content they describe.
  - Check: lint, build, and a screenshot diff against before → no visible change.
- [ ] **Step 6:** `public/404.html` (B12): a static page in the site palette (inline `<style>` with the token hex values; fonts fall back to serif and sans) reading "Page not found", with a link "Back to aneesh.codes" to `/`. No script.
- [ ] **Step 7:** Docs (R5, R6, R7):
  - rewrite `CLAUDE.md` in about 40 lines (stack React 19 / Vite 8; `npm test`; the data rule; tokens; deploy via Actions → Pages → aneesh.codes);
  - `AGENTS.md` becomes a one-line pointer to CLAUDE.md and is committed;
  - README matches (no EmailJS, no Method section);
  - delete `portfolio-conventions.md` and `BRAINSTORM.md`;
  - delete `public/icons.svg`;
  - `git rm -r --cached .agents` (the files stay local).
- [ ] **Step 8:** Tests and hooks (R8, R9):
  - delete `test-portfolio.cjs`, `scripts/take_screenshots.cjs` and the pre-push hook installer `scripts/setup-hooks.cjs`, plus the `prepare` script line;
  - keep `scripts/scan-credentials.cjs` and run it from CI (Step 1);
  - remove the `playwright` devDependency;
  - `git rm --cached docs/screenshots/*`.
- [ ] **Step 9:** `npm install` (this updates package-lock for the playwright removal), then lint, test, build.
- [ ] **Step 10:** Commits (split): `ci: node 22, PR checks, tests in deploy`; `chore: remove dead css, duplicate tokens, chunk config`; `refactor: move remaining copy to src/data`; `chore: real 404, docs refresh, drop stale files and hook`.

### Task 15: LazyMotion (P6). Revert if visible

**Files:** `src/App.tsx`, every file importing `motion` from `framer-motion`

- [ ] **Step 1:** Wrap the app in `<LazyMotion features={domAnimation} strict>` and replace `motion.*` with `m.*`.
  - If `layout` or `AnimatePresence mode="popLayout"` needs `domMax`, use `domMax` and note the size.
  - `useScroll`/`useTransform` stay as they are.
- [ ] **Step 2:** Build, then record the `vendor-motion` gzip size (baseline 46.73 KB).
- [ ] **Step 3:** Take "after" screenshots (6) and diff them against the screenshots from just before this task with Pillow `ImageChops.difference`. Report the % of pixels whose difference is > 16/255 and the bbox. Also check without reduced motion, manually at 1440: the hero entrance, card hover lift, FAQ open and modal open look the same.
- [ ] **Step 4:** **If any visible difference shows up: `git restore` the task's files, report it, and stop the task.** Otherwise commit: `perf(motion): LazyMotion with domAnimation`.

### Task 16: Self-host fonts (P7). Revert if visible

**Files:** `public/fonts/*.woff2` (new), `src/styles/tokens.css` (`@font-face`), `index.html`

- [ ] **Step 1:** Download the WOFF2 files for the exact families and weights now in use:
  - Playfair Display 700/900, latin;
  - DM Sans in the weights the current Google CSS URL requests;
  - Dancing Script 700.
  The source is Google Fonts' CSS API response (`fonts.googleapis.com/css2?...` with a modern UA), then the listed `fonts.gstatic.com` files. These are the same files the site loads today, saved into `public/fonts/`. *(This is a download; your approval of this plan covers it.)*
- [ ] **Step 2:**
  - Add `@font-face` rules with `font-display: swap` and `unicode-range` copied from the Google CSS.
  - Preload Playfair 900 and DM Sans 400.
  - Remove the Google `<link>`s and the `onload` handler.
  - Remove `fonts.googleapis.com` and `fonts.gstatic.com` from the CSP.
- [ ] **Step 3:** Run the same screenshot diff as in Task 15, plus a network check: 0 requests to `fonts.g*`.
- [ ] **Step 4:** **If any visible difference shows up: revert, report, stop.** Otherwise commit: `perf(fonts): self-host WOFF2, drop Google origins from CSP`.

### Task 17: Verification and hand-off (Phase 4 close-out; no new code)

- [ ] **Step 1:** Run `npm run build`, `npm run lint`, `npm test` and `npm run test:links`. All exit 0. Paste the summaries.
- [ ] **Step 2:** Re-run the tools and show before/after counts against the COMBINED baselines:
  - `npx -y impeccable@4.13.8 detect --json src/` and the URL scans at 1280 and 390;
  - Hallmark `sloplint.mjs src index.html --genre editorial` and `--url http://localhost:5173 --render --genre editorial`.
- [ ] **Step 3:** Take the final screenshots at 390/768/1440 in light and dark (`<scratch>/shots.mjs`, label `after`). Copy them into `audits/screenshots/` and commit them with `docs: after screenshots`.
- [ ] **Step 4:** superpowers:requesting-code-review on `git diff main...polish/unslop`. Fix the confirmed issues in their own commits.
- [ ] **Step 5:** `/ponytail:ponytail-audit` on the final branch. Report it, and fix only the items that are inside this plan's scope.
- [ ] **Step 6:** superpowers:finishing-a-development-branch. **Don't push or merge.** Report that the branch is ready, with:
  - the commit list;
  - the before/after counts;
  - **the owner list:** every `TODO(Aneesh)` comment, the ProdScrape README choice, the SIH "Team Lead" removal, the six skill picks, the X1 light-mode note, and the image question for the new cards.

---

## Self-review notes

- **Coverage.**
  - Every COMBINED §1–7 ID maps to a task: B1→11; B2→2; B3→6; B4→7; B5→4; B6→8; B7→4; B8→8; B9→7; B10→6; B11→1, 7; B12→14; B13→1; B14→5; B15→6; B16→8.
  - C1–C5, C7, C11, C13→2; C6→3; C8→7; C9, C10→10; C12→4, 7, 10, 11, 14.
  - X1–X3, X8–X10, X13→9; X4→5; X5, X6→10; X7, X11→8; X12→4.
  - P1, P8→5; P2–P4→13; P5→8; P6→15; P7→16.
  - S1, S2, S4, S5→13; S3→11.
  - V1→10; V2→5; V3→10; V4→4, 14; V5 is removed with the DPS ladder in Task 3.
  - R1–R9→14; R10→0 and the global constraints.
  - Owner calls: O1-alt→3; O4→3; O5→12; O6→2, 4; O7→4; O9, O10→8.
- **Order.**
  - Tasks 2 and 3 come before 4, 7 and 10 (data first).
  - Task 9 comes after 3 and 4 (the new elements exist before contrast is measured).
  - Tasks 15 and 16 come last, per the owner.
  - Task 14 comes after all the component tasks (it touches the most files).
