import { useState } from 'react'
import type { ChallengeProps } from '../types'
import { Desktop, Window } from './desktop/Desktop'
import { allFound, PARTS, SIGNS, type Part } from './scam'

const part = (id: string) => PARTS.find((p) => p.id === id)!

export function ScamChallenge({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [found, setFound] = useState<string[]>([])
  const [nudged, setNudged] = useState({ id: '', times: 0 })

  function touch(p: Part) {
    if (found.includes(p.id)) return
    if (!p.why) {
      setNudged({ id: p.id, times: nudged.times + 1 })
      onError(`"${p.text}" não descola. Isso aqui é normal.`)
      return
    }
    const next = [...found, p.id]
    setFound(next)
    onProgress(next.length / SIGNS.length)
    say(p.why)
    if (allFound(next)) onSolved()
  }

  const sticker = (id: string, look = '') => {
    const p = part(id)
    const peeled = found.includes(id)
    return (
      <div className="sticker-cell">
        {p.under && (
          <p aria-hidden={!peeled} className={`flex items-center rounded-md bg-wire px-3 py-2 font-mono text-[15px] leading-snug font-bold ${peeled ? '' : 'invisible'}`}>{p.under}</p>
        )}
        <button
          type="button"
          onClick={() => touch(p)}
          aria-disabled={peeled}
          data-peeled={peeled || undefined}
          className={`sticker min-h-11 rounded-md bg-white px-3 py-2 text-left leading-snug hover:bg-[#e8f0f9] ${look}`}
        >
          <span key={nudged.id === id ? nudged.times : 0} className={nudged.id === id ? 'nudge block' : 'block'}>{p.text}</span>
        </button>
      </div>
    )
  }

  return (
    <Desktop>
      <div className="flex h-full items-start justify-center p-2 sm:p-3">
        <Window title={`E-mail: ${found.length} de ${SIGNS.length} sinais achados`} className="w-full max-w-2xl">
          <div className="grid gap-1 border-b-2 border-line p-2 sm:px-3">
            <div className="grid grid-cols-[1fr_auto] items-center gap-2">
              {sticker('from', 'font-bold')}
              {sticker('date', 'text-ink-soft')}
            </div>
            {sticker('subject', 'text-xl font-extrabold')}
          </div>
          <div className="grid gap-1 p-2 sm:px-3">
            {sticker('hello')}
            {sticker('hurry')}
            {sticker('link', 'text-[#1b6db0] underline')}
            {sticker('password')}
            {sticker('bye')}
          </div>
        </Window>
      </div>
    </Desktop>
  )
}
