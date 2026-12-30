import { expect, test } from 'vitest'
import { outcome, run, start, type Line, type World } from './robot'

const walk = (id = 'w'): Line => ({ id, code: 'robo.andar()' })
const right = (id = 'r'): Line => ({ id, code: 'robo.virar_direita()' })
const left = (id = 'l'): Line => ({ id, code: 'robo.virar_esquerda()' })
const open = (id = 'o'): Line => ({ id, code: 'porta.abrir()' })
const times = (n: number, ...body: Line[]): Line => ({ id: 'for', times: n, body })
const ifDoor = (state: 'aberta' | 'fechada', ...body: Line[]): Line => ({ id: 'if', door: state, body })
const last = (program: Line[], world: World) => run(program, world).at(-1)!

const ROOM: World = ['S..', '#.G']

test('the robot starts on S, facing right', () => {
  expect(start(ROOM)).toMatchObject({ x: 0, y: 0, turns: 0, open: [] })
})
test('walks and turns, one step per line', () => {
  const steps = run([walk('a'), right('b'), walk('c'), left('d'), walk('e')], ROOM)
  expect(steps.map((s) => [s.line, s.x, s.y, s.turns])).toEqual([
    ['a', 1, 0, 0], ['b', 1, 0, 1], ['c', 1, 1, 1], ['d', 1, 1, 0], ['e', 2, 1, 0],
  ])
  expect(outcome(steps, ROOM)).toBe('arrived')
})
test('turning left at the start does not spin the long way round', () => {
  expect(last([left()], ROOM).turns).toBe(-1)
})
test('stops at the line that hits a wall or the edge', () => {
  const wall = run([right(), walk('bump'), walk('never')], ROOM)
  expect(wall.at(-1)).toMatchObject({ line: 'bump', x: 0, y: 0, problem: 'wall' })
  expect(outcome(wall, ROOM)).toBe('wall')
  expect(last([left(), walk()], ROOM).problem).toBe('wall')
})
test('for repeats its body', () => {
  expect(last([times(2, walk())], ROOM)).toMatchObject({ x: 2, y: 0 })
  expect(run([times(3, right(), left())], ROOM)).toHaveLength(6)
})
test('stopping short or passing the goal is not arriving', () => {
  const corridor = ['S.G..']
  expect(outcome(run([times(1, walk())], corridor), corridor)).toBe('short')
  expect(outcome(run([times(2, walk())], corridor), corridor)).toBe('arrived')
  expect(outcome(run([times(3, walk())], corridor), corridor)).toBe('passed')
  expect(outcome(run([times(9, walk())], corridor), corridor)).toBe('passed')
})
test('a closed door blocks until it is opened', () => {
  expect(last([walk()], ['SDG'])).toMatchObject({ x: 0, problem: 'door' })
  expect(last([open(), walk(), walk()], ['SDG'])).toMatchObject({ x: 2, open: ['1,0'] })
  expect(last([walk()], ['SOG'])).toMatchObject({ x: 1, open: ['1,0'] })
})
test('opening an open door, or nothing, is a problem', () => {
  expect(last([open()], ['SOG']).problem).toBe('already-open')
  expect(last([open()], ['S.G']).problem).toBe('no-door')
})
test('closing puts the door back', () => {
  expect(last([{ id: 'c', code: 'porta.fechar()' }, walk()], ['SOG'])).toMatchObject({ open: [], problem: 'door' })
})
test('if answers about the door ahead and only then runs its body', () => {
  expect(run([ifDoor('fechada', open())], ['SDG']).map((s) => [s.line, s.answer])).toEqual([['if', true], ['o', undefined]])
  expect(run([ifDoor('fechada', open())], ['SOG']).map((s) => [s.line, s.answer])).toEqual([['if', false]])
  expect(run([ifDoor('aberta', open())], ['S.G'])[0].answer).toBe(false)
})
