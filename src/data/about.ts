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
    { text: "I'm an " },
    { text: "ECE student at NIT Warangal", bold: true },
    { text: " and a co-founder of Uktam.ai. Most of what I build is " },
    { text: "AI tooling", bold: true },
    { text: ", from a code search engine on PyPI to a detector for payment-fraud rings. My lab courses keep me in hardware too, so Verilog and Go sit in my repo list next to TypeScript and Python." }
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
