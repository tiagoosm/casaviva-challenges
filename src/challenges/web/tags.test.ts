import { expect, test } from 'vitest'
import { split, verdict } from './tags'

test('without the closing tag the rest of the page falls inside the button', () => {
  expect(split({ open: 1, close: null })).toEqual({ before: ['title'], inside: ['art', 'text'], after: [] })
  expect(verdict({ open: 1, close: null })).toBe('unclosed')
})
test('the button ends where the closing tag is', () => {
  expect(split({ open: 1, close: 2 })).toEqual({ before: ['title'], inside: ['art'], after: ['text'] })
  expect(verdict({ open: 1, close: 2 })).toBe('swallows')
})
test('a closing tag that comes too early is ignored, as browsers do', () => {
  expect(split({ open: 2, close: 1 }).inside).toEqual(['text'])
  expect(verdict({ open: 2, close: 1 })).toBe('early')
})
test('without an opening tag there is no button', () => {
  expect(split({ open: null, close: 1 })).toEqual({ before: ['title', 'art', 'text'], inside: null, after: [] })
  expect(verdict({ open: null, close: 1 })).toBe('stray')
})
test('any place works when it opens and closes together', () => {
  for (const at of [0, 1, 2, 3]) {
    expect(verdict({ open: at, close: at })).toBe('right')
    expect(split({ open: at, close: at }).inside).toEqual([])
  }
})
