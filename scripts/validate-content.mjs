import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const registry = readFileSync('src/data/lessons.ts', 'utf8')
const files = readdirSync('content/lessons').filter(file => file.endsWith('.md')).sort()
const registered = [...registry.matchAll(/file: '([^']+)'/g)].map(match => match[1])
const missing = registered.filter(file => !existsSync(join('content/lessons', file)))
const unregistered = files.filter(file => !registered.includes(file))
if (missing.length || unregistered.length) {
  console.error({ missing, unregistered })
  process.exit(1)
}
if (files.length !== 12 || registered.length !== 12) {
  throw new Error(`Expected exactly 12 complete lessons; found ${files.length} files and ${registered.length} registrations.`)
}
for (const file of files) {
  const body = readFileSync(join('content/lessons', file), 'utf8').trim()
  if (!/mystery:/i.test(body.slice(0, 500))) throw new Error(`${file}: add an opening mystery prompt near the beginning`)
  if (!/## Think/i.test(body)) throw new Error(`${file}: missing reflection section`)
  if (body.length < 450) throw new Error(`${file}: lesson content is too short to be a complete exploration`)
}
console.log(`Validated all ${files.length} Grade 2–3 lessons.`)
