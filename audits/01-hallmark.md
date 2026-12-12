# 01 · Hallmark audit

- **Tool:** Hallmark v2.0.0 (`nutlope/hallmark`), installed with `npx skills add nutlope/hallmark --agent claude-code` into `.claude/skills/hallmark`.
- **Mode:** `audit` only (`references/redesign.md` § Before: *"audit stops here … changes none of the project's files"*). No stamp written, no theme dealt, no scaffold.
- **Run:** 2026-12-11, branch `polish/unslop`, `DO_NOT_TRACK=1`.

## How it ran

| Step | Result |
|---|---|
| `node .claude/skills/hallmark/scripts/sloplint.mjs src index.html --genre editorial` | **Static tier ran.** `137 FAIL, 30 REFLEX, 43 WARN across 20 file(s)`, exit 1. |
| `… sloplint.mjs http://localhost:5173 --render` (first attempt) | **Didn't run:** at first `puppeteer-core` wasn't installed. |
| `… sloplint.mjs --url http://localhost:5173 --render --genre editorial` (re-run after the owner installed `puppeteer-core@26.1.0` globally) | **Render tier ran.** `9 FAIL, 8 REFLEX, 1 WARN across 0 file(s) and 1 URL(s)`, exit 1. A bare positional URL gives `sloplint: cannot read http://localhost:5173` in this version; `--url` is the documented form. Screenshots: `.hallmark/shots/` (1280×800, 1440×900, 1920×1080 folds; 1440 and 375 full pages), taken after the curtain lifted. Raw: `audits/01-hallmark.render.txt`. See **Render tier** at the end. |
| Genre | Inferred **editorial** (personal portfolio, no keyword for the other genres). |

---

## Floor (never waivable)

Counts are from the static run. "Theme?" marks a fix that would change the palette, fonts or layout system; those are rejected per DECISIONS.md and go to COMBINED.md under *Rejected (theme change)*.

| Gate | Count | Finding | Where | Theme? |
|---|---|---|---|---|
| 48 | 95 | Colour literals outside the token block: `#ffffff` text on accent, navbar glass `rgba()`s, shadows, hero glass, footer whites, `#10b981` location pulse; plus 5 inline hex in `Certifications.tsx:29-67` and `#fff` at `Hero.tsx:127` | `global.css` throughout (81-2416), `Certifications.tsx`, `Hero.tsx` | No. Lift into tokens with the same values. |
| 7a | 22 | Pure `#fff` as a colour outside tokens (one subset of the 48 findings) | `global.css:116,132,135,138,245,386,503,669,762,837,894,913,933,976,977,1077,1185,1231,1316,1718,2375,2416` | **Partly.** Tokenising is fine. *Tinting* white toward the anchor hue is a palette change and is rejected. |
| 10a | 5 | `transition: all` | `global.css:115` `.navbar`, `179` `.navbar__logo`, `209` `.navbar__link`, `250` `.navbar__cta`, `2404` `.filter-pill` | No |
| 67 | 4 | Tracked-caps labels ≤15px | `.role-num :403` (tracked), `.stat-label :482`, `.project-status-pill :1114`, `.timeline-card__badge :2014` (uppercase and tracked) | No: remove the tracking and uppercase, same face and size |
| 33 | 3 | Decorative `<svg>` with neither `aria-hidden` nor a label | `Certifications.tsx:11,22,46` (Google, Meta, IBM marks) | No |
| 6a | 2 | Hero sized in `vh` (mobile URL bar jump) | `global.css:261` `.hero{height:100vh}`, `:288` `.hero-photo{height:85vh}` | No: `svh`/`dvh`, same size |
| 34 | 1 | `overflow-x: hidden` on body (breaks `position: sticky`; the house rule is `clip` on html and body) | `global.css:21` | No |
| 62 | 1 | `.projects-reveal--hidden` sets `opacity:0` at rest and needs JS to show | `global.css:1244` | No. **Dead class** (AUDIT L3), so delete it. |
| 30a | 1 | Emoji as icon | `Experience.tsx:72` "🏅 Special Scholar Award Chain"; also the `icon` emoji in `experience.ts` rendered at `Experience.tsx:31` and the highlight emoji at `experience.ts:54-57` | No |
| 54 | 1 static, 8 judged | Eyebrows: small pill text announcing the heading under it. Static hit: the cert meta line `Certifications.tsx:104`. **Judged:** every `<SectionEyebrow>` (About, Skills, Journey, Projects, Credentials, FAQ) sits over an `<h2>` that already says the same thing. | `SectionEyebrow.tsx`, every section | **Borderline.** The pill eyebrow is part of the current section-head look. Removing it changes the visual system, so it's rejected as a theme change. Hallmark calls this a house rule, not a defect. |
| 19 | 1 static, judged extra | Copy tells: the em dash in `<title>` (`index.html:35`). **Judged:** "Nexus" is on its list of startup clichés, but here it's a real project name (keep). Footer "All Rights Reserved" (WARN, `ContactFooter.tsx:180`) is a stock line. | `index.html:35`, `ContactFooter.tsx:180` | No (copy) |
| 20 | 1 | No Hallmark stamp in the CSS | `global.css:1` | **N/A.** This is a Hallmark build artefact; the project isn't a Hallmark build. Ignore it. |
| 28a | 3 (WARN) | `loading="lazy"` on what it guesses is the LCP image | `Certifications.tsx:94`, `Projects.tsx:263`, `ProjectCard.tsx:41` | **False positive.** The LCP is the hero photo, which already has `fetchpriority="high"` and `loading="eager"` (`Hero.tsx:82-83`). Dismiss. |
| 40 | 11 (WARN) | Text on accent at **3.40:1** | `.navbar__cta`, `.pain__checklist-btn`, `.footer-submit`, `.project-btn--primary`, `.filter-pill--active`, `.skip-link`, the hover states of `.skill-pill--featured`, `.projects-more-btn`, `.cert-card__link-btn` and `.github-more-card` | No: same hue, darker shade on filled buttons (matches AUDIT H8) |
| 41 | 11 (WARN) | "Dark surface sets no text colour" | `.hero`, `.stat-card`, `.project-card`, `.certifications-card`, `.timeline-card`, … | **Mostly false positives.** These cards switch colour through tokens in dark theme (`--text-primary` flips). Real cases: none found in the browser pass. Dismiss, except the footer greys in light theme (AUDIT H8). |
| 58 | 1 (WARN), judged | Hero paragraph is 21 words (the budget is one sentence of 12 words or fewer); the hero has 3 text blocks before any action (greeting card, roles, location) | `Hero.tsx:132-134` | **Layout part rejected.** Trimming the bio copy (CA1 already rewrites it) is fine. Restructuring the hero isn't. |
| 70 | judged | **The fake send.** The contact form answers "Thank you! Signed up with …" to nobody. | `ContactFooter.tsx:38-45` | No. DECISIONS.md replaces it with a `mailto:` link. |
| 63 | judged | Middle-dot meta strings: `{c.issuer} · {c.date}` on every cert card; "Contact Me · " (marquee separator, which Hallmark allows) | `Certifications.tsx:106` | No (copy and markup) |

**Floor verdict:** 137 static FAILs. About 100 are the colour-literal family (48 and 7a), which is one tokenisation task. The real defects underneath are contrast (40), the fake send (70), `transition: all` (10a), unlabeled SVGs (33), `vh` (6a), `overflow-x: hidden` (34) and the tracked caps (67).

## Reflex (waivable with a reason)

| Gate | Count | Finding | Where | Theme? |
|---|---|---|---|---|
| 24b | 28 | Off the 4px spacing scale (3, 5, 6, 7, 10, 13, 14, 18, 22, 35, 45 px) | `global.css:193…2398` (list in raw output below) | **Rejected.** Re-spacing the site is a layout change; Hallmark itself reports 24b as a note at *polish* depth. |
| 38iii | 1 | Accented word: `<strong>` runs in the About headline set in a different weight and colour | `global.css:426`, `about.ts:21-25` | **Rejected.** It's a deliberate typographic device in the current look. |
| 26b | 1 | No `:disabled` styling anywhere | `About.tsx:1` (repo-wide) | No, but the only disabled control is the contact submit, which goes away with the mailto switch. **Moot.** |
| 11 | 4 (WARN) | Same hover lift (translateY plus shadow) on 10 selectors; image scaling on hover in project and cert cards | `global.css:517,1097,1631` | **Rejected** (interaction look) except where it costs nothing: cert-image scale on hover. Optional. |
| 29 | 3 (WARN) | Glass panels: backdrop blur over translucent white or black | `.hero-greeting :359`, `.hero-location-bar :1506`, `.project-modal-backdrop :2168` | **Rejected.** The glass greeting card is part of the hero blend. |
| 74 | 1 (WARN) | Stock Tailwind indigo-500 `#6366f1` as `--color-oss` | `tokens.css:24` | **Rejected** (palette). Note: it disappears for ShabdSetu anyway once its status becomes `shipped`. |
| 65 | judged | "The named look": cream paper, high-contrast serif, terracotta accent | `tokens.css` | **Rejected: this is the chosen theme.** |

## Finish (craft detail, never blocking)

| Check | Finding | Where |
|---|---|---|
| F1 | Straight apostrophes in prose ("Hi, I'm Aneesh", "Things I've Built", "Let's clear them up") | `Hero.tsx:128`, `Projects.tsx:116`, `FAQ.tsx:24`, and in the data files |
| F2 | `...` instead of `…` ("Syncing...", "Fetching...") | `About.tsx:110,118,236` |
| F5 | An icon in a coloured circle ("coin") on the GitHub redirect card | `global.css:1065` `.github-icon-circle` |
| F15 | 5 different column gaps across multi-column sections (80, 32, 64, 40, 28 px) | `global.css` (about-grid, skills, faq-grid, footer-grid, projects) · **layout, rejected** |
| F24 | Hairline border *and* a wide soft shadow on the modal | `global.css:2184` |
| 49 | Long clickable label "Syncing... 500+ GitHub Activity ▼" | `About.tsx:220` (fixed by the "—" decision for 500+) |

## The read (Hallmark's four lines)

- **For:** recruiters and collaborators. The one action is *see the work, then make contact* (resume or email).
- **Works and stays:** the blended hero photo and watermark, the burnt-orange and Playfair system, the project grid with its modal, and the light/dark section rhythm.
- **Reads as generated:**
  - pill eyebrows over every `<h2>` (54)
  - tracked uppercase status and badge labels (67)
  - middle-dot meta lines (63)
  - emoji icons in the timeline (30a)
  - the same hover lift on every card (11)
  - "All Rights Reserved"
- **Broken:**
  - the contact form fakes success (70)
  - white on accent at 3.4:1 (40)
  - `transition: all` (10a)
  - unlabeled decorative SVGs (33)

**Lightest depth that settles it:** *polish* (fix in place: tokens, labels, contrast, states). Only a *full* redesign would settle 54 (eyebrows as a system), 58/6b (hero composition), F15 and 24b (spacing scale) and 65 (the named look), and all of those are out of scope under DECISIONS.md.

---

## Raw output (static tier)

<details>
<summary>sloplint.mjs src index.html --genre editorial (222 lines)</summary>

Full raw text: `audits/01-hallmark.raw.txt`. Grouped tallies:

```
FAIL by gate:  48×95  7a×22  10a×5  67×4  33×3  6a×2  19×1  20×1  30a×1  34×1  54×1  62×1
REFLEX:        24b×28  38iii×1  26b×1
WARN:          40×11  41×11  11×4  29×3  28a×3  F1×3  58×1  19×1  49×1  F2×1  F5×1  F15×1  F24×1  74×1
Total:         137 FAIL, 30 REFLEX, 43 WARN across 20 file(s)
```

</details>

**Baseline for Phase 4:** re-run the same command and compare `FAIL` / `REFLEX` / `WARN` counts against **137 / 30 / 43**.

---

## Render tier

`node .claude/skills/hallmark/scripts/sloplint.mjs --url http://localhost:5173 --render --genre editorial` gave **9 FAIL, 8 REFLEX, 1 WARN**. Only findings the static tier didn't already report are listed here. The static tier's 11 contrast WARNs on white-on-accent are now **confirmed** by computed pixels (3.40:1 on `.skip-link`, `.navbar__cta`, `.filter-pill--active`, `.project-btn--primary`, `.pain__checklist-btn`), so they aren't repeated.

### Floor (render)

| Gate | Finding | Where | Theme? |
|---|---|---|---|
| 40 | **New:** status pills at **3.00:1**: teal `--icon-teal` text on its 12% tint, for "EDUCATION" (`span.timeline-card__badge`) and "SHIPPED" (`span.project-status-pill`). Uppercase 11px, so the 4.5:1 rule applies. | `Experience.tsx:43-48`, `ProjectCard.tsx:52`, `tokens.css:20-21` | No: a darker teal shade for pill text, same hue |
| 40 | **New:** the footer email field's edge is **1.45:1** against the footer (`input.footer-input`), at 1440 | `global.css:897-903` `.footer-form` | **Moot:** the form is removed (DECISIONS.md, contact → mailto) |
| 58 | 750 words on one screen from y≈7100 at 1440 (the screen budget is about 80) | the dense run in the lower page (certification cards and FAQ copy) | **Rejected (layout):** Hallmark itself reports 58 as a note at polish depth; the words are the owner's |

### Reflex (render)

| Gate | Finding | Where | Theme? |
|---|---|---|---|
| 39b | Marketing controls outside 44–52px: `.filter-pill` is **33px** tall; `button.stat-card` (GitHub toggle) is 131px | `global.css:2395-2405`; About stat card | **Partly.** The filter pills are under the 44px comfortable target but above WCAG's 24px minimum. Optional: increase the vertical padding to reach 44px of hit area (same look). The stat card is a card; dismiss. |
| 72 | Text crowds the edge of its box: `div.certifications-card` text sits 4px from (and −4px past) the right edge | `global.css:1599-1640` `.certifications-card` / `.cert-card__body` | No: real overflow of long cert titles; add padding or ellipsis inside the existing card |
| 75 | **Text strains the eye:** `.cert-card__skill-tag` at **9px** | `global.css:1685-1695` | No: 11px minimum for functional text; same style |
| 85 | The page ends on an email sign-up (the footer form) | `ContactFooter.tsx:140-173` | **Resolved by DECISIONS.md:** the form becomes an "Email me" link |
| 44c / 79 | "Hero ends at 270px of a 900px screen; 649px of nothing to the fold": the hero's *text* sits in the top-right card while the photo and watermark fill the rest | `Hero.tsx`, `global.css:261-400` | **Rejected (layout / hero blend).** The empty space is the photo by design. |
| 59 | Smallest gap between sections is 80px (Hallmark wants 120px or more) | section padding `80px 0` | **Rejected (spacing system)** |
| 71 | Heads sit nearer what precedes them than what they head: the About headline `<h3>` has 20px above it and 160px below | `About.tsx:193-194` | **Rejected (layout)**, low value |

### Finish (render)

| Check | Finding | Where |
|---|---|---|
| F19 | 5 font weights in running use (400, 500, 600, 700, 900); Hallmark suggests 3 | `global.css` | **Rejected (type system):** Playfair 900/700 and DM Sans 400–600 are the theme |

**Render tier verdict:**
- Three new real defects: the teal status pills at 3.00:1, the cert skill tags at 9px, and cert titles crowding the card edge.
- One minor touch-target note: filter pills at 33px.
- The rest are layout and spacing opinions about the fixed theme, or are resolved by the mailto decision.

**Baseline for Phase 4:** the render tier is **9 / 8 / 1** (FAIL / REFLEX / WARN), and the static tier is **137 / 30 / 43**.
