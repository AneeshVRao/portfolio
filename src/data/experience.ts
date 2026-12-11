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
  icon?: string
  accent?: boolean
  links?: TimelineLink[]
}

export const experienceData: TimelineItem[] = [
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
    icon: '🎓'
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
    icon: '💻'
  },
  {
    id: 'dps',
    type: 'education',
    period: 'Until April 2024',
    title: 'DPS Modern Indian School, Doha',
    subtitle: 'High School & Secondary Education',
    description: 'Graduated with elite-level distinction, maintaining leadership roles across technology teams, quizzing leagues, and athletic tournaments.',
    highlights: [
      '🏅 Special Scholar Award: Sustained elite performance for 6 consecutive years, progressing from Blue Blazer ➔ Blue Tie ➔ Gold Medal ➔ Special Award.',
      '🤖 Robotics Team: Placed 5th out of 30+ competing teams, leading firmware programming and control logic integration.',
      '🧠 Quiz Champion: 2x inter-school tournament champion and lead delegate in national academic quiz leagues.',
      '🏏 Cricket & Table Tennis: 3x cricket tournament wins and 1x table tennis division winner.',
      'Subject Topper in Computer Science and English.'
    ],
    tags: ['Robotics', 'Python', 'Computer Science', 'Competitive Athletics'],
    icon: '🏫'
  }
]
