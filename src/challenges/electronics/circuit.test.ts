import { expect, test } from 'vitest'
import { combinations, firstFault, gateOf, isBlocked, move, output, run } from './circuit'

test('each gate answers its whole table', () => {
  const table = (gate: 'E' | 'OU') => combinations(['a', 'b']).map(({ a, b }) => output(gate, [a, b]))
  expect(table('E')).toEqual([false, false, false, true])
  expect(table('OU')).toEqual([false, true, true, true])
  expect([output('NAO', [false]), output('NAO', [true])]).toEqual([true, false])
})
test('a gate in a socket with the wrong number of wires still behaves like itself', () => {
  expect(output('E', [true])).toBe(false) // the free leg is 0
  expect(output('OU', [true])).toBe(true)
  expect(output('NAO', [false, true])).toBe(true) // only the first wire reaches it
  expect(output(null, [true, true])).toBe(false)
})
test('the signal goes through one gate into the next, and stops where a gate holds it', () => {
  const circuit = { first: ['a', 'b'], last: ['first', 'c'] }
  const wires = run(circuit, { first: 'OU', last: 'E' }, { a: true, b: false, c: false })
  expect(wires).toMatchObject({ first: true, last: false })
  expect(isBlocked(circuit, 'first', wires)).toBe(false)
  expect(isBlocked(circuit, 'last', wires)).toBe(true)
})
test('combinations count in binary, first name changing slowest', () => {
  expect(combinations(['a', 'b'])).toEqual([
    { a: false, b: false }, { a: false, b: true }, { a: true, b: false }, { a: true, b: true },
  ])
})
test('the first fault is found by behaviour, not by gate names', () => {
  const circuit = { out: ['a', 'b'] }
  const or = (s: Record<string, boolean>) => s.a || s.b
  expect(firstFault(circuit, { out: 'OU' }, ['a', 'b'], or)).toBe(-1)
  expect(firstFault(circuit, { out: 'E' }, ['a', 'b'], or)).toBe(1)
})
test('moving a piece fills, replaces, swaps and returns it', () => {
  const empty = { one: null, two: null }
  const a = move(empty, 'E', 'one')
  expect(a).toEqual({ one: 'E', two: null })
  expect(move(a, 'OU', 'one')).toEqual({ one: 'OU', two: null })
  expect(move({ one: 'E', two: 'OU' }, 'E', 'two')).toEqual({ one: 'OU', two: 'E' })
  expect(move(a, 'E', 'tray')).toEqual(empty)
  expect(move(a, 'E', 'one')).toEqual(a)
  expect(move(a, 'OU', 'tray')).toEqual(a)
})
test('two pieces can be the same gate', () => {
  expect([gateOf('E'), gateOf('E2'), gateOf('NAO'), gateOf(null)]).toEqual(['E', 'E', 'NAO', null])
})
