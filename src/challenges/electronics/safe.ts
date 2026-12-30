import { combinations, firstFault, type Circuit, type Plugs, type Signals } from './circuit'

export const PIECES = ['E', 'E2', 'OU', 'NAO']
export const CIRCUIT: Circuit = { keys: ['a', 'b'], quiet: ['alarm'], last: ['keys', 'quiet'] }

const SOURCES = ['a', 'b', 'alarm']
export const COMBINATIONS = combinations(SOURCES)

export const shouldOpen = (s: Signals) => s.a && s.b && !s.alarm

export const fault = (plugs: Plugs) => firstFault(CIRCUIT, plugs, SOURCES, shouldOpen)

/** Says in which combination the safe went wrong, and how. */
export function sentence(index: number) {
  const s = COMBINATIONS[index]
  const names = [s.a && 'a chave A', s.b && 'a chave B', s.alarm && 'o alarme'].filter(Boolean) as string[]
  const last = names.pop()
  const all = names.length ? `${names.join(', ')} e ${last}` : last
  const on = s.alarm ? 'ligado' : 'ligada'
  const who = all ? `Com ${all} ${names.length ? `${on}s` : on}` : 'Com tudo desligado'
  return `${who}, o cofre ${shouldOpen(s) ? 'não abriu' : 'abriu e não devia'}.`
}
