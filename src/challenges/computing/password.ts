export type Piece = { text: string; kind: 'word' | 'digits' | 'symbol' | 'common' }
export type Strength = 'instant' | 'days' | 'centuries'

export const PIECES: Piece[] = [
  { text: '123456', kind: 'common' },
  { text: 'girafa', kind: 'word' },
  { text: '47', kind: 'digits' },
  { text: 'senha', kind: 'common' },
  { text: '!', kind: 'symbol' },
  { text: 'chuva', kind: 'word' },
  { text: 'ana2013', kind: 'common' },
]

export const STRENGTH_LABEL: Record<Strength, string> = {
  instant: 'Cai na hora',
  days: 'Aguenta uns dias',
  centuries: 'Aguenta séculos',
}

const count = (pieces: Piece[], kind: Piece['kind']) => pieces.filter((p) => p.kind === kind).length
const lengthOf = (pieces: Piece[]) => pieces.reduce((n, p) => n + p.text.length, 0)

/** A teaching model, not a real strength estimate. */
export function strength(pieces: Piece[]): Strength {
  if (count(pieces, 'common') > 0 || lengthOf(pieces) < 8) return 'instant'
  const mixed = count(pieces, 'word') >= 2 && count(pieces, 'digits') > 0 && count(pieces, 'symbol') > 0
  return mixed && lengthOf(pieces) >= 14 ? 'centuries' : 'days'
}

/** One sentence saying why the password fell. */
export function weakness(pieces: Piece[]): string {
  const common = pieces.find((p) => p.kind === 'common')
  if (common) return `Abriu. "${common.text}" é um dos primeiros palpites, porque muita gente usa.`
  if (lengthOf(pieces) < 8) return 'Abriu. Senha curta tem poucas combinações para testar.'
  if (count(pieces, 'word') < 2) return 'Abriu depois de uns dias. Com mais uma palavra ela fica mais longa.'
  if (count(pieces, 'digits') === 0) return 'Abriu depois de uns dias. Ainda não tem números.'
  return 'Abriu depois de uns dias. Ainda falta um símbolo.'
}
