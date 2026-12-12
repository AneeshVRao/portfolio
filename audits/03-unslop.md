# 03 · unslop audit and proposed direction

- **Tool:** unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.
  - Installed with `claude plugin install unslop --marketplace heydamir/unslop` as `unslop@heydamir`, user scope, commit `896748a3220f`.
  - `/reload-plugins` is a user-typed slash command and can't be run from inside the agent. The skill was followed directly from its installed `skills/unslop/SKILL.md` and `references/signs.md`, which hold the same instructions `/unslop` loads.
- **Target:** the portfolio at http://localhost:5173. The code is available, so `snapshot.mjs` wasn't needed.
- **Screen evidence:**
  - Hallmark render screenshots in `.hallmark/shots/`: 1280, 1440 and 1920 folds; 1440 and 375 full pages.
  - The Impeccable Assessment A browser pass: 1440 and 390, light and dark.
  - Source greps over `src/`.
- **Scope, per the brief:** steps 1–4 only, the audit and the proposed direction. **STOP.**
  - No passes applied and no files edited.
  - No story video.
  - No image generation: none is available, and it's forbidden by the brief.

---

## 1. Audit: signs found

Each sign has a location and a **Theme?** column. **Theme?** marks whether fixing it would change the palette, fonts, layout system, section order, hero blend or curtain, which DECISIONS.md forbids. Fixes marked "no" stay inside the current look.

### Surfaces and color

| Sign | Where | Theme? |
|---|---|---|
| Colored (accent-tinted) shadows on buttons and cards: `rgba(192,82,10,.15–.35)` | global.css:256, 508, 518, 657, 1186, 1192, 1233, 1611, 1964, 1991, 1996 | **No:** swap for neutral shadows of the same size. Optional polish; the warm cast is subtle |
| Radial color wash behind content (hero spotlight `.hero::after`, defined twice; `.cursor-glow`) | global.css:1877, 1904, 2354; App.tsx cursor state | **No for the duplicate rule** (dead code, about 0.3% visible). The spotlight itself is part of the hero look, so leave it |
| Glass panels: `backdrop-filter: blur()` on the navbar, hero greeting card, location pill and modal backdrop | global.css:124, 359, 1506, 2168 | **[THEME]:** part of the incumbent hero and nav |
| GitHub-green contribution ramp: a second accent hue | tokens.css contrib levels | **[THEME]** |
| Indigo `--color-oss` #6366f1 for the "Open Source" pill: the stock Tailwind indigo-500 | tokens.css; ProjectCard status pill | **Borderline.** It's a status hue; DESIGN.md records it. Owner call |
| Accent used everywhere (eyebrows, numerals, CTA, featured pills, filter, timeline dots, progress bar), so nothing stands out | across components | **[THEME]:** "one accent carries every action" is the documented system |

### Type

| Sign | Where | Theme? |
|---|---|---|
| Headings at weight 900 (7 rules) plus 800 (1) | global.css section heading, watermark, stats | **[THEME]:** Playfair 900 is the identity |
| Too many weights in use: 100, 300, 400, 500, 600, 700, 800, 900 (Hallmark F19 also flags this) | global.css | **Partly.** The stray 100/300/800 could fold into 400/700 without visible change. Owner call; low value |
| Uppercase labels with wide tracking (0.05em): stat labels, eyebrow-like labels, footer column titles, status pills | global.css:178, 487, 629, 865, 1118 | **[THEME]:** eyebrow and label style; Hallmark 54 is also rejected |
| Negative tracking only on display sizes (−1px at 52px, −3px on the watermark) | global.css:54, 331 | Fine. Not a sign |

### Icons

| Sign | Where | Theme? |
|---|---|---|
| **Emoji as icons:** 🎓 💻 🏫 as timeline icons | experience.ts:28, 44, 61 | **No:** swap for Lucide (`GraduationCap`, `Code2`, `School`), which are already installed |
| **Emoji as label decoration:** 🏅 🤖 🧠 🏏 bullets; "🏅 Special Scholar Award Chain" | experience.ts:54-57; Experience.tsx:72 | **No:** drop the emoji (the text stands alone) |
| Issuer icons: inline SVG with brand hex | Certifications.tsx getIssuerIcon | Fine: real brand marks |

### Spacing

| Sign | Where | Theme? |
|---|---|---|
| Off-scale one-offs (Impeccable logged 42 font-size, 11 radius and 23 color literal notes; spot checks found 13px, 11px, 9px text and 26px controls) | global.css | **No:** snap to the 4px grid where invisible. Low priority |
| Big empty band in the first screen: hero text ends at about 270px of 900 (Hallmark 44c/79) | Hero | **[THEME]:** the photo fills that space by design |

### Copy

| Sign | Where | Theme? |
|---|---|---|
| Exclamation marks: `alert('Oops! …')`, `"Thank you! Signed up with…"` | ContactFooter.tsx:44, 75 | **Resolved by DECISIONS.md** (the form becomes a mailto) |
| Greeting headline "Hi, I'm Aneesh" as the h1 | Hero.tsx:51 | **Keep.** On a personal portfolio a greeting is the brand voice; unslop's rule targets app dashboards. Note only |
| Wordy and awkward labels: "For further more projects", "Click here…", "Click Here" | Projects.tsx:117, 201-206 | **No:** plain labels |
| Hype words | none in the copy (only in a code comment, "seamless looping") | Clean |
| Unverifiable or stale claims: 30+ repos, 10+ certs, "500+" fallback, coordinator line, Kubeflow, "Sophomore" | about.ts, experience.ts, About.tsx, Hero.tsx | **No:** DECISIONS.md values. unslop's rule is "ask, and list in the report"; the owner already answered in DECISIONS.md |
| "All Rights Reserved" boilerplate in the footer | ContactFooter.tsx:180 | No: optional trim |

### Components

| Sign | Where | Theme? |
|---|---|---|
| Every control a full pill (nav CTA, buttons, filters, skill pills, eyebrows, status pills) | global.css | **[THEME]:** "pills everywhere" is the documented shape language |
| Nested card: scholar ladder inside a timeline card | Experience.tsx:70 | **No:** flatten into the card, or drop it with the DPS trim |
| "Distinction Award" rendered as a disabled-looking button | Certifications cert link button | **No:** render as a quiet label |
| Stat cards are just numbers | About | Fine. Matches unslop's rule. Stats render "0+" before animating (Impeccable C18) |

### Landing / hero

| Sign | Where | Theme? |
|---|---|---|
| No primary action in the hero (unslop: one primary plus one secondary) | Hero greeting card | **No:** add Resume (primary) and Email me (secondary) pills in the existing card with the existing button styles |
| Image that doesn't blend: on mobile the hero photo keeps `max-width:90vw`, leaving a hard right edge | global.css:289 vs ≤768 rule | **No:** restores the intended blend |
| Floating or parallax elements | none beyond the cursor spotlight | Clean |

### Visuals

| Sign | Where | Theme? |
|---|---|---|
| **AI-looking neon project art** (glowing circuits and brains: Nexus, FPGA, ContextCraft and others) | src/assets/images/projects/*.png | **No theme change, but needs owner assets.** Real screenshots or reports are the fix. No generation (forbidden) |
| A visual on every section (cert thumbnails, project art) | Certifications, Projects | Note only |

### Motion

| Sign | Where | Theme? |
|---|---|---|
| Pulse on a thing that isn't live: `.location-pulse` (infinite) | global.css:1517 | **No:** a static dot. Small; owner call |
| `transition: all` (5×) | global.css:115, 179, 209, 250, 2404 | **No:** name the properties. Invisible change |
| Hover scale on cards and images: `scale(1.04–1.25)` (8×) | global.css:184, 945, 1075, 1097, 1631, 1796, 2145 | **[THEME]** for the card lift feel; image zoom is optional |
| Bouncy overshoot easing `cubic-bezier(0.34,1.56,0.64,1)` on card lifts (4×) | global.css:442, 532, 1029, 1983 | **[THEME]:** part of the motion feel; Impeccable advisory only |
| Infinite marquees (cert track 60s, footer "Contact Me" 14s) | global.css:838, 1577 | **[THEME]** to remove. Accessibility fixes (pause, clones aria-hidden) are not theme |
| Typewriter h1 starting at about 1.8s, blinking cursor | Hero.tsx | No: start with the curtain lift. The curtain itself is fixed |

---

## 2. How much to change

**Light slop → polish mode.** The page has a real brand (burnt orange, Playfair + DM Sans, the blended portrait), and most "signs" are deliberate parts of that identity, which DECISIONS.md fixes. The genuine slop tells are small and local:

1. Emoji icons and bullets in Experience.
2. AI-looking neon project art.
3. A fake-success form with `alert()`s.
4. Awkward labels on the GitHub card.
5. A decorative pulsing dot.
6. `transition: all`.
7. Accent-tinted shadows.

unslop's own rule for this case: *"fix only what the audit found, take the direction from the existing brand … keep the palette, type, layout and visual. Bigger ideas … go into the report as suggestions."* That matches the brief.

## 3. Proposed direction (taken from the existing brand, nothing new)

- **Product:** a 3rd-year ECE student's portfolio that proves, with checkable links, that he ships AI systems, full-stack apps and RTL/FPGA hardware, for recruiters and research leads.
- **Character:** warm, exact, a little bold.
- **World:** a lab notebook on warm paper next to an oscilloscope at night, the existing paper-warm bands and night hero.
- **Moments:**
  1. The blended hero portrait with the name watermark (keep as is).
  2. One hardware proof: the FPGA accelerator's real numbers (144–229×) shown as a real artifact (synthesis report or waveform screenshot, **supplied by the owner**) in place of neon art.
- **Signature:** the numbered role lines (`01 02 03`) are already unique. Reuse that small numeral style only where order means something, and nowhere else.

## 4. Suggestions (not changes; for COMBINED.md to rank)

- Replace the emoji in experience.ts with Lucide icons, and drop the emoji from the bullet text.
- Hero greeting card: add a Resume pill (primary) and an Email me ghost pill (secondary), using the existing classes.
- Neutral shadows in place of accent-tinted ones, and named transitions in place of `transition: all`. Both are visually near-identical.
- Make the `.location-pulse` dot static.
- Project art: real screenshots or reports from the owner. Until then, keep the current images; don't generate any.
- Plain labels on the GitHub card ("More on GitHub", "Open GitHub ↗").

**Stopped here.** No pass has been applied. Per unslop step 4, the direction above needs the owner's approval before any editing; in this workflow that happens through Phase 2 and Phase 3.

---

Part of unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.
