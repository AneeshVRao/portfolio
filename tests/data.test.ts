// Offline data-integrity suite: every fact, link shape, image and copy rule the site's data must keep.
// Run: npm test   (Node 24 strips TypeScript types natively; no test framework needed.)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { projects, STATUS_LABELS } from '../src/data/projects.ts'
import { experienceData } from '../src/data/experience.ts'
import * as certData from '../src/data/certifications.ts'
import { skills } from '../src/data/skills.ts'
import { aboutData } from '../src/data/about.ts'
import { faqs } from '../src/data/faqs.ts'

const root = path.resolve(import.meta.dirname, '..')
const read = (p: string) => fs.readFileSync(path.join(root, p), 'utf8')
const walk = (dir: string): string[] =>
  fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap(e =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])

// awards is introduced when awards are split from course certificates
const certifications = certData.certifications
const awards: typeof certifications = (certData as Record<string, unknown>).awards as typeof certifications ?? []

test('every project image exists', () => {
  const missing = projects.filter(p => p.image && !fs.existsSync(path.join(root, 'src/assets/images', p.image)))
  assert.deepEqual(missing.map(p => p.image), [])
})

test('every certification and award image exists', () => {
  const missing = [...certifications, ...awards].filter(c => !fs.existsSync(path.join(root, 'public/images/certifications', c.image)))
  assert.deepEqual(missing.map(c => c.image), [])
})

test('ids are unique', () => {
  const ids = [...projects, ...experienceData, ...certifications, ...awards].map(x => x.id)
  assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [])
})

test('counts', () => {
  assert.equal(certifications.length, 13)
  assert.equal(awards.length, 2)
  const values = aboutData.stats.map(s => s.value)
  assert.ok(values.includes('20+'), `stats ${values}`)
  assert.ok(values.includes('13'), `stats ${values}`)
})

test('featured projects', () => {
  assert.deepEqual(projects.filter(p => p.featured).map(p => p.id), ['uktam', 'contextcraft', 'riskmesh', 'shabdsetu'])
})

test('featured skills', () => {
  // owner, 2026-12-12: featured = "what I use most"; cap 9. Later the same day: FPGA featured, Embedded C added (Hardware & Systems).
  const featured = skills.filter(s => s.featured).map(s => s.name)
  assert.ok(featured.length <= 9)
  assert.deepEqual(featured.sort(), ['Docker', 'Embedded C', 'FPGA', 'FastAPI', 'LLMs', 'PostgreSQL', 'Python', 'RAG', 'Verilog'])
  assert.equal(skills.find(s => s.name === 'Embedded C')?.category, 'Hardware & Systems')
})

test('resume facts', () => {
  const byId = Object.fromEntries(projects.map(p => [p.id, p]))
  assert.equal(byId.contextcraft.year, 2026)
  assert.equal(byId.shabdsetu.year, 2025)
  assert.equal(byId['dev-saarathi'].year, 2026)
  assert.equal(byId.shabdsetu.repoUrl, undefined)
  assert.equal(byId.shabdsetu.status, 'shipped')
  assert.ok(byId.shabdsetu.tags.includes('Firebase'))
  assert.ok(!byId.shabdsetu.tags.includes('Clerk'))
  assert.equal(byId.nexus.repoUrl, 'https://github.com/AneeshVRao/Nexus')
  assert.equal(byId.prodscrape.repoUrl, 'https://github.com/AVR-codes/ProdScrape')
})

test('owner-confirmed facts', () => {
  const byId = Object.fromEntries(projects.map(p => [p.id, p]))
  assert.match(byId.uktam.description, /\b8 Indian languages\b/)
  assert.match(byId.stratos.description, /IBM AI Builders Challenge - AI Inside the Match/)
  assert.match(byId.stratos.description, /\b10 languages\b/)
  const sih = certData.awards.find(a => a.id === 'sih-2025')
  assert.ok(sih?.skills.includes('Team co-lead; led the web app'), `sih skills ${sih?.skills}`) // content review R26, 2026-12-18
  const src = walk('src').filter(f => /\.(ts|tsx)$/.test(f)).map(f => fs.readFileSync(f, 'utf8')).join('\n')
  assert.ok(!src.includes('TODO(Aneesh)'), 'owner TODOs resolved')
})

test('banned copy', () => {
  const files = [...walk('src/data'), ...walk('src/components')].filter(f => /\.(ts|tsx)$/.test(f))
  const banned = ['Sophomore', '2nd Year', '30+', '10+', 'Kubeflow', 'coordinator', '500+', 'state-of-the-art',
    'Yes!', 'For further more', 'Click Here', 'Click here', '75K+', 'EmailJS', 'emailjs', 'alert(', 'curated', 'premium', '1.4 lakh', '2,587', 'did not beat', 'glassmorphic', 'Sleek', 'utilizing']
  const hits = files.flatMap(f => banned.filter(b => read(f).includes(b)).map(b => `${f}: ${b}`))
  assert.deepEqual(hits, [])
})

test('no emoji in data', () => {
  // U+2197 (↗) is a text arrow used in link labels, not an emoji
  const hits = walk('src/data').filter(f => /(?!\u2197)\p{Extended_Pictographic}/u.test(read(f)))
  assert.deepEqual(hits, [])
})

test('imagelab PR linked', () => {
  const hrefs = experienceData.flatMap(e => ((e as { links?: { href: string }[] }).links ?? []).map(l => l.href))
  assert.ok(hrefs.includes('https://github.com/c2siorg/imagelab/pull/256'), `links ${hrefs}`)
})

test('mixxx wording', () => {
  // owner, 2026-12-18 (Q17): the card is folded into the open-source bullet
  assert.equal(projects.find(x => x.id === 'mixxx-tap-tempo'), undefined)
  const oss = experienceData.find(e => e.id === 'freelance')!
  const bullet = oss.highlights!.find(h => h.includes('Mixxx'))
  assert.equal(bullet, 'Posted a tap-tempo accuracy study on Mixxx issue #10010 (no pull request yet)')
  assert.ok(!/contribut/i.test(JSON.stringify(oss)), 'Mixxx is never a contribution')
  assert.ok(oss.links!.some(l => l.href === 'https://github.com/AneeshVRao/mixxx-tap-tempo-sim'))
})

test('availability', async () => {
  // owner facts, 2026-12-12 (REFINE.md §14)
  const { hero } = await import('../src/data/hero.ts')
  assert.equal(hero.availability, 'Open to AI / backend internships and research roles, Jan–Jul 2027')
  assert.ok(faqs.some(f => f.a.includes('Available Jan–Jul 2027: remote from January, remote or on-site from May. Open to relocating.')))
})

test('index.html meta', () => {
  const html = read('index.html')
  assert.ok(!html.includes('api.emailjs.com'), 'emailjs in CSP')
  for (const s of ["object-src 'none'", "base-uri 'self'", 'rel="canonical" href="https://aneesh.codes/"',
    'name="theme-color"', 'og:image:width" content="1200"', 'og:image:height" content="630"']) {
    assert.ok(html.includes(s), `missing ${s}`)
  }
  assert.ok(!html.includes('name="title"'), 'bogus meta title')
})

test('resume pdf', t => {
  const src = 'D:/Portfolio/Resume/Aneesh_Rao_NITW_ECE.pdf'
  if (!fs.existsSync(src)) return t.skip('source resume not on this machine')
  const sha = (p: string) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex')
  assert.equal(sha(path.join(root, 'public/resume.pdf')), sha(src))
})

test('formatContributions', async () => {
  const { formatContributions } = await import('../src/utils/format.ts')
  assert.equal(formatContributions(null), '—')
  assert.equal(formatContributions(undefined), '—')
  assert.equal(formatContributions(2909), '2,909')
})

test('liveLinkLabel', async () => {
  const { liveLinkLabel } = await import('../src/utils/links.ts')
  assert.equal(liveLinkLabel('https://pypi.org/project/contextcraft-py/'), 'PyPI')
  assert.equal(liveLinkLabel('https://play.google.com/store/apps/details?id=ai.uktam'), 'Play Store')
  assert.equal(liveLinkLabel('https://x.vercel.app'), 'Live')
})

test('liveLinkName', async () => {
  const { liveLinkName } = await import('../src/utils/links.ts')
  assert.equal(liveLinkName('ContextCraft', 'https://pypi.org/project/contextcraft-py/'), 'ContextCraft on PyPI (opens in a new tab)')
  assert.equal(liveLinkName('Uktam.ai', 'https://play.google.com/store/apps/details?id=ai.uktam'), 'Uktam.ai on Play Store (opens in a new tab)')
  assert.equal(liveLinkName('Humanify', 'https://x.vercel.app'), 'Humanify live site (opens in a new tab)')
})

test('no hard-coded copy left in components', () => {
  const dir = 'src/components'
  const files = fs.readdirSync(dir, { recursive: true }).filter(f => String(f).endsWith('.tsx'))
  const src = files.map(f => fs.readFileSync(path.join(dir, String(f)), 'utf8')).join('\n')
  for (const s of ['+91', 'Journey', 'Experience & Timeline', 'Reveal Phone Number', 'Achievement & Work', "'Education'", '>\n              AVR\n', 'AVR\n            </', 'aria-label="Menu"', 'aria-label="Reveal phone number"']) {
    assert.ok(!src.includes(s), `components still hard-code: ${JSON.stringify(s)}`)
  }
})

test('nav résumé label matches the hero', async () => {
  const { site } = await import('../src/data/site.ts')
  const { hero } = await import('../src/data/hero.ts')
  assert.equal(site.navCta, hero.ctas.resume.label)
})

test('every project appears under a filter', async () => {
  const { sharedTags, isOther } = await import('../src/utils/filters.ts')
  const shared = sharedTags(projects)
  assert.ok(!shared.includes('On-device AI') && !shared.includes('IBM Granite'), `filters ${shared}`)
  assert.ok(shared.every(t => projects.filter(p => p.tags.includes(t)).length >= 2), 'only shared tags become filters')
  const byId = Object.fromEntries(projects.map(p => [p.id, p]))
  for (const id of ['uktam', 'stratos', 'humanify', 'dev-saarathi']) assert.ok(byId[id].tags.includes('LLMs'), id)
  for (const p of projects) assert.ok(p.tags.some(t => shared.includes(t)) || isOther(p, shared), p.id)
  assert.deepEqual(projects.filter(p => isOther(p, shared)).map(p => p.id), ['nexus'])
})

test('link check covers footer, GitHub card and experience links', async () => {
  const { collectUrls } = await import('./urls.ts')
  const urls = (await collectUrls()).map(u => u.url)
  const { site } = await import('../src/data/site.ts')
  const { projectsSection } = await import('../src/data/projects.ts')
  const expected = [site.footer.social.linkedin.href, site.footer.social.github.href, projectsSection.githubCard.href,
    ...experienceData.flatMap(e => e.links?.map(l => l.href) ?? [])]
  for (const u of expected) assert.ok(urls.includes(u), `not link-checked: ${u}`)
})

test('Uktam.ai links: Play Store, website and repo', async () => {
  const uktam = projects.find(p => p.id === 'uktam')!
  assert.equal(uktam.liveUrl, 'https://play.google.com/store/apps/details?id=ai.uktam')
  // owner, 2026-12-18 (Q22): the website repo is not the app's source
  assert.deepEqual(uktam.links, [
    { label: 'Website', href: 'https://uktam-web.vercel.app' },
    { label: 'Website source', href: 'https://github.com/Uktam-ai/uktam-web' },
  ])
  assert.equal(uktam.repoUrl, undefined)
  const exp = experienceData.find(e => e.id === 'uktam-cofounder')!
  assert.deepEqual(exp.links, [
    { label: 'Play Store', href: 'https://play.google.com/store/apps/details?id=ai.uktam' },
    { label: 'Website', href: 'https://uktam-web.vercel.app' },
  ])
  const { collectUrls } = await import('./urls.ts')
  const urls = (await collectUrls()).map(u => u.url)
  for (const p of projects) for (const l of p.links ?? []) assert.ok(urls.includes(l.href), `not link-checked: ${l.href}`)
})

test('cards matched by the LLMs filter show the LLMs tag', () => {
  const llm = projects.filter(p => p.tags.includes('LLMs'))
  assert.deepEqual(llm.map(p => p.id).sort(), ['dev-saarathi', 'humanify', 'stratos', 'uktam'])
  for (const p of llm) assert.ok(p.tags.slice(0, 5).includes('LLMs'), `${p.id}: ${p.tags}`)
})

test('no inline layout on sections', () => {
  // rules/architecture.md: no inline styles for layout; sections take .section + a band modifier
  const dir = 'src/components'
  const hits = fs.readdirSync(path.join(root, dir)).filter(f => f.endsWith('.tsx'))
    .flatMap(f => read(path.join(dir, f)).split('\n').filter(l => l.includes('<section') && l.includes('style={{')).map(l => `${f}: ${l.trim()}`))
  assert.deepEqual(hits, [])
})

test('hero copy says NIT Warangal once, in the roles', async () => {
  const { hero } = await import('../src/data/hero.ts')
  assert.ok(hero.roles.includes('3rd-year ECE @ NIT Warangal'), `roles ${hero.roles}`)
  assert.ok(!hero.bio.includes('NIT Warangal'), hero.bio)
})

test('résumé links share one PDF/new-tab hint from site.ts', async () => {
  const { site } = await import('../src/data/site.ts')
  assert.equal(site.pdfNewTab, ' (PDF, opens in a new tab)')
  for (const f of ['src/components/Hero.tsx', 'src/components/Navbar.tsx']) {
    assert.ok(read(f).includes('site.pdfNewTab'), `${f} renders site.pdfNewTab`)
    assert.ok(!read(f).includes('(PDF, opens in a new tab)'), `${f} hard-codes the hint`)
  }
})

test('about: short stat label and a heatmap caption that matches the grid', () => {
  assert.ok(aboutData.stats.some(s => s.label === 'Years coding'), aboutData.stats.map(s => s.label).join(', '))
  assert.equal((aboutData.githubCard as Record<string, string>).heatmapCaption, 'Last 12 months')
})

test('about: no inline layout styles', () => {
  const inline = read('src/components/About.tsx').match(/style=\{\{[^}]*\}\}/g) ?? []
  assert.deepEqual(inline.filter(s => /display|justifyContent|fontSize|cursor|textAlign|width/.test(s)), [])
})

test('toolkit: hardware second, Vercel under cloud, one name, sub explains the highlight', async () => {
  const { categories, skillsSection } = await import('../src/data/skills.ts')
  assert.equal(categories[1], 'Hardware & Systems')
  assert.equal(skills.find(s => s.id === 'vercel')?.category, 'Cloud, Infra & Tools')
  assert.equal(skillsSection.eyebrow, 'Toolkit')
  assert.match(skillsSection.sub, /what I use most/)
})

test('experience: honest sub, Work badge, graduation year, coursework, no repeated stats', async () => {
  const { experienceSection } = await import('../src/data/experience.ts')
  assert.ok(!/chronological|leadership/i.test(experienceSection.sub), experienceSection.sub)
  assert.equal(experienceSection.badges.work, 'Work')
  const nitw = experienceData.find(e => e.id === 'nitw')!
  assert.match(nitw.period, /2028/)
  // owner fact, 2026-12-12
  assert.equal(nitw.description, 'Relevant coursework: Data Structures, Digital System Design, Digital Circuit Design, Signals and Systems, Probability and Stochastic Processes, Digital Signal Processing, Microcontrollers, Data Networks.')
  const all = experienceData.flatMap(e => [e.title, e.subtitle, e.description ?? '', ...(e.highlights ?? [])]).join(' ')
  assert.ok(!/Honou?rs|\bMinor\b/.test(all), 'no Honors/Minor')
  const highlights = experienceData.flatMap(e => e.highlights ?? [])
  assert.ok(!highlights.some(h => /20\+ (GitHub |public )?repositories/.test(h) || h.includes('13 professional certifications')), 'stats live in About')
  assert.ok(highlights.includes('Built a Zoom-like video conferencing web app with real-time WebRTC peer connections and room management'), 'owner: keep as is')
  for (const e of experienceData) assert.ok((e.highlights ?? []).every(h => !h.endsWith('.')), `${e.id}: bullets end without a period`)
})

test('visibleProjects: featured row, More only on All, filters show every match', async () => {
  const { visibleProjects } = await import('../src/utils/filters.ts')
  const collapsed = visibleProjects(projects, true, false)
  assert.equal(collapsed.featured.length, 4)
  assert.equal(collapsed.standard.length, 0)
  assert.equal(collapsed.showMore, true)
  const open = visibleProjects(projects, true, true)
  assert.deepEqual(open.standard.map(p => p.id), projects.filter(p => !p.featured).map(p => p.id))
  const subset = projects.filter(p => p.tags.includes('Python'))
  assert.ok(subset.length >= 3)
  const f = visibleProjects(subset, false, false)
  assert.equal(f.showMore, false)
  assert.deepEqual([...f.featured, ...f.standard].map(p => p.id).sort(), subset.map(p => p.id).sort())
  const noFeatured = projects.filter(p => !p.featured).slice(0, 3)
  assert.deepEqual(visibleProjects(noFeatured, false, false).featured, [])
})

test('projects copy: plain link labels, one source string, results label, roles, FPGA board', async () => {
  const { projectsSection } = await import('../src/data/projects.ts')
  assert.ok(projects.every(p => (p.links ?? []).every(l => !l.label.includes('↗'))))
  assert.ok(!projectsSection.githubCard.cta.includes('↗'))
  const card = read('src/components/ui/ProjectCard.tsx')
  assert.ok(card.includes('projectsSection.sourceCode') && !card.includes('> GitHub'), 'card uses the shared source string')
  assert.ok(read('src/components/Projects.tsx').includes('projectsSection.sourceCode'))
  // the live region names what is on screen, and the filter, so equal counts still announce
  assert.equal(projectsSection.resultsLabel(4, projectsSection.allFilter), 'Showing 4 projects')
  assert.equal(projectsSection.resultsLabel(3, 'Python'), 'Showing 3 Python projects')
  assert.equal(projectsSection.resultsLabel(1, 'Next.js'), 'Showing 1 Next.js project')
  assert.equal(projectsSection.resultsLabel(2, projectsSection.otherFilter), 'Showing 2 other projects')
  assert.ok(read('src/components/Projects.tsx').includes('resultsLabel(featured.length + standard.length, activeTag)'), 'announces the visible count')
  const roles = Object.fromEntries(projects.filter(p => p.role).map(p => [p.id, p.role]))
  assert.deepEqual(roles, {
    uktam: 'Co-founder; built the website, leads Android QA, scoped the iOS port',
    shabdsetu: 'Team co-lead; led the web app',
    contextcraft: 'Solo',
    riskmesh: 'Solo',
    'dev-saarathi': 'Duo project; I worked on the AWS backend (Lambda, Bedrock, DynamoDB, S3) and packaged and released the extension',
    nexus: 'Solo',
    stratos: 'Duo project; I built the frontend and the AI pipeline: RAG over ChromaDB with IBM Granite on watsonx.ai, orchestrated in Langflow',
    'bayesianimc-core': 'Team of 3 (Digital Circuit Design Lab); I wrote most of the code and the team did the testing',
    'fpga-brain-tumor-segmentation': 'Team of 4 (Digital System Design Lab); I wrote most of the code and the team did the testing',
    'c6748-hearing-aid': 'Team of 3 (DSP lab); I built the implementation',
  })
  const fpga = projects.find(p => p.id === 'fpga-brain-tumor-segmentation')!
  assert.match(fpga.tagline + ' ' + fpga.description, /simulated and implemented on (a|the) Nexys 4 DDR/i)
})

test('certifications: sub leads with the awards, no inline marks, hex or placeholder spacer', () => {
  assert.ok(certData.certificationsSection.sub.startsWith('National hackathon finalist'), certData.certificationsSection.sub)
  const src = read('src/components/Certifications.tsx')
  assert.ok(!/#[0-9a-fA-F]{3,8}\b/.test(src), 'no hex literals')
  assert.ok(!src.includes('<path'), 'marks live in icons.tsx')
  assert.ok(!src.includes('Placeholder'), 'no hidden spacer')
  assert.ok(!src.includes('(opens in a new tab)'), 'new-tab hint from site.ts')
})

test('faq: short intro, three questions, availability and FPGA agree with the rest of the site', async () => {
  const { faqSection } = await import('../src/data/faqs.ts')
  assert.ok(faqSection.sub.split(/\s+/).length <= 20, faqSection.sub)
  assert.equal(faqs.length, 3)
  assert.ok(faqs.every(f => !/freelance/i.test(f.q + f.a)))
  assert.ok(faqs.some(f => f.a.includes('Available Jan–Jul 2027: remote from January, remote or on-site from May. Open to relocating.')))
  assert.ok(faqs.some(f => /simulated and implemented on the Nexys 4 DDR board/.test(f.a)), 'FPGA wording matches the project card')
  assert.ok(!read('src/components/FAQ.tsx').includes('style={{'), 'no inline styles')
})

test('footer: résumé at the end, one email label, owner headline, no inline styles', async () => {
  const { site } = await import('../src/data/site.ts')
  const { faqSection } = await import('../src/data/faqs.ts')
  const src = read('src/components/ContactFooter.tsx')
  assert.ok(src.includes('site.navCta') && src.includes('BASE_URL}resume.pdf'), 'résumé pill in the footer')
  assert.equal(site.email.cta, 'Email me')
  assert.equal(faqSection.cta, 'Email me')
  assert.equal(site.footer.headline, 'Hiring for Jan–Jul 2027?')
  assert.ok(!('email' in site.footer.social), 'envelope social link removed')
  assert.ok(!src.includes('<Mail'), 'no envelope icon')
  assert.ok(!src.includes('style={{'), 'no inline styles')
  // phones draw the CTA first, so it comes first in the DOM (Tab order); grid areas place it on wide screens
  assert.ok(src.indexOf('className="footer-cta"') < src.indexOf('className="footer-contact"'), 'CTA before contact details in the DOM')
  assert.ok(!/\.footer-cta\s*\{[^}]*order:/.test(read('src/styles/global.css')), 'no CSS order on the footer CTA')
})

// ── project images: real captures or labelled illustrations ──
const IMAGELESS: string[] = [] // projects intentionally shown without an image

test('every project has an image or is intentionally imageless', () => {
  assert.deepEqual(projects.filter(p => !p.image && !IMAGELESS.includes(p.id)).map(p => p.id), [])
})

test('every project image has a kind and an alt', () => {
  const bad = projects.filter(p => p.image && (!['screenshot', 'illustration'].includes(p.imageKind ?? '') || !p.imageAlt?.trim()))
  assert.deepEqual(bad.map(p => p.id), [])
})

test('illustration alts start with "Illustration of"', () => {
  const bad = projects.filter(p => p.imageKind === 'illustration' && !p.imageAlt?.startsWith('Illustration of'))
  assert.deepEqual(bad.map(p => p.id), [])
})

test('project images render their alt, with no tag over the image', () => {
  for (const f of ['src/components/Projects.tsx', 'src/components/ui/ProjectCard.tsx']) {
    const src = read(f)
    assert.match(src, /alt=\{\w+\.imageAlt\}/, f)
    assert.doesNotMatch(src, /project-tag--on-image|illustrationLabel/, f)
  }
})

// Width and height from a WebP header (lossy VP8, lossless VP8L or extended VP8X).
const webpSize = (b: Buffer): [number, number] => {
  const chunk = b.toString('ascii', 12, 16)
  if (chunk === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]
  if (chunk === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)] }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
}

test('every project image is a 16:9 WebP, 1024x576, at most 150 KB', () => {
  const bad = projects.filter(p => p.image).flatMap(p => {
    const b = fs.readFileSync(path.join(root, 'src/assets/images', p.image!))
    const [w, h] = webpSize(b)
    return b.toString('ascii', 8, 12) === 'WEBP' && w === 1024 && h === 576 && b.length <= 150 * 1024 ? [] : [`${p.id} ${w}x${h} ${b.length >> 10}KB`]
  })
  assert.deepEqual(bad, [])
})

// ── content review, owner answers 2026-12-18 (audits/CONTENT-REVIEW.md) ──
test('content review: project facts match the repos', () => {
  const byId = Object.fromEntries(projects.map(p => [p.id, p]))
  const text = (id: string) => `${byId[id].tagline} ${byId[id].description}`
  assert.match(text('riskmesh'), /80\.7%/)
  assert.match(text('riskmesh'), /66\.5%/)
  assert.equal(byId.riskmesh.status, 'in-progress')
  assert.match(text('fpga-brain-tumor-segmentation'), /estimated 144–229x/)
  assert.match(text('fpga-brain-tumor-segmentation'), /Dice of 0\.98/)
  assert.match(text('dev-saarathi'), /10 Indian languages and English/)
  assert.doesNotMatch(text('dev-saarathi'), /11 Indian/)
  assert.match(text('contextcraft'), /95% of the time on 10 test questions, 3\.9 s P50/)
  assert.match(text('uktam'), /Top 50 of 2,000\+/)
  assert.match(text('uktam'), /scoped the iOS port/)
  assert.doesNotMatch(text('uktam'), /in progress/)
  assert.match(text('shabdsetu'), /800 phrases \(80 per language\)/)
  assert.doesNotMatch(text('shabdsetu'), /95%/)
  assert.deepEqual([byId.chrono.year, byId.glyph.year, byId['bayesianimc-core'].year], [2026, 2026, 2025])
})

test('content review: hearing aid card', () => {
  const ha = projects.find(p => p.id === 'c6748-hearing-aid')
  assert.ok(ha, 'hearing aid card exists')
  assert.equal(ha.repoUrl, 'https://github.com/AneeshVRao/c6748-hearing-aid')
  assert.match(ha.description, /within 2e-5/)
  assert.match(ha.imageAlt!, /within 2e-5/)
  assert.doesNotMatch(ha.imageAlt!, /1e-5/)
  assert.equal(ha.imageKind, 'screenshot')
})

test('content review: SIH figures are the Ministry of Education ones', () => {
  const sih = [experienceData.find(e => e.id === 'nitw')!.highlights!.join(' '), certData.awards.find(a => a.id === 'sih-2025')!.skills!.join(' ')]
  for (const t of sih) assert.match(t, /68,766 teams/, t)
  assert.match(sih[0], /1,360 Grand Finale teams from 72,165 ideas submitted by 68,766 teams/)
  assert.match(sih[0], /Our team of six built ShabdSetu/)
})

test('content review: hero, about, experience and meta copy', async () => {
  const { hero } = await import('../src/data/hero.ts')
  assert.equal(hero.bio, "I'm building Uktam.ai so phones can translate between Indian languages with no internet. I also make AI tools, web apps and FPGA hardware.")
  assert.deepEqual(hero.roles, ['AI & Full-Stack Developer', '3rd-year ECE @ NIT Warangal', 'Co-founder, Uktam.ai'])
  assert.equal(hero.location, 'Warangal, India')
  assert.deepEqual(aboutData.stats.map(s => s.value), ['20+', '13', '6+'])
  assert.equal(aboutData.stats[0].label, 'Public repositories')
  const oss = experienceData.find(e => e.id === 'freelance')!
  assert.equal(oss.title, 'Independent Projects & Open Source')
  const uktam = experienceData.find(e => e.id === 'uktam-cofounder')!.highlights!
  assert.ok(uktam.some(h => h.includes('Top 50 of 2,000+')), uktam.join(' | '))
  const html = read('index.html')
  assert.ok(html.includes('content="ECE student at NIT Warangal and co-founder of Uktam.ai. I build AI tools, full-stack apps and FPGA hardware. Open to internships, Jan–Jul 2027."'))
  assert.ok(html.includes('"jobTitle": "Co-founder"'))
  assert.ok(!html.includes('AI Systems Builder'))
})

test('status pills: accent text on a tint uses --accent-text (WCAG AA, CLAUDE.md rule 2)', () => {
  for (const [status, style] of Object.entries(STATUS_LABELS)) assert.notEqual(style.color, 'var(--accent)', status)
})

test('content review fixes: Chrono chart, Stratos and off-site wording', () => {
  // owner, 2026-12-18: Chrono's image is a bar chart of the README's own feature-importance table
  const chrono = projects.find(p => p.id === 'chrono')!
  assert.equal(chrono.image, 'projects/chrono.webp')
  assert.equal(chrono.imageKind, 'screenshot')
  assert.equal(chrono.imageAlt, "Bar chart of Chrono's feature importances, from its README")
  const src = JSON.parse(read('audits/illustrations/chrono.json'))
  assert.equal(src.values.length, 10)
  assert.deepEqual(src.values[0], { feature: 'realized_vol_5d', importance: 0.0525 })
  // "ML models" is gone from the site and the off-site text
  assert.ok(!/ML models/i.test(JSON.stringify(projects)), 'no "ML models" on the site')
  const offsite = read('audits/OFFSITE-EDITS.md')
  assert.doesNotMatch(offsite, /ML models/i)
  assert.match(offsite, /I built the frontend and the AI pipeline: RAG over ChromaDB with IBM Granite on watsonx\.ai, orchestrated in Langflow/)
  assert.doesNotMatch(offsite, /live demo/i)
  assert.match(offsite, /our pipeline held voice-to-response latency to 3–6 s/)
})

test('about story: Doha origin, language thread, counts match the projects', async () => {
  const { projects } = await import('../src/data/projects.ts')
  const headline = aboutData.headline.map(p => p.text).join('')
  assert.match(headline, /I grew up in Doha, far from home soil/)
  const story = aboutData.story.join(' ')
  assert.ok(aboutData.story.length >= 3, 'story has paragraphs')
  const tag = (id: string) => projects.find(p => p.id === id)!.tagline
  assert.match(tag('shabdsetu'), /10 Indian languages/)
  assert.match(story, /teaches 10 Indian languages/)
  assert.match(tag('dev-saarathi'), /11 languages/)
  assert.match(story, /by voice or text in 11/)
  assert.match(story, /team of six/)
  assert.doesNotMatch(story, /[\u2014\u2013]/, 'no dashes in the story')
})
