import { useId } from 'react'
import { ahead } from './robot'

export type Mood = 'calm' | 'happy' | 'hurt' | 'lost'

const EYES: Record<Mood, string> = {
  calm: '',
  happy: 'M-17 1q6-9 12 0M5 1q6-9 12 0',
  hurt: 'M-16-7l10 10M-6-7l-10 10M6-7l10 10M16-7l-10 10',
  lost: 'M-17-4h12M5-4h12',
}

/** The robot, drawn around 0,0 in a tile of 100. The face slides over the head to where it is looking. */
export function RobotArt({ turns, mood = 'calm' }: { turns: number; mood?: Mood }) {
  const id = `py-head-${useId().replace(/\W/g, '')}`
  const [dx, dy] = ahead(turns)
  return (
    <g className="py-robot" data-mood={mood}>
      <g className="py-turn" style={{ transform: `rotate(${turns * 90}deg)` }}>
        <path d="M36-13l15 13-15 13z" fill="#1c2430" stroke="#1c2430" strokeWidth="6" strokeLinejoin="round" />
      </g>
      <g className="py-hop">
        <rect x="-32" y="19" width="19" height="20" rx="8" fill="#2b3646" />
        <rect x="13" y="19" width="19" height="20" rx="8" fill="#2b3646" />
        <rect x="-26" y="4" width="52" height="28" rx="12" fill="#b23c2a" />
        <path d="M0-44v-10" stroke="#2b3646" strokeWidth="6" strokeLinecap="round" />
        <circle cx="0" cy="-57" r="8" fill="#ffc53d" />
        <rect x="-43" y="-26" width="86" height="20" rx="9" fill="#b23c2a" />
        <clipPath id={id}><rect x="-37" y="-46" width="74" height="58" rx="21" /></clipPath>
        <rect x="-37" y="-41" width="74" height="60" rx="21" fill="#b23c2a" />
        <rect x="-37" y="-46" width="74" height="58" rx="21" fill="#f0654f" />
        <g clipPath={`url(#${id})`}>
          <path d="M-16-32h32M-16-22h32" stroke="#b23c2a" strokeWidth="5" strokeLinecap="round" />
          <g className="py-face" style={{ transform: `translate(${dx * 17}px, ${dy < 0 ? -62 : -13 + dy * 2}px)` }}>
            <rect x="-28" y="-20" width="56" height="38" rx="15" fill="#22303f" />
            {mood === 'calm' ? (
              <g fill="#fff">
                <circle cx={-11 + dx * 3} cy="-4" r="7.5" />
                <circle cx={11 + dx * 3} cy="-4" r="7.5" />
              </g>
            ) : (
              <path d={EYES[mood]} fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" />
            )}
            <path d={mood === 'hurt' ? 'M-6 12q6-6 12 0' : mood === 'lost' ? 'M-5 10h10' : 'M-6 8q6 6 12 0'} fill="none" stroke="#ff9d8c" strokeWidth="4" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </g>
  )
}
