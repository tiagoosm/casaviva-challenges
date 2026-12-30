import { expect, test } from 'vitest'
import { flip, moveEnd } from './bench'
import { positionOf } from './board'
import { check } from './circuit'
import { TASKS, type Task } from './tasks'

test('the broken circuit has two defects, met one after the other', () => {
  const { start, loads } = TASKS.repair
  const [first] = check(start, loads)
  expect(first.stop?.reason).toBe('open')
  const wire = start.find((p) => p.legs.includes('13'))!
  const fixed = moveEnd(start, wire.id, wire.legs.indexOf('13') ? 0 : 1, positionOf('b5', 'wide'), 'wide')
  if (!('parts' in fixed)) throw new Error('the wire should fit')
  expect(check(fixed.parts, loads)[0].stop?.reason).toBe('reversed')
  expect(check(flip(fixed.parts, 'led'), loads)[0].stop).toBeUndefined()
  expect(check(flip(start, 'led'), loads)[0].stop?.reason).toBe('open')
})
test('every tray has what the challenge needs, and nothing starts solved', () => {
  for (const { start, loads, stock } of Object.values<Task>(TASKS)) {
    for (const load of loads) expect(stock[load.kind]).toBeGreaterThan(0)
    expect(stock.r220 ?? 0).toBeGreaterThanOrEqual(loads.filter((l) => l.resistor).length)
    expect(check(start, loads).some((r) => r.stop)).toBe(true)
  }
})
