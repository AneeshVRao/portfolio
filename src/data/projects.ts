// ─────────────────────────────────────────────────────────────
//  PROJECTS DATA
//  To add a project: copy one object, paste it, fill in fields.
//  To remove: delete the object.
//  To reorder: drag objects up/down (order = display order).
//  To edit: change the properties of the objects.
// ─────────────────────────────────────────────────────────────

export type ProjectStatus = 'shipped' | 'in-progress' | 'open-source' | 'archived'

export interface Project {
  id: string
  title: string
  tagline: string           // one sentence — shown on card
  description: string       // 2–3 sentences — shown on expanded/modal view
  tags: string[]            // tech stack tags; card shows the first 5, dialog and filters use all
  status: ProjectStatus
  year: number
  liveUrl?: string          // optional — live-link button, label from liveLinkLabel()
  links?: { label: string; href: string }[]  // optional — extra link pills between the live link and GitHub
  repoUrl?: string          // optional — shows "GitHub" button
  image?: string            // path relative to /src/assets/images/
  imageKind?: 'screenshot' | 'illustration'  // required with image: a real capture of the project's output, or a generated image
  imageAlt?: string         // required with image; illustrations start with "Illustration of"
  featured: boolean         // featured = larger card in grid
  role?: string             // optional — what Aneesh did, shown in the dialog; omit unless the owner confirmed it
}

export const STATUS_LABELS: Record<ProjectStatus, { label: string; color: string; bg: string }> = {
  'shipped':     { label: 'Shipped',     color: 'var(--icon-teal-text)',  bg: 'var(--icon-teal-bg)' },
  'in-progress': { label: 'In Progress', color: 'var(--accent-text)', bg: 'var(--accent-light)' },
  'open-source': { label: 'Open Source', color: 'var(--color-oss-text)',  bg: 'var(--color-oss-bg)' },
  'archived':    { label: 'Archived',    color: 'var(--text-muted)', bg: 'var(--bg-tag)' },
}

export const projectsSection = {
  eyebrow: 'Projects',
  heading: "Things I've Built",
  sub: 'Apps, tools and lab projects. Team projects say what I did.',
  hint: 'Tap or click a card for details',
  filterLabel: 'Filter projects by technology',
  closeModal: 'Close project details',
  sourceCode: 'Source code',
  sourceAria: (title: string) => `${title} source code on GitHub`,
  roleLabel: 'Role',
  // live region: the cards on screen, named by the filter ('All' adds no word, 'Other' reads as 'other')
  resultsLabel: (n: number, tag: string) =>
    `Showing ${n} ${tag === 'All' ? '' : `${tag === 'Other' ? 'other' : tag} `}project${n === 1 ? '' : 's'}`,
  moreButton: 'More Projects',
  lessButton: 'Show Less',
  // tags shown as filters even when only one project uses them (tags used by 2+ projects are always shown)
  allFilter: 'All',
  otherFilter: 'Other',
  githubCard: {
    href: 'https://github.com/AneeshVRao',
    title: 'More on GitHub',
    body: '20+ repositories, including coursework and experiments.',
    cta: 'Open GitHub',
  },
}

export const projects: Project[] = [
  // ── Featured (4 Projects) ──────────────────────────────────
  {
    id: 'uktam',
    title: 'Uktam.ai',
    tagline: 'Offline, on-device speech-to-speech translation for Indian languages.',
    description: 'Translates speech between English and 8 Indian languages entirely on the phone, so no audio leaves the device. Sherpa-ONNX handles recognition and Sarvam Translate runs through llama.cpp. The Android app is live on Google Play and made the Top 50 of 2,000+ entries at the Y Combinator × Symphony Voice AI Buildathon. I scoped the iOS port.',
    tags: ['Android', 'Sherpa-ONNX', 'llama.cpp', 'Sarvam Translate', 'LLMs', 'On-device AI'],
    status: 'shipped',
    year: 2026,
    liveUrl: 'https://play.google.com/store/apps/details?id=ai.uktam',
    // the website repo is not the app's source (owner, 2026-12-18), so it is a link, not repoUrl
    links: [
      { label: 'Website', href: 'https://uktam-web.vercel.app' },
      { label: 'Website source', href: 'https://github.com/Uktam-ai/uktam-web' },
    ],
    image: 'projects/uktam.webp', // owner's own Play Store screenshots
    imageKind: 'screenshot',
    imageAlt: 'Screenshots of the Uktam.ai Android app: a Hindi to Kannada translation chat, the offline setup screen and settings',
    featured: true,
    role: 'Co-founder; built the website, leads Android QA, scoped the iOS port',
  },
  {
    id: 'contextcraft',
    image: 'projects/contextcraft.webp',
    imageKind: 'screenshot',
    imageAlt: "Terminal output of ContextCraft answering a question about the itsdangerous library, with the source files it cited",
    title: 'ContextCraft',
    tagline: 'Searches a codebase by meaning, using AST-aware chunks instead of raw text.',
    description: 'A code search tool on PyPI (contextcraft-py). It splits Python, JavaScript, TypeScript and Go files into function- and class-level chunks with tree-sitter, links Python imports, adds git blame metadata and stores embeddings in pgvector. Search fuses vector and PostgreSQL full-text results with Reciprocal Rank Fusion, then Cohere reranks them. It finds the right source file 95% of the time on 10 test questions, 3.9 s P50.',
    tags: ['Python', 'tree-sitter', 'pgvector', 'FastAPI', 'Cohere'],
    status: 'shipped',
    year: 2026,
    liveUrl: 'https://pypi.org/project/contextcraft-py/',
    repoUrl: 'https://github.com/AneeshVRao/ContextCraft',
    featured: true,
    role: 'Solo',
  },
  {
    id: 'riskmesh',
    image: 'projects/riskmesh.webp',
    imageKind: 'screenshot',
    imageAlt: "Screenshot of RiskMesh's investigator view: a ring of accounts linked by shared devices, payment instruments and IP addresses to the merchants they used",
    title: 'RiskMesh',
    tagline: 'Finds coordinated payment-abuse rings in a transaction graph and hands them to an analyst.',
    description: 'Started as my Razorpay AI Buildathon entry (Track 02, AI Risk Manager) and grew into a benchmark. It links accounts, devices, IPs, cards and merchants into one graph and queues each connected group for an analyst; nothing is blocked automatically. I benchmarked a hand-weighted rule scorer first. Across 30 seeds of simulated data, the shipped graph model recovers 80.7% of rings at 30% analyst capacity, against 66.5% for the rule scorer.',
    tags: ['Python', 'FastAPI', 'Graph analytics', 'XGBoost', 'React'],
    status: 'in-progress',
    year: 2026,
    repoUrl: 'https://github.com/AneeshVRao/RiskMesh',
    featured: true,
    role: 'Solo',
  },
  {
    id: 'shabdsetu',
    image: 'projects/shabdsetu.webp',
    imageKind: 'screenshot',
    imageAlt: "Screenshot of the ShabdSetu landing page: \"Learn Indian Languages Through Real Conversation\" beside cards for six languages",
    title: 'ShabdSetu',
    tagline: 'Our SIH 2025 finalist app for learning 10 Indian languages.',
    description: 'Our team\'s language-learning app for 10 Indian languages, with XP, streaks, 27 achievements and leaderboards. Translations fall back from a local IndicTrans2 model to the Hugging Face API, then Google Translate. It covers 800 phrases (80 per language) with auto-romanization and pronunciation scoring.',
    tags: ['Next.js', 'FastAPI', 'IndicTrans2', 'Whisper', 'Firebase'],
    status: 'shipped',
    year: 2025,
    liveUrl: 'https://shabdsetu.vercel.app',
    featured: true,
    role: 'Team co-lead; led the web app',
  },

  // ── Standard ──────────────────────────────────────────────
  {
    id: 'dev-saarathi',
    image: 'projects/dev-saarathi.webp',
    imageKind: 'illustration',
    imageAlt: "Illustration of the Dev-Saarathi panel in VS Code: a Hindi voice request for a quicksort function and the assistant's answer with code, beside the editor",
    title: 'Dev-Saarathi',
    tagline: 'A VS Code assistant you can ask by voice or text in 11 languages.',
    description: 'A VS Code extension that answers coding questions in 10 Indian languages and English, typed or spoken. Amazon Transcribe turns speech into text, Amazon Bedrock Nova Pro writes the answer with code, and Apply Code inserts it into the editor in one click. While it works, polling backs off from 3 s to 5 s to 8 s.',
    tags: ['TypeScript', 'VS Code Extension', 'AWS Lambda', 'Amazon Bedrock', 'LLMs', 'Python'],
    status: 'shipped',
    year: 2026,
    repoUrl: 'https://github.com/ashb155/dev-saarathi',
    featured: false,
    role: 'Duo project; I worked on the AWS backend (Lambda, Bedrock, DynamoDB, S3) and packaged and released the extension',
  },
  {
    id: 'nexus',
    image: 'projects/nexus.webp',
    imageKind: 'screenshot',
    imageAlt: "Terminal output of Nexus: the load balancer marking a stopped backend as down, then a 300-request load test with every request succeeding",
    title: 'Nexus',
    tagline: 'Concurrent HTTP load balancer in Go with active/passive health checking.',
    description: 'An HTTP reverse proxy and load balancer written in Go. It spreads traffic across backends with a thread-safe round robin, probes them over TCP in the background, notices failed requests through a custom HTTP round-tripper, and retries on a healthy backend so failover drops no requests.',
    tags: ['Go', 'Load Balancing', 'Networking', 'Reverse Proxy', 'Concurrency'],
    status: 'open-source',
    year: 2025,
    repoUrl: 'https://github.com/AneeshVRao/Nexus',
    featured: false,
    role: 'Solo',
  },
  {
    id: 'stratos',
    image: 'projects/stratos.webp',
    imageKind: 'screenshot',
    imageAlt: "Screenshot of the Stratos dashboard: the decision timeline for the 2022 World Cup final, Argentina 3–3 France",
    title: 'Stratos',
    tagline: 'Football tactics explained at your level, in your language.',
    description: 'A two-person entry for the IBM AI Builders Challenge - AI Inside the Match. Click a card, goal or formation change on the D3 match timeline and a chat explains it at beginner, casual or tactical depth, in any of 10 languages. IBM Granite on watsonx.ai answers from the Laws of the Game and team profiles, which Docling parses into ChromaDB; Langflow and an MCP gateway connect the pieces.',
    tags: ['IBM Granite', 'watsonx.ai', 'Docling', 'ChromaDB', 'LLMs', 'Langflow'],
    status: 'open-source',
    year: 2026,
    repoUrl: 'https://github.com/ashb155/fifa-ibm',
    featured: false,
    role: 'Duo project; I built the frontend and the AI pipeline: RAG over ChromaDB with IBM Granite on watsonx.ai, orchestrated in Langflow',
  },

  {
    id: 'humanify',
    image: 'projects/humanify.webp',
    imageKind: 'screenshot',
    imageAlt: "Screenshot of Humanify's demo: AI-generated text beside its rewritten version",
    title: 'Humanify',
    tagline: 'Rewrites AI-generated text so it reads like a person wrote it.',
    description: 'A Next.js and Supabase web app that rewrites AI-generated text in one of five tones. Free users get Gemini; Pro users bring their own Claude API key. Rate limits apply per IP (Upstash Redis) and per user.',
    tags: ['Next.js', 'Supabase', 'Tailwind CSS', 'Gemini / Claude', 'LLMs', 'TypeScript'],
    status: 'shipped',
    year: 2025,
    liveUrl: 'https://humanify-kohl.vercel.app',
    repoUrl: 'https://github.com/AneeshVRao/Humanify',
    featured: false,
  },
  {
    id: 'bayesianimc-core',
    image: 'projects/bayesianimc-core.webp',
    imageKind: 'screenshot',
    imageAlt: "Waveform from the repo's simulation of the BayesianIMC core: clock, reset, state machine, random-number and popcount signals through one inference",
    title: 'BayesianIMC-Core',
    tagline: 'A Verilog core that runs Bayesian inference inside its weight memory.',
    description: 'A Digital Circuit Design lab project by a team of three, simulated in Vivado. It reads weights from SRAM, perturbs them with 8-bit LFSR noise under a confidence mask, counts bits with a Kogge-Stone popcount and takes 8 samples to output a posterior mean and a variance-based confidence.',
    tags: ['Verilog', 'Hardware Design', 'In-Memory Computing', 'Vivado', 'Bayesian Inference'],
    status: 'open-source',
    year: 2025,
    repoUrl: 'https://github.com/AneeshVRao/BayesianIMC-Core',
    featured: false,
    role: 'Team of 3 (Digital Circuit Design Lab); I wrote most of the code and the team did the testing',
  },
  {
    id: 'chrono',
    image: 'projects/chrono.webp', // drawn from the README's feature-importance table (audits/illustrations/chrono.json)
    imageKind: 'screenshot',
    imageAlt: "Bar chart of Chrono's feature importances, from its README",
    title: 'Chrono',
    tagline: 'An ML trading research pipeline with walk-forward backtests on 10 US stocks.',
    description: 'A Python pipeline for testing trading strategies on 10 US stocks with 85 engineered features. Walk-forward validation retrains at every step and fits the scaler per fold, so no future data reaches training. A soft-voting ensemble of logistic regression, random forest and XGBoost produces signals, and volatility targeting sizes positions to 15% annual volatility.',
    tags: ['Python', 'scikit-learn', 'XGBoost', 'pandas', 'Quantitative Finance'],
    status: 'open-source',
    year: 2026,
    repoUrl: 'https://github.com/AneeshVRao/Chrono',
    featured: false,
  },
  {
    id: 'prodscrape',
    image: 'projects/prodscrape.webp',
    imageKind: 'screenshot',
    imageAlt: "Terminal output of a ProdScrape run summary: 41 medical-equipment suppliers found, with data-quality counts",
    title: 'ProdScrape',
    tagline: 'Automated web scraper to find suppliers from Indian trade and export portals.',
    description: 'Searches IndiaMART, the Indian Trade Portal and DGFT for manufacturers and suppliers, removes duplicates, and exports clean supplier lists with contact details to CSV or Excel. New sources are added through YAML configuration.',
    tags: ['Python', 'BeautifulSoup', 'Requests', 'Pandas', 'YAML'],
    status: 'open-source',
    year: 2025,
    repoUrl: 'https://github.com/AVR-codes/ProdScrape',
    featured: false,
  },
  {
    id: 'glyph',
    image: 'projects/glyph.webp',
    imageKind: 'screenshot',
    imageAlt: "Screenshot of Glyph's terminal-style interface listing its note commands",
    title: 'Glyph',
    tagline: 'A terminal-style, local-first notes app you drive from the keyboard.',
    description: 'A keyboard-driven notes app that keeps everything in the browser (React, TypeScript, Dexie on IndexedDB). It has full-text search, tags, command autocompletion, daily notes, undo for deletes, seven themes (CRT, Matrix and Solarized among them) and JSON export and import.',
    tags: ['React', 'TypeScript', 'Dexie', 'Tailwind CSS', 'Vite'],
    status: 'open-source',
    year: 2026,
    repoUrl: 'https://github.com/AneeshVRao/Glyph',
    featured: false,
  },
  {
    id: 'portfolio',
    image: 'projects/portfolio.webp',
    imageKind: 'screenshot',
    imageAlt: "Screenshot of this portfolio's hero section",
    title: 'This Portfolio',
    tagline: 'The site you are on: React, TypeScript and Framer Motion.',
    description: 'Built from scratch with React, TypeScript and Vite. Plain CSS with design tokens for the light and dark themes, Framer Motion for movement, and all copy kept in typed data files with tests that pin the facts.',
    tags: ['React', 'TypeScript', 'Vite', 'Framer Motion', 'CSS Grid'],
    status: 'open-source',
    year: 2026,
    repoUrl: 'https://github.com/AneeshVRao/portfolio',
    featured: false,
  },
  {
    id: 'fpga-brain-tumor-segmentation',
    image: 'projects/fpga-brain-tumor-segmentation.webp',
    imageKind: 'screenshot',
    imageAlt: "Output of the project's Python reference model: two test brain images, their segmentation masks and overlays",
    title: 'FPGA Brain Tumor Segmentation',
    tagline: 'An HLS accelerator for brain-tumor segmentation on an Artix-7 FPGA.',
    description: 'A Digital System Design lab project by a team of four, simulated and implemented on the Nexys 4 DDR board. A Vitis HLS accelerator computes the Otsu threshold with II=1 loops, and a MicroBlaze CPU picks a fast, normal or careful mode from image statistics and runs watershed labelling. HLS cycle counts put the speedup over software at an estimated 144–229x; on high-contrast test MRI images it scores a Dice of 0.98.',
    tags: ['VHDL', 'Verilog', 'HLS', 'MicroBlaze', 'FPGA'],
    status: 'open-source',
    year: 2026,
    repoUrl: 'https://github.com/akulasahasra75/FPGA--Brain-Tumor-Segmentation',
    featured: false,
    role: 'Team of 4 (Digital System Design Lab); I wrote most of the code and the team did the testing',
  },
  {
    id: 'c6748-hearing-aid',
    image: 'projects/c6748-hearing-aid.webp', // the repo's own plot (results/phase4/p4_board_vs_python.png), padded to 16:9
    imageKind: 'screenshot',
    imageAlt: "Plot from the repo's board test: the gap between the DSP board's output and the Python reference over 2 seconds of tones and noise, within 2e-5 in both modes",
    title: 'Real-Time Hearing Aid',
    tagline: 'A hearing aid running in real time on a TI C6748 DSP board.',
    description: 'A DSP lab project by a team of three on the TI LCDK C6748. At 48 kHz it runs either a 5-band multirate filter bank or FFT-256 overlap-add, with gains from the half-gain rule capped at 30 dB. On the board its output matches the Python reference to within 2e-5, at 10.5% and 4.2% CPU load at 300 MHz for the two modes.',
    tags: ['C', 'DSP', 'TI C6748', 'Python', 'MATLAB'],
    status: 'open-source',
    year: 2026,
    repoUrl: 'https://github.com/AneeshVRao/c6748-hearing-aid',
    featured: false,
    role: 'Team of 3 (DSP lab); I built the implementation',
  }
]
