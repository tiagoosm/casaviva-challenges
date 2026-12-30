// Fails the build when dist/ could not be opened offline, straight from disk.
import { readdirSync, readFileSync } from 'node:fs'

const files = readdirSync('dist')
const html = readFileSync('dist/index.html', 'utf8')
const problems = []
if (files.length !== 1) problems.push(`expected only index.html, found: ${files.join(', ')}`)
for (const bad of ['src="http', 'href="http', 'url(http', 'oklch(']) {
  if (html.includes(bad)) problems.push(`found ${bad}`)
}
if (/<(script|link)[^>]+(src|href)="\.?\//.test(html)) problems.push('found a file that was not inlined')
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log(`dist/index.html is self-contained (${Math.round(html.length / 1024)} KB)`)
