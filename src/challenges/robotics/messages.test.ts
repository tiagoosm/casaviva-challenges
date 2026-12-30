import { expect, test } from 'vitest'
import type { Reason } from './circuit'
import { explain } from './messages'

const REASONS: Reason[] = ['empty-pin', 'other-pin', 'short', 'joined', 'loose', 'missing', 'open', 'no-return', 'wrong-return', 'reversed', 'same-strip', 'skipped', 'wrong-part', 'no-resistor', 'strong', 'weak', 'always-pressed', 'power-short']
const parts = [{ id: 'x', kind: 'led-yellow' as const, legs: ['a1', 'a2'] }]

test('every stop has one short sentence', () => {
  for (const reason of REASONS)
    for (const load of [{ pin: '13', kind: 'led-red', resistor: true }, { pin: '8', kind: 'buzzer', resistor: false }, { pin: '2', kind: 'button', resistor: false }] as const) {
      const text = explain({ load, path: [], stop: { reason, at: { part: 'x' } } }, parts)
      expect(text).toMatch(/[.!]$/)
      expect(text.length).toBeLessThan(110)
      expect(text).not.toMatch(/undefined|—/)
    }
})
test('it names the pin and the part', () => {
  const load = { pin: '10', kind: 'led-red', resistor: true } as const
  expect(explain({ load, path: [], stop: { reason: 'wrong-part', at: { part: 'x' } } }, parts)).toContain('LED amarelo')
  expect(explain({ load, path: [], stop: { reason: 'other-pin', at: { hole: '7' } } }, parts)).toContain('pino 7')
})
