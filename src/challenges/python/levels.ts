import type { Line, World } from './robot'

export const ORDER_ROOM: World = [
  'S.#.',
  'P..#',
  '#.G.',
]

export const ORDER_LINES: Line[] = [
  { id: 'walk-1', code: 'robo.andar()' },
  { id: 'turn-left', code: 'robo.virar_esquerda()' },
  { id: 'walk-2', code: 'robo.andar()' },
  { id: 'walk-3', code: 'robo.andar()' },
  { id: 'turn-right', code: 'robo.virar_direita()' },
  { id: 'walk-4', code: 'robo.andar()' },
]

export const STEP: Line = { id: 'walk', code: 'robo.andar()' }
export const CORRIDOR_NEAR: World = ['B#P##B##', 'S...G...', '##B#P##P']
export const CORRIDOR_FAR: World = ['B#P##B##', 'S.....G.', '##B#P##P']

export type Pile = { id: string; count: number }
export const PILES: Pile[] = ['walk-1', 'walk-2', 'walk-3', 'walk-4'].map((id) => ({ id, count: 1 }))

/** Drops one pile of equal lines on another. */
export function stack(piles: Pile[], piece: string, target: string): Pile[] {
  const moved = piles.find((p) => p.id === piece)
  if (!moved || piece === target) return piles
  return piles.filter((p) => p !== moved).map((p) => (p.id === target ? { ...p, count: p.count + moved.count } : p))
}

export const MAZE: World = [
  'SDP##',
  '..O#.',
  '#..D.',
  'B.#G.',
]
export const MAZE_LINES: Line[] = [
  { id: 'turn-right', code: 'robo.virar_direita()' },
  { id: 'if', door: 'fechada', body: [{ id: 'walk-1', code: 'robo.andar()' }] },
  { id: 'turn-left', code: 'robo.virar_esquerda()' },
  { id: 'open', code: 'porta.abrir()' },
  { id: 'walk-2', code: 'robo.andar()' },
]
