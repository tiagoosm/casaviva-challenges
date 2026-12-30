import { expect, test } from 'vitest'
import { tokens } from './code'

test('colours tags, attributes and values without losing a character', () => {
  const code = '<img src="foto.png">'
  expect(tokens(code)).toEqual([
    { kind: 'tag', text: '<img' },
    { kind: 'text', text: ' ' },
    { kind: 'attr', text: 'src' },
    { kind: 'text', text: '=' },
    { kind: 'value', text: '"foto.png"' },
    { kind: 'tag', text: '>' },
  ])
  const line = '<h1>Campeonato de games</h1>'
  expect(tokens(line).map((t) => t.text).join('')).toBe(line)
})
test('a value cut by a block keeps its quotes, and the tag still closes', () => {
  expect(tokens('<button onclick="').at(-1)).toEqual({ kind: 'value', text: '"' })
  expect(tokens('">')).toEqual([{ kind: 'value', text: '"' }, { kind: 'tag', text: '>' }])
  expect(tokens('  color: ')[1]).toEqual({ kind: 'attr', text: 'color' })
})
