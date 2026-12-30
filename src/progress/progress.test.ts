import { expect, test } from 'vitest'
import { doneCount, EMPTY, finish, parse, pointsFor, secondsLeft, skip, total } from './progress'

test('points drop with errors and stop at 60', () => {
  expect([0, 1, 2, 7].map(pointsFor)).toEqual([100, 80, 60, 60])
})
test('replaying a finished challenge never lowers the score', () => {
  expect(total(finish(finish(EMPTY, 'a', 0), 'a', 3))).toBe(100)
  expect(total(finish(finish(EMPTY, 'a', 3), 'a', 0))).toBe(100)
})
test('a skipped challenge gives nothing until it is replayed', () => {
  expect(total(skip(EMPTY, 'a'))).toBe(0)
  expect(doneCount(skip(EMPTY, 'a'), ['a'])).toBe(0)
  expect(total(finish(skip(EMPTY, 'a'), 'a', 1))).toBe(80)
})
test('skipping does not undo a finished challenge', () => {
  expect(skip(finish(EMPTY, 'a', 0), 'a').results.a.status).toBe('done')
})
test('doneCount only looks at the given challenges', () => {
  expect(doneCount(finish(finish(EMPTY, 'a', 0), 'z', 0), ['a', 'b'])).toBe(1)
})
test('the clock counts down from 55 minutes and stops at zero', () => {
  expect(secondsLeft(EMPTY, 5)).toBe(3300)
  expect(secondsLeft({ ...EMPTY, startedAt: 0 }, 61_000)).toBe(3239)
  expect(secondsLeft({ ...EMPTY, startedAt: 0 }, 9e9)).toBe(0)
  expect(secondsLeft({ ...EMPTY, startedAt: 10_000 }, 0)).toBe(3300)
})
test('broken or missing storage starts clean', () => {
  for (const raw of [null, '', '{bad', 'null', '5', '{"results":5}', '{"results":{"a":{"points":"x"}}}'])
    expect(parse(raw)).toEqual(EMPTY)
})
test('saved progress comes back', () => {
  const saved = { ...finish(EMPTY, 'a', 0), startedAt: 7 }
  expect(parse(JSON.stringify(saved))).toEqual(saved)
})
