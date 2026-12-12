// gen-image.mjs: argument parsing, key handling and request shape. No network.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { parseCliArgs, requireKey, redact, buildRequest } from '../scripts/gen-image.mjs'

const script = path.resolve(import.meta.dirname, '../scripts/gen-image.mjs')
const fakeKey = 'AI' + 'za' + 'X'.repeat(35)

test('parses all flags', () => {
  const a = parseCliArgs(['--prompt', 'p.txt', '--ref', 'a.png', '--ref', 'b.png', '--out', 'o.png',
    '--aspect', '3:2', '--size', '1K', '--thinking', 'medium'])
  assert.deepEqual(a, { prompt: 'p.txt', refs: ['a.png', 'b.png'], out: 'o.png', aspect: '3:2', size: '1K', thinking: 'medium' })
})

test('defaults aspect 16:9, size 2K, thinking high, no refs', () => {
  const a = parseCliArgs(['--prompt', 'p.txt', '--out', 'o.png'])
  assert.deepEqual(a, { prompt: 'p.txt', refs: [], out: 'o.png', aspect: '16:9', size: '2K', thinking: 'high' })
})

test('missing --prompt throws usage', () => {
  assert.throws(() => parseCliArgs(['--out', 'o.png']), /--prompt is required[\s\S]*Usage:/)
})

test('missing --out throws usage', () => {
  assert.throws(() => parseCliArgs(['--prompt', 'p.txt']), /--out is required/)
})

test('unknown flag throws', () => {
  assert.throws(() => parseCliArgs(['--prompt', 'p', '--out', 'o.png', '--seed', '1']), /seed/)
})

test('rejects size 3K and lowercase 2k', () => {
  assert.throws(() => parseCliArgs(['--prompt', 'p', '--out', 'o.png', '--size', '3K']), /size/)
  assert.throws(() => parseCliArgs(['--prompt', 'p', '--out', 'o.png', '--size', '2k']), /size/)
})

test('rejects thinking "max"', () => {
  assert.throws(() => parseCliArgs(['--prompt', 'p', '--out', 'o.png', '--thinking', 'max']), /thinking/)
})

test('rejects 15 refs', () => {
  const refs = Array.from({ length: 15 }, (_, i) => ['--ref', `${i}.png`]).flat()
  assert.throws(() => parseCliArgs(['--prompt', 'p', '--out', 'o.png', ...refs]), /14/)
})

test('missing key → clear error', () => {
  assert.throws(() => requireKey({}), /GEMINI_API_KEY is not set[\s\S]*--env-file=\.env\.local/)
  assert.throws(() => requireKey({ GEMINI_API_KEY: '  ' }), /GEMINI_API_KEY is not set/)
  assert.equal(requireKey({ GEMINI_API_KEY: fakeKey }), fakeKey)
})

test('CLI without a key exits 1 with the clear error and makes no request', () => {
  const env = { ...process.env }
  delete env.GEMINI_API_KEY
  const r = spawnSync(process.execPath, [script, '--prompt', 'nope.txt', '--out', 'nope.png'], { encoding: 'utf8', env })
  assert.equal(r.status, 1)
  assert.match(r.stderr, /GEMINI_API_KEY is not set/)
})

test('redact hides the key in a 403 body', () => {
  const body = `{"error":{"code":403,"message":"API key ${fakeKey} not valid. key=${fakeKey}"}}`
  const out = redact(body, fakeKey)
  assert.ok(!out.includes(fakeKey))
  assert.equal(out.match(/\[redacted\]/g).length, 2)
})

test('buildRequest: text first, then images, 16:9/2K, thinking high', () => {
  const r = buildRequest({ promptText: 'draw', refs: [{ mime: 'image/png', b64: 'AAA' }, { mime: 'image/png', b64: 'BBB' }], aspect: '16:9', size: '2K', thinking: 'high' })
  assert.deepEqual(r, {
    model: 'gemini-nano-banana-3',
    input: [
      { type: 'text', text: 'draw' },
      { type: 'image', mime_type: 'image/png', data: 'AAA' },
      { type: 'image', mime_type: 'image/png', data: 'BBB' },
    ],
    generation_config: { thinking_level: 'high' },
    response_format: { type: 'image', mime_type: 'image/png', aspect_ratio: '16:9', image_size: '2K' },
  })
})
