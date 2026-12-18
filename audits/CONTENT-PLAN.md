# Content review: apply approved items — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply the approved CONTENT-REVIEW.md items (as resolved by the owner's answers of 2026-12-18) to the site's data, with tests written first.

**Architecture:** Copy lives in `src/data/*.ts` and `index.html`; `tests/data.test.ts` pins facts. Each task changes tests first (watch them fail), then data. No component, layout or theme changes. Two image changes the owner asked for: a hearing-aid card image from the repo's own plot, and the Chrono illustration removed.

**Tech Stack:** TypeScript data files, node:test (Node 24 type stripping), Pillow for the one WebP conversion.

**Spec:** `audits/CONTENT-REVIEW.md` + the owner's answers in chat (2026-12-18), summarised under Decisions below.

## Global Constraints

- All visitor copy in `src/data/*`; no `TODO(Aneesh)` in `src/`.
- Project images: WebP, 1024×576, ≤150 KB, `imageKind` + `imageAlt` required.
- Banned words in new copy: leveraging, cutting-edge, passionate, seamless, robust, innovative, state-of-the-art, curated.
- Mixxx: "proposed", never "contribut…". The excluded open-source project's name appears nowhere.
- Experience bullets end without a period.
- Commits carry no Claude attribution. Don't push or merge.

## Decisions (owner, 2026-12-18)

| Q | Decision |
|---|---|
| Q1 | SIH: "one of 1,360 Grand Finale teams from 72,165 ideas submitted by 68,766 teams"; drop "1.4 lakh+" and "2,587 institutions" |
| Q2 | "scoped the iOS port" everywhere |
| Q3 | ContextCraft: "finds the right source file 95% of the time on 10 test questions, 3.9 s P50" |
| Q4 | default: "estimated 144–229x" |
| Q5/Q6 | FPGA, BayesianIMC: "I wrote most of the code; the team did the testing" |
| Q7 | Dev-Saarathi role: "Duo project; I worked on the AWS backend (Lambda, Bedrock, DynamoDB, S3) and packaged and released the extension" |
| Q8 | Stratos role: "Duo project; I built the frontend and the ML models" |
| Q9 | Hearing aid card, role "Team of 3 (DSP lab); I built the implementation"; real image only |
| Q10 | Coding since 2020 → "6+" |
| Q11/Q12 | Olympiad and DPS award: keep |
| Q13 | R20 applies; video bullet unchanged |
| Q14 | Location stays "Warangal, India" |
| Q15 | ShabdSetu URL: leave as is |
| Q16 | Drop "95%+"; "800 phrases (80 per language)" |
| Q17 | Keep ProdScrape; Mixxx card folded into the open-source bullet |
| Q18 | No Aporia/Atelier |
| Q19 | RiskMesh `in-progress` |
| Q20 | YC Top 50: experience bullet + Uktam description only |
| Q21 | Chrono: real feature-importance plot from the repo. **The repo has no image files** (checked `main` tree, only branch) → card goes imageless; recorded in `audits/illustrations/chrono.json` |
| Q22 | Uktam: `links: [{Website}, {Website source}]`, no `repoUrl` |
| Hero | Positioning Alt 1 as `hero.bio` |

## Review Focus

- Filters: removing Mixxx and adding the hearing aid must keep "only Nexus is Other" → hearing aid carries the shared tag `Python`.
- Imageless Chrono: card and dialog must render without a broken `<img>` (components already guard on `project.image`).
- Link check: new links (Mixxx study in experience, Uktam website source) must be in `collectUrls` and return 200.
- Old SIH figures must not survive anywhere in `src/data` or `index.html` → banned strings `1.4 lakh`, `2,587`.
- Pinned strings the owner set earlier but this pass changes: list them in the report.

---

### Task 1: Tests first

**Files:** Modify `tests/data.test.ts`

- [ ] **Step 1: Update pinned tests** — `mixxx wording` (now checks the freelance bullet + link), `Uktam.ai links` (no repoUrl, two links), `owner-confirmed facts` (SIH chip "Team co-lead; led the web app"), `projects copy … roles` (new role map), `featured projects` unchanged, `IMAGELESS = ['chrono']`.
- [ ] **Step 2: Add `test('content review 2026-12-18 facts')`** asserting: RiskMesh has "80.7%", "66.5%", no "did not beat", status `in-progress`; FPGA has "estimated 144–229x", "Dice of 0.98"; Dev-Saarathi has "10 Indian languages and English" and no "11 Indian"; ContextCraft has "95% of the time on 10 test questions" and "3.9 s P50"; years chrono 2026, glyph 2026, bayesianimc-core 2025; Uktam has "Top 50 of 2,000+", "scoped the iOS port", no "in progress"; ShabdSetu has "800 phrases (80 per language)", no "95%"; SIH text has "72,165" and "68,766"; about stat "6+"; hero bio = Alt 1; roles list; hearing-aid card exists with repo and role; no Mixxx project; freelance title "Independent Projects & Open Source"; index.html description and jobTitle.
- [ ] **Step 3: Extend `banned copy`** with `1.4 lakh`, `2,587`, `curated`, `did not beat`.
- [ ] **Step 4: Run `npm test`** — expected: the new and updated tests FAIL, the rest pass.

### Task 2: Data copy

**Files:** `src/data/{hero,about,projects,experience,certifications,faqs}.ts`, `index.html`

- [ ] **Step 1:** Apply R2–R12, R14–R16, R18–R24, R26, R29, R30 and O1–O8 as resolved by the Decisions table (exact strings in CONTENT-REVIEW.md §6, with Q-answers substituted).
- [ ] **Step 2: Run `npm test`** — expected: all pass except the hearing-aid assertions (Task 3).

### Task 3: Hearing-aid card and Chrono image

**Files:** Create `src/assets/images/projects/c6748-hearing-aid.webp`, `audits/illustrations/c6748-hearing-aid.json`; modify `src/data/projects.ts`, `audits/illustrations/chrono.json`; delete `src/assets/images/projects/chrono.webp`, `src/assets/images/projects/mixxx-tap-tempo.webp`.

- [ ] **Step 1:** Convert `results/phase4/p4_board_vs_python.png` (repo, 850×424) to 1024×576 WebP, scaled to width, padded white top/bottom, not cropped.
- [ ] **Step 2:** Add the card (id `c6748-hearing-aid`, year 2026, status `open-source`, tags `['C', 'DSP', 'TI C6748', 'Python', 'MATLAB']`, `imageKind: 'screenshot'`).
- [ ] **Step 3: Run `npm test`** — expected: all pass.
- [ ] **Step 4: Commit** tests + data + images.

### Task 4: Off-site text

- [ ] Write `audits/OFFSITE-EDITS.md`: final text for L1–L12, H1–H12 and the résumé (SIH, Dev-Saarathi, ContextCraft). Commit.

### Task 5: Verify and review

- [ ] `npm test`, `npm run lint`, `npm run build`, `npm run test:links` — all pass.
- [ ] Screenshots of changed sections at 390 and 1440, light and dark (scratchpad, not committed).
- [ ] Code review of the full diff; `/ponytail:ponytail-audit`.
- [ ] Report; don't push or merge.
