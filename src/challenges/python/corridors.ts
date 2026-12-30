import { outcome, run, start, type DoorState, type Line, type RobotCommand, type Step, type World } from './robot'

/** The same code runs in both: one door starts closed, the other open. */
export const CORRIDORS: World[] = ['SD.G', 'SO.G'].map((row) => [row])

export const STATES = ['"aberta"', '"fechada"'] as const
export const COMMANDS = ['porta.fechar()', 'porta.abrir()'] as const satisfies RobotCommand[]
export type Slot = 'state' | 'command'
export type Filling = { state: (typeof STATES)[number]; command: (typeof COMMANDS)[number] }

export const fits = (slot: Slot, piece: string) => ((slot === 'state' ? STATES : COMMANDS) as readonly string[]).includes(piece)

const program = ({ state, command }: Filling): Line[] => [
  { id: 'if', door: state.slice(1, -1) as DoorState, body: [{ id: 'command', code: command }] },
  { id: 'for', times: 3, body: [{ id: 'walk', code: 'robo.andar()' }] },
]

export type Frame = { line: string; robots: Step[] }
export const CORRIDORS_START: Frame = { line: '', robots: CORRIDORS.map(start) }

/** Joins the two runs under one highlighted line: a robot waits while only the other has something to do. */
export function runBoth(filling: Filling): Frame[] {
  const left = CORRIDORS.map((world) => run(program(filling), world))
  const frames: Frame[] = []
  let robots = CORRIDORS_START.robots
  while (left.some((steps) => steps.length)) {
    const heads = left.flatMap((steps) => steps[0]?.line ?? [])
    const line = heads.find((l) => l === 'command') ?? heads[0]
    robots = robots.map((robot, i) => (left[i][0]?.line === line ? left[i].shift()! : robot))
    frames.push({ line, robots })
  }
  return frames
}

export const passes = (frames: Frame[]) => CORRIDORS.map((world, i) => outcome(frames.map((f) => f.robots[i]), world) === 'arrived')
