export interface TimelineLink {
  label: string
  href: string
}

export interface TimelineItem {
  id: string
  type: 'education' | 'achievement' | 'work'
  period: string
  title: string
  subtitle: string
  description?: string
  highlights?: string[]
  tags?: string[]
  icon?: 'graduation-cap' | 'briefcase' | 'school' | 'rocket'
  accent?: boolean
  links?: TimelineLink[]
}

export const experienceSection = {
  eyebrow: 'Journey',
  heading: 'Experience & Timeline',
  sub: 'Education, the startup I co-founded, and independent work, newest first.',
  badges: { education: 'Education', work: 'Work' },
}

export const experienceData: TimelineItem[] = [
  {
    id: 'uktam-cofounder',
    type: 'work',
    period: 'Aug 2026 — Present',
    title: 'Uktam.ai',
    subtitle: 'Co-founder · Bengaluru (remote)',
    highlights: [
      'Co-founded an Indic AI startup shipping offline, on-device speech translation built on Sarvam and AI4Bharat models',
      'Lead QA for the Android app: pre-merge code review and 20+ filed issues (bugs, performance, accessibility, security)',
      'Built the company website; scoped the iOS port',
      'Uktam made the Top 50 of 2,000+ entries at the Y Combinator × Symphony Voice AI Buildathon (Nov 2026)'
    ],
    icon: 'rocket',
    links: [
      { label: 'Play Store', href: 'https://play.google.com/store/apps/details?id=ai.uktam' },
      { label: 'Website', href: 'https://uktam-web.vercel.app' }
    ]
  },
  {
    id: 'nitw',
    type: 'education',
    period: '2024 — 2028 (expected)',
    title: 'NIT Warangal',
    subtitle: 'B.Tech, Electronics & Communication Engineering (3rd Year)',
    description: 'Relevant coursework: Data Structures, Digital System Design, Digital Circuit Design, Signals and Systems, Probability and Stochastic Processes, Digital Signal Processing, Microcontrollers, Data Networks.',
    highlights: [
      'Smart India Hackathon 2025 National Finalist: one of 1,360 Grand Finale teams from 72,165 ideas submitted by 68,766 teams; ranked Top 5 within our problem statement. Our team of six built ShabdSetu; I was co-lead and led the web app'
    ],
    tags: ['C++', 'Digital Design', 'Data Structures & Algorithms', 'Embedded Systems'],
    icon: 'graduation-cap'
  },
  {
    id: 'freelance',
    type: 'work',
    period: '2024 — Present',
    title: 'Independent Projects & Open Source',
    subtitle: 'Self-directed',
    description: 'Tools I built on my own, and my first merged open-source pull request.',
    highlights: [
      'Built ProdScrape: a Python scraper that finds manufacturers and suppliers on Indian trade and export portals',
      'Built a Zoom-like video conferencing web app with real-time WebRTC peer connections and room management',
      'Open source: merged a Laplacian edge-detection operator with unit tests into ImageLab (c2siorg/imagelab#256)',
      'Posted a tap-tempo accuracy study (simulation plus my own recorded taps) on Mixxx issue #10010, proposed on the Mixxx issue tracker; no pull request yet',
    ],
    links: [
      { label: 'ImageLab PR #256', href: 'https://github.com/c2siorg/imagelab/pull/256' },
      { label: 'Mixxx tap-tempo study', href: 'https://github.com/AneeshVRao/mixxx-tap-tempo-sim' },
    ],
    tags: ['React', 'Node.js', 'TypeScript', 'Web Scraping', 'CI/CD'],
    icon: 'briefcase'
  },
  {
    id: 'dps',
    type: 'education',
    period: 'Apr 2024',
    title: 'Delhi Public School, Modern Indian School (DPS-MIS), Doha',
    subtitle: 'CBSE, PCM with Computer Science',
    highlights: [
      'Special Scholar Award (6 consecutive years); subject topper in Computer Science and English'
    ],
    icon: 'school'
  }
]
