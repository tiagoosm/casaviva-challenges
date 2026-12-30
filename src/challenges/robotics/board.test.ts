import { expect, test } from 'vitest'
import { HOLES, holesOf, nearestHole, neighbour, netOf, positionOf } from './board'

test('the five holes of half a column are joined, and the gap separates them', () => {
  expect(holesOf(netOf('c7'))).toEqual(['a7', 'b7', 'c7', 'd7', 'e7'])
  expect(netOf('e7')).not.toBe(netOf('f7'))
  expect(netOf('a7')).not.toBe(netOf('a8'))
})
test('a rail is joined from end to end, and the four rails are separate', () => {
  expect(netOf('t-1')).toBe(netOf('t-23'))
  expect(new Set(['t+1', 't-1', 'b+1', 'b-1'].map(netOf)).size).toBe(4)
})
test('every GND of the Arduino is the same place, the other pins are alone', () => {
  expect(holesOf('GND')).toEqual(['GND1', 'GND2', 'GND3'])
  expect(holesOf('13')).toEqual(['13'])
})
test('no two holes share a place, in both layouts', () => {
  for (const layout of ['wide', 'tall'] as const) {
    const spots = HOLES.map((h) => JSON.stringify(positionOf(h, layout)))
    expect(new Set(spots).size).toBe(HOLES.length)
  }
})
test('a point near a hole finds it, a point far from all finds none', () => {
  const { x, y } = positionOf('d9', 'tall')
  expect(nearestHole({ x: x + 5, y: y - 4 }, 'tall', 12)).toBe('d9')
  expect(nearestHole({ x: -80, y: -80 }, 'tall', 12)).toBeNull()
})
test('arrows walk hole by hole and cross from board to board', () => {
  expect(neighbour('c7', 'ArrowRight', 'wide')).toBe('c8')
  expect(neighbour('e7', 'ArrowDown', 'wide')).toBe('f7')
  expect(neighbour('13', 'ArrowRight', 'wide')).toBe('12')
  expect(neighbour('b-10', 'ArrowDown', 'tall')).toBe('13')
  expect(neighbour('a24', 'ArrowRight', 'wide')).toBe('a24')
})
