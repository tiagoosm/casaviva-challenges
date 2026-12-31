import { expect, test } from 'vitest'
import { output } from './circuit'
import { GATES, nextTry, signalsOf, triesOf } from './lab'

test('each gate lights its LED only where its rule says', () => {
  const lit = Object.fromEntries(GATES.map(({ gate }) => [gate, triesOf(gate).filter((t) => output(gate, signalsOf(t)))]))
  expect(lit).toEqual({
    E: ['11'],
    OU: ['01', '10', '11'],
    NAO: ['0'],
    NAND: ['00', '01', '10'],
    NOR: ['00'],
    XOR: ['01', '10'],
    XNOR: ['00', '11'],
  })
})

test('says what is still to be tried', () => {
  expect(nextTry(['00', '10'])).toBe('Faltam 2 tentativas: só o B ligado, os dois ligados.')
  expect(nextTry(['00', '10', '01'])).toBe('Falta uma tentativa: os dois ligados.')
  expect(nextTry(['00', '01', '10', '11'])).toBe('')
})
