import { expect, test } from 'vitest'
import { CATEGORIES } from './registry'

test('five categories with five challenges each, and no repeated id', () => {
  expect(CATEGORIES.map((c) => c.steps.length)).toEqual([5, 5, 5, 5, 5])
  expect(new Set(CATEGORIES.flatMap((c) => c.steps.map((s) => s.id))).size).toBe(25)
})
