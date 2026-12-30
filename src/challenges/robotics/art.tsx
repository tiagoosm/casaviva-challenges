import { memo } from 'react'
import { BOTTOM_PINS, bottomPinX, BREAD, COLUMNS, columnX, netOf, holesOf, positionOf, RAILS, ROWS, TOP_PINS, topPinX, type Hole, type Layout, type Point } from './board'
import { isLed, type PartKind } from './circuit'
import { curvePath, plusSide, resistorBody, standOf, wireCurve, type Drawn } from './geometry'

const METAL = '#a3acb5'
const Pads = ({ xs, y }: { xs: number[]; y: number }) => <>{xs.map((x) => <rect key={x} x={x - 3} y={y - 3} width="6" height="6" rx="1" fill="#5d6670" />)}</>

export const Gradients = () => (
  <defs>
    <linearGradient id="rb-pcb" x2="1" y2="1"><stop stopColor="#1597a3" /><stop offset="1" stopColor="#08737f" /></linearGradient>
    <linearGradient id="rb-plastic" x2="0" y2="1"><stop stopColor="#f7f7f4" /><stop offset="1" stopColor="#e3e3dd" /></linearGradient>
  </defs>
)

const UNO_SHAPE = 'M20 46Q20 36 30 36H352L364 48V80L378 94V212L364 226V246Q364 256 354 256H30Q20 256 20 246Z'
export const Uno = memo(({ on }: { on: boolean }) => (
  <>
    <g transform="translate(0 7)" fill="#141a23"><path d={UNO_SHAPE} /><rect x="2" y="64" width="72" height="58" rx="3" /><rect x="10" y="188" width="64" height="46" rx="4" /></g>
    <path d={UNO_SHAPE} fill="url(#rb-pcb)" />
    <rect x="2" y="64" width="72" height="58" rx="3" fill="#c3cad1" />
    <rect x="2" y="70" width="60" height="46" rx="2" fill="#a3acb5" />
    <rect x="10" y="188" width="64" height="46" rx="4" fill="#23282e" />
    <rect x="10" y="196" width="46" height="30" rx="2" fill="#3a4149" />
    <g fill="#1b1f24">
      <rect x="112" y="42" width="114" height="16" rx="2" /><rect x="232" y="42" width="114" height="16" rx="2" />
      <rect x="157" y="234" width="86" height="16" rx="2" /><rect x="257" y="234" width="86" height="16" rx="2" />
    </g>
    <Pads xs={TOP_PINS.map((_, i) => topPinX(i))} y={50} />
    <Pads xs={BOTTOM_PINS.map((_, i) => bottomPinX(i))} y={242} />
    <g fill="#fff" fontWeight="700" fontSize="10.5">
      {TOP_PINS.slice(1).map((name, i) => (
        <text key={name} transform={`translate(${topPinX(i + 1) + 3.5} 84) rotate(-90)`}>{name.replace('GND1', 'GND')}</text>
      ))}
      <g textAnchor="middle">
        <text x="193" y="228">5V</text><text x="214" y="228">GND</text><text x="300" y="228">A0 a A5</text>
        <text x="150" y="140" fontSize="13">ARDUINO</text><text x="258" y="150" fontSize="34">UNO</text>
      </g>
    </g>
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={206 + i * 10} y="170" width="5" height="42" fill="#c3cad1" />)}
    <rect x="200" y="176" width="148" height="30" rx="3" fill="#23282e" /><circle cx="210" cy="191" r="4" fill="#4b535e" />
    <rect x="86" y="96" width="20" height="20" rx="3" fill="#c3cad1" /><circle cx="96" cy="106" r="6" fill="#f2452f" />
    <rect x="96" y="176" width="18" height="30" rx="8" fill="#c3cad1" />
    <circle cx="128" cy="106" r="4" fill={on ? '#ffd84d' : '#0a5f69'} />
    {[[84, 48], [352, 216], [92, 246]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="6" fill="#d7dde3" /><circle cx={x} cy={y} r="3.4" fill="#16181b" /></g>)}
  </>
))

const socket = (x: number, y: number) => `M${x - 2.6} ${y - 2.6}h5.2v5.2h-5.2z`
const SOCKETS = Array.from({ length: COLUMNS }, (_, i) => i + 1)
  .flatMap((c) => [...Object.values(ROWS), ...(c % 6 ? Object.values(RAILS) : [])].map((y) => socket(columnX(c), y)))
  .join('')
const NUMBERED = [1, 5, 10, 15, 20]

export const Breadboard = memo(() => (
  <>
    <rect y="8" width={BREAD.width} height={BREAD.height} rx="8" fill="#141a23" />
    <rect width={BREAD.width} height={BREAD.height} rx="8" fill="url(#rb-plastic)" />
    <rect x="6" y="128" width={BREAD.width - 12} height="8" fill="#dcdcd6" />
    {[10, 226].map((y) => (
      <g key={y} strokeWidth="2.5">
        <path d={`M20 ${y}H${BREAD.width - 16}`} stroke="#e2483d" /><path d={`M20 ${y + 32}H${BREAD.width - 16}`} stroke="#2f6fd6" />
        <path d={`M7 ${y + 6}h6m-3 -3v6`} stroke="#c2352b" strokeWidth="2" /><path d={`M7 ${y + 26}h6`} stroke="#2459b3" strokeWidth="2" />
      </g>
    ))}
    <path d={SOCKETS} fill="#4a4f55" />
    <g fill="#71716a" fontWeight="700" textAnchor="middle">
      {Object.keys(ROWS).map((row) => <text key={row} x="11" y={ROWS[row] + 3} fontSize="9">{row}</text>)}
      {NUMBERED.map((c) => <g key={c} fontSize="7.5"><text x={columnX(c)} y="54.5">{c}</text><text x={columnX(c)} y="217">{c}</text></g>)}
    </g>
  </>
))

/** The metal strip under a group of holes, as if the plastic were see-through. */
export function Strip({ hole, layout }: { hole: Hole; layout: Layout }) {
  const holes = holesOf(netOf(hole)).map((h) => positionOf(h, layout))
  const groups = netOf(hole) === 'GND' ? holes.map((h) => [h]) : [holes]
  return groups.map((group) => {
    const [xs, ys] = [group.map((p) => p.x), group.map((p) => p.y)]
    const [x, y] = [Math.min(...xs) - 6, Math.min(...ys) - 6]
    return (
      <g key={x}>
        <rect x={x} y={y} width={Math.max(...xs) - x + 6} height={Math.max(...ys) - y + 6} rx="5" fill="#ffc53d" stroke="#b87608" strokeWidth="1.5" />
        <path d={group.map((p) => socket(p.x, p.y)).join('')} fill="#5b3b00" />
      </g>
    )
  })
}

const LED_COLOURS: Partial<Record<PartKind, { off: string; base: string; on: string }>> = {
  'led-red': { off: '#c9443a', base: '#a3322a', on: '#ff3b2a' },
  'led-yellow': { off: '#c79a24', base: '#9c7612', on: '#ffd21f' },
  'led-green': { off: '#2f9a55', base: '#1f7a40', on: '#35ea74' },
}
export type Glow = 'off' | 'on' | 'dim' | 'burnt'

/** The + leg is the long one: it steps outwards before going down. */
function Legs({ points, x, y, half }: { points: Point[]; x: number; y: number; half: number }) {
  const side = plusSide(points)
  const [plus, minus] = points
  return (
    <g fill="none" stroke={METAL} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x + side * half} ${y - 4}V${y + 3}L${x + side * (half + 6)} ${y + 7}L${plus.x} ${plus.y - 4}V${plus.y}`} />
      <path d={`M${x - side * half} ${y - 4}V${y + 3}L${minus.x} ${minus.y - 4}V${minus.y}`} />
    </g>
  )
}
const PlusMark = ({ x, y }: Point) => (
  <g className="rb-plus"><circle cx={x} cy={y} r="6.5" fill="#1c2430" stroke="#fff" strokeWidth="1.2" /><path d={`M${x - 3.4} ${y}h6.8M${x} ${y - 3.4}v6.8`} stroke="#fff" strokeWidth="1.9" /></g>
)

export function Led({ kind, points, glow = 'off' }: { kind: PartKind; points: Point[]; glow?: Glow }) {
  const { x, y } = standOf(points)
  const colour = LED_COLOURS[kind]!
  const fill = glow === 'on' ? colour.on : glow === 'burnt' ? '#4a4240' : colour.off
  const side = plusSide(points)
  return (
    <>
      {glow === 'on' && <g className="rb-halo" fill={colour.on}><circle cx={x} cy={y - 23} r="50" opacity="0.28" /><circle cx={x} cy={y - 23} r="35" opacity="0.35" /></g>}
      {glow === 'dim' && <circle cx={x} cy={y - 23} r="24" fill={colour.on} opacity="0.3" />}
      <Legs points={points} x={x} y={y} half={7} />
      <path d={`M${x - 17} ${y - 4}V${y - 28}A17 17 0 0 1 ${x + 17} ${y - 28}V${y - 4}Z`} fill={fill} />
      <rect x={x - 21} y={y - 6} width="42" height="9" rx="3" fill={glow === 'on' ? colour.on : glow === 'burnt' ? '#38312f' : colour.base} />
      {glow === 'burnt' ? (
        <path d={`M${x - 5} ${y - 38}l5 9l-6 5l7 9`} fill="none" stroke="#9d918c" strokeWidth="2" strokeLinejoin="round" />
      ) : (
        <path d={`M${x - 9} ${y - 12}V${y - 28}`} stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity={glow === 'on' ? 0.9 : 0.45} />
      )}
      <PlusMark x={x + side * 21} y={y - 2} />
    </>
  )
}

export function Buzzer({ points, on }: { points: Point[]; on?: boolean }) {
  const { x, y } = standOf(points)
  const side = plusSide(points)
  const c = y - 20
  return (
    <>
      {on && (
        <g className="rb-waves" fill="none" stroke="#ffc53d" strokeWidth="4" strokeLinecap="round">
          {[31, 41].map((r) => <path key={r} d={`M${x + r * 0.8} ${c - r * 0.6}A${r} ${r} 0 0 1 ${x + r * 0.8} ${c + r * 0.6}M${x - r * 0.8} ${c - r * 0.6}A${r} ${r} 0 0 0 ${x - r * 0.8} ${c + r * 0.6}`} />)}
        </g>
      )}
      <Legs points={points} x={x} y={y} half={8} />
      <g className={on ? 'rb-buzz' : undefined}>
        <circle cx={x} cy={c + 4} r="23" fill="#0f1319" /><circle cx={x} cy={c} r="23" fill="#2c333d" />
        <circle cx={x} cy={c} r="17" fill="none" stroke="#434c59" strokeWidth="2.5" /><circle cx={x} cy={c} r="5" fill="#0c0f13" />
      </g>
      <PlusMark x={x + side * 19} y={y - 4} />
    </>
  )
}

const BANDS: Partial<Record<PartKind, string[]>> = {
  r220: ['#d3271c', '#d3271c', '#7a4a21'],
  r22: ['#d3271c', '#d3271c', '#17191c'],
  r10k: ['#7a4a21', '#17191c', '#f07818'],
}
export function Resistor({ kind, points }: { kind: PartKind; points: Point[] }) {
  const { centre, angle, tips } = resistorBody(points)
  return (
    <>
      <path d={`M${points[0].x} ${points[0].y}L${tips[0].x} ${tips[0].y}M${points[1].x} ${points[1].y}L${tips[1].x} ${tips[1].y}`} stroke={METAL} strokeWidth="3.5" strokeLinecap="round" />
      <g transform={`translate(${centre.x} ${centre.y}) rotate(${angle})`}>
        <rect x="-27" y="-8.5" width="54" height="17" rx="8" fill="#e3c08d" />
        {BANDS[kind]!.map((colour, i) => <rect key={i} x={-18 + i * 13} y="-8.5" width="7.5" height="17" fill={colour} />)}
      </g>
    </>
  )
}

export function PushButton({ points, down }: { points: Point[]; down?: boolean }) {
  const [x, y] = [(points[0].x + points[1].x) / 2, (points[0].y + points[2].y) / 2]
  return (
    <>
      <path d={points.map((p) => `M${p.x} ${p.y}L${p.x + Math.sign(x - p.x) * 5} ${p.y + Math.sign(y - p.y) * 5}`).join('')} stroke={METAL} strokeWidth="4.5" strokeLinecap="round" />
      <rect x={x - 14} y={y - 12} width="28" height="27" rx="4" fill="#0f1319" /><rect x={x - 14} y={y - 14} width="28" height="27" rx="4" fill="#3a424d" />
      <circle cx={x} cy={y + 1.5} r="9.5" fill="#8f1f16" /><circle cx={x} cy={down ? y + 1 : y - 1.5} r="9.5" fill="#f2452f" />
    </>
  )
}

const WIRE_COLOURS = ['#2fae5b', '#5a9df0', '#f08a3c', '#a678e8', '#e86fa8', '#35b8c4', '#c9d2dc', '#a5c63b']
const wireColour = (id: string) => WIRE_COLOURS[(Number(id.split('-')[1]) - 1) % WIRE_COLOURS.length]

export function Wire({ one, layout }: { one: Drawn; layout: Layout }) {
  const path = curvePath(wireCurve(one, layout))
  return (
    <>
      <path d={path} transform="translate(0 6)" fill="none" stroke="#000" strokeOpacity="0.16" strokeWidth="7" strokeLinecap="round" />
      <path d={path} fill="none" stroke={wireColour(one.part.id)} strokeWidth="6.5" strokeLinecap="round" />
      <path d={path} transform="translate(-1.2 -1.2)" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.7" strokeLinecap="round" />
      {one.points.map(({ x, y }, leg) => (
        <g key={leg}>
          {!one.part.legs[leg] && <circle className="rb-loose" cx={x} cy={y} r="11" fill="none" stroke="#ffc53d" strokeWidth="3" />}
          <rect x={x - 3} y={y - 5} width="6" height="10" rx="2" fill="#c9d0d6" />
        </g>
      ))}
    </>
  )
}

/** The part alone, as it lies in the tray. */
export function TrayArt({ kind }: { kind: PartKind }) {
  if (kind === 'wire')
    return (
      <svg viewBox="0 0 64 56" aria-hidden="true">
        <g fill="none" strokeLinecap="round">
          <path d="M10 44C10 2 40 2 34 28S54 52 54 14" stroke="#2fae5b" strokeWidth="6.5" /><path d="M9 43C9 1 39 1 33 27" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.7" />
        </g>
        <rect x="7" y="41" width="6" height="11" rx="2" fill="#c9d0d6" /><rect x="51" y="5" width="6" height="11" rx="2" fill="#c9d0d6" />
      </svg>
    )
  if (kind === 'button') return <svg viewBox="-30 -26 60 52" aria-hidden="true"><g transform="scale(1.25)"><PushButton points={[{ x: -14, y: -14 }, { x: 14, y: -14 }, { x: -14, y: 14 }, { x: 14, y: 14 }]} /></g></svg>
  if (kind === 'buzzer') return <svg viewBox="-32 -64 64 78" aria-hidden="true"><Buzzer points={[{ x: -14, y: 12 }, { x: 8, y: 2 }]} /></svg>
  if (isLed(kind)) return <svg viewBox="-30 -66 58 84" aria-hidden="true"><Led kind={kind} points={[{ x: -13, y: 16 }, { x: 7, y: -4 }]} /></svg>
  return <svg viewBox="-42 -16 84 32" aria-hidden="true"><Resistor kind={kind} points={[{ x: -40, y: 0 }, { x: 40, y: 0 }]} /></svg>
}
