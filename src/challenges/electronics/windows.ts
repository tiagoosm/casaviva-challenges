export type Round = { lights: boolean[]; shown: 'windows' | 'digits' }

export const ROUNDS: Round[] = [
  { lights: [true, false, false, true], shown: 'windows' },
  { lights: [false, true, true, true], shown: 'windows' },
  { lights: [true, false, true, true], shown: 'digits' },
]
export const DIGITS_STAGE = {
  command: 'Agora só com números: acenda o prédio.',
  hint: 'Cada número é uma janela, da esquerda para a direita. 1 é acesa e 0 é apagada.',
}
export const ORDER = ['primeira', 'segunda', 'terceira', 'quarta']

export const matches = (round: Round, lights: boolean[]) => round.lights.every((light, i) => light === lights[i])

/** What to say when the switch just flipped took the building away from the drawing. */
export function mistake({ lights, shown }: Round, now: boolean[], flipped: number) {
  const wanted = lights[flipped]
  if (now[flipped] === wanted) return null
  if (shown === 'digits') return `A ${ORDER[flipped]} janela tem o número ${wanted ? '1: acesa' : '0: apagada'}.`
  return `No desenho, a ${ORDER[flipped]} janela está ${wanted ? 'acesa' : 'apagada'}.`
}
