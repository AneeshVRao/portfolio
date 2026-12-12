# 04 · Taste Skill audit

- **Tool:** Taste Skill `design-taste-frontend`, installed with `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`, into `.claude/skills/design-taste-frontend`. Node is v24.15.0.
- **Run:** 2026-12-11, branch `polish/unslop`, `DO_NOT_TRACK=1`.
- **Only the two scripts the brief allows were run.**
  - Not run: `start.mjs deal`.
  - No `assets/` were copied into the project, and `starter.html` wasn't used.
  - The Chrome profile and the crop images went to the session scratchpad, not the project.
  - Raw output was copied to `audits/04-taste.consistency.txt`, `audits/04-taste.copy-lint.txt` and `audits/04-taste.data-copy.md`.

| Command | Result |
|---|---|
| `node .claude/skills/design-taste-frontend/scripts/consistency.mjs http://localhost:5173 --page software --profile <scratch>/chrome --out <scratch>/out` | Exit 0 (the run finished). **498 FAIL, 81 WARN** across 1440/1024/820/768/390 plus a 320 overflow walk. About 15 minutes. |
| `copy-lint.mjs` on the copy in `src/data/*.ts` | copy-lint reads only HTML, MD or TXT. A small extractor (`<scratch>/extract.mjs`) collected the visitor-facing string literals from `src/data/*.ts` (skipping ids, URLs, image keys and status enums) into `audits/04-taste.data-copy.md`: 311 lines, 1,502 words. Then `copy-lint.mjs audits/04-taste.data-copy.md --kind software` gave **1 FAIL, 2 WARN, 2 INFO**, exit 1. |

**Reading the counts.** The consistency gate is built for the kit's own one-screen-per-section landing pages, so most of its FAILs are its house style (the SR "rhythm" checks), not defects. The raw 498 is dominated by repeats:
- 126 scroll-reveal: one per animated element.
- 125 empty-visual: each cert image, ×3 clones, at every width.

Each check is triaged once below.

---

## A. consistency.mjs findings, triaged

### Real defects (no theme change)

| Check | Count | What | Where |
|---|---|---|---|
| text-contrast / contrast | 28 + 4 | White on `#e06820`/`#c0520a` at 3.4:1 (Resume, All, Live and others). The `01` role number in `#8a4216` on `#080808` is **2.72:1**. Role-line text over the photo is 3.6–4.1:1 | navbar CTA, filter, project buttons; hero `.role-num`, `.role-line` |
| forms / field-label | 1 + 1 | The footer form sends nothing (no request, no mailto). The email input has only a placeholder, no label | ContactFooter. **Resolved by the DECISIONS.md mailto** |
| photo-upscale | 6 | `hero-photo.jpg` 433×577 shown at 689×918 (**1.59×**) at 1440 and 588×783 (1.36×) at 1024 | Hero. DECISIONS.md: re-encode at native size; reduce the upscale only if it's visually identical |
| hidden-content | 8 | With no IntersectionObserver callback, 17–39 lines stay at opacity 0 (About, Toolkit and others): content is hidden in the base state | FadeUp / Framer `initial` |
| loop-pause | 2 | Cert track and "Contact Me" marquee still moving after 5 s with no pause control (WCAG 2.2.2) | Certifications, ContactFooter |
| cta | 6 FAIL, 10 WARN | The hero has no button (the nav CTA doesn't count) | Hero greeting card |
| focus-visible | 4 | The focus change is faint on the skip link (1.01:1) and the `AVR` logo (2.78:1); 3:1 is needed | `.skip-link`, `.navbar__logo` focus styles |
| empty-visual | 125 FAIL, 9 WARN | Cert PNGs "never loaded" or "still loading 3 s after on screen". **Mostly a by-product** of `loading="lazy"` on images inside a 3× cloned, translateX marquee in headless sampling. A real browser pass showed no broken images. Real part: each is a **~300 KB PNG for a 220×110 frame**, so they arrive late | Certifications.tsx:98; src/assets/images/certificates |
| tap-size (WARN) | 18 | At 320–390: logo, filter pills, Live/GitHub, Verify, email link, phone reveal, form input under 44 px | various |
| body-size (WARN) | 5 | 10–11 of 14–15 running-text paragraphs at 13–14 px (hero greeting text, timeline bullets) | Hero greeting `p`, `.timeline-card__highlights` |
| cut-text | 6 | "ANEESH" and "VENKATESHA RAO" cut 12 px by the screen edges at 1440 | Hero watermark. **[THEME]**: the watermark is meant to bleed |
| collide | 2 | At 390 and 320 the fixed nav sits over the hero photo at scroll 0 | Hero photo/nav overlap. **[THEME]** (the blend runs under the nav by design) |
| hole / empty-area | 3 + 1 | Experience is 54% empty (alternating spine, one-sided cards); a 176×432 hole in About at 390 | **[THEME]** (timeline layout) for Experience; About at 390 → check during polish |
| nav / nav-covers | 1 + 3 | At 820 the theme toggle sits outside the scrolled nav bar (24–796 px). The scrolled nav is translucent, so text shows through it | Navbar at 820; `.navbar--scrolled` glass. The toggle position is a real bug; the glass is **[THEME]** |
| spill | 4 | `.hero-overlay` runs 218 px (1024) / 77 px (768) past the photo's edge | Hero. **[THEME]**: the overlay is the blend |
| off-grid | 3 | Hero role lines at 40 px, off the 24 px page margin | Hero. **[THEME]** layout |
| run-on (copy) | 1 | The About `h3` runs its first sentence into the grey second part with no stop | About headline. Copy is the owner's; low value |

### Kit house-style checks: rejected as theme or layout changes

These encode the Taste kit's own system (one-screen sections, one container, kit motion, kit moments) and would change the incumbent layout or motion. One line each:
- **section-height (36), one-section (15), one-heading (2), hero-screen (8):** "every section exactly one or two screens tall", which would change the layout system.
- **container-edges (25), row-lines (24), split-pair (2):** "one `.wrap` container with 64–120 px margins and a 12-column split", which would change the layout system and the full-bleed marquee.
- **scroll-reveal (126), scroll-linked (3):** "no fade or rise on scroll" and the hero photo moving with scroll. The FadeUp reveals are the incumbent motion; reduced motion is handled separately (MotionConfig).
- **section-air (7):** "no border lines between FAQ items". FAQ dividers are part of the theme.
- **heading-scale (16):** the h1 is a 22 px script greeting while the h2s are 52 px Playfair. That's the documented hierarchy; changing it would change the hero type.
- **no-visual (16 FAIL, 5 WARN), text-only (5), moment-none (WARN), hero-enter (WARN):** "every section needs a visual or kit moment" and "use the starter's hero entrance". Not doing this: no kit assets, no new decoration.
- **marquee (10):** "a running line cut mid-word". The marquees are part of the theme. Their accessibility (pause, aria-hidden clones) is listed under real defects.
- **nav-family (WARN):** the nav changes when scrolled. That's the incumbent nav.
- **copy-buttons / copy-actions (WARN):** "Resume" isn't a verb ("Download resume" would be). Minor copy; owner call.
- **share-meta (WARN):** no `theme-color` meta. A one-line meta addition (SEO/meta), not theme. **Kept as a real low item.**

### False positives

- **postcode (2):** "ID 25130" is the SIH problem-statement ID in experience.ts:23, not a US ZIP code. That bullet is being rewritten from the resume anyway (DECISIONS.md CA10–12).
- **empty-visual:** mostly lazy-load sampling (see above).

---

## B. copy-lint on `src/data/*.ts`

| Level | Check | Finding | Where |
|---|---|---|---|
| **FAIL** | copy-slop-word | "**state-of-the-art**" in "It utilizes AI4Bharat's state-of-the-art IndicTrans2 models…" | projects.ts (ShabdSetu description) |
| WARN | copy-em-dash | 4 em dashes in body copy (budget 2) | about.ts bio ("— you'll find Verilog…"), others |
| WARN | copy-exclaim | "**Yes!** I am actively looking for summer engineering internships…" | faqs.ts faq-2 |
| INFO | copy-triads | 5 lists of three (about 1 per 300 words): "Empathize, Define, and Ideate", "Python, Go, and Verilog", "Powered by React, TypeScript, and Dexie" | certifications.ts, projects.ts |
| INFO | copy-rhythm | 65 sentences, mean 16.9 words, spread 18.1 | — |

**Copy verdict:** low slop. The one slop word and the exclamation mark are easy wording fixes. Per the brief, any rewrite that touches a factual claim gets flagged for the owner rather than reworded. Also noted, though copy-lint doesn't check facts: the ShabdSetu stack line must come from the resume (DECISIONS.md CA12).

---

## Summary

The real defects the Taste checks add beyond Hallmark and Impeccable:
- Content hidden at opacity 0 until IntersectionObserver fires (no-JS and failed-script paths).
- Faint focus change on the skip link and logo.
- The theme toggle spilling out of the scrolled nav at 820 px.
- The hero photo upscaled 1.59×.
- The `theme-color` meta missing.

Everything else either confirms earlier findings (contrast, the form, marquee pause, the hero CTA, touch targets, small body text) or is the kit's own layout system, rejected as a theme change.

**Baseline for Phase 4:** consistency **498 FAIL / 81 WARN**; copy-lint **1 FAIL / 2 WARN**.
