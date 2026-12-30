import type { CSSProperties } from 'react'
import { RobotArt } from './RobotArt'
import { Plant } from './Room'
import type { Light, StreetStep } from './traffic'

const LAMPS: { light: Light; on: string; off: string }[] = [
  { light: 'vermelho', on: '#ff5a45', off: '#5a3238' },
  { light: 'amarelo', on: '#ffc53d', off: '#574a30' },
  { light: 'verde', on: '#3ddc97', off: '#2a4d44' },
]
const CARS = [
  { body: '#2f9bf0', edge: '#1b6db0' },
  { body: '#f6f9fc', edge: '#a9b6c4' },
  { body: '#ffb02e', edge: '#b87608' },
  { body: '#a978e8', edge: '#6f45a8' },
]
/** Where the middle of each car is, by what the traffic is doing. The stop line is at 330. */
const PLACES: Record<StreetStep['cars'], number[]> = {
  waiting: [252, 98, -300, -460],
  passing: [900, 740, 60, -300],
  slowing: [900, 900, 252, -90],
  stopped: [900, 900, 252, 98],
  braking: [900, 900, 326, 60],
}

const Car = ({ body, edge }: { body: string; edge: string }) => (
  <>
    <rect x="-66" y="-32" width="132" height="76" rx="24" fill={edge} />
    <rect x="-66" y="-38" width="132" height="70" rx="24" fill={body} />
    <path d="M22-28q16 25 0 50l-14-5v-40zM-44-26q-8 23 0 46l12-5v-36z" fill="#22303f" />
    <path d="M57-26v11M57 9v11" stroke="#fff3c4" strokeWidth="8" strokeLinecap="round" />
  </>
)

function TrafficLight({ light }: { light: Light }) {
  return (
    <g transform="translate(238 22)">
      <rect x="38" y="150" width="14" height="24" fill="#5f7590" />
      <rect x="0" y="0" width="90" height="158" rx="24" fill="#0f151d" />
      <rect x="0" y="-8" width="90" height="158" rx="24" fill="#2b3646" />
      {LAMPS.map(({ light: name, on, off }, i) => {
        const lit = name === light
        return (
          <g key={name} transform={`translate(45 ${26 + i * 45})`}>
            {lit && <circle r="28" fill={on} opacity="0.3" />}
            <circle r="18" fill={lit ? on : off} />
            {lit && <path d="M-9-4q3-8 11-8" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />}
          </g>
        )
      })}
    </g>
  )
}

/** A street seen from above, with cars that obey the traffic light being programmed. */
export function Street({ now, pace, playing, done }: { now: StreetStep; pace: number; playing: boolean; done: boolean }) {
  const { light, cars, robot } = now
  const robotAt = robot === 'crossed' ? 424 : robot === 'scared' ? 212 : 148
  return (
    <svg viewBox="0 0 640 480" className="py-room py-street" style={{ '--pace': `${pace}ms` } as CSSProperties} data-play={playing || undefined} role="img" aria-label={`Sinal ${light}. ${robot === 'crossed' ? 'O robô atravessou.' : 'O robô espera na calçada.'}`}>
      <clipPath id="py-street"><rect width="640" height="466" rx="28" /></clipPath>
      <rect y="14" width="640" height="466" rx="28" fill="#141b25" />
      <g clipPath="url(#py-street)">
        <rect width="640" height="466" fill="#cdd8e4" />
        <path d="M80 0v190M160 0v190M240 0v190M480 0v190M560 0v190M80 370v96M160 370v96M240 370v96M320 370v96M480 370v96M560 370v96M0 90h640M0 424h640" stroke="#b7c4d3" strokeWidth="4" />
        <g transform="translate(22 24) scale(1.35)"><Plant /></g>
        <g transform="translate(520 34)"><rect y="8" width="92" height="62" rx="16" fill="#8a5a2b" /><rect width="92" height="62" rx="16" fill="#c98b4b" /><path d="M10 21h72M10 41h72" stroke="#8a5a2b" strokeWidth="5" strokeLinecap="round" /></g>
        <rect y="180" width="640" height="204" fill="#9fb0c5" />
        <rect y="190" width="640" height="180" fill="#3b4757" />
        <path d="M0 203h640M0 357h640" stroke="#8795a7" strokeWidth="5" />
        <rect x="326" y="203" width="12" height="154" fill="#fff" />
        <path d="M364 214h100M364 246h100M364 278h100M364 310h100M364 342h100" stroke="#fff" strokeWidth="17" />
        {cars === 'braking' && <path className="py-skid" d="M150 256h120M150 306h120" stroke="#1c2430" strokeWidth="13" strokeLinecap="round" />}
        {CARS.map((car, i) => (
          <g key={car.body} className="py-move" style={{ transform: `translate(${PLACES[cars][i]}px, 282px)` }} data-brake={(cars === 'braking' && i === 2) || undefined}>
            <g className="py-car"><Car {...car} /></g>
          </g>
        ))}
        {cars === 'braking' && (
          <g className="py-says" transform="translate(326 206)">
            <circle r="24" fill="#ffc53d" /><path d="M0-12V2M0 12v.1" stroke="#1c2430" strokeWidth="8" strokeLinecap="round" />
          </g>
        )}
      </g>
      <TrafficLight light={light} />
      <g className="py-move" style={{ transform: `translate(414px, ${robotAt}px)` }}>
        <g transform="scale(1.12)"><RobotArt turns={1} mood={done ? 'happy' : robot === 'scared' ? 'hurt' : 'calm'} /></g>
      </g>
    </svg>
  )
}
