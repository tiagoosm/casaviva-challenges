import { GATE_NAMES, type Gate } from './circuit'

/** The usual symbols, signal from left to right, legs at y -28 and 28, tip near x 60. */
const AND = 'M-54 -50H-2A50 50 0 0 1 -2 50H-54Z'
const OR = 'M-58 -50H-16C20 -50 44 -26 58 0C44 26 20 50 -16 50H-58C-42 18 -42 -18 -58 -50Z'
const SHAPES: Record<Gate, { d: string; tip: number; back: number; text: [number, number, number] }> = {
  E: { d: AND, tip: 52, back: -56, text: [-6, 23, 66] },
  OU: { d: OR, tip: 62, back: -48, text: [2, 16, 46] },
  NAO: { d: 'M-54 -50L40 0L-54 50Z', tip: 70, back: -56, text: [-23, 10, 30] },
  NAND: { d: AND, tip: 82, back: -56, text: [-6, 13, 32] },
  NOR: { d: OR, tip: 88, back: -48, text: [0, 13, 38] },
  XOR: { d: OR, tip: 62, back: -48, text: [2, 13, 36] },
  XNOR: { d: OR, tip: 88, back: -48, text: [0, 11, 30] },
}
// Pointing down is the same symbol with x and y exchanged, so the upper leg becomes the left one.
const FLIP = 'matrix(0 1 1 0 0 0)'

export function GateArt({ gate, down, ghost }: { gate: Gate; down?: boolean; ghost?: boolean }) {
  const { d, text: [x, y, size] } = SHAPES[gate]
  const body = (
    <g transform={down ? FLIP : undefined}>
      <path d={d} />
      {gate === 'NAO' && <circle cx="56" cy="0" r="9" />}
      {(gate === 'NAND' || gate === 'NOR' || gate === 'XNOR') && <circle cx={SHAPES[gate].tip - 14} cy="0" r="9" />}
      {(gate === 'XOR' || gate === 'XNOR') && <path d="M-82 -50C-66 -18 -66 18 -82 50" fill="none" />}
    </g>
  )
  if (ghost) return <g className="el-gate-ghost">{body}</g>
  // Pointing down, NÃO is widest at the top and the others keep their middle.
  const type = down && gate === 'NAO' ? 33 : size
  const [tx, ty] = down ? [0, gate === 'NAO' ? -23 : x + y] : [x, y]
  return (
    <>
      <g className="el-gate-edge" transform="translate(0 10)">{body}</g>
      <g className="el-gate">{body}</g>
      <text className="el-text" x={tx} y={ty} fontSize={type} textAnchor="middle" fill="#1c2430">{GATE_NAMES[gate]}</text>
    </>
  )
}

/** A socket with its legs. What the wires bring reaches the gate only where the gate has a leg. */
export function SocketArt({ gate, inputs, on, down }: { gate: Gate | null; inputs: boolean[]; on: boolean; down?: boolean }) {
  const arriving = inputs.length === 1 ? [0] : [-28, 28]
  const legs = gate === 'NAO' ? [0] : [-28, 28]
  const back = gate ? SHAPES[gate].back : -62
  const leg = (d: string, live: boolean, key: string) => <path key={key} d={d} className="el-lead" data-on={live || undefined} />
  return (
    <svg viewBox={down ? '-72 -88 144 176' : '-88 -72 176 144'} aria-hidden="true">
      <g transform={down ? FLIP : undefined}>
        <rect className="el-hole" x="-62" y="-60" width="124" height="120" rx="20" data-full={gate ? true : undefined} />
        {gate && legs.slice(inputs.length).map((y) => <g key={y}>{leg(`M-70 ${y}H${back}`, false, 'free')}<circle cx="-72" cy={y} r="9" className="el-free" /></g>)}
        {arriving.map((y, i) => {
          if (gate && i >= legs.length) return <g key={y}>{leg(`M-88 ${y}H-72`, inputs[i], 'loose')}<circle cx="-70" cy={y} r="9" className="el-free" data-on={inputs[i] || undefined} /></g>
          return leg(gate ? `M-88 ${y}H-74V${legs[i]}H${back}` : `M-88 ${y}H-62`, inputs[i], `in${i}`)
        })}
        {!gate && arriving.map((y, i) => <circle key={`pin${y}`} cx="-58" cy={y} r="10" className="el-free" data-on={inputs[i] || undefined} />)}
        {leg(`M${gate ? SHAPES[gate].tip : 62} 0H88`, on, 'out')}
        {!gate && <circle cx="58" cy="0" r="10" className="el-free" />}
      </g>
      {gate && <g className="el-plugged"><GateArt gate={gate} down={down} /></g>}
      {gate && !on && inputs.some(Boolean) && <path className="el-stop" transform={down ? FLIP : undefined} d="M80 -17V17" />}
    </svg>
  )
}
