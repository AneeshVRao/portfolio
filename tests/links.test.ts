// Network check: every repo, live and verify URL in src/data answers 200.
// Run: npm run test:links
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projects } from '../src/data/projects.ts'
import { experienceData } from '../src/data/experience.ts'
import * as certData from '../src/data/certifications.ts'

export async function collectUrls(): Promise<{ where: string; url: string }[]> {
  const out: { where: string; url: string }[] = []
  for (const p of projects) {
    if (p.liveUrl) out.push({ where: `project ${p.id} live`, url: p.liveUrl })
    if (p.repoUrl) out.push({ where: `project ${p.id} repo`, url: p.repoUrl })
  }
  for (const e of experienceData) {
    for (const l of (e as { links?: { href: string }[] }).links ?? []) out.push({ where: `experience ${e.id}`, url: l.href })
  }
  const certs = [...certData.certifications, ...(((certData as Record<string, unknown>).awards as typeof certData.certifications) ?? [])]
  for (const c of certs) if (c.url) out.push({ where: `cert ${c.id}`, url: c.url })
  try {
    const { hero } = await import('../src/data/hero.ts')
    for (const [k, v] of Object.entries(hero.ctas)) if (/^https?:/.test(v.href)) out.push({ where: `hero ${k}`, url: v.href })
  } catch { /* hero data not present yet */ }
  return out
}

test('every data URL returns 200', async () => {
  const urls = await collectUrls()
  const results = await Promise.all(urls.map(async ({ where, url }) => {
    try {
      const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'Mozilla/5.0 (link-check)' } })
      const ok = res.status === 200 || (res.status === 999 && url.includes('linkedin.com'))
      return ok ? null : `${where} ${url} ${res.status}`
    } catch (e) {
      return `${where} ${url} ${(e as Error).name}`
    }
  }))
  const failures = results.filter(Boolean)
  assert.deepEqual(failures, [], `checked ${urls.length} URLs`)
})
