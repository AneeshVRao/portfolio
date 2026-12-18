export interface FAQItem {
  id: string
  q: string
  a: string
}

export const faqs: FAQItem[] = [
  {
    id: 'faq-1',
    q: "What do you work on, and with what stack?",
    a: "Mostly AI tooling and backends, plus digital hardware from my ECE labs. On the web I use Vite, React and TypeScript on the frontend, and Go or Python/FastAPI on the backend. For hardware I write synthesizable Verilog and check it with simulation testbenches; the FPGA segmentation project was simulated and implemented on the Nexys 4 DDR board."
  },
  {
    id: 'faq-2',
    q: "Are you open to internships?",
    a: "Available Jan–Jul 2027: remote from January, remote or on-site from May. Open to relocating. I'm looking for AI / backend internships and research roles in hardware/AI systems; email is the fastest way to reach me."
  },
  {
    id: 'faq-3',
    q: "How do you manage development projects alongside college?",
    a: "I code in fixed blocks after classes and on weekends, and I rely on CI (lint, type checks, tests) to catch mistakes early."
  }
]

export const faqSection = {
  eyebrow: 'FAQ',
  heading: 'Frequently Asked Questions',
  sub: 'Quick answers on my focus, stack, availability and how I work around college.',
  cta: 'Email me',
}
