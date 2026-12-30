import { expect, test } from 'vitest'
import { check, progressOf, type Load, type Part, type PartKind, type Reason } from './circuit'

let count = 0
const part = (kind: PartKind, ...legs: (string | null)[]): Part => ({ id: `p${count++}`, kind, legs })
const wire = (a: string | null, b: string | null) => part('wire', a, b)
const led = (plus: string | null, minus: string | null) => part('led-red', plus, minus)
const r220 = (a: string, b: string) => part('r220', a, b)

const BARE: Load[] = [{ pin: '13', kind: 'led-red', resistor: false }]
const SAFE: Load[] = [{ pin: '13', kind: 'led-red', resistor: true }]
const LIGHTS: Load[] = [
  { pin: '12', kind: 'led-green', resistor: true },
  { pin: '11', kind: 'led-yellow', resistor: true },
  { pin: '10', kind: 'led-red', resistor: true },
]
const ALARM: Load[] = [
  { pin: '13', kind: 'led-red', resistor: true },
  { pin: '8', kind: 'buzzer', resistor: false },
  { pin: '2', kind: 'button', resistor: false },
]
const works = (parts: Part[], loads: Load[]) => check(parts, loads).every((r) => !r.stop)
const reason = (parts: Part[], loads: Load[]): Reason | undefined => check(parts, loads).find((r) => r.stop)?.stop?.reason

const bareOk: Record<string, Part[]> = {
  'the simplest one': [wire('13', 'a5'), led('b5', 'b6'), wire('a6', 'GND1')],
  'wire drawn from the other end': [wire('a5', '13'), led('e5', 'e6'), wire('GND3', 'c6')],
  'across the gap': [wire('13', 'a5'), led('e5', 'f5'), wire('j5', 'GND2')],
  'returning by a rail': [wire('13', 'a5'), led('b5', 'b6'), wire('a6', 't-7'), wire('t-1', 'GND1')],
  'the leg straight in the rail': [wire('13', 'a5'), led('b5', 't-5'), wire('t-1', 'GND1')],
  'the red rail works too': [wire('13', 'b+1'), led('b+5', 'j7'), wire('i7', 'GND1')],
  'with long detours': [wire('13', 'a5'), wire('b5', 'j20'), led('i20', 'i15'), wire('h15', 'a1'), wire('b1', 'GND2')],
  'plus to the right of minus': [wire('13', 'a9'), led('b9', 'b8'), wire('a8', 'GND1')],
  'two wires doing the same job': [wire('13', 'a5'), led('b5', 'b6'), wire('a6', 'GND1'), wire('c6', 'GND2')],
  'a forgotten loose wire': [wire('13', 'a5'), led('b5', 'b6'), wire('a6', 'GND1'), wire('j20', null)],
}
for (const [name, parts] of Object.entries(bareOk)) test(`one LED works: ${name}`, () => expect(works(parts, BARE)).toBe(true))

const bareWrong: Record<string, [Reason, Part[]]> = {
  'nothing on the board': ['empty-pin', []],
  'LED alone': ['empty-pin', [led('b5', 'b6')]],
  'wire in another pin': ['other-pin', [wire('12', 'a5'), led('b5', 'b6'), wire('a6', 'GND1')]],
  'power from 5V': ['other-pin', [wire('5V', 'a5'), led('b5', 'b6'), wire('a6', 'GND1')]],
  'loose wire': ['loose', [wire('13', null), led('b5', 'b6')]],
  'no LED yet': ['missing', [wire('13', 'a5')]],
  'wire one column away': ['open', [wire('13', 'a4'), led('b5', 'b6'), wire('a6', 'GND1')]],
  'wrong side of the gap': ['open', [wire('13', 'j5'), led('b5', 'b6'), wire('a6', 'GND1')]],
  'reversed LED': ['reversed', [wire('13', 'a6'), led('b5', 'b6'), wire('a5', 'GND1')]],
  'reversed LED without return': ['reversed', [wire('13', 'a6'), led('b5', 'b6')]],
  'both legs in one strip': ['same-strip', [wire('13', 'a5'), led('b5', 'c5'), wire('a6', 'GND1')]],
  'both legs in one strip, with GND': ['short', [wire('13', 'a5'), led('b5', 'c5'), wire('d5', 'GND1')]],
  'no return': ['no-return', [wire('13', 'a5'), led('b5', 'b6')]],
  'return one column away': ['no-return', [wire('13', 'a5'), led('b5', 'b6'), wire('a7', 'GND1')]],
  'return loose': ['loose', [wire('13', 'a5'), led('b5', 'b6'), wire('a6', null)]],
  'return to another pin': ['wrong-return', [wire('13', 'a5'), led('b5', 'b6'), wire('a6', '5V')]],
  'straight to GND': ['short', [wire('13', 'GND1')]],
  'short beside the LED': ['short', [wire('13', 'a5'), led('b5', 'b6'), wire('a6', 'GND1'), wire('c5', 'c6')]],
}
for (const [name, [why, parts]] of Object.entries(bareWrong)) test(`one LED fails: ${name}`, () => expect(reason(parts, BARE)).toBe(why))

test('it says exactly where the current stops', () => {
  const [open] = check([wire('13', 'a4'), led('b5', 'b6'), wire('a6', 'GND1')], BARE)
  expect(open.stop!.at).toEqual({ hole: 'a4' })
  expect(open.path).toHaveLength(1)
  const reversed = led('b5', 'b6')
  expect(check([wire('13', 'a6'), reversed, wire('a5', 'GND1')], BARE)[0].stop!.at).toEqual({ part: reversed.id })
  const loose = wire('a6', null)
  expect(check([wire('13', 'a5'), led('b5', 'b6'), loose], BARE)[0].stop!.at).toEqual({ part: loose.id, leg: 1 })
})
test('the path goes from the pin to GND in order', () => {
  const parts = [wire('a6', 'GND1'), led('b5', 'b6'), wire('a5', '13')]
  const [result] = check(parts, BARE)
  expect(result.path.map((s) => [s.part.kind, s.from, s.to])).toEqual([['wire', 1, 0], ['led-red', 0, 1], ['wire', 0, 1]])
})

const safeOk: Record<string, Part[]> = {
  'resistor before the LED': [wire('13', 'a5'), r220('c5', 'c11'), led('b11', 'b12'), wire('a12', 'GND1')],
  'resistor after the LED': [wire('13', 'a5'), led('b5', 'b6'), r220('c6', 'c12'), wire('a12', 'GND1')],
  'resistor turned around': [wire('13', 'a5'), r220('c11', 'c5'), led('b11', 'b12'), wire('a12', 'GND1')],
  'resistor over the gap': [wire('13', 'a5'), led('b5', 'b6'), r220('e6', 'f6'), wire('j6', 'GND2')],
  'resistor straight to the rail': [wire('13', 'a5'), led('b5', 'b6'), r220('a6', 't-8'), wire('t-1', 'GND1')],
  'one on each side': [wire('13', 'a5'), r220('b5', 'b9'), led('a9', 'a10'), r220('b10', 'b15'), wire('a15', 'GND1')],
}
for (const [name, parts] of Object.entries(safeOk)) test(`protected LED works: ${name}`, () => expect(works(parts, SAFE)).toBe(true))

const swap = (kind: PartKind) => [wire('13', 'a5'), part(kind, 'c5', 'c11'), led('b11', 'b12'), wire('a12', 'GND1')]
const safeWrong: Record<string, [Reason, Part[]]> = {
  'no resistor': ['no-resistor', [wire('13', 'a5'), led('b5', 'b6'), wire('a6', 'GND1')]],
  'resistor beside the path': ['no-resistor', [wire('13', 'a5'), led('b5', 'b6'), wire('a6', 'GND1'), r220('c6', 'c12')]],
  'a wire jumps over the resistor': ['no-resistor', [...swap('r220'), wire('d5', 'd11')]],
  'a weak resistor': ['strong', swap('r22')],
  'a huge resistor': ['weak', swap('r10k')],
  'resistor with both legs together': ['open', [wire('13', 'a5'), r220('b5', 'c5'), led('b11', 'b12'), wire('a12', 'GND1')]],
  'the LED out of the path': ['skipped', [wire('13', 'a5'), r220('c5', 'c11'), wire('a11', 'GND1'), led('j1', 'j2')]],
  'LED legs together, resistor fine': ['same-strip', [wire('13', 'a5'), led('b5', 'c5'), r220('d5', 'd11'), wire('a11', 'GND1')]],
  'LED jumped by a wire': ['same-strip', [...swap('r220'), wire('d11', 'd12')]],
  'reversed after the resistor': ['reversed', [wire('13', 'a5'), r220('c5', 'c11'), led('b12', 'b11'), wire('a12', 'GND1')]],
  'no return after both': ['no-return', [wire('13', 'a5'), r220('c5', 'c11'), led('b11', 'b12')]],
}
for (const [name, [why, parts]] of Object.entries(safeWrong)) test(`protected LED fails: ${name}`, () => expect(reason(parts, SAFE)).toBe(why))

const branch = (pin: string, kind: PartKind, c: number) => [wire(pin, `a${c}`), part(kind, `b${c}`, `b${c + 1}`), r220(`c${c + 1}`, `t-${c + 2}`)]
const lights = [...branch('10', 'led-red', 2), ...branch('11', 'led-yellow', 8), ...branch('12', 'led-green', 14)]
const ground = wire('t-1', 'GND1')

test('traffic light with one shared GND works', () => expect(works([...lights, ground], LIGHTS)).toBe(true))
test('traffic light with one GND each works', () => {
  const own = (pin: string, kind: PartKind, c: number, gnd: string) => [wire(pin, `j${c}`), r220(`i${c}`, `e${c}`), part(kind, `a${c}`, `a${c + 1}`), wire(`b${c + 1}`, gnd)]
  expect(works([...own('10', 'led-red', 2, 'GND1'), ...own('11', 'led-yellow', 6, 'GND2'), ...own('12', 'led-green', 10, 'GND3')], LIGHTS)).toBe(true)
})
test('one resistor in the shared return also works, because one light is on at a time', () => {
  const plain = (pin: string, kind: PartKind, c: number) => [wire(pin, `a${c}`), part(kind, `b${c}`, `t-${c}`)]
  expect(works([...plain('10', 'led-red', 2), ...plain('11', 'led-yellow', 8), ...plain('12', 'led-green', 14), r220('t-20', 'a20'), wire('b20', 'GND1')], LIGHTS)).toBe(true)
})
test('without the shared GND the current stops in the rail', () => {
  const [green] = check(lights, LIGHTS)
  expect(green.stop!.reason).toBe('no-return')
  expect(green.stop!.at).toEqual({ hole: 't-16' })
})
test('swapped colours are found', () => {
  const swapped = [...branch('11', 'led-red', 2), ...branch('10', 'led-yellow', 8), ...branch('12', 'led-green', 14), ground]
  expect(check(swapped, LIGHTS).map((r) => r.stop?.reason)).toEqual([undefined, 'wrong-part', 'wrong-part'])
})
test('swapped colours are found even before the way back exists', () => {
  expect(check([...branch('11', 'led-red', 2), ...branch('10', 'led-yellow', 8)], LIGHTS)[1].stop?.reason).toBe('wrong-part')
})
test('one reversed light does not spoil the others', () => {
  const parts = [...branch('10', 'led-red', 2), wire('11', 'a9'), part('led-yellow', 'b8', 'b9'), r220('c8', 't-10'), ...branch('12', 'led-green', 14), ground]
  expect(check(parts, LIGHTS).map((r) => r.stop?.reason)).toEqual([undefined, 'reversed', undefined])
})
test('two pins in the same strip are refused', () => {
  const parts = [...lights, ground, wire('d2', 'd8')]
  expect(check(parts, LIGHTS).map((r) => r.stop?.reason)).toEqual([undefined, 'joined', 'joined'])
})

const button = (c: number) => part('button', `e${c}`, `e${c + 2}`, `f${c}`, `f${c + 2}`)
const alarm = [...branch('13', 'led-red', 2), wire('8', 'a10'), part('buzzer', 'b10', 'b12'), wire('a12', 't-13'), ground]
test('the alarm works, with wires on any two opposite sides of the button', () => {
  expect(works([...alarm, button(18), wire('2', 'a18'), wire('a20', 't-20')], ALARM)).toBe(true)
  expect(works([...alarm, button(18), wire('2', 'a18'), wire('j20', 'GND2')], ALARM)).toBe(true)
  expect(works([...alarm, button(18), wire('2', 'j20'), wire('j18', 'GND2')], ALARM)).toBe(true)
})
const alarmWrong: Record<string, [Reason, Part[]]> = {
  'both wires on one side of the button': ['always-pressed', [...alarm, button(18), wire('2', 'a18'), wire('j18', 'GND2')]],
  'the button jumped by the wire': ['short', [...alarm, button(18), wire('2', 'GND2')]],
  'no button': ['missing', [...alarm, wire('2', 'a18')]],
  'button without return': ['no-return', [...alarm, button(18), wire('2', 'a18')]],
  'nothing in pin 2': ['empty-pin', [...alarm, button(18), wire('a20', 't-20')]],
  'reversed buzzer': ['reversed', [...branch('13', 'led-red', 2), ground, wire('8', 'a12'), part('buzzer', 'b10', 'b12'), wire('a10', 't-13')]],
}
for (const [name, [why, parts]] of Object.entries(alarmWrong)) test(`alarm fails: ${name}`, () => expect(reason(parts, ALARM)).toBe(why))

test('an LED with both sides on GND stays dark, even when the resistor is in place', () => {
  const parts = [r220('c1', 'c7'), led('b7', 'b8'), wire('13', 'a1'), wire('GND1', 'a7'), wire('GND2', 'a8')]
  expect(reason(parts, SAFE)).toBe('skipped')
})
test('an LED is only called reversed when turning it would help', () => {
  const bypass = [r220('d5', 'd11'), wire('13', 'a5'), wire('GND1', 'a11')]
  expect(reason([...bypass, led('b10', 'b11')], SAFE)).toBe('skipped')
  expect(reason([wire('13', 'a5'), r220('b5', 'b10'), led('a11', 'a10'), wire('b11', 'GND1')], SAFE)).toBe('reversed')
})
test('a power pin wired straight to GND is refused', () => {
  expect(reason([wire('13', 'a5'), led('b5', 'b6'), wire('a6', 'GND1'), wire('5V', 'GND2')], BARE)).toBe('power-short')
  expect(reason([wire('13', 'a5'), led('b5', 'b6'), wire('a6', 'GND1'), wire('5V', 'b+1')], BARE)).toBeUndefined()
})
test('progress grows as the circuit gets closer, and only a working one is complete', () => {
  const steps = [
    [],
    [wire('13', 'a5'), led('b5', 'b6')],
    [wire('13', 'a6'), led('b5', 'b6'), wire('a5', 'GND1')],
    [wire('13', 'a5'), led('b5', 'b6'), wire('a6', 'GND1')],
  ].map((parts) => progressOf(parts, SAFE))
  expect(steps).toEqual([...steps].sort((a, b) => a - b))
  expect(steps[0]).toBe(0)
  expect(steps[3]).toBeLessThan(1)
  expect(progressOf(safeOk['resistor over the gap'], SAFE)).toBe(1)
  expect(progressOf([...lights, ground], LIGHTS)).toBe(1)
})
