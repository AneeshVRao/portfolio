# Content review: aneesh.codes vs LinkedIn, GitHub and résumé

Reviewed 2026-12-18. Read-only: nothing in `src/` changed. Apply only the IDs you approve (Phase 4).

**Source keys used in every table**

| Key | Source | Date shown / read |
|---|---|---|
| RES | `public/resume.pdf` | file committed 2026-12-11 |
| DEC | `audits/DECISIONS.md` | 2026-12-11 |
| TEST | `tests/data.test.ts` "owner-confirmed" / "owner fact" assertions | 2026-12-12 |
| LI-H / LI-A / LI-X / LI-E / LI-HA / LI-C / LI-S / LI-F | LinkedIn headline, About, Experience, Education, Honors & awards, Licenses & certifications, Skills, Featured | read 2026-12-18 |
| LI-P1 | LinkedIn post, YC × Symphony Top 50 | "1mo" (≈ Nov 2026) |
| LI-P2 | LinkedIn post, ContextCraft launch | "6mo" (≈ Jun 2026) |
| LI-P3 | Uktam.ai company post (reposted) | "2mo" (≈ Oct 2026) |
| LI-P4 | Innovation Garage NITW post (reposted), SIH team list | "1yr" (≈ late 2025) |
| GH-P | Profile README `AneeshVRao/AneeshVRao` | pushed 2026-12-06 |
| GH-&lt;repo&gt; | That repo's README | pushed date in the appendix |
| GH-META | `gh` metadata: created date, contributors, releases, PR/issue state | read 2026-12-18 |
| WEB-U | https://uktam-web.vercel.app (live site) | read 2026-12-18 |
| PLAY | Google Play listing `ai.uktam` | "Updated Nov 26, 2026" (v1.2.0) |
| NOTES | Your notes in the brief (claims, never proof on their own) | 2026-12-18 |

Screenshots of each LinkedIn section are in `D:\Portfolio\linkedin-ref\` (outside the repo, not committed).

---

## 1. Summary

| Section | Items |
|---|---|
| 2. Fact conflicts | 15 (F1–F15) |
| 3. Ownership issues | 8 (O1–O8) |
| 4. Coverage gaps | 24 (G1–G24) |
| 5. Unsupported numbers | 10 (N1–N10) |
| 6. Rewrites | 30 (R1–R30) |
| 8. LinkedIn suggestions | 12 (L1–L12) |
| 9. GitHub README suggestions | 12 (H1–H12) |
| 10. Questions | 22 (Q1–Q22) |

**Top 5 highest-impact changes**

1. **F1 + R7, RiskMesh.** The site says the ML models "did not beat" the rule scorer. The current README says the opposite: the shipped graph model recovers 80.7% of rings against 66.5% for the rule scorer. A recruiter who opens the repo sees the site contradicting it.
2. **F2 + O1 + R19, FPGA.** "144–229x faster" is labelled *estimated* in the README, the project is a four-person lab project, and the site gives no role. As written it reads as a solo, measured result.
3. **G1 + R5 + R21, YC × Symphony Top 50.** Uktam's Top 50 of 2,000+ (Nov 2026) is on LinkedIn and GitHub but nowhere on the site. It's your most recent external result.
4. **F10 + R9, Dev-Saarathi "11 Indian languages".** The repo's own list is 10 Indian languages plus English. The same error is on the résumé and GitHub profile.
5. **N5, Chrono image.** The generated image shows Sharpe 1.82, CAGR 18.4%, "65 engineered features" (README says 85), a "Launch App" button and "v1.4.0-PROD". None of it is in the repo. Replace the image (flag only; no image changes in this pass).

---

## 2. Fact conflicts

Conflict rule applied: DEC > most recently dated source > RES; otherwise ASK.

| ID | Site location (file → key) | Site says | Other source says | Source(s) | Recommended | Confidence |
|---|---|---|---|---|---|---|
| F1 | `projects.ts` → `riskmesh.description` | "the rule-based scorer was benchmarked first, and the XGBoost and GraphSAGE versions tested after it did not beat it on held-out data" | At 30% analyst capacity, 30 seeds: XGBoost 66.6% vs hand-weighted 64.1% (synthetic); the shipped `edge_sgc` graph model beats XGBoost on all four synthetic worlds (80.7% vs 66.5% hand-weighted on synthetic-v2-medium). The buildathon-era doc also records Tier 2 XGBoost as later "admitted". | GH-RiskMesh (pushed 2026-12-18), `docs/reference/buildathon-v1.md` | Rewrite with current numbers (R7). | high |
| F2 | `projects.ts` → `fpga-brain-tumor-segmentation.tagline`, `.description` | "144–229x faster than the CPU" (stated as a result) | README table: "**Estimated** Speedup 144–229×". Its board section shows "Average speedup: 37.1×" as *expected* serial output, and lists "End-to-End Validation: header dimension fix requires re-validation on hardware". | GH-FPGA (pushed 2026-04-06) | Say "estimated 144–229x" (R19). Ask whether a board-measured figure exists (Q4). | high (qualifier) / ASK (board number) |
| F3 | `experience.ts` → `nitw.highlights[0]`; `certifications.ts` → `awards[sih-2025].skills[0]` | "1,360 Grand Finale teams from 1.4 lakh+ nationwide (2,587 institutions)" | "one of 1,360 Grand Finale teams from **72,000+ ideas** submitted nationwide" | RES vs LI-HA, LI-A | Different measures (teams vs ideas). Pick one and use it on all three surfaces. | ASK (Q1) |
| F4 | `projects.ts` → `uktam.description` | "8 Indian languages" | LI-A, LI-X, GH-P: "9 languages". LI-P1, LI-P3, app README, uktam-web README: 6. WEB-U lists 9: English + Hindi, Kannada, Malayalam, Marathi, Tamil, Telugu, Bengali, Gujarati. PLAY v1.2.0: "Support for English and new Indic languages". | DEC, WEB-U, PLAY | No real conflict: 8 Indian + English = 9. Site keeps "8 Indian languages" and adds "and English" (R5); LinkedIn/GitHub say "English and 8 Indian languages" (L2, H2). Older 6-language posts stay as dated history. | high |
| F5 | `projects.ts` → `uktam.description` vs `uktam.role`; `experience.ts` → `uktam-cofounder.highlights[2]` | description: "an iOS port is in progress"; role + experience: "scoped the iOS port" | LI-A: "I'm now working on the iOS port"; LI-X: "Scoping the iOS port"; RES: "scoping the iOS port"; DEC: "iOS port in progress" | DEC, LI-A, LI-X, RES | DEC wins by rule ("in progress"), but RES and LI-X (newer) say "scoping". Use one phrase everywhere. | ASK (Q2) |
| F6 | `projects.ts` → `chrono.year` | 2025 | Repo created 2026-03-22, pushed 2026-06-01 | GH-META | 2026 | med (creation date is a proxy) |
| F7 | `projects.ts` → `glyph.year` | 2025 | Repo created 2026-01-02 | GH-META | 2026 | med |
| F8 | `projects.ts` → `bayesianimc-core.year` | 2024 | Repo created 2025-11-27; LI-E: "Digital Circuit Design Lab" (programme started Aug 2024) | GH-META, LI-E | 2025 | med |
| F9 | `projects.ts` → `contextcraft` (no metric shown today) | — | RES, LI-P2, GH-P: "80% source hit rate at 3.88 s P50" on a "30-query" harness. GH-ContextCraft (results dated 2026-12-10): 95.0% hit rate, 90.0% faithful, P50 3,911 ms, on **10 questions × 3 runs**; it labels 80% as "May 2026, v0.3.0". | RES, GH-ContextCraft, BENCHMARK.md | If a number goes on the site, use the README's current one with its denominator (R6). Résumé, LinkedIn and GH-P still carry the May number. | med (Q3) |
| F10 | `projects.ts` → `dev-saarathi.tagline`, `.description` | "11 Indian languages" | README list: Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Odia, **English** = 10 Indian + English | GH-dev-saarathi | "11 languages (10 Indian and English)" (R9). Same fix for RES, GH-P (H4). | high |
| F11 | `index.html` → `og:title`, `twitter:title`, JSON-LD `jobTitle`, `keywords` | "Full-Stack & AI Engineer", "ECE Student & AI Systems Builder", "AI Systems Builder" | LI-H: "AI/ML & Full-Stack Engineer"; GH-P: "ECE student at NIT Warangal … Co-founder of Uktam.ai" | LI-H, GH-P | Align titles with the positioning line (section 7) and R29. | med |
| F12 | `hero.ts` → `location` | "Warangal, India" | LI top card: "Bengaluru, Karnataka, India"; LI-X/RES: Uktam is Bengaluru, remote | LI, RES | Either is defensible (study vs startup). Pick one for both. | ASK (Q14) |
| F13 | `projects.ts` → `shabdsetu.liveUrl` | https://shabdsetu.vercel.app | Repo homepage: https://shabdsetu-omega.vercel.app (both return 200) | GH-META | Use the canonical one. | ASK (Q15) |
| F14 | `projects.ts` → `uktam.repoUrl` (rendered as "Uktam.ai source code on GitHub") | links `Uktam-ai/uktam-web` as the project's source | That repo is the **marketing site**; the app source is `ashb155/uktam` (GPL-3.0) | GH-Uktam-ai/uktam-web, GH-META | Move the website repo into `links` as "Website source" and drop `repoUrl`, or point `repoUrl` at the app repo. See O7. | high (Q22) |
| F15 | `experience.ts` → `nitw.description` | 8 courses (owner-pinned 2026-12-12) | LI-E lists 10, adding Computer Programming and Linear Algebra and naming "Data Structures and Practice", "Digital System Design (Verilog)" | TEST, LI-E | Keep the site (pinned). Optional: align. | low |

---

## 3. Ownership issues

| ID | Location | Current wording | Problem | Suggested wording | Source |
|---|---|---|---|---|---|
| O1 | `projects.ts` → `fpga-brain-tumor-segmentation` (no `role`; `description`) | "A medical image segmentation system, simulated and implemented on the Nexys 4 DDR board…" | Four-person Digital System Design lab project; no role, so it reads as solo. | `role: 'Team of 4 (Digital System Design Lab); <your part>'` and open the description with "A four-person lab project…" (R19) | GH-FPGA "Authors & Credits" (4 names), LI-E "team of 4" |
| O2 | `projects.ts` → `bayesianimc-core` (no `role`) | "A Bayesian in-memory computing core in Verilog RTL…" | Team of three; no role. | `role: 'Team of 3 (Digital Circuit Design Lab); <your part>'` (R14) | GH-BayesianIMC-Core "Author & Acknowledgments" (3 names), LI-E "team of 3" |
| O3 | `projects.ts` → `dev-saarathi.role` | "Duo project; helped in the distributed backend (AWS Lambda, Bedrock, DynamoDB, S3) and the extension's packaging and release" | "helped in" is ungrammatical and vague. Sources disagree: NOTES "I led the distributed backend"; RES "Architected a serverless AWS pipeline". The backend repo `ashb155/ds_arch` has 7 commits by your teammate, 1 by you; the extension repo has 12 by you, 8 by your teammate. | If you helped: "Duo project; I worked on the AWS backend (Lambda, Bedrock, DynamoDB, S3) and packaged and released the extension". If you led: "Duo project; I led the AWS backend … and the extension's packaging and release" (and the résumé matches). | RES, GH-META, TEST (pinned "helped in"); Q7 |
| O4 | `projects.ts` → `stratos.role`, `.description` | role "Duo project"; description "A team project for…" | Two words for the same thing, and no statement of what you did. | description "A two-person entry for…" (R11); role "Duo project; <your part>" | NOTES (duo), GH-META (you 46 commits, teammate 5); Q8 |
| O5 | `experience.ts` → `nitw.highlights[0]` | "…ranked Top 5 within our problem statement. Built ShabdSetu" | "Built ShabdSetu" implies you built it alone; it was a six-person SIH team. | "…ranked Top 5 within our problem statement. Our team of six built ShabdSetu; I was co-lead and led the web app" | LI-P4 (six-member team), TEST ('Team co-lead and lead web app'), GH-META (private ShabdSetu repo: only your commits, so "led the web app" holds) |
| O6 | `projects.ts` → `shabdsetu.tagline`, `.description` | "Gamified language-learning platform…" / "A gamified language-learning platform…" | The role field names your part, but the card text never says it was a team build. | Tagline and description open with "Our SIH 2025 team's…" (R8) | LI-P4, LI-HA |
| O7 | `projects.ts` → `uktam.repoUrl` | GitHub button: "Uktam.ai source code on GitHub" → website repo | Implies you wrote the app's code. You built the website; the app repo has one contributor (your co-founder). | See F14. | GH-META (`ashb155/uktam`: 113 commits, one author), role field |
| O8 | `experience.ts` → `freelance.description` | "…contributing to open-source software packages." | Plural "packages": one merged PR on record. "Freelance" isn't on RES or LinkedIn. | See R20. | GH-META (imagelab#256 MERGED 2026-04-23; no other merged PRs found), RES; Q13 |

---

## 4. Coverage gaps

For each project on your showcase list: is it on the site, on LinkedIn, in the GitHub profile README?

| ID | Item | On site? | On LinkedIn? | In GitHub README? | Suggested action |
|---|---|---|---|---|---|
| G1 | **YC × Symphony Voice AI Buildathon, Top 50 of 2,000+ (Nov 2026)** | No | Yes (LI-HA, LI-X, LI-A, LI-P1) | Yes (GH-P readouts) | Add to Uktam experience + project (R5, R21) and as an award card (needs an image, so data only if you have one; otherwise experience bullet only). |
| G2 | ContextCraft | Yes | About + post only; Projects section empty | Yes | Add to LinkedIn Projects (L4). |
| G3 | RiskMesh | Yes | About only | Yes | LinkedIn Projects (L4). |
| G4 | Uktam.ai | Yes | Yes | Yes | — |
| G5 | Stratos | Yes | No | No | LinkedIn Projects; GH-P card (H5). |
| G6 | Dev-Saarathi | Yes | About only | Yes | LinkedIn Projects. |
| G7 | ShabdSetu | Yes | About + Honors | Yes | — |
| G8 | Nexus | Yes | No | No | LinkedIn Projects; GH-P card. |
| G9 | Humanify | Yes | No | Yes | LinkedIn Projects. |
| G10 | Chrono | Yes | No | No | Fix image first (N5); then LinkedIn/GH. |
| G11 | Glyph | Yes | No | No | Optional. |
| G12 | Aporia | **No** | No | No | README: FastAPI + Groq (Llama 3) RAG chat backend with ChromaDB, JWT auth. No contributor list. Add as a standard card only if you want it (Q18). |
| G13 | Atelier | **No** | No | No | README: wardrobe tracker, React + Supabase + Gemini outfit suggestions. 12 of 16 commits are by `lovable-dev[bot]`, so say "built with Lovable" if shown (Q18). |
| G14 | BayesianIMC-Core | Yes | Education | Yes | Add role (O2). |
| G15 | FPGA brain-tumor segmentation | Yes | Education | **No** | GH-P card; Dice 0.98 (LI-E, README) is missing from the site (R19). |
| G16 | **Real-time hearing aid (TI C6748)** | **No** | Education ("team of 3") | Yes (card, "team of three") | Public repo exists: `AneeshVRao/c6748-hearing-aid` (v1.0, 31 Oct 2026). Add a project card once Q9 settles team size. Facts available: 48 kHz, 5-band multirate filter bank or FFT-256 overlap-add; board output matches the Python reference within 2e-5; CPU load 10.5% / 4.2% at 300 MHz. FAQ-1 can mention it. Needs a 16:9 image (flag). |
| G17 | This portfolio | Yes | Featured | Link | — |
| G18 | ImageLab PR #256 (merged) | Yes | **No** | **No** | Add to LinkedIn About/Projects and GH-P. |
| G19 | 13 certifications | Yes (13) | **10** | — | Add to LinkedIn: Foundations of AR (Meta, QKTA86LCJRQB), What is Data Science? (IBM, ZVNX8IEXF4JD), Tools for Data Science (IBM, E0AQJMVXNWD5) (L5). |
| G20 | Hardware skills | Toolkit has Verilog, FPGA, Vitis HLS, Vivado | LI-S top skills: none of them | GH-P stack lists them | Add to LinkedIn Skills (L6). |
| G21 | Availability (Jan–Jul 2027, remote from Jan, on-site from May, relocation) | Yes | Partial ("internships for 2027"; open-to-work locations) | "internships in 2027" | Add exact window to LI-A and GH-P. |
| G22 | Olympiad medals award | Yes | No | No | Unsupported (N2). |
| G23 | **Demote candidate:** ProdScrape | Card + experience bullet | No | No | Not on your showcase list; repo README is only a title, one commit. Remove the card; keep or drop the bullet (Q17). |
| G24 | **Demote candidate:** Mixxx tap-tempo study | Card | No | No | Not on your showcase list, but it's evidence for open-source mentors (GSoC 2027). Keep as "proposed", or move it into the open-source experience bullet (R20) and drop the card (Q17). |

---

## 5. Unsupported numbers

| ID | Location | Number | Found in source? | Action |
|---|---|---|---|---|
| N1 | `about.ts` → `stats[2]` | "4+" Years coding | No (not in RES, LinkedIn or GitHub) | Confirm the start year (Q10) or drop the stat. |
| N2 | `certifications.ts` → `awards[olympiad-medals]` title + skills | "65+ International Medals", "7 Years Streak" | No | Confirm (Q11); otherwise remove the card. |
| N3 | `experience.ts` → `dps.highlights[0]` | "Special Scholar Award (6 consecutive years)"; "subject topper" | No | Confirm (Q12) or remove. |
| N4 | `projects.ts` → `fpga-brain-tumor-segmentation` | "144–229x" | Yes, but as an **estimate** | Qualify (F2, R19). |
| N5 | Image `src/assets/images/projects/chrono.webp` (visible text) | Sharpe 1.82, CAGR 18.4%, Max DD −11.6%, 53.17%, 0.6817, +6.2%, "v1.4.0-PROD", "65 engineered features" | No. README publishes accuracy 0.5217 (ensemble) and **85** features, no Sharpe/CAGR values. The image also shows "Sign In", "Launch App", "Explore Live Backtest": there is no hosted app. Feature importances (0.0525, 0.0477…) do match the README. | Replace the image (flag only; owner-supplied 2026-12-12 per `audits/illustrations/chrono.json`). |
| N6 | `projects.ts` → `shabdsetu.description` | "95%+ accuracy across 800+ curated phrases" | RES: yes. GH-ShabdSetu attributes "95%+ accuracy" to the IndicTrans2 model; 800 = 80 phrases × 10 languages. | Ask what the 95% measured (Q16). Say "800 phrases (80 per language)". |
| N7 | `experience.ts` → `freelance.highlights[1]` | Video-conferencing app (no number; no artefact) | No repo, public or private, matches | Owner-pinned in TEST. Ask for a link (Q13). |
| N8 | `about.ts` → `stats[0]` | "20+" repositories | Yes: 24 public non-fork repos on 2026-12-18 (49 incl. private and forks) | Keep. Label "Public repositories" (R4). |
| N9 | `experience.ts` → `uktam-cofounder.highlights[1]` | "20+ filed issues" | Yes (RES) | Keep. |
| N10 | `projects.ts` → `mixxx-tap-tempo.description` | "1.91 to 2.20 BPM", "6 sessions by 2 tappers" | Yes (1.913 and 2.199, GH-mixxx-tap-tempo-sim) | Keep. |

Every other number on the site traced: 8 Indian languages (WEB-U), 10 languages (Stratos README), 10 Indian languages (ShabdSetu README, RES), 1,360 / 1.4 lakh+ / 2,587 / Top 5 (RES), 13 certifications (RES), eight signals (RiskMesh v1 doc), 8-bit LFSR (BayesianIMC README), 300-request load test and 41 suppliers (real screenshots).

---

## 6. Rewrites

Same facts only. No em dashes in new copy. Pinned test strings are kept where a test asserts them (noted).

| ID | Location | Current | Suggested | Why | Facts used (source) |
|---|---|---|---|---|---|
| R1 | `hero.ts` → `bio` | "I build full-stack web apps and AI tools, and design hardware in Verilog." | "I co-founded Uktam.ai. I build AI tools and full-stack apps, and design hardware in Verilog." | Leads with the strongest fact; AI first to match the positioning. | Uktam co-founder (RES, LI-X) |
| R2 | `hero.ts` → `roles` | ['Full-Stack & AI Developer', '3rd-year ECE @ NIT Warangal', 'AI Systems & RTL Engineer'] | ['AI & Full-Stack Developer', '3rd-year ECE @ NIT Warangal', 'Co-founder, Uktam.ai'] | "AI" appeared twice; "RTL Engineer" is a job title you don't hold. Middle entry is test-pinned and kept. | RES, LI-X |
| R3 | `about.ts` → `headline` | "I'm an **ECE student at NIT Warangal** who builds things that are probably too ambitious for my year. I like the intersection of **AI systems and hardware**: you'll find Verilog and Go in the same repo list as TypeScript and Python. Currently exploring what LLM tooling looks like when you build it from the protocol layer up." | "I'm an **ECE student at NIT Warangal** and a co-founder of Uktam.ai. Most of what I build is **AI tooling**, from a code search engine on PyPI to a detector for payment-fraud rings. My lab courses keep me in hardware too, so Verilog and Go sit in my repo list next to TypeScript and Python." | "Too ambitious for my year" is vague self-praise; "intersection" is filler; the protocol-layer sentence has no repo behind it. | ContextCraft on PyPI, RiskMesh (GH), lab projects (LI-E) |
| R4 | `about.ts` → `stats[0].label` | "Repositories Built" | "Public repositories" | Says exactly what 20+ counts. | GH-META (24) |
| R5 | `projects.ts` → `uktam.description` | "Speech-to-speech translation across 8 Indian languages that runs entirely on the phone, so no audio leaves the device. Built on Sherpa-ONNX and llama.cpp with Sarvam Translate; the Android app is live and an iOS port is in progress." | "Translates speech between English and 8 Indian languages entirely on the phone, so no audio leaves the device. Sherpa-ONNX handles recognition and Sarvam Translate runs through llama.cpp. The Android app is live on Google Play and made the Top 50 of 2,000+ entries at the Y Combinator × Symphony Voice AI Buildathon. The iOS port is scoped." | Adds English, the YC result, and splits the stack by job. Last sentence depends on Q2. Keeps the pinned "8 Indian languages". | WEB-U, app README, LI-HA, RES |
| R6 | `projects.ts` → `contextcraft.tagline`, `.description`, new `role` | tagline "CLI + API + Web UI that indexes codebases with tree-sitter, pgvector, and Cohere." description "Indexes a codebase so you can search it by meaning. It splits source files…" | tagline: "Searches a codebase by meaning, using AST-aware chunks instead of raw text." description: "I built it alone and published it on PyPI as contextcraft-py. It splits Python, JavaScript, TypeScript and Go files into function- and class-level chunks with tree-sitter, links Python imports, adds git blame metadata and stores embeddings in pgvector. Search fuses vector and PostgreSQL full-text results with Reciprocal Rank Fusion, then Cohere reranks them. On 10 questions about its own code it finds the right source file 95% of the time, at 3.9 s P50." role: "Solo" | Tagline said which tools, not what it does. Adds solo ownership and a result with its denominator (numbers depend on Q3). | GH-ContextCraft, BENCHMARK.md, LI-A, LI-P2 ("Built this solo") |
| R7 | `projects.ts` → `riskmesh.description`, new `role` | "Built for the Razorpay AI Buildathon (Track 02, AI Risk Manager). It links accounts… did not beat it on held-out data." | "Started as my Razorpay AI Buildathon entry (Track 02, AI Risk Manager) and grew into a benchmark. It links accounts, devices, IPs, cards and merchants into one graph and queues each connected group for an analyst; nothing is blocked automatically. I benchmarked a hand-weighted rule scorer first. Across 30 seeds of simulated data, the shipped graph model recovers 80.7% of rings at 30% analyst capacity, against 66.5% for the rule scorer." role: "Solo" | Fixes F1; says the data is simulated, which the README stresses. | GH-RiskMesh, LI-A ("my entry"), GH-META (sole contributor) |
| R8 | `projects.ts` → `shabdsetu.tagline`, `.description` | tagline "Gamified language-learning platform for 10 Indian languages." description "A gamified language-learning platform for 10 Indian languages, built on a 3-tier translation fallback… 95%+ accuracy across 800+ curated phrases…" | tagline: "Our SIH 2025 finalist app for learning 10 Indian languages." description: "Our team's language-learning app for 10 Indian languages, with XP, streaks, 27 achievements and leaderboards. Translations fall back from a local IndicTrans2 model to the Hugging Face API, then Google Translate. It covers 800 phrases (80 per language) with auto-romanization and pronunciation scoring." | Tagline repeated the description; names the team (O6); drops the banned "curated"; 95% held pending Q16. | RES, GH-ShabdSetu, LI-HA |
| R9 | `projects.ts` → `dev-saarathi.tagline`, `.description` | tagline "A VS Code AI assistant you can talk or type to in 11 Indian languages." description "A VS Code extension that takes voice or text in 11 Indian languages…" | tagline: "A VS Code assistant you can ask by voice or text in 11 languages." description: "A VS Code extension that answers coding questions in 10 Indian languages and English, typed or spoken. Amazon Transcribe turns speech into text, Amazon Bedrock Nova Pro writes the answer with code, and Apply Code inserts it into the editor in one click. While it works, polling backs off from 3 s to 5 s to 8 s." | Fixes F10; adds a concrete detail from the README. Role per O3. | GH-dev-saarathi |
| R10 | `projects.ts` → `nexus` new `role` | (none) | role: "Solo" | Only solo projects lacked a statement; makes the pattern consistent. | GH-META (sole contributor), NOTES |
| R11 | `projects.ts` → `stratos.description` | "A team project for the IBM AI Builders Challenge - AI Inside the Match: a D3 match timeline where any card, goal or formation change can be explained by a chat that answers in 10 languages. Runs IBM Granite on watsonx.ai with Docling, ChromaDB and Langflow." | "A two-person entry for the IBM AI Builders Challenge - AI Inside the Match. Click a card, goal or formation change on the D3 match timeline and a chat explains it at beginner, casual or tactical depth, in any of 10 languages. IBM Granite on watsonx.ai answers from the Laws of the Game and team profiles, which Docling parses into ChromaDB; Langflow and an MCP gateway connect the pieces." | Says what the user does and what the model answers from. Keeps both pinned strings. | GH-fifa-ibm |
| R12 | `projects.ts` → `humanify.description` | "…routes requests between the Gemini and Claude APIs, offers several output tones, and enforces rate limits." | "A Next.js and Supabase web app that rewrites AI-generated text in one of five tones. Free users get Gemini; Pro users bring their own Claude API key. Rate limits apply per IP (Upstash Redis) and per user." | "Several" → five; says who gets which model. | GH-Humanify |
| R13 | `projects.ts` → `mixxx-tap-tempo.description` | "A simulation plus recorded tapping data comparing BPM estimators for Mixxx issue #10010, proposed on the Mixxx issue tracker. On real taps…" | "A simulation and my own recorded taps, comparing BPM estimators for Mixxx issue #10010; proposed on the Mixxx issue tracker, no pull request yet. On real taps the differences were modest: pooled RMS error of 1.91 to 2.20 BPM across 6 sessions by 2 tappers." | Keeps the pinned phrase; states the no-PR status plainly. | GH-mixxx-tap-tempo-sim, GH-META (issue open, 0 PRs) |
| R14 | `projects.ts` → `bayesianimc-core.tagline`, `.description` | tagline "A Bayesian in-memory computing core in Verilog RTL." description "A Bayesian in-memory computing core in Verilog RTL, aimed at low-power edge AI…" | tagline: "A Verilog core that runs Bayesian inference inside its weight memory." description: "A Digital Circuit Design lab project by a team of three, simulated in Vivado. It reads weights from SRAM, perturbs them with 8-bit LFSR noise under a confidence mask, counts bits with a Kogge-Stone popcount and takes 8 samples to output a posterior mean and a variance-based confidence." | Tagline and description opened identically; adds team (O2). | GH-BayesianIMC-Core, LI-E |
| R15 | `projects.ts` → `chrono.tagline`, `.description` | description "…XGBoost and Random Forest ensembles generate signals, and volatility targeting sizes the portfolio." | tagline: "An ML trading research pipeline with walk-forward backtests on 10 US stocks." description: "A Python pipeline for testing trading strategies on 10 US stocks with 85 engineered features. Walk-forward validation retrains at every step and fits the scaler per fold, so no future data reaches training. A soft-voting ensemble of logistic regression, random forest and XGBoost produces signals, and volatility targeting sizes positions to 15% annual volatility." | Adds the third model and concrete scope. | GH-Chrono |
| R16 | `projects.ts` → `glyph.description` | "…Matrix and Solarized CRT themes, and JSON backup export." | "…seven themes (CRT, Matrix and Solarized among them), daily notes, undo for deletes and JSON export and import." | Matches the README's feature list. | GH-Glyph |
| R17 | `projects.ts` → `portfolio.description` | "Built from scratch with React, TypeScript and Vite. Plain CSS…" | Keep. | Already plain. | — |
| R18 | `projects.ts` → `projectsSection.sub` | "A selection of real products, tools, and experiments." | "Apps, tools and lab projects. Team projects say what I did." | Sets up the role field; "real" is filler. | — |
| R19 | `projects.ts` → `fpga-brain-tumor-segmentation.tagline`, `.description` | tagline "Brain tumor segmentation on an FPGA, 144–229x faster than the CPU." description "A medical image segmentation system, simulated and implemented on the Nexys 4 DDR board, running 144–229x faster…" | tagline: "An HLS accelerator for brain-tumor segmentation on an Artix-7 FPGA." description: "A Digital System Design lab project by a team of four, simulated and implemented on the Nexys 4 DDR board. A Vitis HLS accelerator computes the Otsu threshold with II=1 loops, and a MicroBlaze CPU picks a fast, normal or careful mode from image statistics and runs watershed labelling. HLS cycle counts put the speedup over software at an estimated 144–229x; on high-contrast test MRI images it scores a Dice of 0.98." | Fixes F2 and O1; adds the Dice score. Keeps the pinned Nexys phrase. | GH-FPGA, LI-E |
| R20 | `experience.ts` → `freelance` title, subtitle, description, highlights | title "Freelance & Open Source"; subtitle "Independent Developer"; description "Building custom web utilities, database scrapers, and contributing to open-source software packages." | title "Independent Projects & Open Source"; subtitle "Self-directed"; description "Tools I built on my own, and my first merged open-source pull request." Add a bullet: "Posted a tap-tempo accuracy study on Mixxx issue #10010 (proposed; no pull request yet)" | "Freelance" has no source (Q13); one PR, not "packages". | GH-META, RES |
| R21 | `experience.ts` → `uktam-cofounder.highlights` | 3 bullets | Add: "Uktam made the Top 50 of 2,000+ entries at the Y Combinator × Symphony Voice AI Buildathon (Nov 2026)". Bullet 3 → "Built the company website; scoped the iOS port" (per Q2). | G1. | LI-HA, LI-X |
| R22 | `experience.ts` → `nitw.highlights[0]` | "…Built ShabdSetu" | See O5. | Ownership. | LI-P4, TEST |
| R23 | `faqs.ts` → `faq-1.a` | "Where AI systems, backend software and hardware meet. On the web I use…" | "Mostly AI tooling and backends, plus digital hardware from my ECE labs. On the web I use…" (rest unchanged; pinned FPGA sentence kept) | Opening fragment was abstract. | LI-E |
| R24 | `faqs.ts` → `faq-3.a` | "Fixed coding blocks after classes and on weekends, and CI (lint, type checks, tests) so mistakes surface before I do." | "I code in fixed blocks after classes and on weekends, and I rely on CI (lint, type checks, tests) to catch mistakes early." | "Before I do" doesn't parse. | — |
| R25 | `certifications.ts` → `certificationsSection.sub` | "National hackathon finalist and Olympiad medals, plus 13 verified courses…" | If N2 is dropped: "National hackathon finalist, plus 13 verified courses in front-end, UX and data science." | Depends on Q11; keeps pinned opening. | RES |
| R26 | `certifications.ts` → `awards[sih-2025].skills[2]` | "Team co-lead and lead web app" | Keep (test-pinned). Optional grammar fix in Phase 4: "Team co-lead; led the web app". | — | TEST |
| R27 | `site.ts` → `footer.headline` | "Hiring for Jan–Jul 2027?" | Keep (pinned). | — | — |
| R28 | `skills.ts` → `skillsSection.sub` | "Grouped by layer; highlighted ones are what I use most." | Keep. | Already plain. | — |
| R29 | `index.html` → `meta description`, `og:description`, `twitter:description` | "Building AI-powered products, scalable systems, and open-source tools." | "ECE student at NIT Warangal and co-founder of Uktam.ai. I build AI tools, full-stack apps and FPGA hardware. Open to internships, Jan–Jul 2027." | Vague and unattributed; this is what shows in search results and link previews. | RES, LI-X, FAQ-2 |
| R30 | `index.html` → JSON-LD `jobTitle`; `keywords` | "ECE Student & AI Systems Builder"; "…AI Systems Builder, Full-Stack Engineer, Machine Learning…" | jobTitle "Co-founder" (matches `worksFor: Uktam.ai`); keywords "Aneesh Venkatesha Rao, NIT Warangal, Uktam.ai, AI engineer, RAG, FastAPI, Verilog, FPGA". Keep `og:title` as is: the OG image itself prints "Full-Stack & AI Engineer". | Removes an invented title. | RES, LI-X |

---

## 7. Positioning line (≤ 15 words)

For the hero line, LinkedIn headline lead and GitHub README tagline.

- **Recommended:** "AI engineer who also builds full-stack apps and FPGA hardware. ECE, NIT Warangal ’28." (14 words)
- Alternative 1: "Uktam.ai co-founder. I build AI tools, full-stack apps and FPGA hardware." (11 words)
- Alternative 2: "NIT Warangal ECE ’28. I build RAG tools and FPGA accelerators; co-founder, Uktam.ai." (13 words)

All three use only sourced facts: Uktam co-founder (RES), RAG/ContextCraft (GH), FPGA HLS accelerator (GH-FPGA), Class of 2028 (RES, LI-E). "AI engineer" is your stated identity, not a job title; Alternative 1 avoids it if you'd rather not.

---

## 8. LinkedIn suggestions (you edit by hand)

| ID | Where | Current | Suggested |
|---|---|---|---|
| L1 | Headline | "Co-Founder @ Uktam.ai (Offline Indic Voice AI) \| SIH 2025 National Finalist \| AI/ML & Full-Stack Engineer \| LLMs · RAG · Python · TypeScript \| ECE @ NIT Warangal ’28 \| Open to SWE & AI Internships" | "Co-founder @ Uktam.ai (offline Indic voice AI) \| AI & full-stack developer, FPGA/Verilog \| SIH 2025 National Finalist \| ECE @ NIT Warangal ’28 \| Internships Jan–Jul 2027" (adds hardware and the exact window) |
| L2 | About, para 2 | "The app is live on Google Play with 9 languages." | "The app is live on Google Play in English and 8 Indian languages." |
| L3 | About, para 2 | "I'm now working on the iOS port." | Match Q2 ("I've scoped the iOS port" or "I'm working on…"); LI-X says "Scoping". |
| L4 | Projects section | Empty ("Nothing to see for now") | Add: ContextCraft (solo, PyPI), RiskMesh (solo), Dev-Saarathi (duo), Stratos (duo), ShabdSetu (team of six, co-lead), FPGA segmentation (team of 4), hearing aid (team per Q9), BayesianIMC (team of 3), Nexus, Humanify. Use the R-texts. |
| L5 | Licenses & certifications | 10 listed | Add the 3 missing (G19) so it matches the site's 13. |
| L6 | Skills | Top: Machine Learning, Python, LLM, NLP, Speech Recognition, RAG, Deep Learning, PyTorch, TypeScript, FastAPI | Add Verilog, FPGA, Vitis HLS, Go, PostgreSQL, Docker; pin Verilog/FPGA so research leads see them. |
| L7 | Honors (SIH) and About para 3 | "from 72,000+ ideas submitted nationwide" | Use the same pool figure as the site (Q1). |
| L8 | About, para 4 | "I study ECE at NIT Warangal, which keeps me close to hardware too." | "At NIT Warangal I build hardware in lab teams: a real-time hearing aid on a TI C6748 DSP board and an FPGA accelerator for brain-tumor segmentation on a Nexys 4 DDR." |
| L9 | About, para 4 (open source) | (missing) | "My first open-source pull request, a Laplacian edge-detection operator for ImageLab, was merged in April 2026." |
| L10 | About, last para | "I'm looking for AI/ML and software engineering internships for 2027…" | "I'm available Jan–Jul 2027: remote from January, remote or on-site from May, and open to relocating." |
| L11 | Featured | Uktam, Résumé, Portfolio, GitHub | Add ContextCraft on PyPI and the RiskMesh repo. |
| L12 | Top card location | Bengaluru, Karnataka | Match the site (Q14). |

---

## 9. GitHub README suggestions (you edit by hand)

| ID | Where | Current | Suggested |
|---|---|---|---|
| H1 | `AneeshVRao/AneeshVRao` header alt / tagline | "ECE student at NIT Warangal, class of 2028. Co-founder of Uktam.ai, offline voice translation for India. Looking for SWE and AI/ML internships in 2027." | Positioning line (section 7) + "Available Jan–Jul 2027, remote from January, on-site from May." |
| H2 | Profile readouts + Uktam card | "offline Indic speech pipeline in 9 languages"; card "Translates speech between 9 Indian languages" | "…in English and 8 Indian languages". The card is wrong as written: English isn't an Indian language in this count. |
| H3 | Profile readouts | "ContextCraft finds the right source 80% of the time at 3.88 s P50 latency." | Per Q3: "95% of the time on 10 questions, 3.9 s P50" (README, 2026-12-10), or keep 80% with "(May 2026)". |
| H4 | Profile Dev-Saarathi card | "11 Indian languages" | "11 languages, 10 of them Indian". Same fix on the résumé. |
| H5 | Profile project cards | 8 cards | Add Stratos (duo), Nexus, FPGA segmentation (team of 4). Add a line for the merged ImageLab PR. |
| H6 | `c6748-hearing-aid` README | "Schedule (2 weeks, one person)" | Contradicts the profile card and LinkedIn ("team of three"). Fix whichever is wrong (Q9). |
| H7 | Repo descriptions/topics | Empty on ContextCraft, RiskMesh, Chrono, Glyph, BayesianIMC-Core, c6748-hearing-aid, mixxx-tap-tempo-sim, Aporia, Atelier, portfolio | One-line descriptions from the R-taglines; topics (e.g. `rag`, `pgvector`, `fraud-detection`, `verilog`, `fpga`, `dsp`); homepage URLs (ContextCraft → PyPI, portfolio → aneesh.codes). |
| H8 | `Nexus` description + README | "Production-grade load balancer in Go…"; clone URL `YOUR_USERNAME/nexus-lb` | "HTTP load balancer in Go: round-robin, active and passive health checks, failover." Fix the clone URL to `AneeshVRao/Nexus`. |
| H9 | `Humanify` README | "production-ready SaaS"; "Currently serving users in India with Razorpay payment integration at ₹999/month" | No other source supports paying users. Remove, or state what is true (e.g. payments configured). |
| H10 | `Chrono` README | "production-grade", "institutional-grade"; "License: private" badge on a public repo | Plain description; fix the badge. |
| H11 | `ashb155/fifa-ibm` README (your teammate's repo) | Clone URL points to private `AneeshVRao/stratos-fan-lens` | Ask your teammate to point it at `ashb155/fifa-ibm`. |
| H12 | Public forks `docs-agent`, `vibecoding` | Public on your profile | They contain no work of yours and can read as contributions. Consider archiving or making them private. (Keep the `imagelab` fork: it holds the merged PR #256. The `mixxx` fork is fine to keep while issue #10010 is open; nothing in it is a merged change.) |

---

## 10. Questions for Aneesh

| ID | Question | Blocks |
|---|---|---|
| Q1 | SIH pool: "1.4 lakh+ teams" (résumé, site) or "72,000+ ideas" (LinkedIn)? Which one goes everywhere? | F3, L7 |
| Q2 | Uktam iOS: "scoped" (résumé, LinkedIn Experience, site role) or "in progress" (DECISIONS, LinkedIn About, site description)? | F5, R5, R21, L3 |
| Q3 | ContextCraft: show a metric on the site? If yes, the README's 95% / 3.9 s P50 on 10 questions (2026-12-10), or the résumé's 80% / 3.88 s? (Your notes say v0.5 is in progress; GitHub shows v0.4.2rc1. Neither is on the site.) | F9, R6, H3 |
| Q4 | FPGA: is there a measured on-board speedup? Did the 128×128 build run end to end on the board? | F2, R19 |
| Q5 | FPGA: what was your part in the team of four? | O1 |
| Q6 | BayesianIMC-Core: what was your part in the team of three? | O2 |
| Q7 | Dev-Saarathi: "led" the backend (your notes, résumé "Architected") or "worked on" it (site)? The backend repo has 7 of 8 commits by your teammate. | O3 |
| Q8 | Stratos: what was your part? | O4 |
| Q9 | Hearing aid: team of three (LinkedIn, GitHub profile) or one person (repo README)? Add it to the site? | G16, H6 |
| Q10 | "4+ years coding": from which year? | N1 |
| Q11 | Olympiad "65+ international medals" and "7 years": keep? Any record I can cite? | N2, R25 |
| Q12 | DPS "Special Scholar Award (6 consecutive years)" and subject topper: keep? | N3 |
| Q13 | Video-conferencing app: link? Was any of this paid work (the "Freelance" title)? | N7, R20 |
| Q14 | Location: Warangal or Bengaluru, site and LinkedIn? | F12, L12 |
| Q15 | ShabdSetu: `shabdsetu.vercel.app` or `shabdsetu-omega.vercel.app`? | F13 |
| Q16 | ShabdSetu "95%+ accuracy": did your team measure it, or is it the IndicTrans2 model's figure? | N6, R8 |
| Q17 | Demote ProdScrape (card and bullet)? Keep the Mixxx card or fold it into the open-source bullet? | G23, G24 |
| Q18 | Add Aporia and Atelier as cards? (Atelier was built largely with Lovable.) | G12, G13 |
| Q19 | RiskMesh: status `open-source` or `in-progress` while it's being upgraded through spring 2027? | R7 |
| Q20 | YC Top 50: do you have a certificate or image for an award card, or experience bullet only? | G1 |
| Q21 | Chrono image: replace with a real chart from the repo (e.g. the feature-importance plot), or remove the image? | N5 |
| Q22 | Uktam GitHub link: point at the app repo `ashb155/uktam`, or relabel the website repo as "Website source"? | F14, O7 |

---

## Appendix: fact table

| Claim | Value | Source | Date on source |
|---|---|---|---|
| Degree | B.Tech ECE, NIT Warangal, Aug 2024 – May 2028 | RES, LI-E | 2026-12-11 / read 2026-12-18 |
| Year | 3rd year | DEC | 2026-12-11 |
| School | DPS-MIS Doha, CBSE PCM + CS, Apr 2024 (LI: Mar 2017 – Mar 2024) | RES, LI-E | — |
| Uktam role | Co-founder, Aug 2026 – present, Bengaluru, remote | RES, LI-X | 2026-12-11 / 2026-12-18 |
| Uktam work | Website; Android QA (pre-merge review, 20+ issues); iOS port scoped | RES, LI-X | same |
| Uktam co-founders | You "with 3 others" on the YC post | LI-P1 | ≈ Nov 2026 |
| Uktam languages | English + Hindi, Kannada, Malayalam, Marathi, Tamil, Telugu, Bengali, Gujarati | WEB-U | read 2026-12-18 |
| Uktam languages (earlier) | 6 Indian | LI-P3, LI-P1, app README, uktam-web README (README last changed 2026-08-14) | Aug–Nov 2026 |
| Uktam stack | Sherpa-ONNX (AI4Bharat IndicConformer), Sarvam Translate via llama.cpp (JNI), Android TTS; Kotlin, C++ | `ashb155/uktam` README | pushed 2026-08-19 |
| Uktam speed | ~200 ms on-device ASR; translation 7–11 s; 19 MB install | WEB-U | read 2026-12-18 |
| Uktam Play | 100+ downloads, 4.7 (6 reviews), v1.2.0 adds English and new Indic languages | PLAY | Nov 26, 2026 |
| YC × Symphony | Top 50 of 2,000+ Voice AI submissions | LI-HA, LI-P1, GH-P | Nov 2026 |
| SIH 2025 | National Finalist; 1,360 Grand Finale teams; 1.4 lakh+ teams; 2,587 institutions; Top 5 in PS | RES | Dec 2025 |
| SIH 2025 (alt) | 1,360 teams from 72,000+ ideas; Top 5 | LI-HA, LI-A | read 2026-12-18 |
| SIH team | Six members (team name BisiGitBaath) | LI-P4 | ≈ late 2025 |
| SIH role | Team co-lead; led the web app | TEST | 2026-12-12 |
| ShabdSetu | 10 Indian languages; IndicTrans2 → HF API → Google Translate; 800 phrases (80/language); 27 achievements; sub-50 ms cached responses; Sep–Dec 2025 | RES, GH-ShabdSetu (private, yours) | pushed 2026-01-08 |
| ContextCraft | Solo; PyPI `contextcraft-py`; latest PyPI 0.4.1 (GitHub v0.4.1 2026-12-11, v0.4.2rc1 pre-release 2026-12-12); Apr–May 2026 | GH-META, LI-P2, RES | — |
| ContextCraft eval (old) | 80% hit rate, 3.88 s P50, "30 queries / 3 iterations" | RES, LI-P2, GH-P | May–Jun 2026 |
| ContextCraft eval (current) | 95.0% hit, 90.0% faithful, P50 3,911 ms, 10 questions × 3 runs, 545 chunks | GH-ContextCraft, BENCHMARK.md | 2026-12-10 |
| ContextCraft method | tree-sitter (Py, JS, TS, Go); RRF of pgvector cosine + PostgreSQL full-text; Cohere rerank-v5.0-pro (20→10); Python import edges; git blame; multi-repo per-repo RRF; CI: ruff, mypy, pytest | GH-ContextCraft | pushed 2026-12-12 |
| RiskMesh | Solo (sole contributor); Razorpay AI Buildathon Track 02; benchmark over 4 synthetic worlds, 30 seeds; shipped edge_sgc 80.7% vs hand-weighted 66.5% (v2-medium, 30% capacity); all simulated | GH-RiskMesh, GH-META | pushed 2026-12-18 |
| RiskMesh v1 | Eight label-free signals; Tier 2 XGBoost first refused, later admitted; signal bug RISK-005 found | `docs/reference/buildathon-v1.md` | — |
| Dev-Saarathi | Duo; 11 languages = 10 Indian + English; Transcribe + Bedrock Nova Pro; backoff 3→5→8 s; Jan–Mar 2026 | GH-dev-saarathi, RES | pushed 2026-03-09 |
| Dev-Saarathi numbers | 3–6 s latency; −45% Lambda invocations; −35% compute cost | RES only | 2026-12-11 |
| Dev-Saarathi commits | Extension: you 12, teammate 8. Backend `ds_arch`: teammate 7, you 1 | GH-META | read 2026-12-18 |
| Stratos | Duo; IBM AI Builders Challenge "AI Inside the Match"; Granite 4 H small on watsonx.ai, Docling, ChromaDB, Langflow, Context Forge MCP gateway; D3 timeline; 10 languages; 3 fluency tiers | GH-fifa-ibm, NOTES | pushed 2026-06-26 |
| Stratos commits | You 46, teammate 5 | GH-META | read 2026-12-18 |
| FPGA | Team of 4 (DSD lab); Nexys 4 DDR (Artix-7); Vitis HLS 2024.2 Otsu IP, II=1; MicroBlaze; watershed; estimated 144–229×; "expected" board output 37.1×; Dice 0.98; Vivado bitstream generated; re-validation pending | GH-FPGA, LI-E | pushed 2026-04-06 |
| BayesianIMC-Core | Team of 3 (DCD lab); Verilog; SRAM weights, 8-bit LFSR, Kogge-Stone popcount, 8 samples; simulated in Vivado; repo created 2025-11-27 | GH-BayesianIMC-Core, LI-E | — |
| Hearing aid | TI LCDK C6748, DSP lab; 48 kHz; 5-band multirate bank or FFT-256 OLA; output within 2e-5 of Python; CPU 10.5% / 4.2%; v1.0 31 Oct 2026; team of 3 (LI-E, GH-P) vs "one person" (repo) | GH-c6748-hearing-aid, LI-E, GH-P | pushed 2026-11-05 |
| Nexus | Solo; Go; round robin; TCP active checks (10 s) + passive via custom transport; retry max 3 | GH-Nexus, GH-META | pushed 2026-12-17 |
| Humanify | Solo; Next.js 16, Supabase, Gemini (free) / Claude BYOK (Pro), 5 tones, 10/day free limit; created 2025-12-14 | GH-Humanify | pushed 2026-06-01 |
| Chrono | Solo; 10 US stocks; 85 features; LR+RF+XGBoost soft vote; ensemble accuracy 0.5217; 15% vol target; created 2026-03-22 | GH-Chrono | pushed 2026-06-01 |
| Glyph | Solo; React, TS, Dexie; 7 themes; created 2026-01-02 | GH-Glyph | pushed 2026-02-15 |
| Aporia | FastAPI, Groq (Llama 3), ChromaDB RAG, JWT; created 2026-01-24 | GH-Aporia | pushed 2026-01-25 |
| Atelier | React + Supabase + Gemini wardrobe app; 12/16 commits by lovable-dev[bot] | GH-Atelier, GH-META | pushed 2025-12-29 |
| ProdScrape | `AVR-codes/ProdScrape`; README is a title only; 1 commit; created 2025-11-01 | GH-META | — |
| ImageLab | PR #256 "Laplacian edge detection operator with unit tests", MERGED 2026-04-23 | GH-META | — |
| Mixxx | Issue #10010 open; your evidence comments 2026-12-07/08; 0 PRs by you | GH-META | — |
| Mixxx study | RMS 1.913–2.199 BPM pooled, 6 sessions, 2 tappers | GH-mixxx-tap-tempo-sim | pushed 2026-12-08 |
| Repositories | 24 public non-fork; 4 public forks; 49 total incl. private | GH-META | 2026-12-18 |
| Certifications | 13 (Google 3, Meta 5, IBM 5), May–Jun 2025 | RES, site | LinkedIn lists 10 |
| Availability | Jan–Jul 2027; remote from Jan; remote or on-site from May; open to relocating | TEST/FAQ | 2026-12-12 |
| LinkedIn location | Bengaluru, Karnataka; open to work (recruiters only), on-site/hybrid/remote | LI | read 2026-12-18 |
| Google Big Code 2026 | Cleared qualifier (top 15,000); not past Round 1 | LinkedIn post ≈ Apr 2026 | not proposed for the site |
