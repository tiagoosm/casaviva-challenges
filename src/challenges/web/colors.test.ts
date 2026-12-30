import { expect, test } from 'vitest'
import { COLORS, contrast, readable, verdict } from './colors'

test('contrast follows the usual scale', () => {
  expect(contrast('#ffffff', '#000000')).toBeCloseTo(21)
  expect(contrast('#ffd700', '#ffd700')).toBe(1)
})
test('black text vanishes on navy, light colours show', () => {
  const navy = { background: 'navy', color: 'black' }
  expect(readable(navy)).toBe(false)
  expect(readable({ ...navy, color: 'white' })).toBe(true)
  expect(readable({ ...navy, color: 'gold' })).toBe(true)
})
test('the night comes first, then the text', () => {
  expect(verdict({ background: 'white', color: 'black' })).toBe('day')
  expect(verdict({ background: 'white', color: 'navy' })).toBe('day')
  expect(verdict({ background: 'navy', color: 'black' })).toBe('hidden')
  expect(verdict({ background: 'navy', color: 'white' })).toBe('right')
  expect(COLORS.filter((c) => verdict({ background: c.id, color: 'white' }) === 'right').map((c) => c.id)).toEqual(['navy'])
})
