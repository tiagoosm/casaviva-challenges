export type Title = { words: string[]; loose: string | null }

export const GOAL = ['Cachorro', 'no', 'skate']
export const START: Title = { words: ['Gato', 'na', 'praia'], loose: null }
const WORDS = [...GOAL, 'sofá', ...START.words]

/** `slot` is the position of a word in the title, or `loose`: the line after the closing tag. */
export const place = (title: Title, word: string, slot: string): Title =>
  slot === 'loose' ? { ...title, loose: word } : { ...title, words: title.words.map((w, i) => (String(i) === slot ? word : w)) }

export const takeOut = (title: Title): Title => ({ ...title, loose: null })
export const tray = ({ words, loose }: Title) => WORDS.filter((w) => !words.includes(w) && w !== loose)
export const fits = ({ words }: Title) => words.filter((w, i) => w === GOAL[i]).length
