import type { CSSProperties } from 'react'
import { ahead, cells, start, type Outcome, type Step, type World } from './robot'
import { RobotArt } from './RobotArt'

type Props = {
  world: World
  now: Step
  /** Steps already shown, for the trail on the floor. */
  shown: Step[]
  pace: number
  end?: Outcome
  /** Where the program would take the robot, drawn before running it. */
  plan?: Step[]
  exit?: boolean
  label?: string
  className?: string
}
const EDGE = 16
const at = (cell: number) => cell * 100 + 50
const line = (steps: { x: number; y: number }[]) => 'M' + steps.map((s) => `${at(s.x)} ${at(s.y)}`).join('L')

export const Plant = () => (
  <>
    <circle cx="50" cy="60" r="33" fill="#1b8760" />
    <g fill="#2fbf8a"><circle cx="34" cy="42" r="20" /><circle cx="66" cy="42" r="20" /><circle cx="50" cy="28" r="19" /><circle cx="50" cy="56" r="22" /></g>
    <path d="M34 42l16 16 16-16M50 58V30" fill="none" stroke="#1b8760" strokeWidth="5" strokeLinecap="round" />
  </>
)
const SOLID: Record<string, () => React.ReactNode> = {
  P: Plant,
  B: () => (
    <>
      <rect x="9" y="12" width="82" height="80" rx="12" fill="#a8703a" />
      <rect x="9" y="8" width="82" height="70" rx="12" fill="#e0a765" />
      <rect x="40" y="8" width="20" height="70" fill="#f3cd96" />
    </>
  ),
  '#': () => (
    <>
      <rect x="3" y="3" width="94" height="94" rx="16" fill="#34445a" />
      <rect x="3" y="3" width="94" height="80" rx="16" fill="#5f7590" />
      <path d="M22 26h26M22 44h14" stroke="#7d93ad" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
}

function Door({ open }: { open: boolean }) {
  return (
    <g className="py-door" data-open={open || undefined}>
      <rect x="0" y="0" width="26" height="100" fill="#c9d5e2" />
      <g className="py-leaf" style={{ transformOrigin: '0 0' }}>
        <path d="M0 0h26v51H0z" fill="#2f9bf0" />
        <path d="M9 34v12" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </g>
      <g className="py-leaf" style={{ transformOrigin: '0 100px' }}>
        <path d="M0 49h26v51H0z" fill="#1b6db0" />
        <path d="M9 56v12" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      </g>
    </g>
  )
}

const Battery = () => (
  <>
    <rect x="37" y="14" width="26" height="14" rx="5" fill="#2b3646" />
    <rect x="25" y="24" width="50" height="64" rx="13" fill="#1b8760" />
    <rect x="25" y="24" width="50" height="57" rx="13" fill="#2fbf8a" />
    <path d="M54 32L38 56h11l-4 18 17-25H51z" fill="#fff" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
  </>
)
const Exit = () => (
  <>
    <rect x="6" y="6" width="88" height="88" rx="18" fill="#2fbf8a" />
    <path d="M30 84V20" stroke="#1c2430" strokeWidth="8" strokeLinecap="round" />
    <path d="M32 20h40l-10 15 10 15H32z" fill="#fff" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
  </>
)

/** A room of square tiles seen from above, with the robot in it. */
export function Room({ world, now, shown, pace, end, plan, exit, label, className = '' }: Props) {
  const width = world[0].length * 100
  const height = world.length * 100
  // Room above for the bubble with the robot's answer.
  const top = cells(world).some((c) => c.kind === 'D' || c.kind === 'O') ? 62 : 14
  const [dx, dy] = ahead(now.turns)
  const lean = now.problem ? 0.13 : 0
  const planned = plan?.at(-1)
  const hit = planned?.problem && ahead(planned.turns)
  const goal = cells(world).find((c) => c.kind === 'G')!
  const taken = end === 'arrived' && !exit

  const mood = end === 'arrived' ? 'happy' : now.problem ? 'hurt' : end ? 'lost' : 'calm'
  const place = `${end === 'arrived' ? 'O robô chegou.' : now.problem ? 'O robô parou em um obstáculo.' : ''} Robô na coluna ${now.x + 1}, linha ${now.y + 1}. Chegada na coluna ${goal.x + 1}, linha ${goal.y + 1}.`

  return (
    <svg
      viewBox={`${-EDGE - 4} ${-EDGE - top} ${width + EDGE * 2 + 8} ${height + EDGE * 2 + top + 18}`}
      className={`py-room ${className}`}
      style={{ '--pace': `${pace}ms` } as CSSProperties}
      data-play={shown.length > 0 || undefined}
      role="img"
      aria-label={`${label ?? ''} ${place}`.trim()}
    >
      {label && <text x={width} y="-34" textAnchor="end" className="py-label">{label}</text>}
      <rect x={-EDGE} y={-EDGE} width={width + EDGE * 2} height={height + EDGE * 2 + 14} rx="26" fill="#34445a" />
      <rect x={-EDGE} y={-EDGE} width={width + EDGE * 2} height={height + EDGE * 2} rx="26" fill="#5f7590" />
      <rect width={width} height={height} rx="12" fill="#cdd8e4" />
      {cells(world).map(({ kind, x, y }) => {
        const Solid = SOLID[kind]
        return (
          <g key={`${x},${y}`} transform={`translate(${x * 100} ${y * 100})`}>
            <rect x="2.5" y="2.5" width="95" height="95" rx={kind === '#' ? 16 : 11} fill={kind === '#' ? '#34445a' : (x + y) % 2 ? '#e6ecf3' : '#f6f9fc'} />
            {Solid && <Solid />}
            {(kind === 'D' || kind === 'O') && <Door open={now.open.includes(`${x},${y}`)} />}
          </g>
        )
      })}
      {plan && (<path d={line([start(world), ...plan])} className="py-plan" />)}
      {shown.length > 1 && <path d={line([start(world), ...(end ? shown : shown.slice(0, -1))])} className="py-trail" />}
      <g transform={`translate(${goal.x * 100} ${goal.y * 100})`}>
        <g className="py-goal" data-taken={taken || undefined}>{exit ? <Exit /> : <Battery />}</g>
      </g>
      <g className="py-move" style={{ transform: `translate(${at(now.x + dx * lean)}px, ${at(now.y + dy * lean)}px)` }}>
        <RobotArt turns={now.turns} mood={mood} />
        {now.answer !== undefined && (
          <g key={now.line + shown.length} className="py-says">
            <path d="M-38-98h76a14 14 0 0 1 14 14v18a14 14 0 0 1-14 14H12L0-40l-12-12h-26a14 14 0 0 1-14-14v-18a14 14 0 0 1 14-14z" fill="#fff" />
            <text y="-66" textAnchor="middle" className="py-answer">{now.answer ? 'sim' : 'não'}</text>
          </g>
        )}
      </g>
      {planned && hit && shown.length === 0 && (
        <g transform={`translate(${at(planned.x) + hit[0] * 50} ${at(planned.y) + hit[1] * 50})`}>
          <circle r="21" fill="#b23c2a" />
          <path d="M-7-7L7 7M7-7L-7 7" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
    </svg>
  )
}
