# REFINE: design refinement within the current theme (branch `design/refine`)

Written 2026-12-12. This is Phase 1 (evaluate). **No source files were edited.**

**Goal:** make the page look deliberate and finished, not different. The theme stays as it is: the burnt-orange palette, Playfair Display + DM Sans + the Dancing Script greeting, the blended hero photo, light/dark, the section order and the curtain. `audits/DECISIONS.md` and the **Rejected (theme change)** list in `audits/COMBINED.md` still win. Any finding that touched them was dropped (see §12).

## Sources

| Key | Source |
|---|---|
| **A1** | Impeccable critique, Assessment A: Hero (+nav), About, Toolkit, Experience. Isolated sub-agent. Screenshots at 390/768/1440, light and dark, measured with `getComputedStyle` and `document.fonts` |
| **A2** | Impeccable critique, Assessment A: Projects (+dialog), Certifications, FAQ, Footer. Isolated sub-agent, same method |
| **B** | Impeccable critique, Assessment B: `impeccable detect` on `src/`, the URL at 1280×800 and at 390×844. The browser overlay was blocked by the page's CSP, as expected (`script-src` in index.html). No headers were stripped |
| **U** | `/unslop` audit and direction only (§11). No passes, no visuals, no story video |
| **H** | Hallmark `sloplint --before` (render tier), including the render items not reviewed last time (§1) |

Severity is **P0** blocking or untrue, **P1** major, **P2** minor, **P3** polish. **Cmd** is the one Impeccable command that does the item: `typeset`, `layout`, `quieter`, `bolder`, `clarify`, `adapt` or `polish`. "**rules**" marks a breach of `CLAUDE.md` or `.claude/rules/*` (inline layout styles, raw hex, accent fill behind white text).

---

## 0. Baselines (the "before" for Phase 3)

`main` @ `3623a77` is the merged polish/unslop final state. The numbers below are re-measured on it, so they *are* the latest polish/unslop figures. The final report's numbers aren't on disk; I searched `audits/` and the earlier session.

| Tool | Now (before refine) | COMBINED baseline (pre-polish) |
|---|---|---|
| **sloplint `--before` record** | **51 links** (34 on the rendered page), **0 fields**, **17 handlers**, **41 headings**, 19 images, 26 controls, 1,146 words; `.hallmark/before.json` | n/a |
| Hallmark static + render (one run) | **126 FAIL / 39 REFLEX / 28 WARN** | static 137/30/43; render 9/8/1 (run separately) |
| Impeccable detect `src/` | **0 FAIL / 74 advisory** (font-size 41, colour 20, radius 10, bounce 3) | 0 / 80 |
| Impeccable detect URL @1280 | **7 FAIL** (1 error + 6 warning) / 11 advisory | 35 / 13 |
| Impeccable detect URL @390 | **5 FAIL** (1 error + 4 warning) / 11 advisory | 24 / 10 |

The URL scans rendered the **dark** theme only; the detector has no colour-scheme flag. After removing false positives and Rejected items, **2 URL FAILs are actionable**: hero `.role-num` contrast (2.7:1) and the typewriter cursor.

The "before" screenshots are `audits/refine-screens/before-{390,768,1440}-{light,dark}.png`, full page.

---

## 1. Hallmark render items not reviewed last time

| Item | Measured now | Verdict | Planned change |
|---|---|---|---|
| **Section spacing** (gaps 80, 161, 160, 160, 161, 177, 80) | Every section is `padding: 80px 0` **as an inline style** (About, Toolkit, Experience, Projects, FAQ). That breaks rules/architecture and can't respond to width: 160px between sections at 390 is 19% of the viewport. Inside sections the gaps disagree: Projects 72/88/32, Certs 64/96, Experience's first card 68 vs 48 elsewhere | Keep 80px on desktop (going to 120 is Rejected #17). **Make it one system:** a `.section` class with a `--section-pad` token, and fix the in-section gaps | G-1, G-2, P-4, C-9, E-10 · `layout` / `adapt` |
| **The 648-word screen** (this run: 308 words from y=7100 at 1440) | A2's visible-word scan, which skips `aria-hidden`/`inert` marquee clones, peaks at **176 words**. The 308–750 counts include the two hidden clone sets, so they're mostly false. The real density is **61 separate text runs in the 342px cert band**, mostly 11px, 6 runs per card | Words per screen stay (Rejected #31). Fix the *object* density | C-3 (drop the ID row, 2 skills per card, 12px floor) · `quieter` |
| **35px buttons** (`a.project-btn`) | Drawn heights are 33–36px and vary within one row (Play Store 36, PyPI 35, Live 34, ghost 35–36, footer "Email me" 33, desktop nav CTA 33). Every one but the nav CTA, the footer email link and "Reveal Phone" already has a 44px `::before` hit area | Taps pass. **The drawn size looks inconsistent and small.** | P-8: one `--control-h` (40px drawn, 44px hit), primary gets `border:1px solid transparent` so every pill matches; H-9, F-2, F-3 · `polish` |
| **5 font weights** (400, 500, 600, 700, 900) | Weights *declared*: 100, 300, 400, 500, 600, 700, 800, 900. Weights *loaded*: DM Sans 300–600, Playfair **700 and 900 only**, Dancing 700. So 100 (cursor) and 800 (logo) render as other weights, and the About headline's 400 and the timeline subtitle's 600 render as 700 | Cutting to 3 weights is **Rejected #2**. Remove only the declarations of weights that aren't loaded (no visual change). The About 400 question is **OC-1** | G-3 · `typeset` |

---

## 2. Global (cross-section, done first)

| ID | P | Change | Cmd | Src |
|---|---|---|---|---|
| G-1 | P2 | Replace the inline `style={{ background, padding:'80px 0' }}` on the About, Toolkit, Experience, Projects and FAQ sections with `.section` + `.section--light` / `.section--white`. Add `--section-pad: 80px` in tokens.css, and **64px at ≤576**. Same look on desktop | `layout` | H, A1 T-9, rules |
| G-2 | P2 | One head rhythm token set: `--head-gap` (eyebrow→h2 20, h2→sub 12, sub→content 48), used everywhere. Today Experience adds +20 and FAQ overrides to 32. Values don't change, so this isn't the rebalance that #17 rejects | `layout` | A1, A2 |
| G-3 | P3 | Type ramp for small text. Six adjacent sizes (11/12/13/14/15/16) become tokens `--fs-label 12`, `--fs-small 13`, `--fs-ui 14`, `--fs-body-s 15`; 11px stays only for `.role-num` and status pills (detector: undersized-ui-text is already clean). Remove the declarations for unloaded weights (`100`, `800`; the logo already renders 900) | `typeset` | H F19, A2 P-23, B |
| G-4 | P2 | `h2` tracking: the fixed `-1px` becomes `-0.02em`, so it scales. At 768, "Frequently Asked" visibly closes up | `typeset` | A2 Q-7 |
| G-5 | P2 | **Dark-mode hover fills fail AA**: `.skill-pill--featured:hover`, `.projects-more-btn:hover`, `.github-more-card:hover .github-icon-circle` and `.cert-card__link-btn:hover` fill `--accent` (#e06820) behind white, which is 3.40:1. Use `--accent-strong` (CLAUDE.md rule 2) | `polish` | A1 T-4, A2 P-12, C-5, rules |
| G-6 | P3 | Old-style figures in Playfair make numbers read as different sizes ("13" small, "4" sitting low) and make the email address look misspelt. Add `font-variant-numeric: lining-nums tabular-nums` to `.stat-val`; `lining-nums` to `.footer-col__value` and timeline periods | `typeset` | A1 A-3, A2 F-6 |
| G-7 | P3 | Radii back onto the system (cards 20, every chip/control 999): hero greeting 14, stat card 16, modal 24, cert card 16, cert skill tag 4, Verify 8, timeline tag 6 | `polish` | A1 H-6, A-8, E-9; A2 P-22, C-4 |
| G-8 | P3 | `100svh` with a `100vh` fallback on `.hero` (on iOS the URL bar hides the hero's bottom) | `adapt` | A1 H-8 |

---

## 3. Hero (+ navbar on the hero)

**Verdict (A1):** authored. The blended orange portrait, the watermark and the script-typed glass card belong to this site and no other. Phone and tablet lose that composure.

| ID | P | Change | Cmd |
|---|---|---|---|
| H-1 | **P1** | **The greeting card is off-centre at 390** (82px left vs 48px right) and squeezed to 260px at 768, where role 01 wraps. At ≤768: `left:20px; right:20px; max-width:420px; margin-inline:auto`, with `top` unchanged (horizontal only, so not #18) | `adapt` |
| H-2 | P2 | "ECE @ NIT Warangal" appears 3× in 1.2 screens (bio, role 02, About). The bio leads with the work ("I build full-stack web apps and AI tools, and design hardware in Verilog."); role 02 becomes "3rd-year ECE @ NIT Warangal". Same facts | `clarify` |
| H-3 | P2 | The availability line leaves out research. Owner fact: "Open to AI / backend internships and research roles, Jan–Jul 2027" (detail in the FAQ, §14) | `clarify` |
| H-4 | P2 | The card's Résumé link doesn't have the nav CTA's sr-only "(PDF, opens in a new tab)". Reuse the site.ts string | `polish` |
| H-5 | P2 | The mobile menu is a square solid panel under a 999px glass pill bar. Give it a 20px radius and an 8px gap | `polish` |
| H-6 | P2 | `.role-num` contrast is 2.7:1 over the photo (detector, both widths). Opacity 0.6 → 0.85, keeping weight 300 | `polish` |
| H-7 | P3 | The card has 4 text sizes within 3px (14/13/13/12). Location becomes 13 (with G-3); radius 20 (G-7) | `typeset` |
| H-8 | P3 | Navbar theme backgrounds hard-code `rgba(245,241,231)` ≠ `--bg-light`; `.location-pulse` uses raw `#10b981`. Tokens only. The pulse animation is kept (#12) | `polish` |
| H-9 | P3 | Desktop nav CTA draws 33px with no hit-area expansion. Add it to the existing 44px `::before` rule | `polish` |
| H-10 | P3 | The typewriter cursor blinks indefinitely (detector warning, not on the Rejected list). Stop blinking about 2s after typing ends; already static under reduced motion. **Owner call OC-8** | `polish` |

## 4. About

**Verdict (A1):** authored in intent: a big editorial serif statement with orange highlights. The stats are uneven and the panel layout is loose.

| ID | P | Change | Cmd |
|---|---|---|---|
| A-1 | P2 | DESIGN.md says the headline is 400 with 700 highlights, but Playfair 400 has **never shipped** (Google Fonts loaded only 700 and 900 before self-hosting). The heavy look *is* the incumbent. **Default:** keep it, set `font-weight:700` explicitly and correct DESIGN.md. **OC-1** asks whether you want the lighter 400 instead | `typeset` |
| A-2 | P2 | Stat cards are uneven (115/115/132/148px): label wraps, and `.stat-val` is nested inside `.stat-val` on the GitHub card, so its margin doubles. Rename the outer wrapper and stretch the grid rows. Label "Years of consistent coding" → "Years coding" (same fact) | `polish` |
| A-3 | P2 | At ≤768 the stats stack as 4 full-width cards (574px; 720px-wide cards for a 2-digit number). Keep 2 columns down to 390 (saves ~260px) | `adapt` |
| A-4 | P2 | The heatmap shows the last 12 months but the stat shows the all-time total. Add a grid caption "Last 12 months" in about.ts | `clarify` |
| A-5 | P2 | The expanded heatmap is ~690px, left-aligned in a 1150px card, with the legend floating right. Use fluid columns (`grid-auto-columns:1fr`) or centre it | `layout` |
| A-6 | P3 | A 250px dead quadrant under the stats at 1440. Change `.about-grid` to `align-items:center` | `layout` |
| A-7 | P3 | The only sign the GitHub card is interactive is a 10px "▼" glyph. Use `ChevronDown` from icons.tsx; move the inline layout styles (About.tsx:243–258) to CSS | `polish` · rules |

## 5. Technical Toolkit

**Verdict (A1):** interchangeable. Six identical bordered cards of pills; only the palette makes it this site.

| ID | P | Change | Cmd |
|---|---|---|---|
| T-1 | **P1** | **At 390 the section is 2,584px (3.1 screens).** At ≤576: card padding 32→20, pills `8px 14px` at 13px, pill gap 12→8, category gap 40→24. About 35% shorter, same components | `adapt` |
| T-2 | P2 | Six accent ("featured") pills, no legend. Say what the highlight means in `sub`, and replace "A curated selection of frameworks…" with something like "Grouped by layer; highlighted ones are what I use most." **TODO(Aneesh):** confirm the meaning and whether a hardware pill should be featured | `clarify` |
| T-3 | P2 | Hardware & Systems is the 6th card, ~2,200px below the h2 on a phone, though it's half the positioning. Reorder in data so it comes 2nd. **OC-3** (data order only) | `clarify` |
| T-4 | P3 | `.skills-cat__title` is 15/600, 1px above the pill text and outside the label range. Make it 13/600 with `.08em` tracking (the stat-label style) | `typeset` |
| T-5 | P3 | Vercel sits under Frontend (it's hosting) → move it to Cloud. The section has three names (nav "Toolkit", eyebrow "Skills", h2 "Technical Toolkit"); the eyebrow becomes "Toolkit" | `clarify` |
| T-6 | P2 | At ≥1024, 6 full-width cards whose pills fill 30–80% of each row (1,497px). A 2-column category grid with cards and pills unchanged (~800px). **OC-2** (rearranges inside the section) | `layout` |

## 6. Experience

**Verdict (A1):** semi-authored. The spine with icon dots and serif titles is on-brand. Card craft and copy defects make it look unfinished.

| ID | P | Change | Cmd |
|---|---|---|---|
| E-1 | **P1** | **The cards touch the spine.** The wrapper is 616px but the spacer is 536px, so each card's edge sits exactly on x=720 and the 38px dot overlaps the card by 19px. `.timeline-spacer, .timeline-card-wrapper { flex: 1 1 50% }` restores the intended 40px gutter. The alternating layout stays (#22) | `layout` |
| E-2 | **P1** | The sub is untrue now. It says "chronological … and leadership credentials", but the list runs newest-first and the leadership line was removed (DECISIONS). It becomes "Education, the startup I co-founded, and independent work, newest first." | `clarify` |
| E-3 | P2 | Uktam co-founder and Freelance carry the badge "ACHIEVEMENT & WORK" (it drops below the date at 390). Change it to "Work" | `clarify` |
| E-4 | P2 | `.timeline-card__subtitle` is Playfair 14/600, rendered as 700: a cramped bold serif. DESIGN.md puts DM Sans below display. Make it DM Sans 14/500 | `typeset` |
| E-5 | P2 | Bottom-heavy cards (inner bottom 41–49px vs 29 at the top). Add `.timeline-card > :last-child { margin-bottom: 0 }` | `polish` |
| E-6 | P2 | "20+ repos / 13 certs" repeats in the NITW and Freelance cards on top of the About stats. Delete both bullets (the facts stay in About) | `clarify` |
| E-7 | P2 | "2024 — Present" hides the 2028 graduation year (résumé, PRODUCT.md). Change it to "2024 — 2028 (expected)". The NITW description is filler ("Maintaining a consistent academic record…", "embeddable systems"). **TODO(Aneesh):** one concrete line (coursework/lab, CGPA if wanted) | `clarify` |
| E-8 | P2 | At ≤576 the card padding of 28 leaves a ~32-character measure. Make it 20 | `adapt` |
| E-9 | P3 | Uktam bullets end with periods, Freelance bullets don't: make them consistent. The "↗" glyph and inline badge colours move to icons.tsx and modifier classes. **TODO(Aneesh):** name and link the "Zoom-like video conferencing" app | `polish` |
| E-10 | P3 | The first card sits 68px below the sub (48 + 20 padding); everywhere else it's 48. Remove the 20px | `layout` |

## 7. Projects

**Verdict (A2):** mostly authored: real UI screenshots, honest RiskMesh and Mixxx copy. The 12-pill tool filter and the same-weight card wall read as a template.

| ID | P | Change | Cmd |
|---|---|---|---|
| P-2 | **P1** | **At 390 the filters wrap to 5 rows (156px).** The first live button sits ~900px into the section. At ≤576 the pills become one non-wrapping `overflow-x:auto` row with an edge fade (pills unchanged) | `adapt` |
| P-4 | P2 | Gaps disagree: featured→standard 72 (48 + inline 24), rows 32, featured→More 88, More→end 80. Use one 32px grid gap, More `margin-top:40`, and drop the inline `paddingTop` | `layout` |
| P-5 | P2 | A filter with no featured match (Verilog, Other, Tailwind) leaves 105px of dead space. Render the featured grid only when it has items | `polish` |
| P-6 | P2 | The fixed `height:220px` image well crops 3:2 shots to 1.55:1, 3.3:1 or 2.5:1 depending on width (the ShabdSetu heading and the Humanify text get cut). Use `aspect-ratio:16/9` (DESIGN.md already says 16:9); the modal gets the same | `adapt` |
| P-7 | P2 | 769–1024px: featured cards span one 720px column. Use 2 columns from ~700px | `adapt` |
| P-8 | P2 | Buttons draw 33–36px with mixed heights in one row (§1). Use `min-height: var(--control-h)` (40px) and a transparent 1px border on primary | `polish` |
| P-9 | P2 | Double external-link sign ("⧉ Play Store ↗"); the rest are mixed. One convention: leading icon, no "↗" in data. Remove the `.replace(' ↗','')` workaround | `polish` |
| P-10 | P2 | "GitHub" is hard-coded on the card (rules) and the dialog says "Source Code". Use one data string | `clarify` · rules |
| P-11 | P2 | The modal tagline is `--accent` on `--bg-card`: 4.48:1, fails AA. Use `--accent-text` | `polish` |
| P-13 | P2 | RiskMesh (featured, no image) fills its slot with a 54-word block next to image cards. Show the tagline only until there's an image. **TODO(Aneesh):** a real RiskMesh screenshot | `quieter` |
| P-14 | P2 | The "More on GitHub" dashed card's tagline `flex-grow:1` leaves ~400px of empty dashed box. Set `flex-grow:0`, content centred | `polish` |
| P-15 | P2 | The dialog never says what Aneesh did, though several repos are team or teammate-owned. Add a `role` field shown in the dialog meta. Uktam's role is known (DECISIONS); the others are **TODO(Aneesh)** and are omitted until supplied, not invented | `clarify` |
| P-16 | P2 | A filter shows 2 cards plus a "More Projects" button, so it takes two steps. With a filter other than All active, show every match and no More button | `layout` |
| P-17 | P3 | "Tap or click a card for details." leaves "for details." orphaned at 1440. Make it sr-only | `quieter` |
| P-18 | P3 | Marketing register in some descriptions ("Sleek, high-fidelity", "premium glassmorphic dark-theme aesthetic", "utilizing", "engineered"). Rewrite in the RiskMesh/Mixxx plain voice, with no new facts | `clarify` |
| P-21 | P3 | No announcement when a filter changes. Add a visually hidden live region ("4 projects"), copy in data | `polish` |
| P-22 | P3 | Inline layout styles in Projects.tsx (lines 46, 91, 99, 101, 224, 230) move to classes | `polish` · rules |
| P-23 | P3 | 9 sizes, 5 of them within 11–15px. Collapse via G-3 (weights unchanged) | `typeset` |
| P-3 | P2 | The standard grid is 2 columns (DESIGN.md says 3), and standard cards look exactly like featured ones. 3 columns at ≥1025 with a shorter image well. **OC-4** | `layout` |

## 8. Certifications

**Verdict (A2):** a stock Coursera-card marquee. Its accessibility is well done (inert clones, pause, a reduced-motion row).

| ID | P | Change | Cmd |
|---|---|---|---|
| C-2 | P2 | The edge fades cover 300 of 390px on a phone (77%). Use `width: clamp(24px, 8vw, 150px)` | `adapt` |
| C-3 | P2 | **Density:** 6 text runs per card, 11px in 5 roles, and award cards keep a `visibility:hidden` "ID: Placeholder" spacer. Drop the credential-ID row (Verify resolves it), show at most 2 skills, 12px floor, delete the spacer hack | `quieter` |
| C-6 | P2 | On touch, Verify is a 26px drawn pill on a moving track, and nothing tells you it pauses on tap. Draw it at 36px (the 44px hit area exists) and show the pause toggle at `(hover:none)` | `adapt` |
| C-7 | P3 | One section, three names (nav "Certifications", eyebrow "Credentials", h2 "Certifications & Achievements"). The sub opens with "UX design" while the first cards are awards. It becomes "National hackathon finalist and Olympiad medals, plus 13 verified courses in front-end, UX and data science." (existing facts) | `clarify` |
| C-8 | P3 | Long titles truncate at 2 lines; the full title is only in a tooltip (no use on touch). Allow 3 lines | `polish` |
| C-9 | P3 | Asymmetric: sub→cards 64, cards→end 96. Even them out (via G-2) | `layout` |
| C-10 | P3 | Inline Google/Meta SVG paths in Certifications.tsx move to `ui/icons.tsx` (rules/icons). The issuer brand hexes stay (detector false positive, they're brand marks) but become named tokens (rules/styling) | `polish` · rules |

## 9. FAQ

**Verdict (A2):** interchangeable. Boilerplate questions, a filler intro, a generic split layout. The accordion itself is correct.

| ID | P | Change | Cmd |
|---|---|---|---|
| Q-1 | P2 | The 45-word filler intro ("Let's clear them up… feel free to drop me an email directly") is the largest body text in the section. Cut it to one line | `clarify` |
| Q-2 | P2 | Answers are 14px, smaller than the 18px intro, and run ~98 characters a line. Make them 16px with `max-width:62ch` | `typeset` |
| Q-3 | P2 | At ≤1024, "Ask a Question" (mailto) comes before the questions. Order the CTA after the list on stacked layouts | `adapt` |
| Q-4 | P2 | Q1 and Q4 overlap (both list the stack); Q2 asks about freelance and doesn't answer it; nothing about availability or the résumé. Merge Q1 and Q4; answer Q2 as written in the data or drop "freelance". **TODO(Aneesh):** availability dates, location, relocation. **TODO(Aneesh):** FAQ says "Verilog RTL for FPGA simulation" while the FPGA card says "implemented on Nexys 4 DDR". Which is right? | `clarify` |
| Q-5 | P3 | Divider spacing is asymmetric (20 above, 36 below). Make it `gap:0` with 24/24 padding. The dividers stay (#24) | `layout` |
| Q-6 | P3 | Inline styles (FAQ.tsx:24, 31, 52–56) duplicate `.faq-item__icon`. Move them to classes | `polish` · rules |

## 10. Footer / Contact

**Verdict (A2):** the 72px "Contact Me" marquee on night is the page's strongest closing beat. The body under it is generic and its action is weak.

| ID | P | Change | Cmd |
|---|---|---|---|
| F-1 | **P1** | **There's no résumé link at the page end.** Under 1024px the only Résumé link is inside the burger menu. Add a Résumé ghost pill next to "Email me", with the label and href from `site.ts` (an existing link, not new copy) | `clarify` |
| F-2 | P2 | The final CTA "Email me" is the smallest primary on the page (33px, 13px text). The FAQ's CTA is 46/14. Use the same size | `polish` |
| F-3 | P2 | "Reveal Phone Number" is set in Playfair 20/700 like a value, 27px tall, with no control affordance. Make it a ghost pill on dark (44px), and move the inline styles to CSS. The email link gets the 44px hit area | `polish` · rules |
| F-4 | P3 | One mailto, four labels ("Contact Me", "Ask a Question", "Email me", "Send Email"), and the address appears 3× in the footer. Use one label, "Email me", for buttons; the marquee stays "Contact Me" (decorative). Drop the envelope social icon (it duplicates the button) | `clarify` |
| F-5 | P2 | "Want to build something together?" speaks to freelance clients; the primary readers are recruiters and research leads. **TODO(Aneesh):** e.g. "Hiring for summer 2027?" once the window is confirmed. Until then keep the line | `clarify` |
| F-7 | P3 | The `AVR` monogram at 0.08 opacity reads as a smudge between the columns. Raise it to ~0.16 or drop the column. **OC-7** | `polish` |
| F-8 | P3 | At ≤768 the bottom row switches to centred under left-aligned content, and the CTA comes after the contact details. Keep the bottom row left-aligned and put the headline and CTA first on mobile | `adapt` |

---

## 11. Unslop audit and direction (no passes)

**Verdict: light slop → polish mode.** The page has a real brand, and the earlier sweep already removed the loud tells (emoji: none left in `src/`; `transition: all`: none; fake form: gone). What's left:

| Sign (signs.md) | Where | In plan as |
|---|---|---|
| Arbitrary values / inline styles hiding off-scale spacing | 49 `style={{}}` blocks; the layout ones are in About, Experience, FAQ, Projects, Toolkit, Navbar, ContactFooter | G-1, A-7, P-22, Q-6, F-3 |
| Too many sizes on one screen | 11/12/13/14/15/16 all in use | G-3 |
| Uneven padding in sibling cards; groups closer to neighbours than to their own items | stat cards, timeline cards, Projects/Certs gaps | A-2, E-5, P-4, C-9 |
| Numbers in mixed figure styles | Playfair old-style figures in stats and email | G-6 |
| Every element a pill, but some aren't (system drift) | radii 4/6/8/14/16/24 | G-7 |
| A visual on every section that says little | AI-style renders for BayesianIMC/FPGA/Nexus next to real screenshots | **TODO(Aneesh)** real artifacts (no generation) |
| Weak end action | 33px "Email me", no résumé | F-1, F-2 |
| Copy register drift | "curated", "chronological… leadership credentials", "premium glassmorphic" | T-2, E-2, P-18 |

Signs kept by the theme (Rejected): Playfair 900 heads, uppercase tracked labels, pills, glass, accent-tinted shadows, hover lift and bounce, marquees, the pulse dot.

**Direction (from the existing brand, nothing new):**
- **Product:** a 3rd-year ECE student's portfolio proving, with checkable links, that he ships AI systems, full-stack apps and RTL/FPGA hardware, for recruiters and research leads.
- **Character:** warm, exact, a little bold.
- **World:** a lab notebook on warm paper beside an oscilloscope at night: the paper bands and the night hero and footer.
- **Moments:**
  1. The blended hero portrait with the name watermark (unchanged).
  2. The Projects top row of real product screenshots. Refinement protects it: true 16:9 wells, consistent actions, the RiskMesh hole closed.
- **Signature:** the numbered role lines (`01 02 03`). No new signature is added.

---

## 12. Dropped (theme / Rejected / earlier owner decision)

| Finding | Why dropped |
|---|---|
| Role lines overlap the watermark top at 1440; the card sits outside the nav content edge; the empty lower hero band | Rejected #16, #18, #20, #21 |
| Eyebrow→h2 gap larger than h2→sub (inverted proximity) | Rejected #17 (head spacing rebalance) |
| Empty half-columns beside the alternating timeline | Rejected #22 |
| Hover lift on non-clickable cards; bounce easing (14 detector advisories) | Rejected #9, #10 |
| Marquees (detector warnings ×2); pulse dot (detector error) | Rejected #11, #12 |
| Fewer font weights | Rejected #2 |
| Telling the dark FAQ band and footer apart | Rejected #28 |
| Cert marquee → grid | Rejected #11 |
| **Domain filters (All/AI/Hardware/Web)** (A2 P-1) | COMBINED O8 wasn't approved last time; e702631 chose tag filters + LLMs + Other. Listed in OC-5, not planned |
| **Awards out of the marquee into a static row** (A2 C-1) | Reverses ab49258 ("SIH and Olympiad lead the carousel again"). Listed in OC-6, not planned |
| **FPGA project into the featured four** (A1/A2 questions) | The featured four were settled in Task 3 last time. Listed in OC-6 |
| Detector false positives: watermark and footer-logo contrast (`aria-hidden`), issuer brand hexes, marquee clones | Not defects |

## 13. Owner calls (answered 2026-12-12)

- **OC-1** About headline: **keep 700**, fix DESIGN.md.
- **OC-2** Toolkit: **YES**, 2-column category grid at ≥1024 (cards and pills unchanged).
- **OC-3** Hardware & Systems 2nd: **yes**.
- **OC-4** Projects standard grid: **keep 2 columns**.
- **OC-5** Domain filters: **no**.
- **OC-6** Awards row / FPGA featured: **no**.
- **OC-7** Footer `AVR` monogram: **0.16**.
- **OC-8** Typewriter cursor: **stop blinking about 2s after typing**.
- **Correction:** new colour tokens get a `[data-theme="dark"]` override only. The `@media (prefers-color-scheme: dark)` token block stays deleted (R4).

## 14. Owner facts (answered 2026-12-12; use only these)

1. **Availability.**
   - Hero: "Open to AI / backend internships and research roles, Jan–Jul 2027".
   - FAQ: "Available Jan–Jul 2027: remote from January, remote or on-site from May. Open to relocating."
   - Footer headline (F-5): "Hiring for Jan–Jul 2027?"
2. **Featured pills** mean "what I use most" (stated in the Toolkit sub).
   - Set: Python, LLMs, RAG, FastAPI, PostgreSQL, Docker, Verilog. The featured-skills test cap is 9.
   - *Not applied, reported:* "FPGA / Vivado" and "Embedded C" aren't existing pills. "FPGA" and "Xilinx Vivado" exist separately, and there's no Embedded C.
3. **NITW card.** No Honors or Minor. Description: "Relevant coursework: Data Structures, Digital System Design, Digital Circuit Design, Signals and Systems, Probability and Stochastic Processes, Digital Signal Processing, Microcontrollers, Data Networks."
4. **Video-conferencing bullet:** unchanged. The repo is private, so there's no link.
5. **Roles** (P-15, dialog meta):
   - ShabdSetu: "Team co-lead; led the web app".
   - Dev-Saarathi: "Duo project; helped in the distributed backend (AWS Lambda, Bedrock, DynamoDB, S3) and the extension's packaging and release".
   - Stratos: "Duo project".
   - Uktam: from DECISIONS.md.
   - Others: no role.
6. **Images:** real artifacts first. **No image generation in this run.** The final report lists every card without a real image or with an AI-style render. RiskMesh stays tagline-only.
7. **FPGA:** simulated and implemented on the Nexys 4 DDR board. The FAQ and the FPGA card must agree.
