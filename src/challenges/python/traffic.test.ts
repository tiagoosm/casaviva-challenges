import { expect, test } from 'vitest'
import { runStreet, STREET_LINES, type StreetCommand } from './traffic'

const G = 'semaforo.verde()', Y = 'semaforo.amarelo()', R = 'semaforo.vermelho()', X = 'robo.atravessar()'
const go = (...codes: StreetCommand[]) => runStreet(codes.map((code, i) => ({ id: String(i), code })))
const problem = (...codes: StreetCommand[]) => go(...codes).at(-1)!.problem

test('green, yellow, red and then the robot crosses', () => {
  const steps = go(G, Y, R, X)
  expect(steps.map((s) => s.light)).toEqual(['verde', 'amarelo', 'vermelho', 'vermelho'])
  expect(steps.map((s) => s.cars)).toEqual(['passing', 'slowing', 'stopped', 'stopped'])
  expect(steps.at(-1)).toEqual({ line: '3', light: 'vermelho', cars: 'stopped', robot: 'crossed' })
})
test('every order is judged by what happens in the street', () => {
  const orders = (rest: StreetCommand[]): StreetCommand[][] =>
    rest.length ? rest.flatMap((c, i) => orders(rest.filter((_, j) => j !== i)).map((o) => [c, ...o])) : [[]]
  const safe = orders([G, Y, R, X]).filter((o) => !problem(...o))
  // The light is red before the first line, so the robot may also cross first.
  expect(safe).toEqual([[G, Y, R, X], [X, G, Y, R]])
})
test('stops at the first line that goes wrong', () => {
  expect(go(G, R, Y, X)).toHaveLength(2)
  expect(go(G, R, Y, X).at(-1)).toMatchObject({ line: '1', cars: 'braking' })
  expect(problem(G, X)).toMatch(/verde/)
  expect(problem(G, Y, X)).toMatch(/amarelo/)
  expect(go(G, X).at(-1)!.robot).toBe('scared')
})
test('starting with red is told to begin with green, not blamed for an accident', () => {
  expect(problem(R, X, G, Y)).toMatch(/Comece com o verde/)
})
test('the starting order is wrong', () => {
  expect(runStreet(STREET_LINES).at(-1)!.problem).toBeTruthy()
})
