export type DoorState = 'aberta' | 'fechada'
export type RobotCommand = 'robo.andar()' | 'robo.virar_direita()' | 'robo.virar_esquerda()' | 'porta.abrir()' | 'porta.fechar()'
/** A program is a list of lines. `for` and `if` carry the lines inside them. */
export type Line<C extends string = RobotCommand> =
  | { id: string; code: C }
  | { id: string; times: number; body: Line<C>[] }
  | { id: string; door: DoorState; body: Line<C>[] }

/** S start, G goal, D closed door, O open door, `.` floor; anything else is solid. */
export type World = string[]
export type Problem = 'wall' | 'door' | 'already-open' | 'no-door'
export type Step = {
  /** The line that brought the robot here; empty at the start. */
  line: string
  x: number
  y: number
  /** Quarter turns to the right, never wrapped, so that drawing it always takes the short way. */
  turns: number
  /** Open doors, as "x,y". */
  open: string[]
  /** What an `if` found out. */
  answer?: boolean
  problem?: Problem
}

const AHEAD = [[1, 0], [0, 1], [-1, 0], [0, -1]]
export const ahead = (turns: number) => AHEAD[((turns % 4) + 4) % 4]

export const cells = (world: World) => world.flatMap((row, y) => [...row].map((kind, x) => ({ kind, x, y })))
const find = (world: World, kind: string) => cells(world).find((c) => c.kind === kind)!

export function start(world: World): Step {
  const { x, y } = find(world, 'S')
  return { line: '', x, y, turns: 0, open: cells(world).filter((c) => c.kind === 'O').map((c) => `${c.x},${c.y}`) }
}

/** Runs the program and returns every step, stopping at the first line that goes wrong. */
export function run(program: Line[], world: World): Step[] {
  const steps: Step[] = []
  let now = start(world)

  function record(line: string, change: Partial<Step>) {
    now = { ...now, answer: undefined, ...change, line }
    steps.push(now)
  }
  function command(line: string, code: RobotCommand) {
    const [dx, dy] = ahead(now.turns)
    const x = now.x + dx
    const y = now.y + dy
    const front = `${x},${y}`
    const kind = world[y]?.[x] ?? '#'
    const door = kind === 'D' || kind === 'O'
    const isOpen = now.open.includes(front)
    switch (code) {
      case 'robo.virar_direita()':
        return record(line, { turns: now.turns + 1 })
      case 'robo.virar_esquerda()':
        return record(line, { turns: now.turns - 1 })
      case 'robo.andar()':
        if (door && !isOpen) return record(line, { problem: 'door' })
        return record(line, 'SG.'.includes(kind) || door ? { x, y } : { problem: 'wall' })
      case 'porta.abrir()':
        if (!door || isOpen) return record(line, { problem: door ? 'already-open' : 'no-door' })
        return record(line, { open: [...now.open, front] })
      case 'porta.fechar()':
        return record(line, { open: now.open.filter((d) => d !== front) })
    }
  }
  function block(lines: Line[]) {
    for (const line of lines) {
      if (now.problem) return
      if ('code' in line) command(line.id, line.code)
      else if ('times' in line) for (let i = 0; i < line.times; i++) block(line.body)
      else {
        const [dx, dy] = ahead(now.turns)
        const front = `${now.x + dx},${now.y + dy}`
        const door = 'DO'.includes(world[now.y + dy]?.[now.x + dx] ?? '#')
        const answer = door && now.open.includes(front) === (line.door === 'aberta')
        record(line.id, { answer })
        if (answer) block(line.body)
      }
    }
  }
  block(program)
  return steps
}

export type Outcome = 'arrived' | 'passed' | 'short' | Problem

export function outcome(steps: Step[], world: World): Outcome {
  const goal = find(world, 'G')
  const there = (s: Step) => s.x === goal.x && s.y === goal.y
  const end = steps.at(-1)!
  if (there(end) && !end.problem) return 'arrived'
  if (steps.some(there)) return 'passed'
  return end.problem ?? 'short'
}

/** From 0 to 1: how much of the way to the goal the robot covered. */
export function covered(steps: Step[], world: World): number {
  const goal = find(world, 'G')
  const far = (s: Step) => Math.abs(s.x - goal.x) + Math.abs(s.y - goal.y)
  return Math.max(0, 1 - far(steps.at(-1)!) / far(start(world)))
}
