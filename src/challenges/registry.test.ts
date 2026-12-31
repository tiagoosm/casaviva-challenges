import { expect, test } from 'vitest'
import { CATEGORIES } from './registry'

test('five categories with five challenges each, and no repeated id', () => {
  expect(CATEGORIES.map((c) => c.steps.length)).toEqual([5, 5, 5, 5, 5])
  expect(new Set(CATEGORIES.flatMap((c) => c.steps.map((s) => s.id))).size).toBe(25)
})

test('every category and challenge is explained before playing, in few words', () => {
  for (const c of CATEGORIES) {
    expect(c.about.length, c.id).toBeLessThan(100)
    for (const { id, intro } of c.steps) {
      expect(intro.title.length, id).toBeGreaterThan(5)
      expect(intro.text.length, id).toBeGreaterThan(80)
      expect(intro.text.length, id).toBeLessThan(210)
    }
  }
})
