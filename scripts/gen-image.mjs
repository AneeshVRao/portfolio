// Generate one image with Nano Banana 3 and save it with a provenance sidecar.
// Usage: node --env-file=.env.local scripts/gen-image.mjs --prompt <file> [--ref <img>]… --out <png>
//          [--aspect 16:9] [--size 2K] [--thinking high]
// Writes <out>.png and <out>.json ({ model, date, prompt, refs:[{path,sha256}], aspect, size, thinking, interactionId }).
// The key is read from GEMINI_API_KEY only and is never printed or written.
import { parseArgs } from 'node:util'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname, extname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

export const MODEL = 'gemini-nano-banana-3'
const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/interactions'
const API_REVISION = '2026-05-20'
const SIZES = ['1K', '2K', '4K']
const THINKING = ['minimal', 'medium', 'high']
const MAX_REFS = 14
const USAGE = 'Usage: node --env-file=.env.local scripts/gen-image.mjs --prompt <file> [--ref <img>]… --out <png> [--aspect 16:9] [--size 1K|2K|4K] [--thinking minimal|medium|high]'
const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' }

const fail = msg => { throw new Error(`${msg}\n${USAGE}`) }

export function parseCliArgs(argv) {
  let values
  try {
    ({ values } = parseArgs({
      args: argv,
      strict: true,
      options: {
        prompt: { type: 'string' },
        ref: { type: 'string', multiple: true, default: [] },
        out: { type: 'string' },
        aspect: { type: 'string', default: '16:9' },
        size: { type: 'string', default: '2K' },
        thinking: { type: 'string', default: 'high' },
      },
    }))
  } catch (e) { fail(e.message) }
  if (!values.prompt) fail('--prompt is required.')
  if (!values.out) fail('--out is required.')
  if (!SIZES.includes(values.size)) fail(`--size must be one of ${SIZES.join(', ')} (uppercase K).`)
  if (!THINKING.includes(values.thinking)) fail(`--thinking must be one of ${THINKING.join(', ')}.`)
  if (values.ref.length > MAX_REFS) fail(`At most ${MAX_REFS} --ref images.`)
  return { prompt: values.prompt, refs: values.ref, out: values.out, aspect: values.aspect, size: values.size, thinking: values.thinking }
}

export function requireKey(env) {
  const key = (env.GEMINI_API_KEY ?? '').trim()
  if (!key) throw new Error('GEMINI_API_KEY is not set. Run: node --env-file=.env.local scripts/gen-image.mjs …')
  return key
}

export const redact = (text, key) => (key ? String(text).split(key).join('[redacted]') : String(text))

export function buildRequest({ promptText, refs, aspect, size, thinking }) {
  return {
    model: MODEL,
    input: [
      { type: 'text', text: promptText },
      ...refs.map(r => ({ type: 'image', mime_type: r.mime, data: r.b64 })),
    ],
    generation_config: { thinking_level: thinking },
    response_format: { type: 'image', mime_type: 'image/png', aspect_ratio: aspect, image_size: size },
  }
}

async function main() {
  let key = ''
  try {
    key = requireKey(process.env)
    const args = parseCliArgs(process.argv.slice(2))
    const promptText = readFileSync(args.prompt, 'utf8').trim()
    const refs = args.refs.map(p => {
      const bytes = readFileSync(p)
      const mime = MIME[extname(p).toLowerCase()]
      if (!mime) fail(`Unsupported reference type: ${p}`)
      return { path: p, mime, b64: bytes.toString('base64'), sha256: createHash('sha256').update(bytes).digest('hex') }
    })
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json', 'Api-Revision': API_REVISION },
      body: JSON.stringify(buildRequest({ promptText, refs, aspect: args.aspect, size: args.size, thinking: args.thinking })),
      signal: AbortSignal.timeout(300_000),
    })
    const text = await res.text()
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 2000)}`)
    const json = JSON.parse(text)
    const image = (json.steps ?? [])
      .filter(s => s.type === 'model_output')
      .flatMap(s => s.content ?? [])
      .find(c => c.type === 'image' && c.data)
    if (!image) throw new Error(`No image in response. Step types: ${(json.steps ?? []).map(s => s.type).join(', ') || 'none'}`)
    const out = resolve(args.out)
    mkdirSync(dirname(out), { recursive: true })
    writeFileSync(out, Buffer.from(image.data, 'base64'))
    const sidecar = {
      model: MODEL,
      date: new Date().toISOString(),
      prompt: promptText,
      refs: refs.map(r => ({ path: r.path, sha256: r.sha256 })),
      aspect: args.aspect,
      size: args.size,
      thinking: args.thinking,
      interactionId: json.id ?? null,
    }
    writeFileSync(out.replace(/\.png$/i, '') + '.json', JSON.stringify(sidecar, null, 2) + '\n')
    console.log(`Saved ${out} (interaction ${sidecar.interactionId ?? 'n/a'})`)
  } catch (e) {
    console.error(redact(e.message, key))
    process.exitCode = 1 // not process.exit(): on Windows that aborts while fetch's handles are closing (libuv assertion, exit 127)
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main()
