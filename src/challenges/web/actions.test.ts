import { expect, test } from 'vitest'
import { attach, done, press, rewire, right, START } from './actions'

test('an action sits on one button at a time, and swaps with what was there', () => {
  const one = attach(['', ''], 'girar', 0)
  expect(one).toEqual(['girar', ''])
  expect(attach(one, 'girar', 1)).toEqual(['', 'girar'])
  expect(attach(['noite', 'subir'], 'noite', 1)).toEqual(['subir', 'noite'])
  expect(attach(one, 'subir', 0)).toEqual(['subir', ''])
})
test('each action does its own thing', () => {
  expect(press(START, 'subir')).toEqual({ rocket: 'subir', night: false })
  expect(press(START, 'sumir')).toEqual({ rocket: 'sumir', night: false })
  expect(press(START, 'noite')).toEqual({ rocket: '', night: true })
  expect(press(START, '')).toEqual(START)
})
test('changing the action of a button undoes what a wrong one did, and keeps what is right', () => {
  const night = { rocket: 'sumir', night: true } as const
  expect(rewire(['', 'noite'], night)).toEqual({ rocket: '', night: true })
  expect(rewire(['subir', ''], { rocket: 'subir', night: true })).toEqual({ rocket: 'subir', night: false })
})
test('it ends when both buttons keep their promise and both were pressed', () => {
  const wiring = ['subir', 'noite']
  expect(right(wiring, 0) && right(wiring, 1)).toBe(true)
  expect(done(wiring, { rocket: 'subir', night: false })).toBe(false)
  expect(done(wiring, { rocket: 'subir', night: true })).toBe(true)
  expect(done(['noite', 'subir'], { rocket: 'subir', night: true })).toBe(false)
})
