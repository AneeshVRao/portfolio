// URLs the link check fetches. Kept apart from links.test.ts so the offline suite can check coverage.
import { projects, projectsSection } from '../src/data/projects.ts'
import { hero } from '../src/data/hero.ts'
import { site } from '../src/data/site.ts'
import { experienceData } from '../src/data/experience.ts'
import * as certData from '../src/data/certifications.ts'

export async function collectUrls(): Promise<{ where: string; url: string }[]> {
  const out: { where: string; url: string }[] = []
  for (const p of projects) {
    if (p.liveUrl) out.push({ where: `project ${p.id} live`, url: p.liveUrl })
    for (const l of p.links ?? []) out.push({ where: `project ${p.id} ${l.label}`, url: l.href })
    if (p.repoUrl) out.push({ where: `project ${p.id} repo`, url: p.repoUrl })
  }
  for (const e of experienceData) {
    for (const l of e.links ?? []) out.push({ where: `experience ${e.id}`, url: l.href })
  }
  for (const c of [...certData.certifications, ...certData.awards]) if (c.url) out.push({ where: `cert ${c.id}`, url: c.url })
  for (const [k, v] of Object.entries(hero.ctas)) if (/^https?:/.test(v.href)) out.push({ where: `hero ${k}`, url: v.href })
  for (const [k, v] of Object.entries(site.footer.social)) if (typeof v !== 'string') out.push({ where: `footer ${k}`, url: v.href })
  out.push({ where: 'projects GitHub card', url: projectsSection.githubCard.href })
  return out
}
