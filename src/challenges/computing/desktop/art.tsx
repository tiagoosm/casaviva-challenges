import type { ReactNode } from 'react'
import type { Kind } from '../files'

const Art = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 56 56" aria-hidden="true">{children}</svg>
)
const Sheet = () => (
  <>
    <path d="M12 4h22l10 10v36a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" fill="#fff" stroke="#8495ab" strokeWidth="1.5" />
    <path d="M34 4v8a2 2 0 0 0 2 2h8Z" fill="#cfdae7" stroke="#8495ab" strokeWidth="1.5" strokeLinejoin="round" />
  </>
)

export function FileArt({ kind }: { kind: Kind | 'blank' | 'program' }) {
  switch (kind) {
    case 'photo':
      return (
        <Art>
          <rect x="4" y="9" width="48" height="38" rx="2" fill="#fff" stroke="#8495ab" strokeWidth="1.5" />
          <rect x="8" y="13" width="40" height="30" fill="#8fd0ee" />
          <circle cx="38" cy="21" r="4.5" fill="#ffc530" />
          <path d="m8 38 11-14 9 11 6-6 14 14H8Z" fill="#2f7d5b" />
          <path d="M8 38v5h40l-6-6c-9-3-22-4-34 1Z" fill="#1d5a41" />
        </Art>
      )
    case 'music':
      return (
        <Art>
          <circle cx="28" cy="28" r="24" fill="#1c2433" />
          <circle cx="28" cy="28" r="19" fill="none" stroke="#465066" />
          <circle cx="28" cy="28" r="14.5" fill="none" stroke="#465066" />
          <path d="M28 4a24 24 0 0 1 17 7L31 25Z" fill="#57637c" />
          <path d="M28 52a24 24 0 0 1-17-7l14-14Z" fill="#57637c" />
          <circle cx="28" cy="28" r="9.5" fill="#e4572e" />
          <circle cx="28" cy="28" r="2" fill="#fff" />
        </Art>
      )
    case 'text':
      return (
        <Art>
          <Sheet />
          <path d="M16 14h12" stroke="#14233a" strokeWidth="3.5" />
          <path d="M16 23h22M16 29h22M16 35h19M16 41h12" stroke="#7d8da3" strokeWidth="2.5" />
        </Art>
      )
    case 'video':
      return (
        <Art>
          <rect x="3" y="10" width="50" height="36" rx="3" fill="#252b3a" />
          <path d="M8 13v30M48 13v30" stroke="#fff" strokeWidth="4" strokeDasharray="4 3.5" />
          <rect x="13" y="14" width="30" height="28" fill="#7a5cc0" />
          <path d="m23 20 13 8-13 8Z" fill="#fff" />
        </Art>
      )
    case 'program':
      return (
        <Art>
          <rect x="4" y="8" width="48" height="40" rx="4" fill="#59667b" />
          <path d="M4 12a4 4 0 0 1 4-4h40a4 4 0 0 1 4 4v5H4Z" fill="#2c3646" />
          <circle cx="28" cy="32" r="8.5" fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="3.8 2.87" />
          <circle cx="28" cy="32" r="6" fill="none" stroke="#fff" strokeWidth="3.5" />
        </Art>
      )
    case 'blank':
      return <Art><Sheet /></Art>
  }
}

const FOLDER_MARK: Record<Kind, ReactNode> = {
  photo: <path d="m17 42 7-9 5 6 4-4 7 7Z" />,
  music: <path d="M24 42a3.5 3 0 1 1-2-2.700V30l14-3v11a3.5 3 0 1 1-2-2.700v-5.500l-10 2Z" />,
  text: <path d="M18 29h20v3H18zm0 6h20v3H18zm0 6h12v3H18z" />,
  video: <path d="m23 27 13 8-13 8Z" />,
}

/** `inside` files stick out of the folder, up to three. */
export function FolderArt({ kind, inside = 0 }: { kind?: Kind; inside?: number }) {
  return (
    <Art>
      <path d="M4 14a3 3 0 0 1 3-3h13l5 5h24a3 3 0 0 1 3 3v27a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z" fill="#c98f13" />
      {[0, 1, 2].slice(0, inside).map((i) => (
        <rect key={i} className="wake" x={9 + i * 4} y={14 - i * 3} width="30" height="24" rx="1.5" fill="#fff" stroke="#8495ab" />
      ))}
      <g className="folder-front">
        <path d="M4 24a3 3 0 0 1 3-3h42a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z" fill="#ffc530" />
        <path d="M5.5 23.500h45" stroke="#ffe08a" strokeWidth="2" />
        {kind && <g fill="#7c5605">{FOLDER_MARK[kind]}</g>}
      </g>
    </Art>
  )
}

export function BinArt({ full }: { full: boolean }) {
  return (
    <Art>
      {full && <path d="m16 20 5-9 7 5 6-7 7 11Z" fill="#fff" stroke="#8495ab" />}
      <path d="m12 19 3 30a3 3 0 0 0 3 3h20a3 3 0 0 0 3-3l3-30Z" fill="#a9bacd" />
      <path d="m20 25 1.5 21M28 25v21M36 25l-1.5 21" stroke="#5f7289" strokeWidth="2.5" strokeLinecap="round" />
      <g className="bin-lid">
        <path d="M22 13v-3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" fill="none" stroke="#dce5ef" strokeWidth="3" />
        <rect x="8" y="13" width="40" height="6" rx="3" fill="#dce5ef" />
      </g>
    </Art>
  )
}

export function MailArt() {
  return (
    <Art>
      <rect x="3" y="11" width="50" height="35" rx="3" fill="#fff" stroke="#8495ab" strokeWidth="1.5" />
      <path d="m4 44 18-17M52 44 34 27" stroke="#8495ab" strokeWidth="1.5" />
      <path d="M4 13 25.5 31a4 4 0 0 0 5 0L52 13" fill="#dce7f3" stroke="#3467a6" strokeWidth="2.5" strokeLinejoin="round" />
    </Art>
  )
}

export function KeyArt() {
  return (
    <Art>
      <path d="M17 26v-8a11 11 0 0 1 22 0v8" fill="none" stroke="#dce5ef" strokeWidth="6" />
      <rect x="9" y="25" width="38" height="27" rx="4" fill="#ffc530" />
      <path d="M28 34a3.5 3.5 0 0 1 1.8 6.500V46h-3.600v-5.500A3.5 3.5 0 0 1 28 34Z" fill="#14233a" />
    </Art>
  )
}

export function EndingArt() {
  return (
    <Art>
      <Sheet />
      <rect x="4" y="28" width="42" height="17" rx="3" fill="#e4572e" />
      <text x="25" y="41" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">.jpg</text>
    </Art>
  )
}
