---
name: Aneesh Venkatesha Rao — Portfolio
description: Editorial single-page portfolio in warm paper, near-black and burnt orange, with a blended photographic hero.
colors:
  burnt-orange: "#c0520a"
  burnt-orange-deep: "#a3440a"
  burnt-orange-dark-mode: "#e06820"
  ink: "#1a1a1a"
  ink-secondary: "#555555"
  ink-muted: "#707070"
  paper-warm: "#f5f0eb"
  paper-white: "#ffffff"
  paper-card: "#faf9f7"
  night: "#0d0d0d"
  night-dark-mode: "#080808"
  teal-signal: "#1a7a6a"
  indigo-oss: "#6366f1"
typography:
  display:
    fontFamily: "Playfair Display, serif"
    fontSize: "clamp(32px, 5vw, 52px)"
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: "-1px"
  watermark:
    fontFamily: "Playfair Display, serif"
    fontSize: "clamp(64px, 12vw, 160px)"
    fontWeight: 900
    letterSpacing: "-3px"
  headline:
    fontFamily: "Playfair Display, serif"
    fontSize: "clamp(22px, 3.2vw, 36px)"
    fontWeight: 700
    lineHeight: 1.4
  stat:
    fontFamily: "Playfair Display, serif"
    fontSize: "44px"
    fontWeight: 900
    lineHeight: 1.1
  title:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "20px"
    fontWeight: 700
  body:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "clamp(15px, 2vw, 18px)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "13px"
    fontWeight: 600
  script:
    fontFamily: "Dancing Script, cursive"
    fontSize: "22px"
    fontWeight: 700
rounded:
  pill: "999px"
  card: "20px"
spacing:
  gutter: "24px"
  section: "80px"
  card: "28px"
components:
  button-primary:
    backgroundColor: "{colors.burnt-orange}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.burnt-orange-deep}"
  button-ghost:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 18px"
  chip-skill:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  card-project:
    backgroundColor: "{colors.paper-card}"
    rounded: "{rounded.card}"
  card-timeline:
    backgroundColor: "{colors.paper-card}"
    rounded: "{rounded.card}"
    padding: "28px"
---

# Design System: Aneesh Venkatesha Rao — Portfolio

<!-- Written by /impeccable document (scan mode) on 2026-12-11 from src/styles/tokens.css and src/styles/global.css. The qualitative names below (North Star, colour names) are inferred from the incumbent look; the owner hasn't confirmed them. This records the current system and doesn't change it: DECISIONS.md fixes the theme. -->

## Overview

**Creative North Star: "The Warm Lab Notebook"** (inferred)

The page reads like an editorial spread written by an engineer. A dark cinematic hero (the portrait blended into a burnt-orange gradient, the full name as a giant Playfair watermark) gives way to alternating warm-paper and white bands. Heavy serif display type sits over calm sans-serif body copy. One warm accent carries every action. Dark mode swaps the paper bands for near-black and brightens the orange; the structure doesn't change.

**Key Characteristics:**
- One accent (burnt orange) carries every primary action and active state.
- High-contrast serif display (Playfair 900) against DM Sans body.
- Sections alternate between paper-warm and white bands; the hero and footer are night.
- Pill controls everywhere; 20px rounded cards.
- Motion is spring-based scroll reveals plus a one-time curtain.

## Colors

A warm neutral paper, near-black night and a single burnt-orange signal; teal and indigo appear only as status hues.

### Primary
- **Burnt Orange** (#c0520a): primary buttons, active filter pills, the nav CTA, the progress bar, links on hover, timeline accents. Dark mode uses **#e06820**.
- **Burnt Orange Deep** (#a3440a): the hover state of filled accent controls.

### Neutral
- **Ink** (#1a1a1a), **Ink Secondary** (#555555), **Ink Muted** (#707070): text tiers on paper. In dark mode they become #f0ece6, #a09890 and #9b948d.
- **Paper Warm** (#f5f0eb): alternating section bands; also `--text-on-dark`.
- **Paper White** (#ffffff), **Paper Card** (#faf9f7): white bands and card surfaces.
- **Night** (#0d0d0d): hero, curtain and footer.

### Status
- **Teal Signal** (#1a7a6a): "Shipped" and "Education" badges.
- **Indigo OSS** (#6366f1): the "Open Source" status pill.

**The One Signal Rule.** Burnt orange is the only accent; status hues appear only inside small pills.

## Typography

**Display font:** Playfair Display (700/900), serif. It does the editorial heavy lifting.
**Body font:** DM Sans (300–600), sans-serif. It's neutral and legible.
**Script:** Dancing Script 700, used once, for the hero greeting.

### Hierarchy
- **Watermark** (900, clamp 64–160px, −3px): the hero name only, at about 10% opacity.
- **Display** (900, clamp 32–52px, −1px): section `<h2>`s.
- **Headline** (700, clamp 22–36px, 1.4): the About statement; the `<strong>` runs differ by accent colour. Playfair is self-hosted at 700 and 900 only, and 700 is what has always rendered (owner, 2026-12-12).
- **Stat** (900, 44px): counters.
- **Title** (DM Sans 700, 20px): card titles.
- **Body** (DM Sans 400, clamp 15–18px, 1.6, max 600px measure): section intros and copy.
- **Label** (DM Sans 500–600, 11–14px): nav, pills, badges.

## Layout

- The container is capped at 1200px with 24px gutters; sections use 80px vertical padding.
- Breakpoints: 1024, 992, 768 and 576 (max-width) and 769 (min-width).
- Section order is fixed: Hero, About, Toolkit, Experience, Projects, Certifications, FAQ, Contact.
- Grids: About is 2 columns (statement and stats); Projects has 2 featured columns plus 3 standard columns behind "More Projects"; Experience is a centred-spine alternating timeline; Certifications is a full-bleed marquee.

## Elevation & Depth

Light ambient elevation: cards rest at a barely-there shadow and lift on hover.

**Shadow vocabulary:**
- `0 4px 12px rgba(0,0,0,0.02)`: card rest.
- An accent-tinted hover shadow, `rgba(192,82,10,0.06)`: card hover.
- `0 4px 14px rgba(192,82,10,0.2)`: filled accent buttons.
- `0 … rgba(0,0,0,0.4)`: the modal.

The glass panels (`backdrop-filter`) are the hero greeting card, the location bar, the navbar when scrolled and the modal backdrop.

## Shapes

- Pills (999px) for every control, chip and tag.
- 20px radius for cards (project, timeline, stat, certification, modal).
- The hero photo has **no** border, radius or shadow; it dissolves through a radial `mask-image`.

## Components

- **Primary button** (`.pain__checklist-btn`, `.project-btn--primary`, `.navbar__cta`): a burnt-orange pill with white text and an accent shadow; it lifts on hover.
- **Ghost button** (`.project-btn--ghost`, `.projects-more-btn`): a transparent pill with a strong border; it fills with accent on hover.
- **Skill pill** (`.skill-pill`, `--featured`): bordered pills; the featured ones are accent-tinted.
- **Filter pill** (`.filter-pill`): a ghost pill, filled with accent when active.
- **Project card** (featured and standard): a 16:9 image well, a status pill plus year, title, tagline, tags and the Live/GitHub actions. It opens a modal.
- **Timeline card:** a period and type badge, title and subtitle, highlights and tags, on an alternating spine.
- **Certification card:** an image well, an issuer icon with the date, title, an ID and up to 3 skill tags, and a "Verify" button. It runs in an infinite marquee.
- **Section eyebrow:** a small bordered pill above every `<h2>`.
- **Signature: the hero.** A blended portrait, a two-row watermark, a glass greeting card with a typewriter script heading, numbered role lines, and a location pill.

## Do's and Don'ts

### Do:
- **Do** reference colours only through `tokens.css` variables (`var(--accent)` etc.), with a dark override for every new token.
- **Do** keep every control a 999px pill and every card at a 20px radius.
- **Do** use Playfair 900 for section heads and DM Sans for everything else.
- **Do** keep the hero photo borderless and blended through `mask-image`.

### Don't:
- **Don't** add a second accent hue, gradient text or Tailwind.
- **Don't** add a border, radius or shadow to the hero photo, or change its `mix-blend-mode`.
- **Don't** change the section order or the light/dark band rhythm.
