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
    user: string; loading: string; loadingShort: string; loadingGrid: string
    toggleLabel: string; legendLess: string; legendMore: string
  }
}

export const aboutData: AboutData = {
  eyebrow: 'About',
  heading: 'About Me',
  headline: [
    { text: "I'm an " },
    { text: "ECE student at NIT Warangal", bold: true },
    { text: " who builds things that are probably too ambitious for my year. I like the intersection of " },
    { text: "AI systems and hardware", bold: true },
    { text: ": you'll find Verilog and Go in the same repo list as TypeScript and Python. Currently exploring what LLM tooling looks like when you build it from the protocol layer up." }
  ],
  stats: [
    { value: '20+',  numericValue: 20,  label: 'Repositories Built'     },
    { value: '13',   numericValue: 13,  label: 'Certifications Earned'  },
    { value: '4+',   numericValue: 4,   label: 'Years of Consistent Coding' },
  ],
  // All three describe the API's all-time total; {n} is replaced with the number
  githubCard: {
    label: 'GitHub contributions',
    panelTitle: 'Contributions',
    panelCaption: '{n} contributions since first activity',
    user: 'AneeshVRao',
    loading: 'Syncing...',
    loadingShort: 'Fetching...',
    loadingGrid: 'Syncing activity with GitHub...',
    toggleLabel: 'Toggle GitHub Contributions details',
    legendLess: 'Less',
    legendMore: 'More',
  },
}
