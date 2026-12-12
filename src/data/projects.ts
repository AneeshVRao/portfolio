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
  imageKind?: 'screenshot' | 'illustration'  // required with image: a real capture, or a redraw of a real diagram (shows the Illustration tag)
  imageAlt?: string         // required with image; illustrations start with "Illustration of"
  featured: boolean         // featured = larger card in grid
  role?: string             // optional — what Aneesh did, shown in the dialog; omit unless the owner confirmed it
}

export const STATUS_LABELS: Record<ProjectStatus, { label: string; color: string; bg: string }> = {
  'shipped':     { label: 'Shipped',     color: 'var(--icon-teal-text)',  bg: 'var(--icon-teal-bg)' },
  'in-progress': { label: 'In Progress', color: 'var(--accent)',     bg: 'var(--accent-light)' },
  'open-source': { label: 'Open Source', color: 'var(--color-oss-text)',  bg: 'var(--color-oss-bg)' },
  'archived':    { label: 'Archived',    color: 'var(--text-muted)', bg: 'var(--bg-tag)' },
}

export const projectsSection = {
  eyebrow: 'Projects',
  heading: "Things I've Built",
  sub: 'A selection of real products, tools, and experiments.',
  hint: 'Tap or click a card for details',
  filterLabel: 'Filter projects by technology',
  closeModal: 'Close project details',
  sourceCode: 'Source code',
  sourceAria: (title: string) => `${title} source code on GitHub`,
  roleLabel: 'Role',
  illustrationLabel: 'Illustration', // tag on an illustrated image, card and dialog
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
    description: 'Speech-to-speech translation across 8 Indian languages that runs entirely on the phone, so no audio leaves the device. Built on Sherpa-ONNX and llama.cpp with Sarvam Translate; the Android app is live and an iOS port is in progress.',
    tags: ['Android', 'Sherpa-ONNX', 'llama.cpp', 'Sarvam Translate', 'LLMs', 'On-device AI'],
    status: 'shipped',
    year: 2026,
    liveUrl: 'https://play.google.com/store/apps/details?id=ai.uktam',
    links: [{ label: 'Website', href: 'https://uktam-web.vercel.app' }],
    repoUrl: 'https://github.com/Uktam-ai/uktam-web',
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
    tagline: 'CLI + API + Web UI that indexes codebases with tree-sitter, pgvector, and Cohere.',
    description: 'Indexes a codebase so you can search it by meaning. It splits source files into AST-aware chunks with tree-sitter, maps the import graph, adds git metadata, and stores embeddings in pgvector. Search combines keyword and vector matches, then reranks them with Cohere.',
    tags: ['Python', 'tree-sitter', 'pgvector', 'FastAPI', 'Cohere'],
    status: 'shipped',
    year: 2026,
    liveUrl: 'https://pypi.org/project/contextcraft-py/',
    repoUrl: 'https://github.com/AneeshVRao/ContextCraft',
    featured: true,
  },
  {
    id: 'riskmesh',
    image: 'projects/riskmesh.webp',
    imageKind: 'screenshot',
    imageAlt: "Screenshot of RiskMesh's investigator view: a ring of accounts linked by shared devices, payment instruments and IP addresses to the merchants they used",
    title: 'RiskMesh',
    tagline: 'Finds coordinated payment-abuse rings in a transaction graph and hands them to an analyst.',
    description: 'Built for the Razorpay AI Buildathon (Track 02, AI Risk Manager). It links accounts, devices, IPs, cards and merchants into one graph and scores each connected group on eight signals; the rule-based scorer was benchmarked first, and the XGBoost and GraphSAGE versions tested after it did not beat it on held-out data.',
    tags: ['Python', 'FastAPI', 'Graph analytics', 'XGBoost', 'React'],
    status: 'open-source',
    year: 2026,
    repoUrl: 'https://github.com/AneeshVRao/RiskMesh',
    featured: true,
  },
  {
    id: 'shabdsetu',
    image: 'projects/shabdsetu.webp',
    imageKind: 'screenshot',
    imageAlt: "Screenshot of the ShabdSetu landing page: \"Learn Indian Languages Through Real Conversation\" beside cards for six languages",
    title: 'ShabdSetu',
    tagline: 'Gamified language-learning platform for 10 Indian languages.',
    description: 'A gamified language-learning platform for 10 Indian languages, built on a 3-tier translation fallback (local IndicTrans2, then the Hugging Face API, then Google Translate). It reaches 95%+ accuracy across 800+ curated phrases, with auto-romanization and pronunciation scoring.',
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
    tagline: 'A VS Code AI assistant you can talk or type to in 11 Indian languages.',
    description: 'A VS Code extension that takes voice or text in 11 Indian languages. Amazon Transcribe turns speech into text and Amazon Bedrock Nova Pro answers; it explains code in your language, highlights it, and can insert a suggested change in one click.',
    tags: ['TypeScript', 'VS Code Extension', 'AWS Lambda', 'Amazon Bedrock', 'LLMs', 'Python'],
    status: 'shipped',
    year: 2026,
    repoUrl: 'https://github.com/ashb155/dev-saarathi',
    featured: false,
    role: "Duo project; helped in the distributed backend (AWS Lambda, Bedrock, DynamoDB, S3) and the extension's packaging and release",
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
  },
  {
    id: 'stratos',
    image: 'projects/stratos.webp',
    imageKind: 'screenshot',
    imageAlt: "Screenshot of the Stratos dashboard: the decision timeline for the 2022 World Cup final, Argentina 3–3 France",
    title: 'Stratos',
    tagline: 'Football tactics explained at your level, in your language.',
    description: 'A team project for the IBM AI Builders Challenge - AI Inside the Match: a D3 match timeline where any card, goal or formation change can be explained by a chat that answers in 10 languages. Runs IBM Granite on watsonx.ai with Docling, ChromaDB and Langflow.',
    tags: ['IBM Granite', 'watsonx.ai', 'Docling', 'ChromaDB', 'LLMs', 'Langflow'],
    status: 'open-source',
    year: 2026,
    repoUrl: 'https://github.com/ashb155/fifa-ibm',
    featured: false,
    role: 'Duo project',
  },
  {
    id: 'mixxx-tap-tempo',
    title: 'Mixxx tap-tempo study',
    tagline: 'How accurately do tap-tempo estimators recover the BPM?',
    description: 'A simulation plus recorded tapping data comparing BPM estimators for Mixxx issue #10010, proposed on the Mixxx issue tracker. On real taps the differences were modest: pooled RMS error of 1.91 to 2.20 BPM across 6 sessions by 2 tappers.',
    tags: ['Python', 'NumPy', 'Matplotlib', 'Simulation', 'Statistics'],
    status: 'open-source',
    year: 2026,
    repoUrl: 'https://github.com/AneeshVRao/mixxx-tap-tempo-sim',
    image: 'projects/mixxx-tap-tempo.webp', // the repo's own simulation plot (results/error_vs_taps_clean_sigma20.png)
    imageKind: 'screenshot',
    imageAlt: "Plot from the repo's simulation: RMS BPM error falling as the number of taps grows, for six estimators at 120 BPM",
    featured: false,
  },

  {
    id: 'humanify',
    image: 'projects/humanify.webp',
    imageKind: 'screenshot',
    imageAlt: "Screenshot of Humanify's demo: AI-generated text beside its rewritten version",
    title: 'Humanify',
    tagline: 'Rewrites AI-generated text so it reads like a person wrote it.',
    description: 'A web app that rewrites AI-generated text for readability and flow. Built with Next.js, TypeScript and Supabase; it routes requests between the Gemini and Claude APIs, offers several output tones, and enforces rate limits.',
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
    tagline: 'A Bayesian in-memory computing core in Verilog RTL.',
    description: 'A Bayesian in-memory computing core in Verilog RTL, aimed at low-power edge AI. Inference runs where the weights are stored, so less data moves. It has SRAM weight tables, confidence-driven stochastic weight perturbation from 8-bit LFSRs, and a Kogge-Stone popcount adder pipeline.',
    tags: ['Verilog', 'Hardware Design', 'In-Memory Computing', 'Vivado', 'Bayesian Inference'],
    status: 'open-source',
    year: 2024,
    repoUrl: 'https://github.com/AneeshVRao/BayesianIMC-Core',
    featured: false,
  },
  {
    id: 'chrono',
    image: 'projects/chrono.webp', // owner-supplied generated image (audits/illustrations/chrono.json)
    imageKind: 'illustration',
    imageAlt: 'Illustration of a Chrono landing page with a mock backtest dashboard',
    title: 'Chrono',
    tagline: 'A multi-asset ML trading and backtesting engine for strategy research.',
    description: 'A Python pipeline for researching trading strategies on historical data. Walk-forward cross-validation keeps future data out of training; XGBoost and Random Forest ensembles generate signals, and volatility targeting sizes the portfolio.',
    tags: ['Python', 'scikit-learn', 'XGBoost', 'pandas', 'Quantitative Finance'],
    status: 'open-source',
    year: 2025,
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
    description: 'A keyboard-driven notes app that keeps everything in the browser (React, TypeScript, Dexie on IndexedDB). It has full-text search, tags, command autocompletion, Matrix and Solarized CRT themes, and JSON backup export.',
    tags: ['React', 'TypeScript', 'Dexie', 'Tailwind CSS', 'Vite'],
    status: 'open-source',
    year: 2025,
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
    tagline: 'Brain tumor segmentation on an FPGA, 144–229x faster than the CPU.',
    description: 'A medical image segmentation system, simulated and implemented on the Nexys 4 DDR board, running 144–229x faster than the CPU baseline. A pipelined Otsu thresholding and morphological filter accelerator (II=1 loops) is written in Vitis HLS, and a MicroBlaze processor runs an adaptive control FSM for different precision modes.',
    tags: ['VHDL', 'Verilog', 'HLS', 'MicroBlaze', 'FPGA'],
    status: 'open-source',
    year: 2026,
    repoUrl: 'https://github.com/akulasahasra75/FPGA--Brain-Tumor-Segmentation',
    featured: false,
  }
]
