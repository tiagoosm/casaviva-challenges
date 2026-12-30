export type Kind = 'photo' | 'music' | 'text' | 'video'
export type FileItem = { id: string; name: string; kind: Kind }

export const KINDS: Kind[] = ['photo', 'music', 'text', 'video']

export const FOLDER_NAMES: Record<Kind, string> = { photo: 'Fotos', music: 'Músicas', text: 'Textos', video: 'Vídeos' }
export const KIND_NAMES: Record<Kind, string> = { photo: 'foto', music: 'música', text: 'texto', video: 'vídeo' }

export const FILES: FileItem[] = [
  { id: 'gato', name: 'Meu gato', kind: 'photo' },
  { id: 'forro', name: 'Forró', kind: 'music' },
  { id: 'redacao', name: 'Redação', kind: 'text' },
  { id: 'skate', name: 'Skate', kind: 'video' },
  { id: 'receita', name: 'Receita', kind: 'text' },
  { id: 'gol', name: 'Golaço', kind: 'video' },
  { id: 'praia', name: 'Praia', kind: 'photo' },
  { id: 'rap', name: 'Rap', kind: 'music' },
]

export const opens = (folder: Kind, file: Kind) => folder === file

/** What the student sees when a program receives a file it cannot open. */
export function mismatch(folder: Kind, file: Kind): string {
  const name = KIND_NAMES[file]
  switch (folder) {
    case 'photo':
      return `O programa de fotos não consegue mostrar ${name}.`
    case 'music':
      return `O tocador de música não toca ${name}.`
    case 'text':
      return `O programa de texto tentou abrir ${file === 'video' ? 'o' : 'a'} ${name} e só saíram letras embaralhadas.`
    case 'video':
      return `O programa de vídeo não passa ${name}.`
  }
}

const ENDINGS: Record<string, Kind | 'program'> = { jpg: 'photo', mp3: 'music', pdf: 'text', mp4: 'video', exe: 'program' }

/** Only the last ending counts: `foto.jpg.exe` is a program. */
export function kindOf(name: string): Kind | 'program' | 'unknown' {
  const dot = name.lastIndexOf('.')
  return (dot > 0 && ENDINGS[name.slice(dot + 1).toLowerCase()]) || 'unknown'
}
