import { kindOf, type FileItem } from './files'
import { strength, type Piece } from './password'

export type Cleanup = { attachmentDeleted: boolean; filed: string[]; password: Piece[] }

export const CLEANUP_FILES: FileItem[] = [
  { id: 'time', name: 'Time', kind: 'photo' },
  { id: 'samba', name: 'Samba', kind: 'music' },
  { id: 'resumo', name: 'Resumo', kind: 'text' },
  { id: 'danca', name: 'Dança', kind: 'video' },
]

export const START: Cleanup = { attachmentDeleted: false, filed: [], password: [{ text: '123456', kind: 'common' }] }

export const filesDone = (c: Cleanup) => CLEANUP_FILES.every((f) => c.filed.includes(f.id))
export const passwordDone = (c: Cleanup) => strength(c.password) === 'centuries'

export const solvedCount = (c: Cleanup) => [c.attachmentDeleted, filesDone(c), passwordDone(c)].filter(Boolean).length

/** From 0 to 1, counting every filed document. */
export const progressOf = (c: Cleanup) =>
  (Number(c.attachmentDeleted) + c.filed.length / CLEANUP_FILES.length + Number(passwordDone(c))) / 3

/** Drops outside plain filing: attachments anywhere, and desktop files on the trash. */
export function judge(piece: string, target: string): 'delete' | { text: string; wrong: boolean } {
  const file = CLEANUP_FILES.find((f) => f.id === piece)
  if (file) return { text: `${file.name} é um arquivo bom. Guarde na pasta dele.`, wrong: true }
  if (kindOf(piece) === 'program') {
    if (target === 'trash') return 'delete'
    return { text: 'Esse anexo é um programa disfarçado. Dentro da pasta ele continua perigoso.', wrong: true }
  }
  if (target === 'trash') return { text: 'Esse termina em .pdf, é um texto de verdade. Pode ficar.', wrong: true }
  return { text: 'O convite pode ficar no e-mail mesmo.', wrong: false }
}
