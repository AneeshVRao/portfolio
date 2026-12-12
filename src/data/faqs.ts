export interface FAQItem {
  id: string
  q: string
  a: string
}

export const faqs: FAQItem[] = [
  {
    id: 'faq-1',
    q: "What is your primary engineering focus?",
    a: "I work where AI systems, backend software and hardware meet. I build web applications with React, Go and Python/FastAPI, and design hardware prototypes in Verilog RTL for FPGA simulation."
  },
  {
    id: 'faq-2',
    q: "Are you open to internships or freelance work?",
    a: "Available Jan–Jul 2027: remote from January, remote or on-site from May. Open to relocating. I'm looking for AI / backend internships and research roles in hardware/AI systems; email is the fastest way to reach me."
  },
  {
    id: 'faq-3',
    q: "How do you manage development projects alongside college?",
    a: "Fixed coding blocks after classes and on weekends, and CI (lint, type checks, tests) so mistakes surface before I do."
  },
  {
    id: 'faq-4',
    q: "What is your typical development stack?",
    a: "For web systems, I prefer Vite + React + TypeScript on the frontend, and Go or FastAPI on the backend. For hardware-level projects, I write synthesizable Verilog and run simulation testbenches."
  }
]

export const faqSection = {
  eyebrow: 'FAQ',
  heading: 'Frequently Asked Questions',
  sub: "Have questions about my technical background, development workflows, or availability? Let's clear them up. If your question isn't answered here, feel free to drop me an email directly.",
  cta: 'Ask a Question',
}
