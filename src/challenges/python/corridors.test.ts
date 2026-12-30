import { expect, test } from 'vitest'
import { fits, passes, runBoth, STATES, COMMANDS, type Filling } from './corridors'

const both = (state: Filling['state'], command: Filling['command']) => passes(runBoth({ state, command }))

test('only "open it if it is closed" gets through both corridors', () => {
  const good = STATES.flatMap((s) => COMMANDS.map((c) => [s, c] as const)).filter(([s, c]) => both(s, c).every(Boolean))
  expect(good).toEqual([['"fechada"', 'porta.abrir()']])
})
test('a wrong comparison fails where the door is closed', () => {
  expect(both('"aberta"', 'porta.abrir()')).toEqual([false, false])
  expect(both('"fechada"', 'porta.fechar()')).toEqual([false, true])
})
test('both robots share one highlighted line, and one waits while the other runs the if', () => {
  const frames = runBoth({ state: '"fechada"', command: 'porta.abrir()' })
  expect(frames.map((f) => f.line)).toEqual(['if', 'command', 'walk', 'walk', 'walk'])
  expect(frames[1].robots.map((r) => r.line)).toEqual(['command', 'if'])
  expect(frames.at(-1)!.robots.map((r) => r.x)).toEqual([3, 3])
})
test('a robot that crashed waits while the other finishes', () => {
  const frames = runBoth({ state: '"fechada"', command: 'porta.fechar()' })
  expect(frames.at(-1)!.robots.map((r) => [r.x, r.problem])).toEqual([[0, 'door'], [3, undefined]])
})
test('strings go in the comparison and commands go inside the if', () => {
  expect(fits('state', '"aberta"')).toBe(true)
  expect(fits('state', 'porta.abrir()')).toBe(false)
  expect(fits('command', 'porta.fechar()')).toBe(true)
  expect(fits('command', '"aberta"')).toBe(false)
})
