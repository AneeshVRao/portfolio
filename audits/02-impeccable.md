# 02 · Impeccable audit

- **Tool:** Impeccable. The project skill is v4.13.8, installed with `npx impeccable install --project --providers=claude-code --no-hooks -y`; the design hook was **declined**. The CLI is `impeccable@4.13.8`. Telemetry is off (`DO_NOT_TRACK=1` and `npx impeccable telemetry off`).
- **Run:** 2026-12-11, branch `polish/unslop`, against the current source. None of the DECISIONS.md content changes have been applied yet.
- **Commands run:**
  - `/impeccable init` wrote `PRODUCT.md`, answered from README, CLAUDE.md, DECISIONS.md, src/data and the resume. No interview round was run, per the owner's "ask only if truly unknown"; the inferred facts are marked *(inferred)* in the file.
  - `/impeccable document` wrote `DESIGN.md` in scan mode, recording the incumbent system unchanged. The North Star and colour names are inferred.
  - `/impeccable critique` and `/impeccable audit` covered the whole page.
  - `npx impeccable detect src/` and `npx impeccable detect http://localhost:5173` were run at 1280×800 (the default) and at 390×844.
- **Audit/report only.** No source file was edited. The live overlay was attempted and blocked by the page CSP; it was not bypassed. The `live-server stop --keep-inject` cleanup was confirmed, and `git diff -- src index.html` is empty.
- **The [THEME] tag** marks findings whose fix would change the palette, fonts, layout system, section order, hero blend or the curtain. They go to *Rejected (theme change)* in COMBINED.md.

---

## Part 1: `/impeccable critique` (whole page)

**Method:** dual-agent. Assessment A (design review) and Assessment B (detector and browser evidence) ran as isolated subagents. Assessment A was interrupted by the account usage limit and resumed from its saved state, so its review is complete.

### Design Health Score (Nielsen)

| # | Heuristic | Score | Key issue | What earns the next point |
|---|---|---|---|---|
| 1 | Visibility of system status | 2 | The contact form fakes success; the nav's active state is wrong at the page bottom | C5, C25 → 3 |
| 2 | Match system / real world | 2 | Claims contradict the resume; "For further more projects"; filters use jargon | C3, C4, C21, C31 → 3 |
| 3 | User control & freedom | 3 | The modal is solid; the marquee can't be paused on touch | C13, C26 → 4 |
| 4 | Consistency & standards | 2 | Numbers disagree across sections; "Live Demo" opens PyPI; emoji mixed with Lucide icons; two status maps | C3, C11, C17, C19 → 3 |
| 5 | Error prevention | 2 | The form accepts input that goes nowhere | C5, C22 → 3 |
| 6 | Recognition over recall | 3 | Availability and hardware work are hidden behind disclosure | C9, C23 → 4 |
| 7 | Flexibility & efficiency | n/a | A one-page read-and-leave surface has no repeated tasks to accelerate | — |
| 8 | Aesthetic & minimalist | 2 | 55-pill skill wall; certs rendered 3×; high-school ladder; two marquees | C1, C13, C15, C16 → 3 |
| 9 | Error recovery | 1 | An API failure shows an invented "500+"; the form shows fake success or a generic `alert()` | C4, C5 → 3 |
| 10 | Help & documentation | 2 | The FAQ exists but doesn't answer a recruiter's real questions | C23, C24 → 3 |
| **Total** | | **19/36 (53%)** | **Acceptable** | |

### Design specificity verdict

- **LLM assessment:** hybrid. Two authored moments, the blended hero portrait with the name watermark and the first-person About headline, sit on top of a template student portfolio: eyebrow pill + H2, skill cloud, alternating timeline, status-pill cards, cert marquee, FAQ accordion and a "Contact Me" marquee footer. The real differentiator, AI systems meeting RTL/FPGA hardware, isn't expressed after the About headline: all four featured projects are software, and the FPGA work sits last behind "More Projects".
- **Deterministic scan:** 0 anti-patterns in src/ (regex tier) plus 80 advisory notes. The URL scans found **35** anti-patterns at 1280 and **24** at 390. Details are in Part 3.
- **Visual overlays:** **blocked by CSP.** The page's meta CSP `script-src 'self' 'unsafe-inline' https://plausible.io` refused `http://localhost:8400/detect.js` (a `securitypolicyviolation` on script-src-elem). No overlay is available; the fallback signal is the CLI URL scans.

### Overall impression

- **What works:** the hero and About are memorable, and the type and colour system is coherent.
- **What fails:** the page buries its proof. The first project is at 5,076 px on desktop and 7,269 px on mobile, and the ending is a fake-success form.
- **Single biggest opportunity:** make the copy true (DECISIONS.md) and give the hero a way into the work without changing the layout.

### What's working

- **The About headline voice** is specific, first person and believable.
- **A coherent editorial system:** Playfair 900 over DM Sans, one burnt-orange signal, warm paper bands.
- **The project modal** has a focus trap, Esc and backdrop close, focus restore, a reduced-motion variant and sticky actions. Certs carry credential IDs and verify links.

### Priority issues

- **[C3 · P0] Untrue or stale claims.** "Sophomore" and "2nd Year", 30+ repos and 10+ certs, Kubeflow, "Core technical coordinator".
  - *Why it matters:* recruiters cross-check against the resume and GitHub.
  - *Fix:* apply DECISIONS.md.
  - *Suggested command:* `/impeccable clarify`.
- **[C5 · P0] The contact form fakes success in production.** There's no EmailJS key, so the visitor sees "Thank you! Signed up with…" and the lead is lost. Other paths use `alert()`.
  - *Fix:* a mailto "Email me" pill (DECISIONS.md).
  - *Suggested command:* `/impeccable harden`.
- **[C6 · P1] Hero role line 01 is unreadable.** Accent-orange text on the orange gradient over the photo. The detector measured 2.5:1 at 1280 and 4.1:1 at 390 (borderline).
  - *Fix:* white text with only the numeral in orange (same palette).
  - *Suggested command:* `/impeccable colorize`, or a polish pass.
- **[C2 · P1] The hero has no primary action.** Resume is only in the navbar, inside the burger on mobile.
  - *Fix:* add Resume / Email me / Projects ↓ pills in the existing greeting card, using the existing button styles.
  - *Suggested command:* `/impeccable layout`, limited to the card.
- **[C13 · P1] The cert marquee** runs 60 s infinitely with no touch pause (WCAG 2.2.2), and renders 3× (45 cards, 39 Verify tab stops), all exposed to screen readers.
  - *Fix:* make the clones `aria-hidden` and `inert`, and add a pause control.
  - *Suggested command:* `/impeccable harden`.

### Persona red flags

- **Recruiter on a phone:**
  - No visible Resume button in the hero.
  - Availability is buried in FAQ #2.
  - The first project is 8.6 screens down.
  - "2nd Year" contradicts the resume.
  - The footer field "signs her up".
- **Research lead checking hardware:**
  - No hardware project in the featured grid.
  - The FPGA card is last, uses neon art, lives in a teammate's repo, and doesn't state Aneesh's role.
- **First-timer:** "RTL", "HLS", "II=1" go unexplained; "Click Here" is ambiguous.
- **Stress tester:**
  - Block the API and you get "500+".
  - Submit the form and you get a fake success.
  - "Live Demo" opens PyPI.
  - The DOM holds 45 cert cards.
  - Stats read "0+" until scrolled into view.
- **Mobile:**
  - Verify buttons are 26 px tall on a moving marquee.
  - Pills are 32–34 px tall.
  - The hero photo has a seam on the right edge.
- **Screen reader / keyboard:**
  - The burger has no `aria-expanded`.
  - 39 Verify tab stops.
  - The marquee can't be paused.

### Questions to consider

1. If a recruiter gives the page 30 seconds, which three facts must they leave with, and are any of them above the fold?
2. Why does high school get more pixels than the FPGA accelerator?
3. Would one real waveform or synthesis report earn more trust than 13 intro-course badges?

### All critique findings (35)

| ID | P | H | Where | What | Fix | Tag |
|---|---|---|---|---|---|---|
| C1 | P1 | 8 | Page IA | First project at 5,076 px desktop / 7,269 px mobile | A "See the work ↓" hero action; collapse the Toolkit (C15); trim Experience (C16). Reordering sections = [THEME] | partial [THEME] |
| C2 | P1 | 1/6 | Hero.tsx:120-146 | No primary action in the hero | Resume / Email me / Projects ↓ pills in the greeting card | |
| C3 | P0 | 2 | experience.ts:20,24,25,40,41; about.ts:28-29; Hero.tsx:133 | Sophomore/2nd Year, 30+/10+, Kubeflow, coordinator line | Apply DECISIONS.md | |
| C4 | P1 | 9 | About.tsx:158,238 | Invented "500+" fallback | "—" or hide the card (DECISIONS.md) | |
| C5 | P0 | 1/9 | ContactFooter.tsx:38-44,66-75 | Fake success, `alert()` calls | mailto pill (DECISIONS.md) | |
| C6 | P1 | a11y | `.role-line.active` | Orange on orange over the photo, 2.5:1 measured | White text, orange numeral | |
| C7 | P2 | 8 | Hero watermark | Clipped at 1440, hidden ≤768; the full name never appears as legible text | Full name as real text in the greeting card. Changing the watermark itself = [THEME] | partial [THEME] |
| C8 | P2 | 8 | global.css:289 vs 1426 | Mobile photo at max-width 90vw leaves a seam | `max-width: none` at ≤768 (restores the intended blend) | |
| C9 | P1 | 6 | projects.ts featured flags | No hardware project among the 4 featured | Feature the FPGA project. **Owner call** on which project to demote | |
| C10 | P2 | 2 | projects.ts / ProjectCard | No team, solo or role information; team repos are ambiguous | A `role` line, only where the facts are known (**don't invent**) | |
| C11 | P2 | 4 | Projects.tsx:304 / ProjectCard | ContextCraft's "Live Demo" opens PyPI | Label by link type ("PyPI ↗") | |
| C12 | P2 | 8 | Nexus / FPGA / ContextCraft images | Neon, AI-looking art; proves nothing | Real screenshots or reports. **Assets come from the owner; no image generation** | |
| C13 | P1 | 3/a11y | Certifications.tsx:493-560; global.css:1577 | Marquee with no touch pause; cards ×3 exposed to AT | Clones `aria-hidden`/`inert`; pause control. Replacing the marquee = [THEME] | partial [THEME] |
| C14 | P2 | 8 | certifications.ts | SIH buried among intro courses; "Distinction Award" looks like a disabled button | Render awards as a label; lead with SIH | |
| C15 | P2 | 8 | skills.ts / Toolkit | 55 pills, 20 featured (36%) | Cap featured at about 6 (data change) | |
| C16 | P2 | 2/8 | experience.ts:48-60; Experience.tsx:371-398 | The DPS card is the heaviest; SIH bullet is 45 words; WebRTC claim has no link; Uktam is missing | Trim DPS; tighten SIH (from the resume); add Uktam (DECISIONS.md) | |
| C17 | P2 | 4 | Timeline icons | Emoji next to Lucide icons | Lucide icons | |
| C18 | P2 | 8/2 | About stats | Counters render "0+" until in view | Real values in the markup; animate visually only | |
| C19 | P2 | 4 | About.tsx:482-484; global.css:1780-1792 | "GitHub Activity 2909+" (all-time) next to a 1-year panel; grid fills 686/1,152 px; rows start on Saturday | Consistent label and period; scale the grid | |
| C20 | P3 | 4 | tokens.css contribution levels | GitHub green adds a second hue | Orange ramp | **[THEME]** |
| C21 | P2 | 2 | Projects.tsx:117,201-206 | "For further more projects", "Click here…", "Click any card" on touch | Plain labels | |
| C22 | P2 | 5 | ContactFooter.tsx:140-173 | Reads like a newsletter signup | mailto (same as C5) | |
| C23 | P2 | 10/6 | faqs.ts faq-2 | Availability buried in FAQ #2, no dates | Open by default; dates only if the owner confirms | |
| C24 | P3 | 10 | faqs.ts faq-3/4 | Filler answers | **Owner call** (copy) | |
| C25 | P3 | 1 | Navbar.tsx:192-216 | No Contact link; active state stuck at the page bottom | Last section active at the bottom (adding a nav link = owner call) | |
| C26 | P2 | a11y | Navbar.tsx:293-302 | Burger lacks aria-expanded/controls; mobile links 26 px tall | Add the ARIA attributes; 44 px link height | |
| C27 | P2 | a11y | Many | 9–11 px meta text; 13 px greeting over the photo | Floor meta text at 12–13 px (sizes only) | |
| C28 | P3 | 1 | Hero.tsx:51 | h1 types out over about 3.2 s | Start typing with the curtain lift. Curtain unchanged | partial [THEME] |
| C29 | P3 | 4 | ContactFooter.tsx:111-127 | "Reveal Phone Number" doesn't look like a control | **DECISIONS.md: leave the phone reveal as is** | rejected |
| C30 | P3 | 4 | Projects.tsx:12 / ProjectCard.tsx:7 | Status map duplicated; "Open Source" on 9 of 11 | Define once (code); status values are the owner's data | |
| C31 | P2 | 2 | Projects.tsx:25-36 | Tech-tag filters on 3 rows on mobile | Domain filters | |
| C32 | P3 | 8 | Project modal | Repeats the tagline; no role or outcome | Structured modal (only with real facts) | |
| C33 | P3 | 8 | Hero location pill | "NIT Warangal" appears 3× in the hero | Shorten | |
| C34 | P3 | 4 | Dark theme bands | #111/#161616/#080808 are nearly identical | — | **[THEME]** |
| C35 | P3 | 1 | App.tsx:63-71 | setState plus `elementFromPoint` on every mousemove | Ref or CSS variable, throttled | |

Questions skipped: Phase 1 is audit-only; prioritisation and scope are decided in Phase 2 (COMBINED.md).

---

## Part 2: `/impeccable audit` (technical, whole page)

### Audit Health Score

| # | Dimension | Score | Key finding |
|---|---|---|---|
| 1 | Accessibility | 2 | Ten-plus contrast failures in both themes; Framer ignores reduced motion; marquee clones exposed; burger ARIA missing; Enter swallowed on card links |
| 2 | Performance | 2 | App-wide re-render on every mousemove; 0.5–1 MB PNG project art; 300 KB cert PNGs shown at 220×110; hero "jpg" is really a PNG; `dist` is 21 MB |
| 3 | Theming | 3 | The token system exists and dark mode works; the footer copyright uses a light-theme token on the dark footer; inline hex in SectionEyebrow and the Hero h1 |
| 4 | Responsive | 3 | No overflow at 375/768/1440; mobile photo seam; 33 px filter pills; 26 px mobile menu links and Verify buttons |
| 5 | Implementation integrity | 2 | Fake-success form; broken repo links; dead CSS; duplicate `.hero::after`; duplicated status maps; 404.html redirect param that nothing reads |
| **Total** | | **12/20** | **Acceptable** |

### Implementation integrity verdict

**Fail, with a coherent system underneath.** Tokens, type and components are consistent, but the implementation tells visitors things that aren't true: fake form success, an invented 500+, 404 repo links, stale claims. The detector confirmed drift is small: 0 regex anti-patterns in source, and the URL findings are mostly contrast and tiny text.

### Executive summary

- **Audit Health Score:** 12/20 (Acceptable).
- **Issues:** P0 ×3, P1 ×7, P2 ×10, P3 ×4.
- **Top issues:** fake contact success (A1), broken repo links (A2), white-on-accent at 3.40:1 everywhere (A4), mousemove re-renders (A9), image weight (A10).

### Findings by severity

| ID | P | Category | Location | Issue | Standard | Fix |
|---|---|---|---|---|---|---|
| A1 | P0 | Integrity | ContactFooter.tsx | The form fakes success without EmailJS keys (none in CI) | — | mailto (DECISIONS.md) |
| A2 | P0 | Integrity | projects.ts | ShabdSetu, nexus-lb and product-supplier-scraper repo links return 404 | — | DECISIONS.md link fixes; curl test |
| A3 | P0 | Integrity | experience.ts, about.ts, Hero.tsx | Untrue or stale claims (= C3) | — | DECISIONS.md |
| A4 | P1 | A11y | `.navbar__cta`, `.filter-pill--active`, `.project-btn--primary`, `.pain__checklist-btn`, `.skip-link` | White on #c0520a is 3.40:1 (detector and Hallmark render tier agree) | WCAG 1.4.3 | Text colour or weight within the palette. **Keep the hue; whether a deeper shade counts as a theme change is the owner's call** |
| A5 | P1 | A11y | `.skill-pill--featured` (light) | #c0520a on accent-light is 3.8:1 at 14 px/600 | 1.4.3 | Use `--accent-dark`-style text in the same family |
| A6 | P1 | A11y | `.footer-bottom` copyright | #555 on #0d0d0d is 2.6:1 | 1.4.3 | Footer-scoped muted token |
| A7 | P1 | A11y | Framer `motion.*` | Reduced motion ignored outside FadeUp | 2.3.3 | `<MotionConfig reducedMotion="user">` (DECISIONS.md allows the curtain to become instant) |
| A8 | P1 | A11y | Certifications marquee | Clones exposed to AT; no pause on touch (= C13) | 2.2.2, 1.3.1 | `aria-hidden`/`inert` clones; pause control |
| A9 | P1 | Perf | App.tsx:44-71 | `setCursor` re-renders the whole tree on every mousemove; the spotlight is only ~0.3% visible (duplicate `.hero::after`) | — | Ref or CSS variable; remove the duplicate rule |
| A10 | P1 | Perf | src/assets/images | 0.5–1 MB 1024² PNGs; 300 KB cert PNGs; hero "jpg" is a PNG at 433×577 | — | Re-encode to WebP/JPEG at display size; hero at native 433×577 (DECISIONS.md) |
| A11 | P2 | A11y | Navbar burger | No aria-expanded/aria-controls (= C26) | 4.1.2 | Add them |
| A12 | P2 | A11y | ProjectCard.tsx:28-33 | Card onKeyDown swallows Enter on the inner links | 2.1.1 | Ignore events from nested anchors |
| A13 | P2 | A11y | `.project-status-pill` OSS #6366f1 (3.8:1), teal pills (3.00:1), `.footer-col__title` (3.9:1), `.role-num` (2.2:1) | Contrast | 1.4.3 | Darker shades of the same hues; the indigo itself is a theme question |
| A14 | P2 | A11y | `.cert-card__skill-tag` 9 px, `.cert-card__credential-id` 10 px, `.location-text` and `.scholar-ladder__subtitle` 11 px | Tiny text | 1.4.4 (best practice) | 11–12 px minimum |
| A15 | P2 | A11y | `.footer-logo` "AVR" | Decorative, but read aloud by screen readers | 1.3.1 | `aria-hidden="true"` |
| A16 | P2 | Responsive | global.css:289 | Mobile photo seam (= C8) | — | `max-width: none` at ≤768 |
| A17 | P2 | Responsive | `.filter-pill` 33 px; mobile menu links 26 px; Verify 26 px | Touch targets below 44 px (pass the 24 px AA minimum) | 2.5.8 (AA passes) | Padding increase |
| A18 | P2 | Theming | SectionEyebrow (all inline styles), Hero h1 `color:'#fff'`, Certifications issuer hex | Hard-coded values outside tokens (issuer hex = brand colours, OK) | — | Move to CSS classes and tokens |
| A19 | P2 | Integrity | global.css | Dead CSS: `.pain-*`, `.method-*`, `.testimonial*`, `.projects-reveal*`, `.cta-button`, `.dark-section`, `.faq-item__panel` (keep `.pain__checklist-btn`) | — | Delete |
| A20 | P2 | Integrity | About.tsx:158,238 | Invented 500+ fallback (= C4) | — | "—" |
| A21 | P3 | Perf | framer-motion 46.7 KB gzip | Heavy for scroll reveals | — | Keep (theme motion); note only |
| A22 | P3 | Integrity | public/404.html | `?p=` redirect that nothing reads | — | Plain 404 or read the param |
| A23 | P3 | Integrity | Projects.tsx:12 / ProjectCard.tsx:7 | Duplicated STATUS_LABELS (= C30) | — | One module |
| A24 | P3 | Motion | `.location-pulse` (infinite pulse, detector *error*); bounce easing `cubic-bezier(.34,1.56,.64,1)` ×4 | Decorative infinite motion; overshoot easing | — | Pulse: stop under reduced motion (already partly done). Bounce easing is part of the motion feel → **[THEME]** |

### Patterns and systemic issues

- **White on burnt orange fails AA wherever it's used** (5+ components). One token-level decision fixes them all.
- **Meta text sizes (9–11 px)** recur across certs, hero and timeline.
- **Data truth:** content and links drift from the resume and GitHub. There's no automated link check (Phase 4 adds one).

### Positive findings

- The token file plus a dark override for every token; no Tailwind and no CSS-in-JS sprawl.
- No horizontal overflow at any tested width; no console errors.
- The project modal's focus management; the skip link exists; FadeUp respects `useReducedMotion`.
- `npm run build` and `npm run lint` are clean.

### Recommended actions (Impeccable commands, report only)

1. **[P0] `/impeccable harden`:** contact → mailto, link fixes, 500+ fallback.
2. **[P0] `/impeccable clarify`:** DECISIONS.md copy changes.
3. **[P1] `/impeccable optimize`:** mousemove, images, hero re-encode.
4. **[P1] `/impeccable audit` → a11y fixes:** contrast within the palette, MotionConfig, marquee clones, burger ARIA.
5. **[P2] `/impeccable adapt`:** mobile photo seam, touch targets.
6. **`/impeccable polish`:** final pass.

---

## Part 3: `npx impeccable detect`

| Target | Command | Exit | Result |
|---|---|---|---|
| `src/` (27 files: 2 .css, 8 .ts, 17 .tsx; regex tier only) | `npx -y impeccable@4.13.8 detect --json src/` | 0 | **0 anti-patterns**, 80 advisory: design-system-font-size 42, design-system-color 23, design-system-radius 11, bounce-easing 4 |
| `http://localhost:5173` at 1280×800 | `… detect --json http://localhost:5173` | 2 | **35 anti-patterns** + 13 advisory. The plain-text run reported 36: `blinking-cursor` appears only while the h1 is typing |
| `http://localhost:5173` at 390×844 | `… detect --json --viewport 390x844 http://localhost:5173` | 2 | **24 anti-patterns** + 10 advisory |

### Rule counts (URL scans)

| Rule | 1280 | 390 | Verdict |
|---|---|---|---|
| undersized-ui-text | 20 | 7 | Confirmed: `.cert-card__skill-tag` 9 px, `.cert-card__credential-id` 10 px. Repeats come from the 3× cloned cert track |
| low-contrast | 9 | 7 | Confirmed: role-num 2.2:1, role-line 01 2.5:1 (4.1:1 at 390), skill-pill--featured 3.8:1, OSS pill 3.8:1, footer-col__title 3.9:1, footer placeholder 3.7:1, copyright 2.6:1. **False positive:** `.hero-watermark-row` 1.3:1 (decorative, `aria-hidden`). Footer-logo "AVR" 1.2:1 is decorative but not `aria-hidden` |
| tiny-text | 2 | 2 | Confirmed: `.location-text` and `.scholar-ladder__subtitle` 11 px |
| marquee | 2 | 2 | Confirmed: `.marquee-text` (has aria-hidden, hover pause, reduced-motion off) and `.certifications-track` (pause on hover/focus only) |
| nested-cards | 1 | 1 | Confirmed: `.scholar-ladder` inside `.timeline-card` |
| pulsing-dot (**error**) | 1 | 1 | Confirmed: `.location-pulse`, decorative infinite pulse |
| blinking-cursor | (1 text run) | 1 | Confirmed but transient: `.typewriter-cursor` is removed 1 s after typing |
| *advisory* bounce-easing | 10 | 7 | Confirmed: `cubic-bezier(0.34,1.56,0.64,1)` on card transforms |
| *advisory* low-contrast | 3 | 3 | Borderline: timeline period 4.48:1, education badge 4.2:1, disabled cert button 4.4:1 (disabled is exempt) |

### src/ advisories

- Values were spot-checked and are correct.
- `Certifications.tsx:29,33,37` (#FF9900, #76B900, #0A84FF) are third-party brand colours, so **not drift**.
- All 76 design-system-* notes are measured against the new, inferred DESIGN.md. Treat them as low-weight.

**Phase 4 baseline:** detect `src/` = **0** anti-patterns / 80 advisory; URL at 1280 = **35** / 13; URL at 390 = **24** / 10.

Raw outputs are copied into `audits/`: `impeccable-detect-src.json/.txt`, `impeccable-detect-url.json/.txt`, `impeccable-detect-url-390.json`.

---

## Run notes

- **Critique:** dual-agent. A was interrupted by the account usage limit and resumed from its saved state, so its review is complete.
- **Assessment A side effect:** it left `localStorage.theme='light'` on the localhost:5173 dev origin. That's browser-only; no files changed.
- **Overlay:** blocked by the page CSP and not bypassed. The live server was stopped with `--keep-inject`; no project file changed.
- **Snapshot persistence** (`critique-storage write`, `audit-storage write`) was **skipped**, because it would write `.impeccable/` files into the project and this phase is report-only.
- **Owner question pending:** Impeccable v4.0.4 (plugin) vs v4.13.8 (project). This run used the project copy, v4.13.8, which `npx impeccable install` just installed, so no update was needed for this run.
