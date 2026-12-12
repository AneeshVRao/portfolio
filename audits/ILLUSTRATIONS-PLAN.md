# Project Images Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every project card gets an image that is either a real capture of the project or a clearly labelled illustration redrawn from a real diagram of its code. The theme doesn't change.

**Architecture:** First, real captures, made by scratch scripts (puppeteer-core + Chrome, Pillow) that are not committed. Then Nano Banana 3, only for the cards with nothing to capture, through one committed script (`scripts/gen-image.mjs`). `Project` gains `imageKind` and `imageAlt`. Cards and the dialog show an "Illustration" tag (the text lives in data) when `imageKind === 'illustration'`.

**Tech Stack:** Node 24 (fetch, `node:util` parseArgs, `--env-file`, `node:test`), global `puppeteer-core` + installed Chrome, system Python 3.12 + Pillow (already used for WebP in REFINE-PLAN), Docker (pgvector for ContextCraft), Go (Nexus).

**Spec:** the owner's brief of 2026-12-12 (in the session), `audits/DECISIONS.md`, `CLAUDE.md`, `DESIGN.md`.

## Global Constraints

- Branch `design/illustrations`. `DO_NOT_TRACK=1` set in every shell that runs npm, pip, go or the scripts.
- No new dependencies in `package.json`. Scratch work lives in `C:\Users\ankit\AppData\Local\Temp\claude\s\866358000475\scratchpad\img\` and is never committed.
- The key comes only from `.env.local` (`GEMINI_API_KEY`), loaded with `node --env-file=.env.local`. It is never printed, logged, written to a sidecar or committed. Any error text is passed through `redact()` before printing.
- Model: `gemini-nano-banana-3` via `POST https://generativelanguage.googleapis.com/v1beta/interactions`, with headers `x-goog-api-key`, `Content-Type: application/json` and `Api-Revision: 2026-05-20`. Source: aistudio.google.com/docs/image-generation and /docs/models (ai.google.dev redirects there), read on 2026-12-12. The request body is `{ model, input: [{type:"text",text}, {type:"image",mime_type,data}…], generation_config: {thinking_level:"high"}, response_format: {type:"image", mime_type:"image/png", aspect_ratio:"16:9", image_size:"2K"} }`. The image is the first `steps[type=="model_output"].content[type=="image"].data`.
- At most 3 generations per card (1 draft + up to 2 edits), 2K, 16:9, thinking `high`.
- Project images: WebP in `src/assets/images/projects/`, 1024×683 (3:2), ≤150 KB, q80 (lowered in steps of 5 until ≤150 KB). 16:9 illustrations are **padded** to 3:2 with their own background colour, never cropped, so no label is lost. The 16:9 card well crops the padding back off.
- Palette in prompts (from `tokens.css`): accent `#c0520a`, accent on dark `#e06820`, night `#0d0d0d`, warm paper `#f5f0eb`.
- All visitor copy lives in `src/data/*`. Colours come from tokens. AA contrast holds in both themes.
- Never invent: a capture shows only real output. An illustration keeps exactly the components in its reference.
- Don't push or merge.

## Review Focus

1. **The tag sits over a busy image in dark mode.** The "Illustration" tag must stay AA-legible over any image. It gets an opaque token background (Task 3 test: the class uses `--bg-card` + `--text-primary`, not the translucent `--bg-tag`).
2. **The key leaks through an error path.** A 400/403 body that echoes the request, or a stack trace. `redact()` is unit-tested on a string that contains the key (Task 2).
3. **A capture shows someone else's personal data.** Captures use only public repos and test accounts made in this session. ProdScrape renders only the run's summary file, never the supplier CSV with names and phone numbers.
4. **A terminal render quietly edits output.** Each terminal image is one contiguous slice of the captured stdout file, and the slice's line range is recorded in the final report. Lines too wide are clipped by CSS, never rewritten.
5. **A replaced image keeps an old alt.** Every project with an image must have `imageAlt`. Illustration alts start with "Illustration of" (Task 3 test).

---

## Card list (15 projects)

The survey of every repo changed the list from the brief. Most cards guessed to need an illustration turned out to have real output that can be run or is already committed:

| # | Card | Today | Plan | Kind | Source (real) |
|---|---|---|---|---|---|
| 1 | Uktam.ai | app screens (look real) | **keep**, owner to confirm | screenshot | existing `uktam.webp` |
| 2 | ContextCraft | AI render (made-up UI) | real CLI run | screenshot | `contextcraft-py` from PyPI; `index` + `ask` on `pallets/itsdangerous` |
| 3 | RiskMesh | none (tagline only) | real console | screenshot | `python -m riskmesh` (synthetic benchmark) → FastAPI → `frontend/` preview; ranked queue + one ring's evidence |
| 4 | ShabdSetu | AI render (stock faces) | live site, light, 1440 | screenshot | https://shabdsetu.vercel.app |
| 5 | Dev-Saarathi | AI render | **Nano Banana 3, style master** | illustration | Mermaid diagram of `src/extension.ts` + `backend/lambda_*.py` (below) |
| 6 | Nexus | AI render | real terminal run | screenshot | 3 backends + Nexus + `test/loadtest.go`, one backend killed mid-run so failover shows |
| 7 | Stratos | none | real dashboard if it runs, otherwise illustration | screenshot (fallback: illustration) | local `backend/main.py` (StatsBomb open data, no watsonx needed for `/matches` and `/timeline`) + `frontend/` dev; Decision Timeline tab for a real 2022 World Cup match; local test account |
| 8 | Mixxx tap-tempo | real repo plot | **keep** | screenshot | existing |
| 9 | Humanify | AI render | live site, light, 1440 | screenshot | https://humanify-kohl.vercel.app |
| 10 | BayesianIMC-Core | AI render | waveform from the repo's committed simulation | screenshot | `BayesianIMC_Core.sim/sim_1/behav/xsim/bayesian_imc.vcd` |
| 11 | Chrono | AI render (made-up dashboard) | real backtest terminal output | screenshot | `scripts/run_backtest.py` (yfinance data); fallback `pytest tests/unit` output |
| 12 | ProdScrape | AI render | real run summary from the repo | screenshot | `product-supplier-scraper/data/exports/summary_medical_equipment_20251017_215740.txt` |
| 13 | Glyph | AI render (CRT photo) | app run locally | screenshot | `npm ci && npm run dev`, then its `help` command |
| 14 | This Portfolio | AI render ("Alexander Chen") | live site, light, 1440 | screenshot | https://aneesh.codes |
| 15 | FPGA Brain Tumor Seg. | AI render | the repo's verification outputs | screenshot | `01_python_verification/test_images/{brain_0N.png, results/brain_0N_seg.png, results/brain_0N_overlay.png}`, N=1..3 |

**Nano Banana 3 calls:** 1 card certain (Dev-Saarathi) → **at most 3 calls**. If the Stratos capture fails → **at most 6**. RiskMesh can be captured for real, so it is not the style master. Dev-Saarathi is.

### Reference: Dev-Saarathi (built from the code, checked 2026-12-12)

From the code, not the README. The README says `/trigger` and an S3 upload in the trigger; the code has `POST /voice`, and the S3 write is in the processor.

```mermaid
flowchart LR
  subgraph EXT["VS Code Extension"]
    chat["Webview Chat"]
    mic["Mic Recorder"]
  end
  EXT -->|"POST /voice"| GW["API Gateway"]
  EXT -->|"GET /result · GET /history"| GW
  GW --> trig["lambda_trigger"]
  GW --> res["lambda_result"]
  trig --> ddb[("DynamoDB")]
  trig -->|async| proc["lambda_processor"]
  proc --> s3[("S3")]
  proc --> tr["Amazon Transcribe"]
  proc --> kb["Bedrock Knowledge Base"]
  proc --> nova["Nova Pro"]
  proc --> gr["Guardrails"]
  proc --> ddb
  res --> ddb
```

Evidence: `extension.ts` (`registerWebviewViewProvider`, `getUserMedia`, `API_BASE + '/voice' | '/result/' | '/history/'`), `lambda_trigger.py` (`dynamodb`, `lambda` invoke `InvocationType='Event'`), `lambda_processor.py` (`s3.put_object`, `transcribe`, `bedrock-agent-runtime.retrieve`, `converse` with `apac.amazon.nova-pro-v1:0` and `guardrailConfig`, `dynamodb`), `lambda_result.py` (`dynamodb`). Left out to keep the card readable: the offline knowledge-base path (`lambda_scraper` → `lambda_ingestion`) and the Nova Lite fallback. Say if you want them in.

### Prompt: Dev-Saarathi (style master; image 1 only)

> [image 1 = real architecture diagram] Redraw image 1 as a clean editorial illustration for a portfolio card, 16:9. Keep every component, label and connection from image 1; add nothing that isn't in it. Palette from tokens.css: burnt orange accent #c0520a (use #e06820 for accent lines on the dark background), night background #0d0d0d, warm paper #f5f0eb for boxes and text. Flat, precise, technical-notebook feel. No logos, no extra text beyond the quoted labels: "VS Code Extension", "Webview Chat", "Mic Recorder", "POST /voice", "GET /result · GET /history", "API Gateway", "lambda_trigger", "lambda_result", "async", "lambda_processor", "DynamoDB", "S3", "Amazon Transcribe", "Bedrock Knowledge Base", "Nova Pro", "Guardrails". Keep the layout of image 1.

Edits, only if needed, name the fault: "Same image; change only X: …".

### Prompt: Stratos (fallback only; image 1 = reference, image 2 = approved Dev-Saarathi)

The reference would be a Mermaid diagram of `frontend/src/routes/dashboard.tsx` + `frontend/src/utils/api.ts` → `backend/main.py` routes (`/matches/search`, `/match/current`, `/timeline/{id}`, `/chat`) → StatsBomb open data, `mcp_server.py`, `backend/core/db.py` (ChromaDB), `watsonx_client.py` (Granite), and Langflow (`LANGFLOW_API_URL`). The exact labels would be read off that diagram. The prompt is the formula above with "image 2 = approved style master" and those labels. If it comes to this, I'll show it to you before the call.

---

### Task 1: Credentials scan catches a Gemini key (before any key use)

**Files:** Modify `scripts/scan-credentials.cjs`. Test: `tests/scan.test.mjs`. Modify `package.json` (`test` script).

**Interfaces:** Produces `node scripts/scan-credentials.cjs [dir…]`. The default dirs are `src scripts tests audits`. Extensions: `.ts .tsx .js .mjs .cjs .json .md`. It exits 1 on a hit.

- [ ] **Step 1: Failing test** `scan flags a Google API key`: write `tmp/k.mjs` containing `'AI' + 'za' + 'B'.repeat(35)` (built in the test, so the test file itself is clean), run the scanner on that dir, expect exit 1 with the file name in stderr. Also `scan passes a clean dir` → exit 0. Also `scan flags GEMINI_API_KEY=<20+ chars>`.
- [ ] **Step 2:** `node --test tests/scan.test.mjs` → FAIL (patterns and argv not supported).
- [ ] **Step 3:** Add the patterns `/AIza[0-9A-Za-z_-]{35}/` and `/GEMINI_API_KEY\s*[=:]\s*['"]?[A-Za-z0-9_-]{20,}/`. Read dirs from `process.argv.slice(2)`, falling back to the default list. Keep the existing patterns.
- [ ] **Step 4:** Tests PASS. `node scripts/scan-credentials.cjs` on the repo → passes. `git check-ignore .env.local` → ignored (already true: `.gitignore:13`).
- [ ] **Step 5:** `package.json` `"test": "node --test tests/data.test.ts tests/scan.test.mjs tests/gen-image.test.mjs"`. Commit `chore(security): credentials scan catches Gemini keys in scripts, tests and audits`.

### Task 2: `scripts/gen-image.mjs` (TDD, no network in tests)

**Files:** Create `scripts/gen-image.mjs`, `tests/gen-image.test.mjs`.

**Interfaces (exports, used by the tests):**
- `parseCliArgs(argv: string[]) → { prompt: string, refs: string[], out: string, aspect: string, size: string, thinking: 'minimal'|'medium'|'high' }`. Flags: `--prompt <file>` (required), `--ref <png>` (repeatable, 0–14), `--out <png>` (required), `--aspect` (default `16:9`), `--size` (default `2K`, one of `1K 2K 4K`), `--thinking` (default `high`). Throws `Error` with a usage line on a missing required flag, an unknown flag, a bad size, or more than 14 refs.
- `requireKey(env) → string`. Throws `Error('GEMINI_API_KEY is not set. Run: node --env-file=.env.local scripts/gen-image.mjs …')` when the key is missing or empty.
- `redact(text: string, key: string) → string`. Every occurrence of the key becomes `[redacted]`.
- `buildRequest({promptText, refs: {mime, b64}[], aspect, size, thinking}) → object`. The body from Global Constraints.
- `main()` runs only when the file is the entry point (`import.meta.url === pathToFileURL(process.argv[1]).href`). It reads the files, POSTs, writes `out` (PNG) and `out` with `.json` in place of `.png`: `{ model, date (ISO), prompt, refs: [{path, sha256}], aspect, size, thinking, interactionId }`. On a non-2xx response it prints `status` + `redact(body)` and exits 1.

- [ ] **Step 1: Failing tests:** `parses all flags`, `defaults aspect 16:9, size 2K, thinking high`, `missing --prompt throws usage`, `rejects size 3K`, `rejects 15 refs`, `missing key → clear error` (assert the message matches `/GEMINI_API_KEY is not set/` and contains no key-like string), `redact hides the key in a 403 body`, `buildRequest puts text first, then images, with response_format 16:9/2K and thinking high`.
- [ ] **Step 2:** `node --test tests/gen-image.test.mjs` → FAIL (module missing).
- [ ] **Step 3:** Implement with `node:util` `parseArgs`, `node:fs`, `node:crypto`, global `fetch`.
- [ ] **Step 4:** Tests PASS. `node scripts/gen-image.mjs --prompt x --out y.png` with no key → the clear error, exit 1. `node scripts/scan-credentials.cjs` passes.
- [ ] **Step 5:** Commit `feat(scripts): gen-image.mjs for Nano Banana 3 with prompt/model/date sidecar`.

### Task 3: Data model, label, alt text, tests

**Files:** Modify `src/data/projects.ts`, `src/components/ui/ProjectCard.tsx`, `src/components/Projects.tsx`, `src/styles/global.css`, `tests/data.test.ts`.

**Interfaces:**
- `Project` adds `imageKind?: 'screenshot' | 'illustration'` and `imageAlt?: string`. Both are required when `image` is set (enforced by a test, not by the type, so the data keeps its shape).
- `projectsSection.illustrationLabel = 'Illustration'`.
- The card and the dialog render `<span className="project-tag project-tag--on-image">{projectsSection.illustrationLabel}</span>` inside the image wrap when `imageKind === 'illustration'`. `alt={project.imageAlt}`.
- CSS `.project-tag--on-image { position:absolute; left:12px; bottom:12px; background: var(--bg-card); color: var(--text-primary); }` (opaque tokens, AA in both themes).

- [ ] **Step 1: Failing tests** in `tests/data.test.ts`:
  - `every project has an image or is intentionally imageless`: `const IMAGELESS: string[] = []`; every project not in it has `image`; the file exists (the existing test stays).
  - `every image has a kind and an alt`: `image` ⇒ `imageKind` ∈ {screenshot, illustration} and a non-empty `imageAlt`.
  - `illustration alts start with "Illustration of"`.
  - `illustrations render the label`: for each `illustration` project, the card and dialog sources contain `imageKind === 'illustration'` and `projectsSection.illustrationLabel`, `illustrationLabel === 'Illustration'`, and neither component hard-codes the word.
  - `on-image tag uses opaque tokens`: the `.project-tag--on-image` block in `global.css` has `var(--bg-card)` and no `rgba`/hex.
- [ ] **Step 2:** `npm test` → those FAIL.
- [ ] **Step 3:** Implement. Set `imageKind: 'screenshot'` + `imageAlt` on Uktam and Mixxx now. The others get theirs in Task 6.
- [ ] **Step 4:** The new tests pass except "image or imageless", which stays red until Task 6 (expected; noted in the commit message).
- [ ] **Step 5:** Commit `feat(projects): imageKind and imageAlt, Illustration tag on card and dialog`.

### Task 4: Real captures (scratch scripts, nothing committed but the WebPs in Task 6)

Shared scratch helpers in `…\scratchpad\img\`:
- `shot.mjs <url> <out.png> [--w 1440 --h 960 --clip x,y,w,h --theme light --wait selector]`: global puppeteer-core via `createRequire(npm root -g)`, Chrome at `C:\Program Files\Google\Chrome\Application\chrome.exe`, `emulateMediaFeatures prefers-color-scheme: light`, `deviceScaleFactor 1`.
- `term.html` + `term.mjs <stdout.txt> <from> <to> <title> <out.png>`: a 1440×960 page on night `#0d0d0d`, text `#f5f0eb`, prompt line in `#e06820`, Cascadia Mono 22px, the title bar shows the command. Lines `from..to` go in verbatim; long lines are clipped by `overflow:hidden`.
- `towebp.py <in.png> <out.webp> [--pad bg]`: resize/pad to 1024×683, WebP q80, lowered by 5 until ≤150 KB. Run with `python -I`.

Every clone goes in its own empty dir under `scratchpad\img\src\<name>`. Every venv is `scratchpad\img\venv\<name>`.

- [ ] **Step 1: Live sites.** Humanify, ShabdSetu and aneesh.codes at 1440×960, light, after fonts load. Crop to the main UI (no cookie banner, no curtain: wait out `PageCurtain`). → `cap-humanify.png`, `cap-shabdsetu.png`, `cap-portfolio.png`.
- [ ] **Step 2: Glyph.** Clone, `npm ci`, `npm run dev -- --port 5180`, puppeteer types `help` + Enter, then screenshots. → `cap-glyph.png`.
- [ ] **Step 3: RiskMesh.** venv with its five pinned packages from `requirements.txt` plus what `python -m riskmesh` needs. Run `python -m riskmesh`, then `uvicorn riskmesh.api.main:app --port 8000`, then `frontend` `npm ci && npm run build && npm run preview`. Shoot the ranked queue with the top ring's evidence open. → `cap-riskmesh.png`.
- [ ] **Step 4: Stratos.** venv with only what `backend/main.py` imports (fastapi, uvicorn, httpx, python-dotenv, bcrypt, PyJWT, chromadb); no watsonx key. Start the backend, then the frontend `npm ci && npm run dev`. Sign up a local test account (localhost, credentials made here and saved in `scratchpad\img\stratos-test-account.txt`, not echoed). Pick a 2022 World Cup match and open Decision Timeline. Shoot only if the timeline renders real StatsBomb events. Otherwise mark Stratos for illustration. → `cap-stratos.png`.
- [ ] **Step 5: Nexus.** `go build`, three `python -m http.server 8081/8082/8083`, Nexus on 8000, `loadtest -c -n 100 -workers 10 -rate 10`, kill 8082 halfway. Tee Nexus and loadtest stdout to `nexus.txt`. Pick the slice that shows health-check-down → retry → summary. → `cap-nexus.png`.
- [ ] **Step 6: Chrono.** venv, `pip install -r requirements.txt`, `python scripts/run_backtest.py` teed to `chrono.txt`. If the data download or the run fails, use `pytest tests/unit -q` instead and say so. → `cap-chrono.png`.
- [ ] **Step 7: ContextCraft** (needs your yes, see the questions at the end). Docker `pgvector/pgvector:pg16` on 5432; venv `pip install contextcraft-py`; shallow-clone `pallets/itsdangerous`; `CONTEXTCRAFT_GEMINI_API_KEY` set **only in the child process env** from `.env.local`; `contextcraft index ./itsdangerous`, then `contextcraft ask "How does TimestampSigner reject an expired signature?" --no-rerank -k 5`, teed to `contextcraft.txt`. → `cap-contextcraft.png`. Stop and remove the container afterwards.
- [ ] **Step 8: BayesianIMC.** `vcd2svg.py` (stdlib) parses the committed VCD and draws the top-level testbench signals over the first ~40 clock cycles as SVG in the palette, with signal names exactly as in the VCD. Rendered at 1440×960. → `cap-bayesianimc.png`.
- [ ] **Step 9: FPGA.** A 3×3 grid (input / segmentation / overlay × brain_01..03), the 128 px images upscaled nearest-neighbour, with the file names as captions, on night. → `cap-fpga.png`.
- [ ] **Step 10: ProdScrape.** `term.mjs` on the committed summary file (`type <file>` as the title). Check first that it holds no personal contact details. If it does, use `python main.py --help` output instead. → `cap-prodscrape.png`.
- [ ] **Step 11:** Look at every capture at card size (480×320). Fix any that don't read.

### Task 5: Dev-Saarathi reference + style master → STOP

- [ ] **Step 1:** `ref-dev-saarathi.html` loads Mermaid from `https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js`, with the diagram above and a light theme. Render it with `shot.mjs` at 1920×1080. → `ref-dev-saarathi.png`.
- [ ] **Step 2:** Write the prompt above to `audits/illustrations/dev-saarathi.prompt.txt`.
- [ ] **Step 3:** `node --env-file=.env.local scripts/gen-image.mjs --prompt audits/illustrations/dev-saarathi.prompt.txt --ref <ref png> --out …\img\gen\dev-saarathi-1.png` (**call 1**).
- [ ] **Step 4:** Check it label by label against the reference: list anything added, dropped or misspelt. Edit only if something is wrong (**calls 2–3**, each `--ref` = the previous output + the reference).
- [ ] **Step 5: STOP.** Show the reference, the result and the label check. Wait for approval.

### Task 6: Remaining illustrations, conversion, wiring

- [ ] **Step 1:** Stratos only if Task 4 Step 4 failed. Show the reference + prompt first, then up to 3 calls with `--ref ref-stratos.png --ref dev-saarathi-final.png`.
- [ ] **Step 2:** `towebp.py` for every capture (resize) and illustration (`--pad` with its background). Overwrite the same filenames in `src/assets/images/projects/` and add `riskmesh.webp` and `stratos.webp`.
- [ ] **Step 3:** In `projects.ts`, set `image`, `imageKind` and `imageAlt` on every project. Alts describe what is shown: "Screenshot of …", "Terminal output of …", "Waveform from the repo's simulation of …", "Illustration of Dev-Saarathi's architecture: …". Copy `gen/*.json` sidecars for the final illustrations to `audits/illustrations/`.
- [ ] **Step 4:** `npm test` all green. `node scripts/scan-credentials.cjs` passes. `git status` shows no PNG and no `.env*`.
- [ ] **Step 5:** Commit `feat(projects): real captures for 12 cards, labelled illustration for Dev-Saarathi`, adjusted to the real counts.

### Task 7: Verify and finish

- [ ] **Step 1:** `npm run build`, `npm run lint`, `npm test`, `npm run test:links`: all pass. Paste the output.
- [ ] **Step 2:** `npm run preview`. Shots of Projects (grid + expanded + the Dev-Saarathi dialog) at 390 and 1440, light and dark → `audits/illustrations/screens/*.webp`.
- [ ] **Step 3:** `impeccable detect` on the preview URL, compared with `audits/impeccable-detect-url.json`: no new FAILs.
- [ ] **Step 4:** superpowers:verification-before-completion, superpowers:requesting-code-review, /ponytail:ponytail-audit. Fix what's real.
- [ ] **Step 5:** `audits/ILLUSTRATIONS.md`, the final report: per card the before (git `HEAD~` image) and after, capture vs illustration, source/command + stdout line range or reference + prompt, total API calls (Nano Banana and ContextCraft separately), and any illustration that added or dropped something. Commit `docs(illustrations): report`.
- [ ] **Step 6:** superpowers:finishing-a-development-branch: no push, no merge.

## Open questions (need your answer before Task 4/5)

1. **ContextCraft needs Gemini calls of its own.** Embeddings for the small repo (batched, a few calls) + 1 query embedding + 1 answer, using the same key (child-process env only). There's no local LLM here (no Ollama). OK? Without it, the only real alternative is a capture of `contextcraft --help` / `index --skip-embeddings`, which shows no search.
2. **The style master is Dev-Saarathi, not RiskMesh**, because RiskMesh can be captured for real. OK?
3. **Uktam.ai keeps its current image.** It looks like real app screens. Can you confirm it is?
4. **ShabdSetu's current image looks AI-made** (stock faces). The plan replaces it with a live-site capture. OK?
5. **The Dev-Saarathi diagram leaves out the offline knowledge-base path** (scraper → ingestion). Keep it out?
