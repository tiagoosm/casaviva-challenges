import { useEffect, useState } from 'react'
import { useDrag } from '../../../drag/useDrag'
import { FOLDER_NAMES, KINDS, mismatch, opens, type FileItem, type Kind } from '../files'
import { FileArt, FolderArt } from './art'
import { FolderWindow, ProgramWindow } from './ProgramWindow'

type Props = { files: FileItem[]; filed: string[]; onFiled(id: string): void; onError(message: string): void }
type Open = { folder: Kind; wrong?: FileItem }

const FAILURE_SHOWN_MS = 2500

/** Loose files and the four folders they belong to. */
export function Filing({ files, filed, onFiled, onError }: Props) {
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
    if (!file || !folder) return
    if (opens(folder, file.kind)) {
      setOpen(null)
      onFiled(id)
    } else {
      setOpen({ folder, wrong: file })
      onError(mismatch(folder, file.kind))
    }
  })
  const inside = (folder: Kind) => files.filter((f) => f.kind === folder && filed.includes(f.id))

  return (
    <div className="files flex h-full flex-col justify-between gap-3 p-2 sm:p-4 lg:px-[9%]">
      <ul className="grid grid-cols-4 gap-y-2 sm:max-w-md sm:gap-x-4 lg:max-w-xl">
        {files.map((f) => (
          <li key={f.id} className="min-h-[88px]">
            {!filed.includes(f.id) && (
              <button type="button" {...drag.piece(f.id)} className="icon w-full">
                <FileArt kind={f.kind} />
                <span className="icon-name">{f.name}</span>
              </button>
            )}
          </li>
        ))}
      </ul>
      <ul className="grid grid-cols-4 sm:ml-auto sm:w-full sm:max-w-lg sm:gap-x-4 lg:max-w-xl">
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
}
