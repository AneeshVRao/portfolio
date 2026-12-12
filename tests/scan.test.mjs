// The credentials scan must catch a Gemini key anywhere it could be committed.
// Keys are built at runtime so this file itself stays clean for the scan.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const scanner = path.resolve(import.meta.dirname, '../scripts/scan-credentials.cjs')
const scan = (file, body) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'scan-'))
  if (file) fs.writeFileSync(path.join(dir, file), body)
  const r = spawnSync(process.execPath, [scanner, dir], { encoding: 'utf8' })
  fs.rmSync(dir, { recursive: true, force: true })
  return r
}

test('scan flags a Google API key in a .mjs file', () => {
  const r = scan('k.mjs', `const k = '${'AI' + 'za' + 'B'.repeat(35)}'\n`)
  assert.equal(r.status, 1)
  assert.match(r.stderr, /k\.mjs/)
})

test('scan flags GEMINI_API_KEY=<value> in a .json file', () => {
  const r = scan('k.json', `{"x": "GEMINI_API_KEY=${'q'.repeat(24)}"}\n`)
  assert.equal(r.status, 1)
  assert.match(r.stderr, /k\.json/)
})

test('scan flags a Google key even on a line that reads import.meta.env', () => {
  const r = scan('k.mjs', `const k = import.meta.env.VITE_KEY ?? '${'AI' + 'za' + 'B'.repeat(35)}'\n`)
  assert.equal(r.status, 1)
})

test('scan passes a clean dir', () => {
  const r = scan('ok.mjs', 'const k = process.env.GEMINI_API_KEY\n')
  assert.equal(r.status, 0, r.stderr)
})
