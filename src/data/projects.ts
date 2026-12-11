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
  tags: string[]            // tech stack tags, max 5
  status: ProjectStatus
  year: number
  liveUrl?: string          // optional — live-link button, label from liveLinkLabel()
  repoUrl?: string          // optional — shows "GitHub" button
  image?: string            // path relative to /src/assets/images/
  featured: boolean         // featured = larger card in grid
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
  closeModal: 'Close modal',
  sourceCode: 'Source Code',
  moreButton: 'More Projects',
  lessButton: 'Show Less',
  // tags shown as filters even when only one project uses them (tags used by 2+ projects are always shown)
  extraFilters: ['On-device AI', 'IBM Granite'],
  githubCard: {
    href: 'https://github.com/AneeshVRao',
    title: 'More on GitHub',
    body: '20+ repositories, including coursework and experiments.',
    cta: 'Open GitHub ↗',
  },
}

export const projects: Project[] = [
  // ── Featured (4 Projects) ──────────────────────────────────
  {
    id: 'uktam',
    title: 'Uktam.ai',
    tagline: 'Offline, on-device speech-to-speech translation for Indian languages.',
    // TODO(Aneesh): DECISIONS says 8 languages; the uktam-web README lists 6 (Hindi, Kannada, Malayalam, Marathi, Tamil, Telugu). Confirm the count.
    description: 'Speech-to-speech translation across 8 Indian languages that runs entirely on the phone, so no audio leaves the device. Built on Sherpa-ONNX and llama.cpp with Sarvam Translate; the Android app is live and an iOS port is in progress.',
    tags: ['Android', 'Sherpa-ONNX', 'llama.cpp', 'Sarvam Translate', 'On-device AI'],
    status: 'shipped',
    year: 2026,
    liveUrl: 'https://play.google.com/store/apps/details?id=ai.uktam',
    repoUrl: 'https://github.com/Uktam-ai/uktam-web',
    image: 'projects/uktam.webp',
    featured: true,
  },
  {
    id: 'contextcraft',
    title: 'ContextCraft',
    tagline: 'CLI + API + Web UI that indexes codebases with tree-sitter, pgvector, and Cohere.',
    description: 'An autonomous codebase indexing and semantic search system. It parses source files into AST-aware chunks using tree-sitter, maps internal import dependency graphs, enriches nodes with git metadata, and stores vector embeddings in pgvector. Implements a hybrid lexical-semantic search query pipeline with Cohere reranking for precise developer contextual answers.',
    tags: ['Python', 'tree-sitter', 'pgvector', 'FastAPI', 'Cohere'],
    status: 'shipped',
    year: 2026,
    liveUrl: 'https://pypi.org/project/contextcraft-py/',
    repoUrl: 'https://github.com/AneeshVRao/ContextCraft',
    image: 'projects/contextcraft.webp',
    featured: true,
  },
  {
    id: 'riskmesh',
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
    title: 'ShabdSetu',
    tagline: 'Gamified language-learning platform for 10 Indian languages.',
    description: 'A gamified language-learning platform for 10 Indian languages, built on a 3-tier translation fallback (local IndicTrans2, then the Hugging Face API, then Google Translate). It reaches 95%+ accuracy across 800+ curated phrases, with auto-romanization and pronunciation scoring.',
    tags: ['Next.js', 'FastAPI', 'IndicTrans2', 'Whisper', 'Firebase'],
    status: 'shipped',
    year: 2025,
    liveUrl: 'https://shabdsetu.vercel.app',
    image: 'projects/shabdsetu.webp',
    featured: true,
  },

  // ── Standard ──────────────────────────────────────────────
  {
    id: 'dev-saarathi',
    title: 'Dev-Saarathi',
    tagline: 'VS Code AI Copilot supporting voice and text in 11 Indian languages.',
    description: 'A modern VS Code AI copilot supporting dual voice and text interactions in 11 Indian regional languages. Powered by Amazon Bedrock Nova Pro and Amazon Transcribe for highly accurate voice-to-text, it acts as a localized developer companion. Features include syntax highlighting, localized explanations, and one-click code modification insertion.',
    tags: ['TypeScript', 'VS Code Extension', 'AWS Lambda', 'Amazon Bedrock', 'Python'],
    status: 'shipped',
    year: 2026,
    repoUrl: 'https://github.com/ashb155/dev-saarathi',
    image: 'projects/dev-saarathi.webp',
    featured: false,
  },
  {
    id: 'nexus',
    title: 'Nexus',
    tagline: 'Concurrent HTTP load balancer in Go with active/passive health checking.',
    description: 'A concurrent, custom HTTP reverse proxy and load balancer engineered in Go. It distributes traffic across backend instances utilizing a thread-safe round-robin algorithm. Includes active health checking via background TCP probes, passive failure detection using custom HTTP transport round-trippers, and graceful retries for zero-downtime failover.',
    tags: ['Go', 'Load Balancing', 'Networking', 'Reverse Proxy', 'Concurrency'],
    status: 'open-source',
    year: 2025,
    repoUrl: 'https://github.com/AneeshVRao/Nexus',
    image: 'projects/nexus.webp',
    featured: false,
  },
  {
    id: 'stratos',
    title: 'Stratos',
    tagline: 'Football tactics explained at your level, in your language.',
    // TODO(Aneesh): DECISIONS says "IBM AI Builders Challenge" and 6 languages; the fifa-ibm README says IBM "AI Inside the Match" Hackathon and 10 languages. Confirm both.
    description: 'A team project for the IBM AI Builders Challenge: a D3 match timeline where any card, goal or formation change can be explained by a chat that answers in 6 languages. Runs IBM Granite on watsonx.ai with Docling, ChromaDB and Langflow.',
    tags: ['IBM Granite', 'watsonx.ai', 'Docling', 'ChromaDB', 'Langflow'],
    status: 'open-source',
    year: 2026,
    repoUrl: 'https://github.com/ashb155/fifa-ibm',
    featured: false,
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
    featured: false,
  },

  {
    id: 'humanify',
    title: 'Humanify',
    tagline: 'Transform AI-generated text into natural, human-sounding writing instantly.',
    description: 'A web application designed to rewrite AI-generated text to improve readability and flow. Built with Next.js, TypeScript, and Supabase, it integrates Gemini and Claude APIs to route requests, customize output tones, and enforce rate limits.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Gemini / Claude'],
    status: 'shipped',
    year: 2025,
    liveUrl: 'https://humanify-kohl.vercel.app',
    repoUrl: 'https://github.com/AneeshVRao/Humanify',
    image: 'projects/humanify.webp',
    featured: false,
  },
  {
    id: 'bayesianimc-core',
    title: 'BayesianIMC-Core',
    tagline: 'Hardware-efficient Bayesian In-Memory Computing Engine in Verilog RTL.',
    description: 'A hardware-efficient Bayesian In-Memory Computing core designed in Verilog RTL for low-power edge AI processing. It executes probabilistic inference directly in memory to minimize data transfer bottlenecks. Features SRAM-based weight tables, confidence-driven stochastic weight perturbation using 8-bit LFSR random number generators, and a Kogge-Stone popcount adder pipeline.',
    tags: ['Verilog', 'Hardware Design', 'In-Memory Computing', 'Vivado', 'Bayesian Inference'],
    status: 'open-source',
    year: 2024,
    repoUrl: 'https://github.com/AneeshVRao/BayesianIMC-Core',
    image: 'projects/bayesianimc-core.webp',
    featured: false,
  },
  {
    id: 'chrono',
    title: 'Chrono',
    tagline: 'Multi-asset machine learning quantitative trading engine built for research.',
    description: 'A machine learning-driven quantitative trading and backtesting pipeline built for strategy research. Implemented in Python, it uses walk-forward temporal cross-validation to prevent lookahead bias. Employs ensemble ML models (XGBoost, Random Forest) and volatility-targeting portfolio optimization to backtest risk-managed strategies across historical data.',
    tags: ['Python', 'scikit-learn', 'XGBoost', 'pandas', 'Quantitative Finance'],
    status: 'open-source',
    year: 2025,
    repoUrl: 'https://github.com/AneeshVRao/Chrono',
    image: 'projects/chrono.webp',
    featured: false,
  },
  {
    id: 'prodscrape',
    title: 'ProdScrape',
    tagline: 'Automated web scraper to find suppliers from Indian trade and export portals.',
    description: 'Searches IndiaMART, the Indian Trade Portal and DGFT for manufacturers and suppliers, removes duplicates, and exports clean supplier lists with contact details to CSV or Excel. New sources are added through YAML configuration.',
    tags: ['Python', 'BeautifulSoup', 'Requests', 'Pandas', 'YAML'],
    status: 'open-source',
    year: 2025,
    repoUrl: 'https://github.com/AVR-codes/ProdScrape',
    image: 'projects/prodscrape.webp',
    featured: false,
  },
  {
    id: 'glyph',
    title: 'Glyph',
    tagline: 'A terminal-style, local-first note-taking application with keyboard-driven workflows.',
    description: 'A terminal-themed, keyboard-driven local-first note-taking application designed for speed and privacy. Powered by React, TypeScript, and Dexie (IndexedDB), all data is processed and stored strictly client-side. Employs full-text index searching, tag organization, command-line autocompletion, customizable retro CRT styling (Matrix and Solarized), and secure JSON backup exports.',
    tags: ['React', 'TypeScript', 'Dexie', 'Tailwind CSS', 'Vite'],
    status: 'open-source',
    year: 2025,
    repoUrl: 'https://github.com/AneeshVRao/Glyph',
    image: 'projects/glyph.webp',
    featured: false,
  },
  {
    id: 'portfolio',
    title: 'This Portfolio',
    tagline: 'Sleek, high-fidelity developer portfolio built with React and Framer Motion.',
    description: 'A sleek, professional developer portfolio built from scratch to showcase advanced engineering, systems programming, and machine learning work. Engineered using React, TypeScript, and Vite, it incorporates custom CSS variables, a premium glassmorphic dark-theme aesthetic, responsive flex layouts, and smooth micro-animations driven by Framer Motion.',
    tags: ['React', 'TypeScript', 'Vite', 'Framer Motion', 'CSS Grid'],
    status: 'open-source',
    year: 2026,
    repoUrl: 'https://github.com/AneeshVRao/portfolio',
    image: 'projects/portfolio.webp',
    featured: false,
  },
  {
    id: 'fpga-brain-tumor-segmentation',
    title: 'FPGA Brain Tumor Segmentation',
    tagline: 'Hardware-accelerated medical image segmentation system on FPGA with 144–229x speedup.',
    description: 'A high-throughput medical image segmentation system implemented on Nexys 4 DDR FPGAs, achieving 144x-229x acceleration over CPU benchmarks. Features a custom pipelined Otsu thresholding and morphological filter hardware accelerator (II=1 loops) coded in Vitis HLS. Integrates a MicroBlaze processor, running an adaptive control FSM for varying precision modes.',
    tags: ['VHDL', 'Verilog', 'HLS', 'MicroBlaze', 'FPGA'],
    status: 'open-source',
    year: 2026,
    repoUrl: 'https://github.com/akulasahasra75/FPGA--Brain-Tumor-Segmentation',
    image: 'projects/fpga-brain-tumor-segmentation.webp',
    featured: false,
  }
]
