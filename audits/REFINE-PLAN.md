# Design Refine (`design/refine`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (chosen by the owner). Use superpowers:test-driven-development for any logic change and superpowers:systematic-debugging when something breaks. Steps use checkbox (`- [ ]`) syntax.

**Goal:** apply every planned item in `audits/REFINE.md` one section per commit, within the fixed theme. Then run the Hallmark tells-only pass and the Phase 3 verification.

**Architecture:**
- Copy lives in `src/data/*.ts` and colours/sizes in `src/styles/tokens.css`. Classes live in `src/styles/global.css`.
- Each section task runs the Impeccable commands in a fixed order, scoped to that section's component, data file and CSS block: `typeset` → `layout` → `quieter` (or `bolder`, where noted) → `clarify` → `adapt` (390/768/1440) → `polish`.
- The only logic change (Projects visibility) is pulled into a pure helper and test-driven with `node:test`. Copy and rule changes are pinned in `tests/data.test.ts`.

**Tech Stack:** Vite 8, React 19, TS ~6, Framer Motion 12, lucide-react, plain CSS tokens, `node --test` (Node 24), puppeteer-core (global) + Chrome for screenshots. Shot script: `<scratch>/shots.mjs` (already written; `node shots.mjs <label> <outDir>`).

**Spec:** `audits/REFINE.md` (IDs like H-1, G-3, OC-2 refer to it). `audits/DECISIONS.md` and COMBINED.md's Rejected list override both documents.

## Global Constraints

- **No theme change:** keep the palette, Playfair 900 heads + DM Sans + the Dancing Script greeting, the hero blend and watermark, light/dark, section order, pills, glass, accent shadows, marquees, the pulse, scroll reveals and the curtain.
- **All copy in `src/data/*`.** Tokens only: no raw hex or rgba in components. Every new colour token gets a `[data-theme="dark"]` override **only**. The `@media (prefers-color-scheme: dark)` token block was deleted in polish/unslop (R4); don't reintroduce it. *(Owner correction, 2026-12-12; it overrides `.claude/rules/styling.md`.)*
- **No new runtime dependencies, no new devDependencies, no image generation.**
- **TODO(Aneesh) items are never written into `src/`.** The existing test `owner-confirmed facts` fails on any `TODO(Aneesh)` in src. They stay in REFINE.md §14 and go into the final report. Copy changes use only facts already in the repo or the résumé.
- **Owner calls (approved 2026-12-12):**
  - OC-1: keep 700 and fix DESIGN.md.
  - **OC-2: YES**, a 2-column category grid at ≥1024 (cards and pills unchanged).
  - OC-3: yes, Hardware moves to 2nd.
  - OC-4: keep 2 columns.
  - OC-5 and OC-6: no.
  - OC-7: 0.16.
  - OC-8: the cursor stops about 2s after typing.
- **Owner facts (REFINE.md §14, approved): use only these.**
  - Availability: hero line `Open to AI / backend internships and research roles, Jan–Jul 2027`. FAQ detail: `Available Jan–Jul 2027: remote from January, remote or on-site from May. Open to relocating.` Footer headline `Hiring for Jan–Jul 2027?`.
  - Featured pills mean "what I use most". The owner's set uses existing pill names only.
  - NITW coursework line.
  - Roles for ShabdSetu, Dev-Saarathi, Stratos and Uktam.
  - FPGA: simulated **and** implemented on the Nexys 4 DDR board.
  - Images: no generation.
- **Every task**, before its commit: `npm run build`, `npm run lint` and `npm test` all exit 0.
- **Commits:** one per task, staged with explicit paths. **Never stage** `.claude/**`, `skills-lock.json`, `.hallmark/` or `.impeccable/`.
- **DO_NOT_TRACK=1** in every shell. **Don't push or merge.**
- **Section screenshot check** at the end of each section task: run the shot script and look at that section at 390/768/1440 in light and dark before committing.

## Review Focus

1. **320px phone.** The hero card (H-1), the scrolling filter row (P-2) and the 2-column stats (A-3) must fit with no horizontal page overflow. Add a 320px check to Tasks 2, 3 and 6: `document.documentElement.scrollWidth === 320`.
2. **Keyboard on the scrolling filter row.** Tabbing to an off-screen pill scrolls it into view, and the focus ring isn't clipped by `overflow-x`. Browser check in Task 6.
3. **Dark mode after the hover changes.** Every filled hover state measures ≥4.5:1 with white. Contrast script in Task 1, re-run in Task 11.
4. **Reduced motion.** The cursor stays static (OC-8); the marquee toggle shows on touch without breaking the reduced-motion scroll row (C-6). Checks in Tasks 2 and 7.
5. **A filter with zero featured matches, then "All" again.** No dead space, no stale expand state, and the count is announced. Covered by the `visibleProjects` tests plus a browser check in Task 6.

---

### Task 0: Record the evaluation and the before screenshots

**Files:** add `audits/REFINE.md`, `audits/REFINE-PLAN.md`, `audits/refine-screens/before-*.webp`

- [ ] **Step 1:** Convert the six `before-*.png` to WebP (Pillow from the scratchpad, quality 80, same pixels). Delete the PNGs.
- [ ] **Step 2:** Commit: `docs(refine): evaluation, plan and before screenshots`.

### Task 1: Global system (G-1 … G-8)

**Files:** `src/styles/tokens.css`, `src/styles/global.css`, `src/components/{About,TechnicalToolkit,Experience,Projects,FAQ}.tsx` (section wrappers only), `tests/data.test.ts`, `DESIGN.md` (A-1 note)

**Produces (used by every later task):**
- Tokens: `--section-pad` (80px; 64px at ≤576), `--head-gap-eyebrow` 20px, `--head-gap-sub` 12px, `--head-gap-content` 48px, `--fs-label` 12px, `--fs-small` 13px, `--fs-ui` 14px, `--fs-body-s` 15px, `--control-h` 40px.
- Classes: `.section`, `.section--light`, `.section--white`.

- [ ] **Step 1: Write the failing test** `no inline layout on sections`. It reads `src/components/*.tsx` and asserts no `<section` line has `style={{`. Run `npm test`; expect FAIL (5 hits).
- [ ] **Step 2: `layout`.** Add the tokens and classes. Swap the five inline section styles for `className="section section--light|white"` (Experience keeps `overflow:hidden` in its class). G-2: wire the head-gap tokens into `.section-eyebrow`, `.section-heading` and `.section-sub` with the same values.
- [ ] **Step 3: `typeset`.**
  - G-3: replace the literal 12/13/14/15px sizes in global.css with the `--fs-*` tokens. Remove `font-weight: 100` from `.typewriter-cursor` and set `.navbar__logo` 800 → 900.
  - G-4: `.section-heading { letter-spacing: -0.02em }`.
  - G-6: lining/tabular figures on `.stat-val`, `.footer-col__value` and `.timeline-card__period`.
  - A-1 default: `.about__headline { font-weight: 700 }`, and correct DESIGN.md's headline weight to 700 with a note.
- [ ] **Step 4: `adapt`.** `--section-pad: 64px` at ≤576. G-8: `.hero` `height: 100vh; height: 100svh` (same for `min-height` at ≤768).
- [ ] **Step 5: `polish`.**
  - G-5: change the four dark-mode hover fills to `--accent-strong`.
  - G-7: set the listed radii to 20 for cards and 999 for chips/controls.
  - Run the contrast script (`<scratch>/contrast.mjs`: computed colours of each filled control at rest and on `:hover` via `page.hover`, both themes). Expect every value ≥4.5.
- [ ] **Step 6:** `npm test` passes. Build and lint exit 0. Check the shots at 1440 against `before-1440-*`: desktop spacing unchanged.
- [ ] **Step 7:** Commit: `refine(global): section and type tokens, AA hover fills, radii`.

### Task 2: Hero + navbar (H-1 … H-10)

**Files:** `src/components/Hero.tsx`, `src/components/Navbar.tsx`, `src/data/hero.ts`, `src/data/site.ts`, `global.css` (hero, navbar blocks), `tests/data.test.ts`

- [ ] **Step 1: Write the failing tests** `hero copy`:
  - `hero.roles` contains `'3rd-year ECE @ NIT Warangal'`.
  - `hero.bio` doesn't contain `'NIT Warangal'`.
  - `hero.availability === 'Open to AI / backend internships and research roles, Jan–Jul 2027'`. Update the existing `availability` test: the FAQ now carries `'Available Jan–Jul 2027: remote from January, remote or on-site from May. Open to relocating.'` instead of the hero string.
  - The card's résumé link renders the site.ts PDF suffix. Assert that `Hero.tsx` references the same `site` key that Navbar.tsx:169 uses.

  Run; expect FAIL.
- [ ] **Step 2: `typeset`.** H-7: card text sizes 14/13/13/13 via tokens.
- [ ] **Step 3: `clarify`.** H-2 and H-3 copy in hero.ts. H-4: sr-only PDF suffix on the card's Résumé link.
- [ ] **Step 4: `adapt`.** H-1 at ≤768: `.hero-greeting-wrapper { left: 20px; right: 20px; max-width: 420px; margin-inline: auto }`, with `top` unchanged. Browser check at 390, 768 and 320:
  - left gap equals right gap ±1px;
  - role 01 sits on one line at 768;
  - `scrollWidth` equals the viewport width.
- [ ] **Step 5: `polish`.**
  - H-5: mobile menu radius 20 and an 8px gap.
  - H-6: `.role-num` opacity 0.85. Measure ≥4.5:1 over the photo at 1440 and 390, or ≥3:1 if it's large.
  - H-8: navbar backgrounds use the `--navbar-bg-*` tokens; add a `--status-live` token for the pulse dot (with dark overrides).
  - H-9: `.navbar__cta` joins the 44px `::before` rule.
  - H-10: the cursor stops blinking 2s after typing completes (a class toggle in Hero.tsx; under reduced motion it stays static from the start).
- [ ] **Step 6:** Tests, build and lint pass. Check the section shots in light and dark at 390/768/1440.
- [ ] **Step 7:** Commit: `refine(hero): centred mobile card, copy, role-number contrast, nav craft`.

### Task 3: About (A-2 … A-7)

**Files:** `src/components/About.tsx`, `src/data/about.ts`, `global.css` (about, stats, github panel), `tests/data.test.ts`

- [ ] **Step 1: Write the failing tests:**
  - `about stat labels`: the years stat label is `'Years coding'`.
  - `about.ts` has `heatmapCaption: 'Last 12 months'`.
  - `About.tsx` has no `style={{` containing `display`.

  Run; expect FAIL.
- [ ] **Step 2: `layout`.**
  - A-5: `.github-contrib-grid` fills the card width (`grid-auto-columns: 1fr; width: 100%`) and the legend aligns to the grid.
  - A-6: `.about-grid { align-items: center }` at ≥1025.
  - A-2: rename the outer `.stat-val` wrapper to `.stat-card__value` and make the grid rows stretch, so all four cards are equal height at 1440 (assert in the browser that the heights are equal ±1px).
- [ ] **Step 3: `clarify`.** A-2 label; A-4 caption rendered above the grid.
- [ ] **Step 4: `adapt`.** A-3: `.stats-grid` keeps `repeat(2, 1fr)` with a 16px gap down to 320. Check that nothing overflows at 320.
- [ ] **Step 5: `polish`.** A-7: `ChevronDown` from `ui/icons.tsx` (add the re-export if it's missing) with `aria-hidden`; move About.tsx:243–258 inline layout to classes.
- [ ] **Step 6:** Tests, build and lint pass. Section shots. Block the contributions API in the browser and confirm the error state still reads correctly with the caption.
- [ ] **Step 7:** Commit: `refine(about): even stats, figures, heatmap fit and caption, mobile 2-up`.

### Task 4: Technical Toolkit (T-1 … T-6; OC-2 approved)

**Owner facts:**
- The featured set is Python, LLMs, RAG, FastAPI, PostgreSQL, Docker and Verilog.
- The owner also named "FPGA / Vivado" and "Embedded C". **They aren't existing pills** (the existing ones are "FPGA" and "Xilinx Vivado"; there's no Embedded C), so they're reported to the owner, not added.
- The `featured skills` test cap becomes 9, and a new test pins the exact featured set.
- T-6: a 2-column category grid at ≥1024 (`.skills-cats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px }`); cards and pills unchanged.

**Files:** `src/data/skills.ts`, `src/components/TechnicalToolkit.tsx`, `global.css` (skills block), `tests/data.test.ts`

- [ ] **Step 1: Write the failing tests:**
  - `skills order`: `categories[1].title` is the Hardware & Systems category.
  - Vercel is in the Cloud category.
  - `skillsSection.eyebrow === 'Toolkit'`.
  - `sub` doesn't contain `'curated'`; add `'curated'` to `banned copy`.

  Run; expect FAIL.
- [ ] **Step 2: `typeset`.** T-4: `.skills-cat__title` uses `--fs-small`/600 with `.08em` tracking.
- [ ] **Step 3: `clarify`.** T-2 `sub`: "Grouped by layer; highlighted ones are what I use most." T-3 reorder (OC-3). T-5: Vercel moves to Cloud; eyebrow becomes "Toolkit".
- [ ] **Step 4: `adapt`.** T-1 at ≤576: card padding 20, pill padding `8px 14px` at `--fs-small`, pill gap 8, category gap 24. Measure the section height at 390 (before: 2,584px; target ≤1,750px).
- [ ] **Step 5: `polish`.** Check `.skill-pill--featured` rest and hover contrast in both themes (G-5 already moved the hover to `--accent-strong`).
- [ ] **Step 6:** Tests, build and lint pass. Section shots.
- [ ] **Step 7:** Commit: `refine(toolkit): hardware second, plain sub, compact phone layout`.

### Task 5: Experience (E-1 … E-10)

**Files:** `src/data/experience.ts`, `src/components/Experience.tsx`, `src/components/ui/icons.tsx`, `global.css` (timeline block), `tests/data.test.ts`

- [ ] **Step 1: Write the failing tests:**
  - `experience copy`: `experienceSection.sub` contains neither `'chronological'` nor `'leadership'`.
  - The work type label is `'Work'`.
  - The NITW period contains `'2028'`.
  - The NITW description is exactly `'Relevant coursework: Data Structures, Digital System Design, Digital Circuit Design, Signals and Systems, Probability and Stochastic Processes, Digital Signal Processing, Microcontrollers, Data Networks.'`.
  - No entry mentions Honors or Minor.
  - The video-conferencing bullet is unchanged (owner).
  - No highlight mentions `'20+'` or `'13 professional certifications'`.
  - Every highlight in an entry ends the same way (all end with `.` or none do).

  Run; expect FAIL.
- [ ] **Step 2: `typeset`.** E-4: `.timeline-card__subtitle { font-family: var(--font-body); font-size: var(--fs-ui); font-weight: 500 }`.
- [ ] **Step 3: `layout`.**
  - E-1: `.timeline-spacer, .timeline-card-wrapper { flex: 1 1 50% }`. Browser check at 1440: the card edge is ≥40px from the spine (x=720) and the dot doesn't overlap the card.
  - E-10: the first card sits 48px below the sub.
- [ ] **Step 4: `clarify`.** E-2 sub: "Education, the startup I co-founded, and independent work, newest first." E-3 `'Work'`; E-6 delete the two bullets; E-7 period "2024 — 2028 (expected)"; E-9 punctuation.
- [ ] **Step 5: `adapt`.** E-8: card padding 20 at ≤576. The badge sits on the date line at 390.
- [ ] **Step 6: `polish`.** E-5: `.timeline-card > :last-child { margin-bottom: 0 }`. E-9: badge colours become modifier classes using tokens; the "↗" becomes `ArrowUpRight` from icons.tsx. E-9 tag radius is already covered by G-7.
- [ ] **Step 7:** Tests, build and lint pass. Section shots.
- [ ] **Step 8:** Commit: `refine(experience): spine gutter, honest sub, Work badge, DM Sans subtitles`.

### Task 6: Projects (P-2 … P-23; P-3 only if OC-4 = yes)

**Files:** `src/utils/filters.ts`, `src/components/Projects.tsx`, `src/components/ui/ProjectCard.tsx`, `src/data/projects.ts`, `global.css` (projects, filters, modal), `tests/data.test.ts`

**Produces:** `visibleProjects(filtered: Project[], isAll: boolean, expanded: boolean): { featured: Project[]; standard: Project[]; showMore: boolean }` in `src/utils/filters.ts`.

- [ ] **Step 1: Write the failing tests** `visibleProjects`:
  - `isAll=true, expanded=false` with the full list: `featured` length 4, `standard` length 0, `showMore` true.
  - `isAll=true, expanded=true`: `standard` has every non-featured project.
  - `isAll=false` with any filtered subset of 3 or more: `showMore` false, and featured plus standard equals the subset (P-16).
  - A subset with no featured project: `featured` is `[]` (P-5).
- [ ] **Step 2:** Run `npm test`; expect FAIL (`visibleProjects` is not exported).
- [ ] **Step 3:** Implement `visibleProjects` and use it in Projects.tsx. Render `.projects-featured-grid` only when `featured.length > 0`.
- [ ] **Step 4:** Run `npm test`; expect PASS.
- [ ] **Step 5: Write the failing copy tests:**
  - No project link label contains `'↗'` (update the `Uktam.ai links` expectation to `'Website'`).
  - `projectsSection.sourceCode` is used by both ProjectCard.tsx and the dialog (no `>GitHub<` literal in ProjectCard.tsx).
  - Add `'premium'`, `'glassmorphic'`, `'Sleek'` and `'utilizing'` to `banned copy`.
  - `projectsSection.resultsLabel` is a function or template that produces "4 projects".
  - `role` is exactly:
    - Uktam: `'Co-founder; built the website, leads Android QA, scoped the iOS port'` (DECISIONS.md);
    - ShabdSetu: `'Team co-lead; led the web app'`;
    - Dev-Saarathi: `'Duo project; helped in the distributed backend (AWS Lambda, Bedrock, DynamoDB, S3) and the extension\'s packaging and release'`;
    - Stratos: `'Duo project'`.
  - Every other project has no `role`.
  - The FPGA project text says it was simulated and implemented on the Nexys 4 DDR.

  Run; expect FAIL.
- [ ] **Step 6: `typeset`.** P-23: sizes through the `--fs-*` tokens.
- [ ] **Step 7: `layout`.** P-4: one 32px gap between featured and standard rows, More `margin-top: 40px`, remove the inline `paddingTop`. P-16 is done by Step 3. P-22: move the inline layout in Projects.tsx (lines 46, 91, 99, 101, 224, 230) to classes.
- [ ] **Step 8: `quieter`.** P-13: RiskMesh (no image) shows its tagline only on the card; the description stays in the dialog. P-17: the hint becomes sr-only.
- [ ] **Step 9: `clarify`.** P-9: remove "↗" from the data labels and the `.replace(' ↗','')` workaround. P-10: one string. P-15: optional `role?: string` on `Project`, shown in the dialog meta only when set (Uktam only). P-18: rewrite the flagged descriptions in plain voice with the same facts. P-21: results label.
- [ ] **Step 10: `adapt`.**
  - P-2 at ≤576: `.project-filters { flex-wrap: nowrap; overflow-x: auto; scroll-snap-type: x proximity }` with an edge-fade mask; the focus ring isn't clipped (`padding-block` 4px).
  - P-6: `.project-card__image-wrap` and the modal image use `aspect-ratio: 16/9`.
  - P-7: featured grid has 2 columns from 700px.
  - Browser checks:
    - at 390 the filter row is one line (≤48px tall);
    - Tab through the pills and each focused pill is fully in view;
    - the 320 `scrollWidth` check passes;
    - Verilog filter, then All, gives no dead space, no More button while filtered, and the live region text updates.
- [ ] **Step 11: `polish`.**
  - P-8: `.project-btn { min-height: var(--control-h) }` and primary gets `border: 1px solid transparent`. Every action pill in one row measures the same height.
  - P-11: the modal tagline uses `--accent-text`.
  - P-14: `.github-more-card .project-card__tagline { flex-grow: 0 }`.
  - P-21: visually hidden `aria-live="polite"` region.
- [ ] **Step 11b: Real images (owner fact 6).**
  - For every project card with no image or an AI-style render (RiskMesh, BayesianIMC, FPGA, Nexus and others), look for a real artifact already in its repo: README screenshots, simulation or waveform output, terminal captures (`gh api repos/<owner>/<repo>/contents`, plus a README image scan).
  - Use one only if it's a real capture: convert it to WebP at 3:2, ≤150 KB, in `src/assets/images/projects/`.
  - No generation. No new tools for diagram rendering.
  - Every card still without a real image goes on the final-report list. RiskMesh stays tagline-only until it has an image.
- [ ] **Step 12:** Tests, build and lint pass. Section shots, including an open dialog and the expanded grid.
- [ ] **Step 13:** Commit: `refine(projects): phone filter row, 16:9 wells, one-step filters, consistent actions`.

### Task 7: Certifications (C-2, C-3, C-6 … C-10)

**Files:** `src/components/Certifications.tsx`, `src/components/ui/MarqueeToggle.tsx`, `src/components/ui/icons.tsx`, `src/data/certifications.ts`, `src/styles/tokens.css` (brand tokens), `global.css` (certs block), `tests/data.test.ts`

- [ ] **Step 1: Write the failing tests:**
  - `cert copy`: `certSection.sub` starts with `'National hackathon finalist'`.
  - `Certifications.tsx` has no `#` hex literal and no `<path` (icons moved to icons.tsx).
  - The string `'Placeholder'` is absent from the component.

  Run; expect FAIL.
- [ ] **Step 2: `quieter`.** C-3: drop the credential-ID row and the hidden placeholder spacer; `skills.slice(0, 2)`; card text ≥12px (`--fs-label`).
- [ ] **Step 3: `clarify`.** C-7 sub (existing facts only).
- [ ] **Step 4: `adapt`.** C-2: fades `width: clamp(24px, 8vw, 150px)`. C-6: Verify draws at 36px, and `@media (hover: none)` shows the MarqueeToggle. Check reduced motion: the scroll row still works and the toggle doesn't overlap it.
- [ ] **Step 5: `layout`.** C-9: even spacing above and below the band via the head-gap token.
- [ ] **Step 6: `polish`.** C-8: 3-line clamp. C-10: Google and Meta marks go into `icons.tsx`; issuer colours become `--brand-aws`, `--brand-nvidia` etc. in tokens.css (with dark overrides set to the same values; brand marks don't invert).
- [ ] **Step 7:** Tests, build and lint pass. Section shots. Check the marquee is still seamless (no jump at the loop point) at 1440.
- [ ] **Step 8:** Commit: `refine(certs): calmer cards, phone fades, touch pause, icons in icons.tsx`.

### Task 8: FAQ (Q-1 … Q-6)

**Files:** `src/data/faqs.ts`, `src/components/FAQ.tsx`, `global.css` (faq block), `tests/data.test.ts`

- [ ] **Step 1: Write the failing tests:**
  - `faq copy`: `faqSection.sub` is ≤20 words.
  - `faqs.length === 3` (Q1 and Q4 merged).
  - No question mentions "freelance".
  - The availability answer includes `'Available Jan–Jul 2027: remote from January, remote or on-site from May. Open to relocating.'`.
  - The focus answer says FPGA work is simulated and implemented on the Nexys 4 DDR board (it agrees with the FPGA card).

  Run; expect FAIL.
- [ ] **Step 2: `typeset`.** Q-2: `.faq-item__content { font-size: 16px; max-width: 62ch }`.
- [ ] **Step 3: `layout`.** Q-5: `.faq-list { gap: 0 }`, header padding `24px 0`.
- [ ] **Step 4: `clarify`.** Q-1: one-line sub. Q-4: merge Q1 and Q4 with existing facts. Drop "or freelance" from Q2 unless the existing data answers it. The availability and FPGA questions stay on the owner list.
- [ ] **Step 5: `adapt`.** Q-3: at ≤1024 the CTA comes after `.faq-list` (CSS `order`, so DOM order is unchanged on desktop).
- [ ] **Step 6: `polish`.** Q-6: inline styles move to classes. Check the accordion open/close and `aria-expanded`.
- [ ] **Step 7:** Tests, build and lint pass. Section shots with one item open.
- [ ] **Step 8:** Commit: `refine(faq): short intro, readable answers, CTA after the questions on phones`.

### Task 9: Footer / Contact (F-1 … F-8)

**Files:** `src/components/ContactFooter.tsx`, `src/data/site.ts`, `src/data/faqs.ts` (CTA label), `global.css` (footer block), `tests/data.test.ts`

- [ ] **Step 1: Write the failing tests:**
  - `footer`: `ContactFooter.tsx` renders `site.navCta` with `/resume.pdf` as its href.
  - Button labels for the mailto are all `'Email me'` (`faqs` cta, `site.footer.*`).
  - `ContactFooter.tsx` has no `style={{`.
  - The envelope social link is gone.

  Run; expect FAIL.
- [ ] **Step 2: `typeset`.** G-6 covers the email figures. "Reveal phone" moves off Playfair (F-3).
- [ ] **Step 3: `clarify`.** F-1: Résumé ghost pill next to "Email me". F-4: one label, drop the envelope icon. F-5: `site.footer.headline = 'Hiring for Jan–Jul 2027?'` (owner fact), pinned by a test.
- [ ] **Step 4: `adapt`.** F-8 at ≤768: the headline and CTA come first and the bottom row stays left-aligned.
- [ ] **Step 5: `polish`.** F-2: "Email me" gets the `.pain__checklist-btn` sizing. F-3: Reveal becomes a ghost pill on dark, min 44px, and the email link gets a 44px hit area. F-7: monogram opacity 0.16 via a token.
- [ ] **Step 6:** Tests, build and lint pass. Section shots. Click Reveal and check the phone number appears and the button state reads.
- [ ] **Step 7:** Commit: `refine(footer): résumé at the end, one email label, real controls`.

### Task 10: Hallmark tells pass (`/hallmark redesign ./src polish`, tells only, keep layout)

**Files:** whatever Hallmark flags in `src/`, limited to tells: one-off values, token drift, leftover inline styles, missing states.

- [ ] **Step 1:** Run `/hallmark redesign ./src polish`. Apply **tells only**: no layout, section, type-system or palette change, and nothing on the Rejected list. Record each skipped finding with its reason in the commit body.
- [ ] **Step 2:** `node .claude/skills/hallmark/scripts/sloplint.mjs src index.html --url http://localhost:5173 --genre editorial --kept`. Expect no `kept` FAIL: no link, field, handler or heading lost. Reworded headings or labels get the Hallmark stamp comment (`/* Hallmark · reworded "<old>" to "<new>" · <gate> */`).
- [ ] **Step 3:** Tests, build and lint pass. Commit: `refine: hallmark tells pass`.

### Task 11: Phase 3 verification and hand-off (no new features)

- [ ] **Step 1:** `sloplint --kept` passes (from Task 10). Paste the before/after counts against `126 / 39 / 28` and the before record `51 / 0 / 17 / 41`.
- [ ] **Step 2:** Run `/impeccable harden`, `/impeccable optimize` and `/impeccable audit`. Fix the confirmed in-scope issues in their own commits.
- [ ] **Step 3:** `npx impeccable detect --json src/`, then the URL at 1280 and 390. Show the counts against REFINE.md §0 (src 0/74, 1280 7/11, 390 5/11).
- [ ] **Step 4:** `npm run build && npm run lint && npm test && npm run test:links`. All exit 0; paste the summaries.
- [ ] **Step 5:** Take the after screenshots (`shots.mjs after`) and convert them to WebP. Build side-by-side images `audits/refine-screens/compare-{w}-{theme}.webp` (before left, after right, Pillow), then commit with `docs(refine): after and side-by-side screenshots`.
- [ ] **Step 6:** Run superpowers:verification-before-completion, then superpowers:requesting-code-review with a fresh-eyes reviewer on `git diff main...design/refine`. Fix the confirmed issues in their own commits.
- [ ] **Step 7:** `/ponytail:ponytail-audit` on the branch. Report it, and fix only in-scope items.
- [ ] **Step 8:** superpowers:finishing-a-development-branch. **Don't push or merge.** Report that the branch is ready, with:
  - the commit list;
  - every before/after count;
  - the owner-call outcomes;
  - REFINE.md §14 (the TODO(Aneesh) list).

---

## Self-review notes

- **Coverage:**
  - G-1…G-8 → Task 1.
  - H-1…H-10 → 2.
  - A-1 → 1; A-2…A-7 → 3.
  - T-1…T-5 → 4; T-6 only on OC-2.
  - E-1…E-10 → 5.
  - P-2, P-4…P-23 → 6; P-3 only on OC-4; P-1 dropped (OC-5).
  - C-2, C-3, C-6…C-10 → 7; C-1 dropped (OC-6).
  - Q-1…Q-6 → 8.
  - F-1…F-8 → 9 (F-5 copy waits on the owner).
  - The §1 Hallmark items → 1, 6, 7.
  - The §11 Unslop signs → the IDs listed there.
- **Order:** the global tokens come first because every section uses them. Sections follow page order. Hallmark comes after the sections so it sees the final code, and verification comes last.
- **Types:**
  - `visibleProjects` is defined in Task 6 and used only there.
  - `Project.role?: string` is new in Task 6.
  - The new data keys (`about.heatmapCaption`, `projectsSection.resultsLabel`) are each defined and tested in their own task.
- **Test changes that follow data changes:** the `Uktam.ai links` label (`'Website ↗'` → `'Website'`, Task 6). `banned copy` gains words in Tasks 4 and 6.
- **Commands:** only typeset, layout, quieter, clarify, adapt and polish are used. `bolder` isn't planned: no critique called a section flat. Toolkit and FAQ were called template-like, and those get clarify/quieter fixes instead.
