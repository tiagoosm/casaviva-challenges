import { expect, test } from 'vitest'
import { CATEGORIES } from './registry'

test('five categories with five challenges each, and no repeated id', () => {
  expect(CATEGORIES.map((c) => c.steps.length)).toEqual([5, 5, 5, 5, 5])
  expect(new Set(CATEGORIES.flatMap((c) => c.steps.map((s) => s.id))).size).toBe(25)
})

test('every category and challenge is explained before playing, in few words', () => {
  for (const c of CATEGORIES) {
    expect(c.about.length, c.id).toBeLessThan(100)
    for (const { id, intro } of [...(c.lab ? [c.lab] : []), ...c.steps]) {
      const words = [intro.text, ...intro.points.flat()].join(' ').split(/\s+/).length
      expect(intro.points.length, id).toBeGreaterThan(1)
      expect(words, id).toBeLessThan(85)
    }
  }
})
