import { expect, test } from 'vitest'
import type { Gate } from './circuit'
import { complaint, works } from './house'

const right = (socket: 'bell' | 'lamp') => (['E', 'OU', 'NAO'] as Gate[]).filter((g) => works(socket, g))

test('one gate works in each socket', () => {
  expect(right('bell')).toEqual(['OU'])
  expect(right('lamp')).toEqual(['NAO'])
})
test('a wrong gate is noticed while the house is used', () => {
  const s = (front: boolean, back: boolean, light: boolean) => ({ front, back, light })
  expect(complaint('bell', 'E', s(true, false, true))).toContain('não tocou')
  expect(complaint('bell', 'E', s(true, true, true))).toContain('juntos')
  expect(complaint('bell', 'NAO', s(false, false, true))).toContain('sem ninguém apertar')
  expect(complaint('lamp', 'OU', s(false, false, true))).toContain('de dia')
  expect(complaint('lamp', 'E', s(false, false, false))).toContain('no escuro')
})
test('nothing to complain about while it behaves, or while it is empty', () => {
  for (const front of [true, false]) for (const back of [true, false]) for (const light of [true, false]) {
    expect(complaint('bell', 'OU', { front, back, light })).toBeNull()
    expect(complaint('lamp', 'NAO', { front, back, light })).toBeNull()
    expect(complaint('bell', null, { front, back, light })).toBeNull()
  }
})
