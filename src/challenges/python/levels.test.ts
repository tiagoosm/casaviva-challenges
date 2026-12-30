import { expect, test } from 'vitest'
import { move } from './editing'
import { CORRIDOR_NEAR, CORRIDOR_FAR, MAZE, MAZE_LINES, ORDER_LINES, ORDER_ROOM, STEP, stack } from './levels'
import { outcome, run, type Line } from './robot'

const loop = (times: number, body: Line[]): Line[] => [{ id: 'for', times, body }]

/** Every program the student can build by moving lines. */
function reachable(from: Line[]) {
  const seen = new Map([[JSON.stringify(from), from]])
  const ids = from.flatMap((l) => ('body' in l ? [l.id, ...l.body.map((b) => b.id)] : [l.id]))
  for (const program of seen.values())
    for (const a of ids) for (const b of ids) {
      const next = move(program, a, b)
      seen.set(JSON.stringify(next), next)
    }
  return [...seen.values()]
}

test('ordering: starts wrong, needs more than one move, and has a solution', () => {
  const arrives = (lines: Line[]) => outcome(run(lines, ORDER_ROOM), ORDER_ROOM) === 'arrived'
  expect(arrives(ORDER_LINES)).toBe(false)
  for (const a of ORDER_LINES) for (const b of ORDER_LINES) expect(arrives(move(ORDER_LINES, a.id, b.id))).toBe(false)
  expect(reachable(ORDER_LINES).some(arrives)).toBe(true)
})
test('stacking joins two piles and keeps the total', () => {
  const four = [1, 1, 1, 1].map((count, i) => ({ id: String(i), count }))
  expect(stack(four, '0', '2')).toEqual([{ id: '1', count: 1 }, { id: '2', count: 2 }, { id: '3', count: 1 }])
  expect(stack(four, '0', '0')).toBe(four)
})
test('repeating: one number for each corridor', () => {
  const right = (world: string[]) => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => outcome(run(loop(n, [STEP]), world), world) === 'arrived')
  expect(right(CORRIDOR_NEAR)).toEqual([4])
  expect(right(CORRIDOR_FAR)).toEqual([6])
})
test('maze: needs the loop, the order and the if', () => {
  const programs = reachable(MAZE_LINES)
  const solved = [1, 2, 3, 4, 5, 6].flatMap((n) =>
    programs.filter((p) => outcome(run(loop(n, p), MAZE), MAZE) === 'arrived').map((p) => ({ n, p })),
  )
  expect(solved.length).toBeGreaterThan(0)
  expect(outcome(run(loop(1, MAZE_LINES), MAZE), MAZE)).not.toBe('arrived')
  for (const { n, p } of solved) {
    expect(n).toBe(3)
    expect(p.find((l) => 'body' in l)).toMatchObject({ body: [{ code: 'porta.abrir()' }] })
  }
})
