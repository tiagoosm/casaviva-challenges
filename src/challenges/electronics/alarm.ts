import { firstFault, GATE_NAMES, gateOf, isBlocked, run, type Circuit, type Plugs, type Signals } from './circuit'

export const SOURCES = ['door', 'window', 'armed']
export const CIRCUIT: Circuit = { first: ['window', 'door'], last: ['first', 'armed'] }

const wanted = (s: Signals) => (s.door || s.window) && s.armed

export const works = (plugs: Plugs) => firstFault(CIRCUIT, plugs, SOURCES, wanted) === -1

/** What the student sees going wrong right now, or null. */
export function complaint(plugs: Plugs, s: Signals) {
  const wires = run(CIRCUIT, plugs, s)
  if (wires.last === wanted(s)) return null
  if (wires.last) return s.door || s.window ? 'A sirene tocou com o alarme desligado.' : 'A sirene tocou com tudo fechado.'
  const holder = Object.keys(CIRCUIT).find((socket) => isBlocked(CIRCUIT, socket, wires)) as string
  return `A sirene não tocou. O sinal parou na peça ${GATE_NAMES[gateOf(plugs[holder])!]}.`
}

export const keyOf = (s: Signals) => SOURCES.map((name) => Number(s[name])).join('')

const TRIALS = [
  { done: (key: string) => key.endsWith('0') && key !== '000', ask: 'Deixe o alarme desligado e abra a porta da casa.' },
  { done: (key: string) => key === '101', ask: 'Quieto! Agora ligue o alarme com só a porta aberta.' },
  { done: (key: string) => key === '011', ask: 'Tocou! Feche a porta da casa e abra só a janela.' },
]
export const trialsDone = (seen: string[]) => TRIALS.filter((t) => seen.some(t.done)).length
/** What is still to be tried, or null. */
export const nextTrial = (seen: string[]) => TRIALS.find((t) => !seen.some(t.done))?.ask ?? null

export const TEST_STAGE = {
  command: 'Agora teste: ligue o alarme, abra e feche.',
  hint: 'A peça OU aceita qualquer um dos dois. A peça E só passa com os dois juntos.',
}
