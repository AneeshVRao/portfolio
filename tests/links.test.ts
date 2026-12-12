// Network check: every repo, live and verify URL in src/data answers 200.
// Run: npm run test:links
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { collectUrls } from './urls.ts'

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
