import { Icon, type IconName } from '../../../ui/Icon'
import type { ReactNode } from 'react'
import type { Kind } from '../files'

const FILES: Record<Kind | 'blank' | 'program', [IconName, string]> = {
  photo: ['image', 'text-[#e2553f]'],
  music: ['music-notes', 'text-[#8a55d6]'],
  text: ['file-text', 'text-[#2f7fd6]'],
  video: ['film-strip', 'text-[#1f9c70]'],
  program: ['gear-six', 'text-[#46566d]'],
  blank: ['file', 'text-[#b3c0ce]'],
}
export const FileArt = ({ kind }: { kind: Kind | 'blank' | 'program' }) => <Icon name={FILES[kind][0]} className={FILES[kind][1]} />

const MARK: Record<Kind, IconName> = { photo: 'image', music: 'music-notes', text: 'text-align-left', video: 'play' }

/** The number of files inside shows on the folder. */
export function FolderArt({ kind, inside }: { kind: Kind; inside: number }) {
  return (
    <span className="folder">
      <Icon name="folder" className="folder-back" />
      <Icon name={MARK[kind]} className="folder-mark" />
      {inside > 0 && <span key={inside} className="folder-count wake">{inside}</span>}
    </span>
  )
}

export const MailArt = () => <Icon name="envelope" className="text-white" />
export const KeyArt = () => <Icon name="key" className="text-[#ffc53d]" />

const Art = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 56 56" aria-hidden="true">{children}</svg>
)
export function BinArt({ full }: { full: boolean }) {
  return (
    <Art>
      {full && <path d="m16 20 5-9 7 5 6-7 7 11Z" fill="#fff" stroke="#8495ab" />}
      <path d="m12 19 3 30a3 3 0 0 0 3 3h20a3 3 0 0 0 3-3l3-30Z" fill="#c3ccd7" />
      <path d="m20 25 1.5 21M28 25v21M36 25l-1.5 21" stroke="#7d8da0" strokeWidth="2.5" strokeLinecap="round" />
      <g className="bin-lid">
        <path d="M22 13v-3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" fill="none" stroke="#dce5ef" strokeWidth="3" />
        <rect x="8" y="13" width="40" height="6" rx="3" fill="#dce5ef" />
      </g>
    </Art>
  )
}

