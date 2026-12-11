# Product

<!-- impeccable:product-schema 1 -->

<!-- Written by /impeccable init on 2026-12-11 from README.md, CLAUDE.md, DECISIONS.md, src/data/*.ts and the resume (D:\Portfolio\Resume\Aneesh_Rao_NITW_ECE.pdf). The owner said to answer from those files and ask only if something was truly unknown; no interview round was run. Facts marked (inferred) come from the repo, not from the owner. -->

## Platform

web

## Users

- **Primary:** recruiters, hiring managers and research leads evaluating Aneesh Venkatesha Rao for summer engineering internships and research roles in hardware/AI systems (from `src/data/faqs.ts`, "actively looking for summer engineering internships, research opportunities in hardware/AI systems"). They usually arrive from the resume, LinkedIn or GitHub, skim on a laptop or phone, and want proof of real, shipped work quickly. (inferred: device and arrival path)
- **Secondary:** potential freelance clients and open-source or hackathon collaborators (`faqs.ts`, `experience.ts`).

## Product Purpose

A single-page personal portfolio at https://aneesh.codes. It shows who Aneesh is (3rd-year B.Tech ECE at NIT Warangal, 2024–2028), what he has built, and how to reach him. Success means a visitor opens a project's live demo or source, downloads the resume, or emails him.

## Positioning

He works at the intersection of AI/LLM systems, full-stack web and hardware (Verilog, FPGA, HLS), and has repos in all three. He also co-founded an Indic AI startup (Uktam.ai, Aug 2026 – present), and was a Smart India Hackathon 2025 national finalist.

## Operating Context

- Visitors cross-check claims against GitHub, LinkedIn, Coursera verification links, PyPI and live demos, so every claim and link must hold up.
- The resume PDF (`public/resume.pdf`) is a companion document and must match the site.

## Capabilities and Constraints

- Stack: Vite + React 19 + TypeScript + Framer Motion, plain CSS with tokens (`src/styles/tokens.css`), Lucide icons. No Tailwind, no state library.
- Deploy: GitHub Actions → GitHub Pages, custom domain `aneesh.codes`.
- Sections: Hero, About (stats plus a GitHub contributions heatmap from `github-contributions-api.jogruber.de`), Technical Toolkit, Experience timeline, Projects (featured and standard grid plus a modal), Certifications marquee, FAQ, Contact footer.
- **All copy lives in `src/data/*.ts`.** Components hold no copy.
- Contact is a plain `mailto:` link (DECISIONS.md). There's no form backend.
- Light and dark themes; the theme choice is stored in localStorage.
- Analytics: Plausible.

## Brand Commitments

- **The current look is fixed** (DECISIONS.md, "No theme change"): burnt-orange accent, Playfair Display and DM Sans (plus Dancing Script for the greeting), the blended hero photo with the ANEESH / VENKATESHA RAO watermark, the light/dark modes, the section order and layout, and the loading curtain with the "AVR" monogram.
- Voice: first person, plain and direct. Never invent numbers, roles or achievements.

## Evidence on Hand

- Real projects with repos or live links in `src/data/projects.ts`. New entries are Uktam.ai, RiskMesh, Stratos and the Mixxx tap-tempo study, written from their READMEs.
- 13 verifiable Coursera certificates (Google, Meta, IBM), SIH 2025 national finalist, Olympiad awards.
- ImageLab merged PR: https://github.com/c2siorg/imagelab/pull/256
- Absent, so don't fabricate: testimonials, client logos, user counts, traffic numbers, and any Kubeflow or Mixxx merged contribution.

## Product Principles

1. Every claim is checkable, and every link resolves.
2. The work leads: a visitor should reach a real project within one scroll.
3. Honest numbers only, kept in sync with the resume and GitHub.
4. Polish within the existing identity; correctness over novelty.

## Accessibility & Inclusion

WCAG 2.2 AA (inferred from the repo's own rules in `.claude/rules/` and prior a11y commits): keyboard reachable, visible focus, reduced-motion respected, AA contrast in both themes.
