import { expect, test } from 'vitest'
import { doneCount, EMPTY, finish, mark, nextStep, parse, skip } from './progress'

const ids = ['a', 'b', 'c']

test('finishing marks a challenge as done', () => {
  expect(doneCount(finish(EMPTY, 'a'), ids)).toBe(1)
})
test('a skipped challenge is not done until it is replayed', () => {
  expect(doneCount(skip(EMPTY, 'a'), ids)).toBe(0)
  expect(doneCount(finish(skip(EMPTY, 'a'), 'a'), ids)).toBe(1)
})
test('skipping does not undo a finished challenge', () => {
  expect(skip(finish(EMPTY, 'a'), 'a').results.a).toBe('done')
})
test('doneCount only looks at the given challenges', () => {
  expect(doneCount(finish(finish(EMPTY, 'a'), 'z'), ids)).toBe(1)
})
test('the trail points at the first challenge not tried yet', () => {
  expect(nextStep(EMPTY, ids)).toBe(0)
  expect(nextStep(finish(EMPTY, 'a'), ids)).toBe(1)
  expect(nextStep(finish(EMPTY, 'b'), ids)).toBe(0)
  expect(nextStep(skip(EMPTY, 'a'), ids)).toBe(1)
})
test('with nothing new left, the trail goes back to what was skipped', () => {
  const p = finish(finish(skip(EMPTY, 'a'), 'b'), 'c')
  expect(nextStep(p, ids)).toBe(0)
  expect(nextStep(finish(p, 'a'), ids)).toBe(-1)
})
test('broken, missing or older storage starts clean', () => {
  for (const raw of [null, '', '{bad', 'null', '5', '{"results":5}', '{"results":{"a":{"points":80,"status":"done"}}}'])
    expect(parse(raw)).toEqual(EMPTY)
})
test('saved progress comes back', () => {
  const saved = finish(EMPTY, 'a')
  expect(parse(JSON.stringify(saved))).toEqual(saved)
})
test('progress saved when there was still a clock keeps its challenges', () => {
  expect(parse('{"results":{"a":"done"},"startedAt":7}')).toEqual(finish(EMPTY, 'a'))
})
test('a monitor can complete several challenges at once, or clear them, without touching the rest', () => {
  const p = mark(skip(finish(EMPTY, 'z'), 'a'), ids, true)
  expect(doneCount(p, ids)).toBe(3)
  expect(mark(p, ids, false).results).toEqual({ z: 'done' })
})
