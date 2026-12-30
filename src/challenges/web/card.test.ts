import { expect, test } from 'vitest'
import { EMPTY, missing, missingText, OPTIONS, titleSize } from './card'
import { contrast, INK } from './colors'

test('a card is complete when no part is missing', () => {
  expect(missing(EMPTY)).toEqual(['title', 'color', 'art', 'label', 'action'])
  expect(missing({ title: 'Oi', color: 'gold', art: 'gato', label: 'Oba!', action: 'girar' })).toEqual([])
  for (const title of ['   ', '\u200b', '\u00a0\u2060'])
    expect(missing({ title, color: 'gold', art: 'gato', label: 'Oba!', action: 'girar' })).toEqual(['title'])
  expect(missing({ title: '🎸', color: 'gold', art: 'gato', label: 'Oba!', action: 'girar' })).toEqual([])
})
test('the missing parts are named in a sentence', () => {
  expect(missingText(['color'])).toBe('Falta escolher a cor.')
  expect(missingText(['title', 'color', 'art'])).toBe('Falta escolher o título, a cor e o desenho.')
})
test('the title can be read on every colour', () => {
  for (const c of OPTIONS.color) expect(contrast(c.hex, INK)).toBeGreaterThan(4.5)
})
test('longer titles get smaller', () => {
  expect(['Oi', 'Eu amo capivaras', 'x'.repeat(40)].map(titleSize)).toEqual(['big', 'medium', 'small'])
})
