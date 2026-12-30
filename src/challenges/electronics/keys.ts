/** The two keys together, A first: "10" is only A turned. */
export type Turned = string

type Reaction = { seen: Turned[]; text: string; wrong: boolean; solved: boolean; stage?: 'A' | 'B' }

export const START: Reaction = { seen: ['00'], text: '', wrong: false, solved: false }

const NAMES: Record<Turned, 'A' | 'B'> = { '10': 'A', '01': 'B' }
const other = (now: Turned) => (now === '10' ? '01' : '10')

export const aloneStage = (key: 'A' | 'B') => ({
  command: `Abriu! E só com a chave ${key}, abre?`,
  hint: `Deixe a chave ${key} em 1 e a outra em 0. Depois ligue as duas.`,
})

/** The safe opens with both keys, but the challenge ends only after each key was also tried alone. */
export function react(before: Turned[], now: Turned): Reaction {
  const seen = before.includes(now) ? before : [...before, now]
  const missing = ['10', '01'].find((single) => !seen.includes(single))
  if (now === '11') {
    if (!missing) return { seen, text: '', wrong: false, solved: true }
    return { seen, text: `Abriu com as duas. Agora deixe só a chave ${NAMES[missing]} ligada.`, wrong: false, solved: false, stage: NAMES[missing] }
  }
  if (now === '00') return { seen, text: 'Nenhuma chave ligada: nada se mexe.', wrong: false, solved: false }
  if (before.includes('11') && missing === other(now)) {
    return { seen, text: `Essa você já viu. Teste só a chave ${NAMES[missing]}.`, wrong: true, solved: false }
  }
  if (seen.includes('11')) {
    return { seen, text: 'Também não abre: o ferrolho parou no meio. Ligue as duas de novo.', wrong: false, solved: false }
  }
  return { seen, text: `Só com a chave ${NAMES[now]}, o ferrolho parou no meio.`, wrong: before.includes(now), solved: false }
}
