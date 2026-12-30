import { expect, test } from 'vitest'
import { allFound, PARTS, SIGNS } from './scam'

test('there are five signs and each one reveals and explains something', () => {
  expect(SIGNS).toHaveLength(5)
  for (const sign of SIGNS) {
    expect(sign.under).toBeTruthy()
    expect(sign.why).toBeTruthy()
  }
})
test('there are normal parts too', () => {
  expect(PARTS.length - SIGNS.length).toBeGreaterThanOrEqual(3)
})
test('all five signs are needed and repeats do not count', () => {
  const ids = SIGNS.map((s) => s.id)
  expect(allFound(ids)).toBe(true)
  expect(allFound(ids.slice(1))).toBe(false)
  expect(allFound([ids[0], ids[0], ids[0], ids[0], ids[0]])).toBe(false)
})
test('every address is fictional', () => {
  const text = PARTS.map((p) => `${p.text} ${p.under ?? ''}`).join(' ')
  const addresses = text.match(/[\w-]+(\.[a-z][\w-]*)+/g) ?? []
  expect(addresses.length).toBeGreaterThan(0)
  for (const address of addresses) expect(address).toMatch(/\.example$/)
})
