import type { Gate } from './circuit'

/** The first three are the ones used in the challenges. */
export const GATES: { gate: Gate; rule: string }[] = [
  { gate: 'E', rule: 'Acende só com A e B ligados.' },
  { gate: 'OU', rule: 'Acende com A, com B ou com os dois.' },
  { gate: 'NAO', rule: 'Troca o sinal: acende com o A desligado.' },
  { gate: 'NAND', rule: 'É a E ao contrário: só apaga com A e B ligados.' },
  { gate: 'NOR', rule: 'É a OU ao contrário: só acende com os dois desligados.' },
  { gate: 'XOR', rule: 'Acende quando só um dos dois está ligado.' },
  { gate: 'XNOR', rule: 'Acende quando A e B estão iguais.' },
]
export const TRIES = ['00', '01', '10', '11']
export const legsOf = (gate: Gate) => (gate === 'NAO' ? 1 : 2)

/** What a gate shows for each try. NÃO has only A, so it has two tries. */
export const triesOf = (gate: Gate) => (legsOf(gate) === 1 ? ['0', '1'] : TRIES)

export const signalsOf = (key: string) => [...key].map((n) => n === '1')

/** What is still to be tried, in words. */
export function nextTry(seen: string[]) {
  const names: Record<string, string> = { '00': 'os dois desligados', '01': 'só o B ligado', '10': 'só o A ligado', '11': 'os dois ligados' }
  const missing = TRIES.filter((t) => !seen.includes(t))
  if (!missing.length) return ''
  return `${missing.length === 1 ? 'Falta uma tentativa' : `Faltam ${missing.length} tentativas`}: ${missing.map((t) => names[t]).join(', ')}.`
}
