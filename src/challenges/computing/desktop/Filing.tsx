import { useEffect, useState } from 'react'
import { useDrag } from '../../../drag/useDrag'
import { FOLDER_NAMES, KINDS, mismatch, opens, type FileItem, type Kind } from '../files'
import { FileArt, FolderArt } from './art'
import { FolderWindow, ProgramWindow } from './ProgramWindow'

type Props = {
  files: FileItem[]
  filed: string[]
  onFiled(id: string): void
  onError(message: string): void
  /** Drops that are not a file on a folder, when the scene has other pieces or targets. */
  onOther?(piece: string, target: string): void
}
type Open = { folder: Kind; wrong?: FileItem }

const FAILURE_SHOWN_MS = 2500

/** Loose files and the four folders they belong to. The scene shares `drag`, so every drop is judged in one place. */
export function useFiling({ files, filed, onFiled, onError, onOther }: Props) {
  const [open, setOpen] = useState<Open | null>(null)
  // The failed program closes itself, because on a phone it covers the files.
  useEffect(() => {
    if (!open?.wrong) return
    const timer = setTimeout(() => setOpen(null), FAILURE_SHOWN_MS)
    return () => clearTimeout(timer)
  }, [open])

  const drag = useDrag((id, target) => {
    const file = files.find((f) => f.id === id)
    const folder = KINDS.find((k) => k === target)
    if (!file || !folder) return onOther?.(id, target)
    if (opens(folder, file.kind)) {
      setOpen(null)
      onFiled(id)
    } else {
      setOpen({ folder, wrong: file })
      onError(mismatch(folder, file.kind))
    }
  })
  const inside = (folder: Kind) => files.filter((f) => f.kind === folder && filed.includes(f.id))

  const desk = (
    <div className="flex h-full flex-col justify-around gap-3 p-2 sm:px-6 sm:py-4">
      <ul className="mx-auto grid w-full max-w-3xl grid-cols-4 gap-2 sm:gap-x-4 sm:gap-y-3">
        {files.map((f) => (
          <li key={f.id} className="min-h-[84px]">
            {!filed.includes(f.id) && (
              <button type="button" {...drag.piece(f.id)} className="file w-full">
                <FileArt kind={f.kind} />
                {f.name}
              </button>
            )}
          </li>
        ))}
      </ul>
      <ul className="mx-auto grid w-full max-w-3xl grid-cols-4 gap-1 sm:gap-x-4">
        {KINDS.map((kind) => {
          const target = drag.target(kind)
          return (
            <li key={kind}>
              <button type="button" {...target} className="icon w-full" onClick={() => (drag.held ? target.onClick() : setOpen({ folder: kind }))}>
                <FolderArt kind={kind} inside={inside(kind).length} />
                <span className="icon-name">{FOLDER_NAMES[kind]}</span>
              </button>
            </li>
          )
        })}
      </ul>
      {open?.wrong && <ProgramWindow key={open.folder + open.wrong.id} folder={open.folder} file={open.wrong} onClose={() => setOpen(null)} />}
      {open && !open.wrong && <FolderWindow key={open.folder} folder={open.folder} files={inside(open.folder)} onClose={() => setOpen(null)} />}
    </div>
  )
  return { drag, desk }
}
