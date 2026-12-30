import { expect, test } from 'vitest'
import { fits, GOAL, place, START, tray } from './title'

test('a word swaps with the one that was there, which goes back to the tray', () => {
  const next = place(START, 'Cachorro', '0')
  expect(next.words).toEqual(['Cachorro', 'na', 'praia'])
  expect(tray(next)).toContain('Gato')
  expect(tray(next)).not.toContain('Cachorro')
})
test('a word dropped outside the tags leaves the title alone and can move into it', () => {
  const next = place(START, 'skate', 'loose')
  expect(next).toEqual({ words: START.words, loose: 'skate' })
  expect(tray(next)).not.toContain('skate')
  expect(place(next, 'skate', '2')).toEqual({ words: ['Gato', 'na', 'skate'], loose: null })
})
test('the goal is reached only with the three words in order', () => {
  let title = START
  expect(fits(title)).toBe(0)
  GOAL.forEach((word, i) => (title = place(title, word, String(i))))
  expect(fits(title)).toBe(3)
  expect(fits({ words: ['skate', 'no', 'Cachorro'], loose: null })).toBe(1)
})
