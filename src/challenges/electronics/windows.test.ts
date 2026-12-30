import { expect, test } from 'vitest'
import { matches, mistake, ROUNDS } from './windows'

test('no round starts solved, not even with the lights of the round before', () => {
  let lights = [false, false, false, false]
  for (const round of ROUNDS) {
    expect(matches(round, lights)).toBe(false)
    lights = round.lights
    expect(matches(round, lights)).toBe(true)
  }
})
test('only a move away from the drawing is a mistake', () => {
  const [drawing] = ROUNDS
  expect(drawing.lights).toEqual([true, false, false, true])
  expect(mistake(drawing, [true, false, false, false], 0)).toBeNull()
  expect(mistake(drawing, [false, true, false, false], 1)).toContain('segunda janela')
  expect(mistake(drawing, [false, false, false, false], 0)).toContain('primeira janela')
})
test('with digits the sentence speaks of the digit', () => {
  const digits = ROUNDS[2]
  const i = digits.lights.indexOf(false)
  expect(mistake(digits, digits.lights.map(() => true), i)).toContain('0')
})
