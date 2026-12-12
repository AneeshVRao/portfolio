// Hero card copy. Edit here; Hero.tsx only renders it.
export const hero = {
  greeting: "Hi, I'm Aneesh",
  bio: 'I build full-stack web apps and AI tools, and design hardware in Verilog.',
  availability: 'Open to AI / backend internships and research roles, Jan–Jul 2027',
  roles: ['Full-Stack & AI Developer', '3rd-year ECE @ NIT Warangal', 'AI Systems & RTL Engineer'],
  location: 'Warangal, India',
  watermark: ['ANEESH', 'VENKATESHA RAO'] as [string, string],
  ctas: {
    resume: { label: 'Résumé', href: 'resume.pdf' as const },
    email: { label: 'Email me', href: 'mailto:aneeshvrao2017@gmail.com' },
  },
}
