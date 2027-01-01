import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
const registry = readFileSync('src/data/lessons.ts', 'utf8')
const files = readdirSync('content/lessons').filter(file => file.endsWith('.md'))
const registered = [...registry.matchAll(/file: '([^']+)'/g)].map(match => match[1])
const missing = registered.filter(file => !existsSync(join('content/lessons', file)))
const unregistered = files.filter(file => !registered.includes(file))
if (missing.length || unregistered.length) {
  console.error({ missing, unregistered })
  process.exit(1)
}
for (const file of files) {
  const body = readFileSync(join('content/lessons', file), 'utf8').trim()
  if (!body.startsWith('> **A little mystery:**')) throw new Error(`${file}: lesson must start with a mystery prompt`)
  if (!body.includes('## Think')) throw new Error(`${file}: missing reflection section`)
}
console.log(`Validated ${files.length} lesson files.`)
