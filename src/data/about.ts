export interface AboutHeadlinePart {
  text: string
  bold?: boolean
}

export interface AboutStat {
  value: string
  numericValue: number // used for count-up animations
  label: string
}

export interface AboutData {
  eyebrow: string
  headline: AboutHeadlinePart[]
  story: string[] // body paragraphs under the headline
  stats: AboutStat[]
  heading: string
  githubCard: {
    label: string; panelTitle: string; panelCaption: string
    user: string; error: string; loading: string; loadingShort: string; loadingGrid: string
    legendLess: string; legendMore: string; heatmapCaption: string
  }
}

export const aboutData: AboutData = {
  eyebrow: 'About',
  heading: 'About Me',
  headline: [
    { text: "I grew up in " },
    { text: "Doha", bold: true },
    { text: ", far from home soil, and language became the gap I wanted to " },
    { text: "bridge", bold: true },
    { text: "." },
  ],
  story: [
    "I finished school there in 2024 and came to NIT Warangal to study electronics and communication engineering. Since then, most of my projects have ended up being about language.",
    "ShabdSetu, which our team of six took to the Smart India Hackathon 2025 Grand Finale, teaches 10 Indian languages. Dev-Saarathi, a two-person VS Code extension, answers coding questions by voice or text in 11. Stratos explains football tactics at your level, in your language.",
    "Now I'm a co-founder of Uktam.ai. We're building speech-to-speech translation for Indian languages that runs offline, on the phone, so it still works where the signal doesn't.",
    "My ECE labs keep me close to the hardware too: a Verilog core that runs Bayesian inference inside its weight memory, an FPGA accelerator for brain-tumor segmentation, and a hearing aid that runs in real time on a DSP board. In between, I build AI tools like ContextCraft, a code search engine on PyPI, and RiskMesh, which finds payment-fraud rings in a transaction graph.",
  ],
  stats: [
    { value: '20+',  numericValue: 20,  label: 'Public repositories'    },
    { value: '13',   numericValue: 13,  label: 'Certifications Earned'  },
    { value: '6+',   numericValue: 6,   label: 'Years coding' }, // owner: coding since 2020
  ],
  // All three describe the API's all-time total; {n} is replaced with the number
  githubCard: {
    label: 'GitHub contributions',
    panelTitle: 'Contributions',
    panelCaption: '{n} contributions since first activity',
    user: 'AneeshVRao',
    error: "Couldn't load GitHub activity right now.",
    loading: 'Syncing...',
    loadingShort: 'Fetching...',
    loadingGrid: 'Syncing activity with GitHub...',
    legendLess: 'Less',
    legendMore: 'More',
    // the grid itself shows the last 371 days; the count above is all-time
    heatmapCaption: 'Last 12 months',
  },
}
