import { FOLDER_NAMES, type FileItem, type Kind } from '../files'
import { FileArt } from './art'
import { Window } from './Desktop'

const PROGRAM: Record<Kind, string> = { photo: 'Ver fotos', music: 'Tocador de música', text: 'Editor de texto', video: 'Ver vídeos' }

/** What each program manages to do with a file of the wrong kind: nothing useful. */
function Failure({ folder }: { folder: Kind }) {
  switch (folder) {
    case 'photo':
      return (
        <svg viewBox="0 0 240 120" className="w-full bg-white" aria-hidden="true">
          <path d="M70 18h100v84H70Z" fill="#e6edf5" stroke="#8495ab" strokeWidth="2" strokeDasharray="7 5" />
          <path d="m70 88 28-32 14 16-10 12 14 18H70ZM170 102h-42l-12-16 9-12 17-18 28 28Z" fill="#b9c7d8" />
        </svg>
      )
    case 'music':
      return (
        <svg viewBox="0 0 240 120" className="w-full" aria-hidden="true">
          <path d="M0 0h240v120H0z" fill="#1c2433" />
          <path d="M24 52h192" stroke="#8fa0b8" strokeWidth="3" />
          <path d="M24 92h192" stroke="#465066" strokeWidth="5" strokeLinecap="round" />
          <circle cx="24" cy="92" r="7" fill="#fff" />
          <text x="216" y="80" textAnchor="end" fontSize="13" fill="#c9d3e0">0:00</text>
        </svg>
      )
    case 'text':
      return (
        <p className="overflow-hidden bg-white p-3 font-mono text-lg leading-snug break-all" aria-hidden="true">
          ÿØÿà◊JF1Fþ%¤§Ñ¬µ±x0Ð«ßæ7ÿ¿¼þ¥%Ýø¦Q¶Ö«Ã§z®¬?ÿ±ÞÆ&¢£ð»¤q¸¦
        </p>
      )
    case 'video':
      return (
        <svg viewBox="0 0 240 120" className="w-full" aria-hidden="true">
          <path d="M0 0h240v120H0z" fill="#0d121b" />
          {[14, 30, 41, 63, 78, 97].map((y, i) => (
            <path key={y} d={`M0 ${y}h240`} stroke={i % 2 ? '#5b687d' : '#2f3a4c'} strokeWidth={4 + (i % 3) * 3} strokeDasharray={`${9 + i * 5} ${6 + i * 3}`} />
          ))}
        </svg>
      )
  }
}

export function ProgramWindow({ folder, file, onClose }: { folder: Kind; file: FileItem; onClose: () => void }) {
  return (
    <Window title={PROGRAM[folder]} onClose={onClose} className="absolute inset-x-3 top-3 z-10 mx-auto max-w-sm">
      <Failure folder={folder} />
      <p className="px-3 py-2 font-bold">{file.name}: não abriu</p>
    </Window>
  )
}

export function FolderWindow({ folder, files, onClose }: { folder: Kind; files: FileItem[]; onClose: () => void }) {
  return (
    <Window title={FOLDER_NAMES[folder]} onClose={onClose} className="absolute inset-x-3 top-3 z-10 mx-auto max-w-sm">
      <ul className="flex min-h-28 flex-wrap items-center gap-4 p-4">
        {files.length === 0 && <li className="text-ink-soft">Pasta vazia</li>}
        {files.map((f) => (
          <li key={f.id} className="w-20 text-center [&>svg]:mx-auto [&>svg]:size-14">
            <FileArt kind={f.kind} />
            {f.name}
          </li>
        ))}
      </ul>
    </Window>
  )
}
