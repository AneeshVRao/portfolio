# Combined audit: aneesh.codes (branch `polish/unslop`)

**Sources:**
- **A:** `AUDIT.md` (manual, read-only audit plus code review)
- **H:** `audits/01-hallmark.md` (static and render tiers)
- **I:** `audits/02-impeccable.md` (critique, audit, detect)
- **U:** `audits/03-unslop.md`
- **T:** `audits/04-taste.md` (consistency and copy-lint)

**DECISIONS.md overrides everything below.** Where a tool's fix conflicted with it, the fix was rewritten to match. The superseded fixes are:
- EmailJS secrets → mailto.
- Curtain sessionStorage / removal → curtain unchanged.
- Higher-resolution hero → native 433×577 re-encode.
- "Make ShabdSetu public" → remove `repoUrl`.

**Severity / effort:**
- **P0** blocks the job or is untrue; **P1** is major (WCAG AA or a significant cost); **P2** is minor; **P3** is polish.
- **Effort S** ≤ 30 min, **M** ≤ 2 h, **L** > 2 h.

**Baselines** to re-measure in Phase 4:

| Tool | FAIL | REFLEX / advisory | WARN |
|---|---|---|---|
| Hallmark static | 137 | 30 | 43 |
| Hallmark render | 9 | 8 | 1 |
| Impeccable detect `src/` | 0 | 80 advisory | — |
| Impeccable detect URL @1280 | 35 | 13 advisory | — |
| Impeccable detect URL @390 | 24 | 10 advisory | — |
| Taste consistency | 498 | — | 81 |
| Taste copy-lint | 1 | — | 2 |

Build and lint both exit 0.

---

## 1. Correctness / bugs

| ID | P | Eff | Issue | Fix (within DECISIONS.md) | Found by |
|---|---|---|---|---|---|
| B1 | **P0** | M | The contact form fakes success in production (no EmailJS key), uses `alert()`, and sends nothing | Replace with an "Email me" `mailto:aneeshvrao2017@gmail.com` pill in the same footer style. Delete the form, EmailJS code, `VITE_EMAILJS_*`, the honeypot/rate-limit state and the `alert()`s. Drop `https://api.emailjs.com` from the CSP. Update README. Phone reveal unchanged | A(C1, M14), H(40 field-edge, 85), I(C5, C22, A1), U, T(forms, field-label) |
| B2 | **P0** | S | Repo links return 404: ShabdSetu (private), `nexus-lb`, `product-supplier-scraper` | ShabdSetu: remove `repoUrl`, `status:'shipped'`. Nexus → `AneeshVRao/Nexus`. ProdScrape → `AVR-codes/ProdScrape`. Add an automated link and image check (B13) | A(H2), I(A2) |
| B3 | **P0** | S | Invented "500+" contributions when the GitHub API fails | Show "—" on error, never a made-up figure | A(CA13, L13), I(C4, A20) |
| B4 | P1 | S | The project card's `onKeyDown` swallows Enter on the inner Live/GitHub links; `role="button"` on an `<article>` with links nested inside | Ignore key events from nested links, or make the title a real `<button>` (stretched `::after`) and drop the role from the article | A(H3), I(A12) |
| B5 | P2 | S | Mobile hero photo inherits `max-width:90vw`, leaving a seam on the right at 375/390/768 | `max-width:none` in the ≤768 rule (restores the intended blend) | A(M2), I(C8, A16), U |
| B6 | P2 | S | At 820 px the theme toggle sits outside the scrolled nav bar | Fix the `.navbar--scrolled` container width or wrap at that breakpoint (**verify first**) | T(nav) |
| B7 | P2 | S | The h1 typewriter exposes "Hi, \|" to screen readers and crawlers; the skip link targets `#about` and skips the h1 | Permanent sr-only full phrase; typed span and cursor `aria-hidden`; `<main id="main" tabIndex={-1}>` as the skip target | A(M3) |
| B8 | P2 | S | Theme written to localStorage on first visit, locking out later OS changes; no `color-scheme` | Write only on toggle; follow `matchMedia` while unset; `color-scheme` per `[data-theme]` | A(M7) |
| B9 | P2 | M | The modal focus trap leaks after clicking non-focusable text; the background isn't inert | Native `<dialog>` + `showModal()`, or `inert` on the siblings | A(M6) |
| B10 | P2 | S | "GitHub Activity 2909+" shows the all-time total next to a 1-year "Open Source Activity" panel; the "+" sits on an exact number | One period and one label (copy in data) | I(C19) |
| B11 | P2 | S | ContextCraft's "Live Demo" opens PyPI | Label by link type ("PyPI ↗"), with the label in data | I(C11) |
| B12 | P3 | S | `public/404.html` redirects to `/?p=…`, which nothing reads | A static 404 in the site style linking to `/` | A(M8), I(A22) |
| B13 | P1 | M | **No check that the links and images in `src/data` resolve** (that's how B2 and future dead images happen) | TDD: a node test that imports `src/data/*.ts`, asserts every image key resolves to a file, and curls every repo/live/verify URL expecting 200 (LinkedIn 999 allowed). Required by the brief | A(H2, M12), brief |
| B14 | P3 | S | Stats render "0+" until scrolled into view (no-JS, print and screen readers see 0) | Real value in the markup; animate visually only | I(C18) |
| B15 | P3 | S | `aria-controls="github-contributions-panel"` points at an unmounted element | Point it only when mounted, or keep the panel mounted and hidden | A(L13) |
| B16 | P3 | S | Nav active state stuck on FAQ/Certifications at the page bottom | Treat the last section as active at the bottom (adding a Contact link is an owner call, see O-list) | I(C25) |

## 2. Content accuracy & copy slop (all in `src/data/*.ts`; uncertain facts flagged, not rewritten)

| ID | P | Eff | Issue | Fix | Found by |
|---|---|---|---|---|---|
| C1 | **P0** | S | "Sophomore" (hero bio) and "(2nd Year)" | 3rd year; move the hero bio into `src/data` | A(CA1–2), I(C3, A3) |
| C2 | **P0** | S | Repo count "30+" (×3) and certs "10+" (×2) | **20+** and **13** everywhere | A(CA3–4), I(C3) |
| C3 | **P0** | S | Kubeflow claim with no PR; "Core technical coordinator…" (owner: untrue) | Remove both; keep ImageLab linked to c2siorg/imagelab#256 | A(CA5), I(C3) |
| C4 | **P0** | S | Project years, SIH wording and ShabdSetu stack disagree with the resume | Resume values: ContextCraft 2026, ShabdSetu 2025, Dev-Saarathi 2026; SIH "1,360 Grand Finale teams from 1.4 lakh+"; ShabdSetu stack Firebase (not Clerk) + Whisper + IndicTrans2 | A(CA10–12) |
| C5 | **P0** | S | `public/resume.pdf` is the May version | Replace with `D:\Portfolio\Resume\Aneesh_Rao_NITW_ECE.pdf` | A(H5) |
| C6 | **P0** | M | Uktam.ai missing (experience plus project); RiskMesh, Stratos and Mixxx tap-tempo missing | Write from the READMEs per DECISIONS.md; `TODO(Aneesh): …` comments where a fact is unsettled; Mixxx as "proposed on the Mixxx issue tracker" | A(CA6–9), I(C16) |
| C7 | P2 | S | Copy-lint slop: "state-of-the-art" (ShabdSetu), "**Yes!** I am actively looking…" (FAQ), 4 em dashes (budget 2) | Swap the word for the fact (e.g. "AI4Bharat's IndicTrans2 models"); drop the "!"; em dashes → commas where natural | T(copy-lint), U |
| C8 | P2 | S | Awkward labels: "For further more projects", "Click here…", "Click Here", "Click any card" on touch | "More on GitHub" / "Open GitHub ↗" / "Tap or click"; move them into data | A(L17), I(C21), U |
| C9 | P2 | S | "Distinction Award" shown for any cert without a URL, styled as a disabled button | Show it only for awards, as a quiet label (copy in data) | A(L17), I(C14), H |
| C10 | P3 | S | Certifications subtitle ("product engineering, UX design, quantitative problem solving") doesn't match the list | Match the list (UX, front-end, data science) | A(L17) |
| C11 | P3 | S | ProdScrape described two ways ("e-commerce aggregation" vs "Indian trade portals") | **Flag for owner**: pick one from the repo README | A(CA) |
| C12 | P2 | M | Hard-coded copy in JSX across 12 components (hero bio, contact, nav labels and others) breaks the CLAUDE.md/DECISIONS "all copy in src/data" rule | Move into `src/data/*`, starting with Hero, Footer, Projects and Certifications (the files this branch touches anyway) | A(L-list) |
| C13 | P3 | S | SIH bullet runs 45 words with a team name and "Problem Statement ID 25130" (Taste even reads it as a ZIP code) | Rewrite from the resume wording (part of C4) | I(C16), T(postcode FP) |

## 3. Accessibility

| ID | P | Eff | Issue | Fix | Found by |
|---|---|---|---|---|---|
| X1 | P1 | S | **White on `--accent` #c0520a is 3.40:1** (dark `#e06820` 3.4:1): navbar Resume, active filter, Live, Ask a Question, skip link | Fill these with the **existing** `--accent-hover` shade (#a3440a, ~4.6:1) via a new `--accent-strong` token; dark mode gets its own AA shade. **Owner check: same hue family, one step deeper** | A(H8), H(40 static ×11 + render ×5), I(A4), T(text-contrast) |
| X2 | P1 | S | Light-theme `.skill-pill--featured` text 3.23–3.8:1 | Accent-hover text on accent-light | A(H8), I(A5) |
| X3 | P1 | S | Footer `.footer-bottom` #555 on #0d0d0d 2.6:1; `.footer-col__title` #707070 3.9:1 (light theme uses light-surface tokens on the dark footer) | Footer-scoped `--text-on-dark-muted` | A(H8), I(A6) |
| X4 | P1 | S | Framer Motion ignores `prefers-reduced-motion` except in FadeUp | `<MotionConfig reducedMotion="user">` (DECISIONS allows the curtain to become instant); typewriter and counters start at their final state under reduced motion | A(H7), I(A7) |
| X5 | P1 | S | Cert marquee renders 3× with all clones exposed: 45 `h3`s, 39 Verify tab stops, duplicate SVG pattern id | Clones `aria-hidden="true"` + `inert`; unique pattern id | A(H9), I(C13, A8), T |
| X6 | P1 | M | Marquees move indefinitely with no pause control (WCAG 2.2.2); touch can't hover-pause | One small pause/play button per marquee (cert track; footer "Contact Me" is decorative and `aria-hidden`, so one control or a reduced-motion stop is enough there) | I(C13), T(loop-pause ×2) |
| X7 | P2 | S | Burger has no `aria-expanded`/`aria-controls`; no Escape; stays open after resize; toggles lack `aria-pressed` and share a label | Add them | A(M5), I(C26, A11) |
| X8 | P2 | S | Status pills: teal "SHIPPED"/"EDUCATION" 3.00:1, indigo "OPEN SOURCE" 3.8:1; `.role-num` 2.2–2.7:1 | Darker text shade of the same hue on the same tint; `.role-num` opacity up | H(render 40), I(A13), T |
| X9 | P2 | S | Tiny text: cert skill tag 9 px, credential ID 10 px, location / scholar subtitle 11 px | 11–12 px floor (same font and style) | H(render 75), I(C27, A14), T(body-size) |
| X10 | P2 | S | Touch targets: filter pills 33 px, mobile menu links and Verify 26 px, Live/GitHub small at 320–390 | More vertical padding / hit area to 44 px (looks the same) | H(39b), I(C26, A17), T(tap-size ×18) |
| X11 | P2 | S | Faint focus change on the skip link (1.01:1) and `AVR` logo (2.78:1) | Visible `:focus-visible` ring in the accent | T(focus-visible) |
| X12 | P2 | S | Hero role line 01 (orange on the orange-tinted photo) 2.5:1 at 1280, 4.1:1 at 390 | **Owner check**: keep the orange but add a subtle dark text-shadow, or set the active line white with an orange numeral | I(C6), T(contrast) |
| X13 | P3 | S | Decorative "AVR" footer logo and Experience emoji not `aria-hidden` | `aria-hidden="true"` | A(L17), I(A15) |

## 4. Performance

| ID | P | Eff | Issue | Fix | Found by |
|---|---|---|---|---|---|
| P1 | P1 | S | Two mousemove listeners: `setCursor` re-renders the whole app, plus `elementFromPoint` and rect reads every move; the spotlight is invisible (duplicate `.hero::after`) and `.cursor-glow` sits under the sections | Delete the listeners, state, `.cursor-glow` and the duplicate `::after` (the first, grain rule works again). No visible change | A(H1), I(C35, A9), U |
| P2 | P1 | M | Project images are 1024² PNGs at 0.5–1 MB shown at ~600×338; cert PNGs ~300 KB shown at 220×110 (×3 clones, slow in the marquee) | WebP at display size ×2 (projects ~1200×675 or source-limited; certs 440×220); `decoding="async"`. Same pixels shown | A(H4), I(A10), T(empty-visual WARN) |
| P3 | P1 | S | `hero-photo.jpg` is a PNG renamed .jpg (433×577, 254 KB) | Re-encode as a real JPEG/WebP at **native 433×577**; layout and blend unchanged; reduce the upscale only if invisible | A(H4), T(photo-upscale), DECISIONS |
| P4 | P2 | S | The eager glob ships 15 duplicate cert PNGs plus 2 unused JPGs (~6.5 MB of dead deploy); `dist` is 21 MB | Narrow the glob to `projects/*`; delete the duplicates | A(L8, RH10–12) |
| P5 | P2 | M | The navbar scroll handler runs 8 rect reads and 4 setStates per event; the progress bar animates `width` | IntersectionObserver for the active section; `scaleX` progress | A(M4) |
| P6 | P3 | M | framer-motion is 46.7 KB gz for fades and height toggles | `LazyMotion` + `domAnimation`, same motion | A(M10), I(A21) |
| P7 | P3 | M | 3 Google font families on 2 extra origins; Dancing Script for one heading | Self-host WOFF2 (same fonts), subset Dancing Script, drop the Google CSP origins | A(M9) |
| P8 | P3 | S | `transition: all` (5×); layout-property animations (progress width, curtain `left`, role-line font-size) | Name the properties; use transform where it's invisible | A(L12), U |

## 5. SEO / meta

| ID | P | Eff | Issue | Fix | Found by |
|---|---|---|---|---|---|
| S1 | P2 | M | `og-image.jpg` is 1024×1024, 546 KB; no `og:image:width/height/alt` | Re-crop to 1200×630 under 300 KB **from existing assets only** (no image generation); add the meta tags | A(H6) |
| S2 | P3 | S | No canonical, no `theme-color`; `<meta name="title">` isn't a real tag | Add canonical and theme-color; drop the fake tag | A(L14), T(share-meta) |
| S3 | P3 | S | CSP: `api.emailjs.com` (goes with B1); missing `object-src 'none'; base-uri 'self'; form-action 'self'` | Tighten | A(L14) |
| S4 | P3 | S | JSON-LD lacks `worksFor` (Uktam.ai) and `image` | Add the real facts only | A(L15) |
| S5 | P3 | S | `sitemap.xml` lastmod 2026-05-23 | Today's date | A(L16) |

## 6. Visual slop tells (within the current theme)

| ID | P | Eff | Issue | Fix | Found by |
|---|---|---|---|---|---|
| V1 | P2 | S | Emoji as icons and bullets: 🎓 💻 🏫 timeline icons; 🏅 🤖 🧠 🏏 bullets; "🏅 Special Scholar Award Chain" | Lucide icons (already installed) for the timeline; strip the emoji from the bullet text | U, I(C17), A(L17) |
| V2 | P3 | S | `.location-pulse` loops forever on a non-live dot (Impeccable *error*) | Stop it under reduced motion (keep it otherwise; full removal is listed under Rejected) | I(pulsing-dot), U |
| V3 | P3 | S | Cert card text crowds or overflows the right edge (4 px / −4 px) | Padding or ellipsis inside the existing card | H(render 72) |
| V4 | P3 | S | Hero `h1` and SectionEyebrow styles are inline (`color:'#fff'`), and raw hex sits outside tokens | Classes plus tokens; no visual change | A(L9, L11), H(48 tokens), I(A18) |
| V5 | P3 | S | Nested card: scholar ladder inside the DPS timeline card | Flatten into the card's own surface (visual only; the content trim is an owner call) | I(nested-cards) |

## 7. Repo hygiene

| ID | P | Eff | Issue | Fix | Found by |
|---|---|---|---|---|---|
| R1 | P2 | S | CI runs on end-of-life Node 20, only on push to main | Node 22; `workflow_dispatch`; PR job with lint + build + the B13 test | A(M11) |
| R2 | P2 | S | `.gitignore` `*.png/*.jpg` would drop new public images | Exempt `public/**` image types; ignore `.impeccable/`, `.hallmark/` | A(M12, RH15) |
| R3 | P2 | S | Dead CSS: `.pain-*`, `.method-*`, `.testimonial*`, `.projects-reveal*`, `.cta-button`, `.dark-section`, `.faq-item__panel` (~250 lines) | Delete; keep `.pain__checklist-btn` | A(L3), I(A19) |
| R4 | P3 | S | Duplicate dark-token block; tokens imported twice; dead `manualChunks`; duplicated `STATUS_LABELS` | Delete / dedupe | A(L4–7), I(C30, A23) |
| R5 | P2 | M | CLAUDE.md and README stale (React 18, gh-pages, EmailJS secrets, Method section); AGENTS.md a sed copy; `portfolio-conventions.md` contradicts the code | Rewrite briefly; AGENTS.md → pointer; README drops EmailJS | A(RH2–5), DECISIONS |
| R6 | P3 | S | Unrelated `BRAINSTORM.md`; template leftovers `public/icons.svg`, `src/assets/hero.png` | Delete | A(RH1, RH9–10) |
| R7 | P3 | S | `.agents/` tracked despite the ignore rule; symlinks to another machine | `git rm --cached` | A(RH6) |
| R8 | P3 | M | Pre-push hook can test the wrong server; `test-portfolio.cjs` dark screenshot is actually light | `--strictPort`, or replace with an npm `test` script (B13) | A(M13, RH7–8) |
| R9 | P3 | S | Stale `docs/screenshots` (3 tracked from May); root `screenshots/` 4.5 MB | Untrack, or refresh with the Phase 4 screenshots | A(RH13–14) |
| R10 | P3 | S | **This branch's tool installs** (`.claude/skills/{hallmark,impeccable,design-taste-frontend}`, `.claude/agents/`, modified `skills-lock.json`) and the new `PRODUCT.md`/`DESIGN.md`/`audits/` | Commit `audits/`, `PRODUCT.md` and `DESIGN.md` only. Keep the tool installs and `skills-lock.json` out of the branch (restore it) unless you want them | this run |

---

## Owner calls (not planned unless you approve; real but content or IA decisions)

- **O1** Feature the FPGA accelerator (144–229×) in the top grid; which project gets demoted? *(I C9)*
- **O2** Role line per project (solo/team, what you built). Only where you supply the facts. *(I C10)*
- **O3** Replace the neon/AI-looking project art with real screenshots or reports. Needs your assets; no generation. *(I C12, U)*
- **O4** Trim the DPS high-school card and scholar ladder; split awards (SIH, Olympiad) from the 13 courses. *(I C14, C16)*
- **O5** Cap "featured" skill pills at about 6 of the 20. *(I C15)*
- **O6** Availability dates ("Open to Summer 2027 internships") in the hero or FAQ; rewrite the filler FAQ answers. *(I C23, C24)*
- **O7** Hero actions: a Resume (primary) + Email me pill inside the existing greeting card, using the existing button classes. *(I C2, T cta, U)*. Touches the hero, so it's your call.
- **O8** Domain filters (All / AI / Hardware / Web) in place of the 9 tech-tag filters. *(I C31)*
- **O9** Add a "Contact" nav link. *(I C25)*
- **O10** "Resume" → "Download resume" label. *(T copy-buttons)*

## Rejected (theme change)

1. Change the named look / reinvent the palette or fonts (Hallmark 65).
2. Section heads at 400–500 weight instead of Playfair 900; fewer font weights (U type pass; H F19, F15).
3. Sentence-case all uppercase tracked labels and eyebrows (U; H 54).
4. Drop the pill shape for controls and chips (U details pass).
5. Remove the glass `backdrop-filter` on the nav, greeting card and modal (U; H 29).
6. Recolour the GitHub-green contribution ramp to orange (I C20; U).
7. Replace the indigo "Open Source" hue (H 74). Contrast fixed via X8 instead.
8. Neutral shadows instead of accent-tinted card and button shadows (U).
9. Remove the bounce/overshoot easing on card lifts (I bounce-easing advisory; U).
10. Remove hover scale on cards and images (U).
11. Remove the infinite marquees (cert track, "Contact Me") (I marquee; T marquee). Accessibility handled in X5/X6.
12. Remove the `.location-pulse` animation entirely (I pulsing-dot error; U). V2 handles reduced motion only.
13. Remove scroll-reveal fade/rise animations (T scroll-reveal ×126).
14. Remove the hero photo's scroll-linked motion (T scroll-linked).
15. Make every section exactly one or two screens tall; one-section / one-heading per screen (T SR-1…5).
16. One `.wrap` container and 12-column split lines; full-bleed rows to container lines (T container-edges, row-lines, split-pair).
17. Increase section gaps to 120 px (H 59) or rebalance head spacing (H 71).
18. Fill the hero's empty band / move the hero text to the fold centre (H 44c, 79; T hero-screen; U layout).
19. Stop the watermark bleeding off-screen; show it on mobile (I C7; T cut-text).
20. Keep the hero overlay inside the photo box (T spill) and the nav off the photo (T collide).
21. Hero role lines onto the page margin (T off-grid).
22. Close the Experience "hole" / change the alternating timeline (T hole, empty-area; I C1 partial).
23. Re-order sections so Projects comes earlier (I C1).
24. Remove the FAQ divider lines (T section-air).
25. h1 larger than the h2s (the script greeting is the documented hierarchy) (T heading-scale).
26. A visual or kit "moment" in every section; kit hero entrance (T no-visual, text-only, moment-none, hero-enter).
27. One nav form on scroll (T nav-family).
28. Distinguish the near-identical dark-mode bands (I C34).
29. Curtain sessionStorage / removal (A M1). DECISIONS: keep exactly.
30. The greeting h1 "Hi, I'm Aneesh" → a category headline (T copy-headline; U copy pass).
31. Reduce words per screen to ~80 (H 58).

**False positives dropped:** Taste `postcode` ("ID 25130" is an SIH problem ID); Taste `empty-visual` FAILs (lazy-load sampling of marquee clones; the real part is P2); Impeccable low-contrast on `.hero-watermark-row` (decorative, `aria-hidden`); Hallmark 28a lazy-LCP (the hero is already eager); Impeccable design-system advisories on third-party brand colours in issuer icons.

---

## Top 15

| # | ID | P | Eff | Item | Tools |
|---|---|---|---|---|---|
| 1 | B1 | P0 | M | Contact form → `mailto` "Email me" pill; remove EmailJS, `alert()`, CSP entry, README secrets | A H I U T |
| 2 | C1–C3 | P0 | S | 3rd year; 20+ repos; 13 certs; remove Kubeflow and the coordinator line; ImageLab PR link | A I U |
| 3 | B2 + B13 | P0 | M | Fix the 3 repo links (ShabdSetu shipped/no repo, Nexus, ProdScrape) **plus a test** that every data link returns 200 and every image resolves | A I + brief |
| 4 | C6 | P0 | M | Add Uktam.ai (experience + card), RiskMesh, Stratos and Mixxx tap-tempo from the READMEs, with TODO(Aneesh) flags | A + DECISIONS |
| 5 | C4 + C5 | P0 | S | Resume-sourced years, SIH wording, ShabdSetu stack; replace `public/resume.pdf` | A |
| 6 | B3 | P0 | S | "500+" fallback → "—" | A I |
| 7 | X1–X3 | P1 | S | AA contrast: filled accent buttons via `--accent-strong` (#a3440a, existing shade), featured pills, footer muted text | A H I T |
| 8 | B4 | P1 | S | Project card keyboard: Enter on Live/GitHub follows the link | A I |
| 9 | X4 | P1 | S | `<MotionConfig reducedMotion="user">`; typewriter and counters final under reduced motion | A I |
| 10 | X5 + X6 | P1 | M | Marquee clones `aria-hidden` + `inert`; pause control | A I T |
| 11 | P1 | P1 | S | Delete the mousemove re-render, invisible spotlight and cursor glow | A I U |
| 12 | P2 + P3 + P4 | P1 | M | Images: WebP at display size, hero re-encoded at native 433×577, drop the 6.5 MB of duplicates | A I T |
| 13 | B5 | P2 | S | Mobile hero photo seam (`max-width:none`) | A I U |
| 14 | X7–X11 | P2 | S | Burger ARIA/Escape; status-pill contrast; 9–11 px text floor; 44 px touch targets; focus ring | A H I T |
| 15 | V1 + C7 + C8 | P2 | S | Emoji → Lucide icons; copy slop ("state-of-the-art", "Yes!", "For further more projects", "Click Here") | U T I A |

**Two items need a yes or no from you even inside the top 15:**
- **#7:** filled accent buttons move from `#c0520a` to the existing deeper shade `#a3440a`, only behind white text. This is the only way to reach AA with white text short of changing the text colour.
- **#14 / X12:** the hero role-line contrast fix (a text-shadow, or white text with an orange numeral).
