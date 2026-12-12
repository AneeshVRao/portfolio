# Project images: report

Branch `design/illustrations`. Plan: [ILLUSTRATIONS-PLAN.md](ILLUSTRATIONS-PLAN.md). Date: 2026-12-12.

Goal: every project card gets a consistent, honest image. Real output first; generation only where nothing could be captured. The theme is unchanged.

**Result:** all 15 cards have an image.
- 13 are real (11 new captures plus the 2 that were already real: Uktam.ai and Mixxx).
- 2 are generated images you supplied (Dev-Saarathi, Chrono), marked `imageKind: 'illustration'`.
- Every image has an alt text; illustration alts start "Illustration of".
- The "Illustration" tag shows in the project dialog only; you had it removed from the card grid.

Before and after, side by side: [illustrations/before-after.webp](illustrations/before-after.webp).

## Per card

All new images are WebP, 1024×683 (3:2), 24–67 KB. Captures are resized; images with other proportions are padded with their own edge colour, never cropped. Scratch work (clones, virtual environments, logs) stayed outside the repo.

| Card | Before (main) | After | Kind | Source, command, lines |
|---|---|---|---|---|
| Uktam.ai | your Play Store screenshots | unchanged | screenshot | your screenshots |
| ContextCraft | AI render (graph UI) | terminal | screenshot | `contextcraft-py` 0.4.1 from PyPI, pgvector container, shallow clone of `pallets/itsdangerous`. `contextcraft index ./itsdangerous`, then `contextcraft ask "How does TimestampSigner reject an expired signature?" --no-rerank -k 5`. Lines 11–44 of the captured output, verbatim. |
| RiskMesh | none | investigator UI | screenshot | `python -m riskmesh` (held-out F1 0.750), the repo's API and frontend, `/investigator/c_a01695`, at 1440×960 |
| ShabdSetu | AI render (stock faces) | landing page | screenshot | **your file `shabdsetu-raw.png`**: crop 150,84,1530,764; mild levels only (black 25→0, white 251→255, one curve for all channels); flat pad. Faint pad bands are visible top and bottom. |
| Dev-Saarathi | AI render | VS Code panel mock | **illustration** | **you generated it** (see below) |
| Nexus | AI render (diagram) | terminal, 2 panes | screenshot | `go build` of the repo, 3 local backends, `loadtest -c -n 300 -workers 10 -rate 20`, backend 8082 stopped after 5 s. `nexus` log lines 89–99 (8082 marked down), load-test lines 307–321 (300/300 succeeded) |
| Stratos | none | dashboard | screenshot | repo backend and frontend run locally, local test account, Decision Timeline for StatsBomb match 3869685 (2022 World Cup final, ARG 3–3 FRA). Needed `mcp<2`, frontend on port 8080 (the only port CORS allows), and `tw-animate-css` (missing from its `package.json`). The chat was not used. |
| Mixxx tap-tempo | the repo's own simulation plot | unchanged | screenshot | `results/error_vs_taps_clean_sigma20.png` |
| Humanify | AI render | on-page demo | screenshot | the live site's own "Try This Demo" section after clicking it. The tool itself needs sign-up on the production site, so no account was created. |
| BayesianIMC Core | AI render | waveform | screenshot | the committed VCD, 0–500 ns, 11 signals named as in the VCD, buses in hex |
| Chrono | AI render | landing page mock | **illustration** | **you supplied it** (see below); replaces a terminal capture of the real backtest |
| ProdScrape | AI render | terminal | screenshot | the repo's committed `data/exports/summary_medical_equipment_20251017_215740.txt`, all 28 lines; counts only, no contact details |
| Glyph | AI render (CRT) | the app | screenshot | the repo run locally at 960×640, after its own `clear` and `help` |
| Portfolio | AI render showing a made-up person ("ALEXANDER CHEN") | aneesh.codes hero | screenshot | the live site, 1440 wide (the hero is dark by design) |
| FPGA segmentation | AI render | reference-model output | screenshot | the repo's Python reference model on its generated test images (`brain_01`, `brain_02`): input, mask, overlay. This is not hardware output. |

## Illustrations: references, prompts, and what changed

### Dev-Saarathi
- **Reference:** a Mermaid diagram of the code's real architecture (extension → API Gateway → three Lambdas → DynamoDB, S3, Transcribe, Bedrock Knowledge Base, Nova Pro, Guardrails), from `src/extension.ts` and `backend/lambda_*.py`. The planned prompt is in [illustrations/dev-saarathi.prompt.txt](illustrations/dev-saarathi.prompt.txt).
- **Generation:** `scripts/gen-image.mjs` was refused with HTTP 429 (the key has no Nano Banana 3 quota on the free tier). You generated the image yourself (model and draft prompt not recorded), then ran one edit, [illustrations/dev-saarathi.edit-1.prompt.txt](illustrations/dev-saarathi.edit-1.prompt.txt).
- **Added versus the plan:** a mock of the extension's VS Code panel instead of a redraw of the architecture diagram. Everything visible was checked against the repo: GYAAN/VAANI modes, "Speak Now", 11 languages, ap-south-1, "Apply Code" and the active-file context all exist in the code or README.
- **Fixed by your edit:** an invented "Speak Answer" button (the repo has no text-to-speech), garbled code comments, and a call to an undefined `quick_sort()`.
- **Mark:** you removed Gemini's visible ✦ mark. The "Illustration" tag in the dialog, the alt text and [illustrations/dev-saarathi.json](illustrations/dev-saarathi.json) say it's generated.

### Chrono
- **Supplied by you** and kept at your call ("its alright"). Provenance: [illustrations/chrono.json](illustrations/chrono.json).
- **Added (flagged, not fixed, at your call):**
  - landing-page features the project doesn't have: Sign In, Launch App, "Explore Live Backtest", a v1.4.0-PROD badge, a hosted URL
  - dashboard metrics that contradict the repo's own backtest run on 2026-12-12: Sharpe 1.82 vs −11.05, CAGR 18.4% vs −7.81%, max drawdown −11.8% vs −47.38%
  - small garbled text in the panels
- **Dropped:** the real capture (the Phase 7 audit table from `run_backtest.py`, real market data for 10 tickers, 2018–2025).

## API calls

| What | Calls |
|---|---|
| Nano Banana 3 through `scripts/gen-image.mjs` | 1 (HTTP 429, no image) |
| Image generation run by you | count and model not recorded (Dev-Saarathi draft + 1 edit, Chrono) |
| ContextCraft's own Gemini calls (counted separately) | 144: 142 embedding batches while indexing, 1 question embedding, 1 `gemini-3.5-flash-lite` answer |

The key was read only from `.env.local` (gitignored). ContextCraft got it only in the child process's environment, and its log was redacted. The key was never printed, logged or committed. The credentials scan now catches Google keys and `GEMINI_API_KEY=` values, and prints only `file:line`.

## Code

- `scripts/gen-image.mjs`: a Nano Banana 3 command-line tool using Node's built-in fetch. Model id and request format are from Google's developer docs (`gemini-nano-banana-3`, `POST /v1beta/interactions`). It writes a PNG plus a JSON record of model, date, prompt and reference hashes. 12 tests. It sets `process.exitCode` on failure, because `process.exit()` after a failed fetch crashed Node on Windows (exit 127).
- `Project.imageKind` and `Project.imageAlt`; `projectsSection.illustrationLabel`; the opaque `.project-tag--on-image`; tests in `tests/data.test.ts`.
- No new dependencies.

## Verification

- `npm run build`, `npm run lint`, `npm test` (57 pass) and `npm run test:links`: all pass.
- Code review of the whole branch by a fresh reviewer: ready to merge, no critical or important findings. Two of its minors were re-graded and fixed:
  - The scanner's `import.meta.env` exemption also excused Google keys; it now applies to the old EmailJS/Bearer pattern only (new test, failed first).
  - `dev-saarathi.json` named a model nobody recorded.
  - The other minors are listed under "Known limits and deferred items".
- Screenshots of the Projects grid, the expanded list and the Dev-Saarathi dialog at 390 and 1440, light and dark: [illustrations/screens/](illustrations/screens/). The dialog tag reads in both themes; in dark mode the pill blends into the dark image.
- `impeccable detect` 4.13.8:
  - URL: 17 findings against 48 in [the baseline](impeccable-detect-url.json); source: 22 against 80. No new errors.
  - Three new warnings and advisories (the hero's typewriter cursor, bounce easing on two timeline cards) are in files this branch doesn't touch.
  - Results: [illustrations/impeccable-detect-url.json](illustrations/impeccable-detect-url.json), [illustrations/impeccable-detect-src.json](illustrations/impeccable-detect-src.json).
- Over-engineering audit:
  - `gen-image.mjs` and its tests (−195 lines) only earn their keep if the key gets billing.
  - `SkillPill` and `SectionEyebrow` are one-element wrappers.
  - The image glob still matches PNG and JPG.
  - None of these were applied.
  - Also seen outside its scope: `src/utils/links.ts` hard-codes visitor copy ("PyPI", "Play Store", "Live") outside `src/data/`; that predates this branch.

## Known limits and deferred items

- **16:9 crop.** The images are 3:2 but the card and dialog wells are 16:9 with `object-fit: cover`, so about 8% is cut from the top and bottom. Terminal captures and padded illustrations were made at 16:9 and lose only padding. RiskMesh loses its navigation bar and the "Why:" line, and Stratos loses its header. Fix: re-shoot those two at 1440×810, or fit them inside 16:9 and pad.
- **Terminal title bars** (`$ ./nexus`, `$ cat data/exports/…`) are drawn by the render script, not captured. The runs were on Windows (the Nexus log shows `connectex`). The text below each title bar is verbatim output.
- **Nexus** ran with `-n 300 -rate 20` instead of the plan's `-n 100 -rate 10`, so the load test lasts long enough to show the backend stopped at 5 s.
- **ProdScrape** card copy says it searches IndiaMART, the Indian Trade Portal and DGFT, but its committed run shows the source `exportersindia`. The copy predates this branch; you decide.
- **Screen readers** hear "Illustration" twice in the dialog: once from the alt, then from the tag.
- **Scanner gaps:** it skips `public/`, `index.html`, the root config files and `.txt`, `.html` and `.yml` files. The plan didn't cover these.
- No test pins the scanner's "never echo the key" behaviour.
- `gen-image.mjs` doesn't validate `--aspect` or the `--out` extension.
- Two comments in `src/data/projects.ts` (lines 23 and 46) still describe an illustration as "a redraw of a real diagram" and the tag as shown on the "card and dialog".

## Other notes

- Chrono's own code: its unpinned scikit-learn resolves to 1.10.0, which rejects `LogisticRegression(penalty=…)`. The capture ran with 1.7.2. Its `tests/unit/test_executor.py` fails to import.
- Stratos's own code: an unpinned `mcp` (2.x renamed FastMCP), CORS limited to three ports, and `tw-animate-css` missing from `package.json`.
- A stray untracked `portfolio/` folder (a full copy of the repo, including a `.env.local`) appeared during the work and broke `npm run lint`. It has since been removed.
