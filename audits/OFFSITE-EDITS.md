# Off-site edits: paste by hand

Final text for LinkedIn (L1–L12), GitHub (H1–H12) and the résumé, using your answers of 2026-12-18. Facts match the site on branch `content/review`.

---

## LinkedIn

### L1 Headline

```
Uktam.ai co-founder. I build AI tools, full-stack apps and FPGA hardware. | SIH 2025 National Finalist | ECE @ NIT Warangal ’28 | Open to internships Jan–Jul 2027
```

### L2, L3, L7, L8, L9, L10 About (replace the whole section)

```
Most speech translation apps stop working when the signal drops. Uktam keeps going. I co-founded Uktam.ai to translate spoken conversations between Indian languages entirely on the phone, with no internet and no audio sent to a server.

The app is live on Google Play in English and 8 Indian languages. Speech recognition, translation and text-to-speech all run on the device, and recognition takes a fraction of a second. I built the company website, I own QA and testing for the Android app, and I scoped the iOS port. Uktam also made the Top 50 out of 2,000+ submissions at the Y Combinator × Symphony Voice AI BUiLDATHON.

Before Uktam, I worked on ShabdSetu, a multilingual AI learning platform, with my team of six at Smart India Hackathon 2025. I was co-lead and led the web app. We were one of 1,360 Grand Finale teams from 72,165 ideas submitted by 68,766 teams, and ranked Top 5 in our problem statement.

Most of my side projects are developer tools and LLM apps. ContextCraft is a code search engine I built alone and published on PyPI. It's AST-aware, so it searches code by its structure, and it finds the right source file 95% of the time on 10 test questions. Dev-Saarathi is a voice-first coding assistant built on RAG and AWS. RiskMesh, my entry for the Razorpay AI Buildathon, detects coordinated fraud rings in payments. My first open-source pull request, a Laplacian edge-detection operator for ImageLab, was merged in April 2026.

I work mostly in Python and TypeScript, with FastAPI, Next.js, React, PostgreSQL and AWS. At NIT Warangal I also build hardware in lab teams: a real-time hearing aid on a TI C6748 DSP board and an FPGA accelerator for brain-tumor segmentation on a Nexys 4 DDR.

I'm available for AI/ML and software engineering internships from January to July 2027: remote from January, remote or on-site from May, and open to relocating. I'm also open to research collaborations in NLP, speech and edge AI. Message me here or email aneeshvrao2017@gmail.com. More of my work is at aneesh.codes.
```

### L3 Experience → Uktam.ai, description

```
Uktam.ai is a real-time speech-to-speech translator for Indian languages that runs entirely on the phone, with no internet needed. The Android app is live on Google Play in English and 8 Indian languages.
• Built and maintain the company website
• Own QA and testing for the Android app: I review code before merge and have filed 20+ issues (bugs, performance, accessibility, security)
• Scoped the iOS port of the app
• Uktam made the Top 50 out of 2,000+ submissions at the Y Combinator × Symphony Voice AI BUiLDATHON
```

### L4 Projects section (add each)

Start dates are each repo's creation month on GitHub; change them if you started earlier. Tick "I am currently working on this" only where you still are.

**ContextCraft** · Start May 2026 · Associated with: none · Link: https://pypi.org/project/contextcraft-py/
```
Solo. A code search tool on PyPI (contextcraft-py). It splits Python, JavaScript, TypeScript and Go files into function- and class-level chunks with tree-sitter, links Python imports, adds git blame metadata and stores embeddings in pgvector. Search fuses vector and PostgreSQL full-text results with Reciprocal Rank Fusion, then Cohere reranks them. It finds the right source file 95% of the time on 10 test questions, 3.9 s P50.
```

**RiskMesh** · Start Aug 2026 · Link: https://github.com/AneeshVRao/RiskMesh
```
Solo. Started as my Razorpay AI Buildathon entry (Track 02, AI Risk Manager) and grew into a benchmark. It links accounts, devices, IPs, cards and merchants into one graph and queues each connected group for an analyst; nothing is blocked automatically. I benchmarked a hand-weighted rule scorer first. Across 30 seeds of simulated data, the shipped graph model recovers 80.7% of rings at 30% analyst capacity, against 66.5% for the rule scorer.
```

**Dev-Saarathi** · Start Feb 2026 · Link: https://github.com/ashb155/dev-saarathi
```
Duo project; I worked on the AWS backend (Lambda, Bedrock, DynamoDB, S3) and packaged and released the extension. A VS Code extension that answers coding questions in 10 Indian languages and English, typed or spoken. Amazon Transcribe turns speech into text, Amazon Bedrock Nova Pro writes the answer with code, and Apply Code inserts it into the editor in one click.
```

**Stratos** · Jun 2026 · Link: https://github.com/ashb155/fifa-ibm
```
Duo project; I built the frontend and the AI pipeline: RAG over ChromaDB with IBM Granite on watsonx.ai, orchestrated in Langflow. A two-person entry for the IBM AI Builders Challenge - AI Inside the Match. Click a card, goal or formation change on the D3 match timeline and a chat explains it at beginner, casual or tactical depth, in any of 10 languages. IBM Granite on watsonx.ai answers from the Laws of the Game and team profiles, which Docling parses into ChromaDB; Langflow and an MCP gateway connect the pieces.
```

**ShabdSetu** · 2025 (set the months yourself) · Associated with: National Institute of Technology Warangal · Link: https://shabdsetu.vercel.app
```
Team of six, Smart India Hackathon 2025 National Finalist; I was co-lead and led the web app. Our team's language-learning app for 10 Indian languages, with XP, streaks, 27 achievements and leaderboards. Translations fall back from a local IndicTrans2 model to the Hugging Face API, then Google Translate. It covers 800 phrases (80 per language) with auto-romanization and pronunciation scoring.
```

**FPGA Brain Tumor Segmentation** · Feb 2026 · Associated with: NIT Warangal · Link: https://github.com/akulasahasra75/FPGA--Brain-Tumor-Segmentation
```
Team of 4 (Digital System Design Lab); I wrote most of the code and the team did the testing. Simulated and implemented on the Nexys 4 DDR board. A Vitis HLS accelerator computes the Otsu threshold with II=1 loops, and a MicroBlaze CPU picks a fast, normal or careful mode from image statistics and runs watershed labelling. HLS cycle counts put the speedup over software at an estimated 144–229x; on high-contrast test MRI images it scores a Dice of 0.98.
```

**Real-Time Hearing Aid (TI C6748)** · Oct 2026 · Associated with: NIT Warangal · Link: https://github.com/AneeshVRao/c6748-hearing-aid
```
Team of 3 (DSP lab); I built the implementation. A hearing aid running in real time on the TI LCDK C6748. At 48 kHz it runs either a 5-band multirate filter bank or FFT-256 overlap-add, with gains from the half-gain rule capped at 30 dB. On the board its output matches the Python reference to within 2e-5, at 10.5% and 4.2% CPU load at 300 MHz for the two modes.
```

**BayesianIMC-Core** · Nov 2025 · Associated with: NIT Warangal · Link: https://github.com/AneeshVRao/BayesianIMC-Core
```
Team of 3 (Digital Circuit Design Lab); I wrote most of the code and the team did the testing. A Verilog core, simulated in Vivado, that runs Bayesian inference inside its weight memory. It reads weights from SRAM, perturbs them with 8-bit LFSR noise under a confidence mask, counts bits with a Kogge-Stone popcount and takes 8 samples to output a posterior mean and a variance-based confidence.
```

**Nexus** · Nov 2025 · Link: https://github.com/AneeshVRao/Nexus
```
Solo. An HTTP reverse proxy and load balancer in Go. It spreads traffic across backends with a thread-safe round robin, probes them over TCP in the background, notices failed requests through a custom HTTP round-tripper, and retries on a healthy backend.
```

**Humanify** · Dec 2025 · Link: https://humanify-kohl.vercel.app
```
Solo. A Next.js and Supabase web app that rewrites AI-generated text in one of five tones. Free users get Gemini; Pro users bring their own Claude API key. Rate limits apply per IP (Upstash Redis) and per user.
```

### L5 Licenses & certifications (add the three missing)

| Name | Issuer | Issued | Credential ID | URL |
|---|---|---|---|---|
| Foundations of AR | Meta | May 2025 | QKTA86LCJRQB | https://coursera.org/verify/QKTA86LCJRQB |
| What is Data Science? | IBM | May 2025 | ZVNX8IEXF4JD | https://coursera.org/verify/ZVNX8IEXF4JD |
| Tools for Data Science | IBM | May 2025 | E0AQJMVXNWD5 | https://coursera.org/verify/E0AQJMVXNWD5 |

### L6 Skills (add, then pin Verilog and FPGA in your top skills)

```
Verilog · Field-Programmable Gate Arrays (FPGA) · Vitis HLS · Digital Signal Processing · Go (Programming Language) · PostgreSQL · Docker
```

### L7 Honors & awards → National Finalist - Smart India Hackathon 2025, description

```
Team BisiGitBaath, NIT Warangal. Our project ShabdSetu, a multilingual AI learning platform, was one of 1,360 Grand Finale teams from 72,165 ideas submitted by 68,766 teams, and ranked Top 5 in our problem statement. I was team co-lead and led the web app.
```

### L11 Featured (add two links)

- https://pypi.org/project/contextcraft-py/ · Title: `ContextCraft on PyPI` · Description: `AST-aware code search I built alone. Finds the right source file 95% of the time on 10 test questions.`
- https://github.com/AneeshVRao/RiskMesh · Title: `RiskMesh` · Description: `Benchmark and local demo for finding coordinated payment-fraud rings in a transaction graph.`

### L12 Location

```
Warangal, Telangana, India
```

---

## GitHub

### H1 Profile README header (`AneeshVRao/AneeshVRao`, `assets/header.svg` text and its `alt`)

```
Aneesh Venkatesha Rao. Uktam.ai co-founder. I build AI tools, full-stack apps and FPGA hardware. ECE at NIT Warangal, class of 2028. Open to internships Jan–Jul 2027: remote from January, remote or on-site from May.
```

### H2, H3 Profile readouts (`assets/readouts.svg` text and its `alt`)

```
Uktam.ai: an offline Indic speech pipeline in English and 8 Indian languages. Top 50 of 2,000+ entries at the Y Combinator × Symphony voice AI buildathon. One of 1,360 Grand Finale teams from 72,165 ideas at Smart India Hackathon 2025. ContextCraft finds the right source file 95% of the time on 10 test questions, 3.9 s P50.
```

### H2 Uktam card (`assets/card-uktam.svg` text and its `alt`)

```
Uktam.ai, live on Google Play. Translates speech between English and 8 Indian languages on the phone, without internet.
```

### H4 Dev-Saarathi card (`assets/card-dev-saarathi.svg` text and its `alt`)

```
Dev-Saarathi, a VS Code extension that answers coding questions in 11 languages (10 Indian and English), typed or spoken. Duo project.
```

### H5 New cards and an open-source line (profile README)

- Stratos: `Stratos, a two-person entry for IBM's AI Inside the Match challenge. A football match timeline whose chat explains any moment in 10 languages.` → https://github.com/ashb155/fifa-ibm
- Nexus: `Nexus, an HTTP load balancer in Go with round-robin, health checks and failover.` → https://github.com/AneeshVRao/Nexus
- FPGA: `FPGA brain-tumor segmentation, a four-person lab project: an HLS Otsu accelerator on a Nexys 4 DDR, estimated 144–229x faster than software.` → https://github.com/akulasahasra75/FPGA--Brain-Tumor-Segmentation
- Open source line: `Open source: my Laplacian edge-detection operator was merged into c2siorg/imagelab (PR #256).` → https://github.com/c2siorg/imagelab/pull/256
- BayesianIMC card (existing, update): `Bayesian IMC Core, in-memory Bayesian inference written in Verilog by a team of three; I wrote most of the code.`

### H6 Hearing aid

Profile card (`assets/card-hearing-aid.svg` text and its `alt`):
```
A real-time hearing aid on a TI C6748 DSP board, built by a team of three; I built the implementation.
```
`c6748-hearing-aid` README heading, replace `## Schedule (2 weeks, one person)` with:
```
## Schedule (2 weeks, team of three)
```

### H7 Repo descriptions, topics, homepage (Settings → About on each repo)

| Repo | Description | Topics | Homepage |
|---|---|---|---|
| ContextCraft | `AST-aware code search: tree-sitter chunks, hybrid RRF over pgvector and Postgres full-text, Cohere rerank. On PyPI as contextcraft-py.` | rag, code-search, pgvector, tree-sitter, fastapi, python | https://pypi.org/project/contextcraft-py/ |
| RiskMesh | `Benchmark and local demo for finding coordinated payment-fraud rings in a transaction graph. Razorpay AI Buildathon entry.` | fraud-detection, graph-ml, benchmark, fastapi, react | |
| Chrono | `ML trading research pipeline: walk-forward backtests on 10 US stocks, soft-voting ensemble, volatility targeting.` | quantitative-finance, backtesting, xgboost, scikit-learn | |
| Glyph | `Terminal-style, local-first notes app in the browser (React, TypeScript, Dexie/IndexedDB).` | notes, local-first, react, typescript | |
| BayesianIMC-Core | `Bayesian in-memory computing core in Verilog: SRAM weights, LFSR sampling, Kogge-Stone popcount. Team of three.` | verilog, rtl, in-memory-computing, vivado | |
| c6748-hearing-aid | `Real-time hearing aid on the TI C6748 DSP: multirate filter bank or FFT-256 overlap-add at 48 kHz. Team of three.` | dsp, tms320c6748, hearing-aid, matlab, c | |
| mixxx-tap-tempo-sim | `Simulation and recorded taps comparing tap-tempo BPM estimators, for Mixxx issue #10010.` | mixxx, simulation, statistics | |
| Aporia | `FastAPI chat backend with RAG over ChromaDB and Groq-hosted Llama 3.` | fastapi, rag, chromadb | |
| Atelier | `Wardrobe tracker with laundry state and Gemini outfit suggestions (React, Supabase).` | react, supabase, gemini | |
| portfolio | `Source of aneesh.codes: React, TypeScript, Vite, plain CSS tokens, data files with tests that pin the facts.` | portfolio, react, typescript, vite | https://aneesh.codes |

### H8 Nexus

Description:
```
HTTP load balancer in Go: round-robin, active and passive health checks, failover.
```
README, replace `git clone https://github.com/YOUR_USERNAME/nexus-lb.git` and `cd nexus-lb` with:
```
git clone https://github.com/AneeshVRao/Nexus.git
cd Nexus
```

### H9 Humanify README

Replace `Humanify is a **production-ready SaaS application** that converts AI-generated content into natural, human-sounding text.` with:
```
Humanify is a web app that rewrites AI-generated text in one of five tones.
```
Delete the line `**Currently serving users in India** with Razorpay payment integration at ₹999/month for Pro tier.` (no other source supports paying users). If payments are wired up but unused, write instead:
```
Razorpay and Stripe are configured for a Pro tier.
```

### H10 Chrono README

Replace the tagline `**A production-grade, multi-asset machine learning trading engine built for quantitative research.**` with:
```
**An ML trading research pipeline with walk-forward backtests on 10 US stocks.**
```
Replace the `License: private` badge with an MIT badge if the repo is MIT, or remove it.

### H11 Stratos README (your teammate's repo, `ashb155/fifa-ibm`)

Ask them to replace:
```
git clone https://github.com/AneeshVRao/stratos-fan-lens.git
cd stratos-fan-lens
```
with:
```
git clone https://github.com/ashb155/fifa-ibm.git
cd fifa-ibm
```

### H12 Forks

Archive or make private: `docs-agent`, `vibecoding` (no work of yours in them). Keep `imagelab` (holds merged PR #256) and `mixxx` (linked to the issue #10010 study).

---

## Résumé (`D:\Portfolio\Resume\Aneesh_Rao_NITW_ECE.pdf`, then copy to `public/resume.pdf`)

**Experience → Uktam.ai, bullet 2** (only the end changes)
```
Lead QA for the Android app -- reviewing code pre-merge and filing 20+ issues (bugs, performance, a11y, security) across pre-release and production -- while building the company's public-facing website; scoped the iOS port.
```

**Projects → ContextCraft, bullet 1**
```
Engineered a hybrid retrieval pipeline fusing tree-sitter AST parsing (Python, JS, TS, Go) with Reciprocal Rank Fusion; it finds the right source file 95% of the time on 10 test questions at 3.9s P50, and I benchmarked reranking and dependency-expansion variants against it.
```

**Projects → Dev-Saarathi, bullet 1**
```
Developed a VS Code extension with two AI interaction modes, typed queries and live voice, letting developers ask coding questions in 11 languages (10 Indian and English) and get answers with one-click code insertion.
```

**Projects → Dev-Saarathi, bullet 2** (role per your Q7 answer; the "Architected" claim is gone)
```
Worked on the serverless AWS backend (API Gateway, Lambda, Bedrock Nova Pro) in a duo, with a browser-mic fallback for sandboxed environments like Codespaces; our pipeline held voice-to-response latency to 3–6 s while cutting Lambda invocations 45% and compute cost 35%. Packaged and released the extension.
```

**Projects → ShabdSetu, bullet 1** (drops "95%+" and "curated" per Q16; says it was a team)
```
Co-led a six-person team building a language-learning platform for 10 Indian languages with a 3-tier translation fallback (local IndicTrans2, Hugging Face API, Google Translate), covering 800 phrases (80 per language) with auto-romanization and pronunciation scoring; I led the web app.
```

**Awards & Honors → Smart India Hackathon 2025, description**
```
Selected among 1,360 Grand Finale teams from 72,165 ideas submitted by 68,766 teams; ranked Top 5 within our problem statement.
```

**Awards & Honors → add (optional, above SIH)**
```
Y Combinator × Symphony Voice AI Buildathon -- Top 50                                    November 2026
Uktam.ai placed in the Top 50 of 2,000+ voice AI submissions.
```

Replace `public/resume.pdf` before merging `content/review`: pushing to `main` deploys, and the current résumé still has the old SIH, Dev-Saarathi, ContextCraft and ShabdSetu figures. After you replace it, `npm test` checks it matches `D:\Portfolio\Resume\Aneesh_Rao_NITW_ECE.pdf` byte for byte.
