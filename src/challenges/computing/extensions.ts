import { kindOf, type Kind } from './files'

export const STUBS: { id: string; kind: Kind }[] = [
  { id: 'foto-praia', kind: 'photo' },
  { id: 'musica-rap', kind: 'music' },
  { id: 'texto-aula', kind: 'text' },
  { id: 'video-gol', kind: 'video' },
]
export const ENDINGS = ['.mp4', '.jpg', '.pdf', '.mp3']

export const fits = (id: string, ending: string) => STUBS.find((s) => s.id === id)?.kind === kindOf(id + ending)

export const ARRIVALS = [
  { name: 'praia.jpg', size: '2 MB' },
  { name: 'foto.jpg.exe', size: '9 MB' },
  { name: 'show.mp3', size: '4 MB' },
]
/** The Nome column starts wide enough for "praia.jpg" and cuts "foto.jpg.exe" right after ".jpg". */
export const NARROWEST = 9.3
/** Extra characters the column can gain, and how many show every name. */
export const WIDEST = 6
export const SHOWS_ALL = 3.2

export const isCut = (name: string, extra: number) => extra < SHOWS_ALL && name.length > NARROWEST

/** The second half has its own command, because there is nothing left to fit. */
export const DOWNLOADS_STAGE = {
  command: 'Ache o arquivo disfarçado e jogue na lixeira.',
  hint: 'Puxe o botão amarelo ao lado de Nome para ler os nomes inteiros. O que termina em .exe é programa.',
}
