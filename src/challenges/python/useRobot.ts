import type { ChallengeProps } from '../types'
import { covered, outcome, run, start, type Line, type Outcome, type World } from './robot'
import { usePlayer } from './usePlayer'

const MESSAGES: Record<Exclude<Outcome, 'arrived'>, string> = {
  wall: 'O robô bateu na parede na linha marcada.',
  door: 'O robô bateu na porta fechada.',
  'already-open': 'A porta já estava aberta e o robô empurrou o ar.',
  'no-door': 'O robô tentou abrir, mas não tem porta na frente dele.',
  passed: 'O robô passou do lugar certo.',
  short: 'O robô parou antes de chegar.',
}

type Options = Pick<ChallengeProps, 'onError' | 'onProgress'> & {
  world: World
  /** The part of the progress bar that is already full, and how much this run can add. */
  bar?: [from: number, size: number]
  onArrive(): void
}

/** Runs a program in a room, shows it, and judges where the robot ended. */
export function useRobot({ world, bar: [from, size] = [0, 1], onError, onProgress, onArrive }: Options) {
  const player = usePlayer<ReturnType<typeof start>>((steps) => {
    const end = outcome(steps, world)
    if (end === 'arrived') return onArrive()
    onProgress(from + size * 0.9 * covered(steps, world))
    onError(MESSAGES[end])
  })
  const now = player.shown.at(-1) ?? start(world)
  const over = !player.running && player.shown.length > 0
  return {
    running: player.running,
    stop: player.stop,
    play: (program: Line[]) => player.play(run(program, world)),
    active: player.running ? now.line : undefined,
    bad: over && now.problem ? now.line : undefined,
    room: { world, now, shown: player.shown, pace: player.pace, end: over ? outcome(player.shown, world) : undefined },
  }
}
