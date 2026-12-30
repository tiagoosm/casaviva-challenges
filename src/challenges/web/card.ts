import type { StickerName } from './stickers'

export type Kind = 'color' | 'art' | 'label' | 'action'
export type Part = 'title' | Kind
/** An empty text means the part is still missing. */
export type Card = Record<Part, string>

export const EMPTY: Card = { title: '', color: '', art: '', label: '', action: '' }
export const MAX_TITLE = 40

export const OPTIONS = {
  color: [
    { id: 'gold', name: 'amarelo', hex: '#ffd700' },
    { id: 'tomato', name: 'vermelho', hex: '#ff6347' },
    { id: 'hotpink', name: 'rosa', hex: '#ff69b4' },
    { id: 'skyblue', name: 'azul', hex: '#87ceeb' },
    { id: 'palegreen', name: 'verde', hex: '#98fb98' },
    { id: 'plum', name: 'roxo', hex: '#dda0dd' },
  ],
  art: [
    { id: 'capivara', name: 'capivara' },
    { id: 'gato', name: 'gato com fone' },
    { id: 'cachorro', name: 'cachorro no skate' },
    { id: 'axolote', name: 'axolote' },
    { id: 'foguete', name: 'foguete' },
    { id: 'game', name: 'videogame' },
  ] satisfies { id: StickerName; name: string }[],
  label: ['Surpresa!', 'Clique!', 'Vem ver!', 'Oba!'],
  action: ['festa', 'girar', 'pular', 'zoom'],
}

const NAMES: Record<Part, string> = {
  title: 'o título',
  color: 'a cor',
  art: 'o desenho',
  label: 'o texto do botão',
  action: 'a ação do botão',
}
/** Spaces and invisible characters do not make a title. */
export const hasText = (text: string) => /[\p{L}\p{N}\p{P}\p{S}]/u.test(text)
export const missing = (card: Card) => (Object.keys(NAMES) as Part[]).filter((part) => !hasText(card[part]))

export function missingText(parts: Part[]) {
  const names = parts.map((p) => NAMES[p])
  const last = names.pop()
  return `Falta escolher ${names.length ? `${names.join(', ')} e ` : ''}${last}.`
}

export const titleSize = (title: string) => (title.length <= 10 ? 'big' : title.length <= 18 ? 'medium' : 'small')
