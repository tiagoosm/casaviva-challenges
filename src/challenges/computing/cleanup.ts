import type { FileItem } from './files'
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
