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
  sub: 'A chronological summary of my academic milestones, independent engineering work, and leadership credentials.',
  badges: { education: 'Education', work: 'Achievement & Work' },
  newTab: ' (opens in a new tab)',
}

export const experienceData: TimelineItem[] = [
  {
    id: 'uktam-cofounder',
    type: 'work',
    period: 'Aug 2026 — Present',
    title: 'Uktam.ai',
    subtitle: 'Co-founder · Bengaluru (remote)',
    highlights: [
      'Co-founded an Indic AI startup shipping offline, on-device speech translation built on Sarvam and AI4Bharat models.',
      'Lead QA for the Android app: pre-merge code review and 20+ filed issues (bugs, performance, accessibility, security).',
      'Built the company website; scoped the iOS port.'
    ],
    icon: 'rocket',
    links: [
      { label: 'Play Store', href: 'https://play.google.com/store/apps/details?id=ai.uktam' },
      { label: 'Website repo', href: 'https://github.com/Uktam-ai/uktam-web' }
    ]
  },
  {
    id: 'nitw',
    type: 'education',
    period: '2024 — Present',
    title: 'NIT Warangal',
    subtitle: 'B.Tech, Electronics & Communication Engineering (3rd Year)',
    description: 'Focusing on the intersection of hardware architecture and machine learning pipelines. Maintaining a consistent academic record while building ambitious software tools and exploring embeddable systems.',
    highlights: [
      'Smart India Hackathon 2025 National Finalist: selected among 1,360 Grand Finale teams from 1.4 lakh+ nationwide (2,587 institutions); ranked Top 5 within our problem statement. Built ShabdSetu.',
      '20+ GitHub repositories and 13 professional certifications.'
    ],
    tags: ['C++', 'Digital Design', 'Data Structures & Algorithms', 'Embedded Systems'],
    icon: 'graduation-cap'
  },
  {
    id: 'freelance',
    type: 'work',
    period: '2024 — Present',
    title: 'Freelance & Open Source',
    subtitle: 'Independent Developer',
    description: 'Building custom web utilities, database scrapers, and contributing to open-source software packages.',
    highlights: [
      'Built ProdScrape: a Python scraper that finds manufacturers and suppliers on Indian trade and export portals',
      'Built a Zoom-like video conferencing web app with real-time WebRTC peer connections and room management',
      'Open source: merged a Laplacian edge-detection operator with unit tests into ImageLab (c2siorg/imagelab#256)',
      '20+ public repositories across TypeScript, Python, Go, and Verilog',
    ],
    links: [{ label: 'ImageLab PR #256', href: 'https://github.com/c2siorg/imagelab/pull/256' }],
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
      'Special Scholar Award (6 consecutive years); subject topper in Computer Science and English.'
    ],
    icon: 'school'
  }
]
