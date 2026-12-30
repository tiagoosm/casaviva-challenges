import { expect, test } from 'vitest'
import { positionOf } from './board'
import { add, flip, left, moveEnd, movePart, remove } from './bench'
import type { Part, PartKind } from './circuit'

const at = (hole: string) => positionOf(hole, 'wide')
const near = (hole: string) => ({ x: at(hole).x + 4, y: at(hole).y - 3 })
const legs = (move: { parts: Part[] } | { problem: string }) => ('parts' in move ? move.parts.at(-1)!.legs : move.problem)
const put = (kind: PartKind, ...holes: (string | null)[]): Part => ({ id: kind + holes, kind, legs: holes })

test('a new part lands with all its legs in holes', () => {
  expect(legs(add([], 'led-red', near('b5'), 'wide'))).toEqual(['b5', 'b6'])
  expect(legs(add([], 'r220', near('c5'), 'wide'))).toEqual(['c5', 'c11'])
  expect(legs(add([], 'buzzer', near('b5'), 'wide'))).toEqual(['b5', 'b7'])
})
test('the button lands with two legs on each side of the gap, even when dropped a little off', () => {
  expect(legs(add([], 'button', near('e9'), 'wide'))).toEqual(['e9', 'e11', 'f9', 'f11'])
})
test('a new wire starts with one end in place and the other loose', () => {
  expect(legs(add([], 'wire', near('13'), 'wide'))).toEqual(['13', null])
})
test('near the edge the first leg stays where it was dropped and the part turns inwards', () => {
  expect(legs(add([], 'led-red', near('b24'), 'wide'))).toEqual(['b24', 'b23'])
  expect(legs(add([], 'r220', near('d21'), 'wide'))).toEqual(['d21', 'd15'])
})
test('a taken hole is never used twice', () => {
  const parts = [put('wire', 'b5', '13')]
  const now = legs(add(parts, 'led-red', near('b5'), 'wide'))
  expect(now).not.toContain('b5')
  expect(now).toHaveLength(2)
  expect(legs(moveEnd([...parts, put('wire', 'j1', null)], 'wirej1,', 1, near('b5'), 'wide'))).toEqual(['j1', expect.stringMatching(/^[a-e]5$/)])
  expect(legs(moveEnd([put('wire', '13', 'a1'), put('wire', 'j1', null)], 'wirej1,', 1, near('13'), 'wide'))).toBe('taken')
})
test('only wires go in the Arduino', () => {
  expect(legs(add([], 'led-red', near('13'), 'wide'))).toBe('arduino')
  expect(legs(moveEnd([put('led-red', 'a1', 'a2')], 'led-reda1,a2', 0, near('13'), 'wide'))).toBe('arduino')
})
test('far from any hole nothing is placed', () => {
  expect(legs(add([], 'wire', { x: 400, y: -60 }, 'wide'))).toBe('nowhere')
})
test('each leg bends to another hole, up to its length', () => {
  const led = put('led-red', 'b5', 'b6')
  expect(legs(moveEnd([led], led.id, 1, near('b8'), 'wide'))).toEqual(['b5', 'b8'])
  expect(legs(moveEnd([led], led.id, 1, near('b20'), 'wide'))).toBe('far')
})
test('dropping a leg on the other leg swaps them', () => {
  const led = put('led-red', 'b5', 'b6')
  expect(legs(moveEnd([led], led.id, 0, near('b6'), 'wide'))).toEqual(['b6', 'b5'])
  expect(flip([led], led.id)[0].legs).toEqual(['b6', 'b5'])
})
test('a whole part keeps its shape when it moves', () => {
  const led = put('led-red', 'b6', 'b5')
  expect(legs(movePart([led], led.id, near('c10'), 'wide'))).toEqual(['c10', 'c9'])
})
test('the tray counts what is still there', () => {
  const parts = [put('wire', 'a1', null)]
  expect(left({ wire: 3, buzzer: 1 }, parts)).toEqual([['wire', 2], ['buzzer', 1]])
  expect(remove(parts, parts[0].id)).toEqual([])
})
