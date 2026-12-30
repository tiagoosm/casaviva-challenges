import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { useDrag } from '../../drag/useDrag'
import { Icon } from '../../ui/Icon'
import { GATE_NAMES, gateOf, isBlocked, move, type Circuit, type Plugs, type Signals } from './circuit'
import { GateArt, SocketArt } from './gates'
import { isMuted, setMuted } from './sound'
import './electronics.css'

const wide = () => window.matchMedia('(min-width: 700px)')
const onWide = (changed: () => void) => {
  const query = wide()
  query.addEventListener('change', changed)
  return () => query.removeEventListener('change', changed)
}
/** Wide screens read the circuit from left to right, phones from top to bottom. */
export const useWide = () => useSyncExternalStore(onWide, () => wide().matches)

/** Timers that never outlive the screen. */
export function useLater() {
  const timers = useRef(new Set<number>())
  const cancel = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t))
    timers.current.clear()
  }, [])
  useEffect(() => cancel, [cancel])
  const later = useCallback((ms: number, then: () => void) => void timers.current.add(window.setTimeout(then, ms)), [])
  return { later, cancel }
}

/** Everything on the bench is placed in the units of its drawing. */
export const at = (x: number, y: number, w: number, h: number) => ({ '--x': x, '--y': y, '--bw': w, '--bh': h }) as CSSProperties

export function Bench({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return <div className="el-bench" style={{ '--w': w, '--h': h } as CSSProperties}>{children}</div>
}

/** The layer with the wires, under everything that can be touched. */
export const Drawing = ({ w, h, children }: { w: number; h: number; children: ReactNode }) => (
  <svg viewBox={`0 0 ${w} ${h}`} className="el-layer" aria-hidden="true">{children}</svg>
)

/** `depth` is how many gates the signal crossed: each one lights a moment later. */
export const Wire = ({ d, on, depth = 0, thin }: { d: string; on: boolean; depth?: number; thin?: boolean }) => (
  <g className="el-wire" data-on={on || undefined} strokeWidth={thin ? 10 : 14} style={{ '--depth': depth } as CSSProperties}>
    <path d={d} />
    <path d={d} pathLength={1} />
  </g>
)

export const Bit = ({ x, y, on, r = 19 }: { x: number; y: number; on: boolean; r?: number }) => (
  <g className="el-bit" data-on={on || undefined}>
    <circle cx={x} cy={y} r={r} />
    <text x={x} y={y + r * 0.44} fontSize={r * 1.35} textAnchor="middle">{Number(on)}</text>
  </g>
)

export function Switch({ on, up, name, onFlip, style, locked }: { on: boolean; up?: boolean; name: string; onFlip(): void; style: CSSProperties; locked?: boolean }) {
  return (
    <button type="button" className="el-at el-switch" style={style} data-up={up || undefined} aria-pressed={on} aria-disabled={locked || undefined} aria-label={name} onClick={onFlip}>
      <svg viewBox={up ? '0 0 76 124' : '0 0 124 76'} aria-hidden="true">
        <rect className="el-slot-edge" x="4" y="10" width={up ? 68 : 116} height={up ? 112 : 64} rx="32" />
        <rect className="el-slot" x="4" y="2" width={up ? 68 : 116} height={up ? 112 : 64} rx="32" />
        <g className="el-knob">
          <circle cx={up ? 38 : 36} cy={up ? 86 : 39} r="24" fill="rgb(0 0 0 / 0.28)" />
          <circle cx={up ? 38 : 36} cy={up ? 80 : 33} r="24" fill="#fff" />
        </g>
      </svg>
    </button>
  )
}

/** Gates that move between the tray and the sockets. */
export function usePlugs(empty: Plugs, onPlugged: (plugs: Plugs, socket: string) => void) {
  const [plugs, setPlugs] = useState(empty)
  const drag = useDrag((piece, target) => {
    if (plugs[target] === piece) return
    const next = move(plugs, piece, target)
    setPlugs(next)
    onPlugged(next, target)
  })
  return { plugs, drag }
}
type Drag = ReturnType<typeof useDrag>

type SocketProps = {
  id: string; name: string; circuit: Circuit; plugs: Plugs; wires: Signals; drag: Drag
  x: number; y: number; scale: number; down: boolean; depth?: number
}
export function Socket({ id, name, circuit, plugs, wires, drag, x, y, scale, down, depth = 0 }: SocketProps) {
  const piece = plugs[id]
  const gate = gateOf(piece)
  const [w, h] = down ? [144 * scale, 176 * scale] : [176 * scale, 144 * scale]
  // With another gate in hand this is only a place to drop it. Otherwise its own gate can be taken out.
  const taken = piece && (drag.held === null || drag.held === piece)
  return (
    <button
      type="button"
      className="el-at el-socket"
      style={{ ...at(x - w / 2, y - h / 2, w, h), '--depth': depth, '--lead': (down ? 10 : 14) / scale } as CSSProperties}
      {...drag.target(id)}
      {...(taken ? drag.piece(piece) : {})}
      aria-label={`${name}: ${gate ? `porta ${GATE_NAMES[gate]}${isBlocked(circuit, id, wires) ? ', segurou o sinal' : ''}` : 'vazio'}`}
    >
      <SocketArt gate={gate} inputs={circuit[id].map((i) => wires[i])} on={wires[id]} down={down} />
    </button>
  )
}

export function Tray({ pieces, plugs, drag, down, x, y, w, h }: { pieces: string[]; plugs: Plugs; drag: Drag; down: boolean; x: number; y: number; w: number; h: number }) {
  return (
    <div className="el-at el-tray" data-row={down || undefined} style={at(x, y, w, h)} {...drag.target('tray')}>
      {pieces.map((piece) => {
        const gate = gateOf(piece)!
        const away = Object.values(plugs).includes(piece)
        return (
          <button
            key={piece}
            type="button"
            className="el-piece"
            data-away={away || undefined}
            {...(away ? {} : drag.piece(piece))}
            aria-label={away ? `Lugar da porta ${GATE_NAMES[gate]}: devolver aqui` : `Porta ${GATE_NAMES[gate]}`}
          >
            <svg viewBox={down ? '-62 -66 124 152' : '-68 -62 146 136'} aria-hidden="true"><GateArt gate={gate} down={down} ghost={away} /></svg>
          </button>
        )
      })}
    </div>
  )
}

export function Mute({ style }: { style: CSSProperties }) {
  const [off, setOff] = useState(isMuted)
  return (
    <button type="button" className="el-at el-mute" style={style} aria-pressed={off} aria-label="Sem som" onClick={() => { setMuted(!off); setOff(!off) }}>
      <Icon name={off ? 'speaker-slash' : 'speaker-high'} />
    </button>
  )
}

/** Every combination side by side, with what the safe did in each. `?` is still to be tried. */
export function Combinations({ rows, columns, opened, now, bad, column, style }: {
  rows: { key: string; label: string }[]; columns: Signals[]; opened: (boolean | null)[]; now: number; bad?: number; column: number; style: CSSProperties
}) {
  const left = 40
  const line = 22
  const h = line * (rows.length + 1) + 8
  const tried = opened.filter((o) => o !== null).length
  return (
    <svg className="el-at el-combos" style={style} viewBox={`0 0 ${left + column * columns.length} ${h}`} role="img" aria-label={`${tried} de ${columns.length} combinações testadas`}>
      {columns.map((signals, i) => {
        const x = left + column * i
        const mid = x + column / 2
        return (
          <g key={i} className="el-combo" data-now={i === now || undefined} data-bad={i === bad || undefined}>
            <rect x={x + 2} y="1.5" width={column - 4} height={h - 3} rx="10" />
            {rows.map(({ key }, r) => (
              <text key={key} x={mid} y={line * r + 20} textAnchor="middle" data-on={signals[key] || undefined}>{Number(signals[key])}</text>
            ))}
            {opened[i] === null ? <text x={mid} y={line * rows.length + 22} textAnchor="middle">?</text> : <Padlock x={mid} y={line * rows.length + 14} open={opened[i]} />}
          </g>
        )
      })}
      {rows.map(({ key, label }, r) => label === 'alarme'
        ? <g key={key} transform={`translate(18 ${line * r + 14}) scale(0.115) translate(-70 -72)`}><SirenShape on={false} /></g>
        : <text key={key} className="el-combo-label" x="18" y={line * r + 20} textAnchor="middle">{label}</text>)}
      <Padlock x={18} y={line * rows.length + 14} open={false} />
    </svg>
  )
}

const Padlock = ({ x, y, open }: { x: number; y: number; open: boolean }) => (
  <g transform={`translate(${x} ${y})`} className="el-padlock" data-open={open || undefined}>
    <path d={open ? 'M-5 0V-6a5 5 0 0 1 10 0' : 'M-5 0V-3a5 5 0 0 1 10 0V0'} transform={open ? 'translate(9 0)' : undefined} />
    <rect x="-8" y="-1" width="16" height="11" rx="3" />
  </g>
)

export const SirenShape = ({ on }: { on: boolean }) => (
  <g className="el-siren" data-on={on || undefined}>
    <g className="el-beams" strokeWidth="11" strokeLinecap="round">
      <path d="M12 44 L-2 36M10 76H-6M128 44L142 36M130 76H146M40 14L32 2M100 14L108 2" />
    </g>
    <rect x="16" y="112" width="108" height="32" rx="12" fill="#7f8fa3" />
    <rect x="16" y="104" width="108" height="32" rx="12" fill="#c9d5e2" />
    <path className="el-dome" d="M30 104V66a40 40 0 0 1 80 0V104Z" />
    <path d="M48 70a22 22 0 0 1 18-22" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="9" strokeLinecap="round" />
  </g>
)
