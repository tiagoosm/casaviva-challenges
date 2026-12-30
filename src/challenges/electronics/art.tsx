import type { CSSProperties, ReactNode } from 'react'
import { Icon, type IconName } from '../../ui/Icon'
import { at, SirenShape } from './bench'

type Placed = { style: CSSProperties }

const Art = ({ style, box, className, children }: Placed & { box: string; className?: string; children: ReactNode }) => (
  <svg viewBox={box} className={`el-at el-art ${className ?? ''}`} style={style} aria-hidden="true">{children}</svg>
)

/** `bolt` goes from 0, locked, to 2, free. Only then the door opens. */
export function SafeShape({ bolt, open }: { bolt: number; open: boolean }) {
  return (
    <>
      <path d="M44 226h34v22H44zM162 226h34v22h-34z" fill="#2c4a6b" />
      <rect x="6" y="18" width="228" height="218" rx="26" fill="#2c4a6b" />
      <rect x="6" y="6" width="228" height="218" rx="26" fill="#4c7fb0" />
      <rect x="26" y="26" width="188" height="178" rx="14" fill="#141b25" />
      <path d="M26 128h188" stroke="#2c4a6b" strokeWidth="8" />
      <g fill="#ffc53d"><rect x="86" y="96" width="50" height="22" rx="5" /><rect x="142" y="96" width="50" height="22" rx="5" /><rect x="114" y="70" width="50" height="22" rx="5" /></g>
      <path d="M90 101h42M146 101h42M118 75h42" stroke="#fff" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" />
      <circle cx="118" cy="176" r="19" fill="#c98a12" /><circle cx="118" cy="172" r="19" fill="#ffd45c" /><circle cx="118" cy="172" r="10" fill="none" stroke="#c98a12" strokeWidth="4" />
      <path d="M170 152l20 16-20 26-20-26z" fill="#43c6ac" /><path d="M150 168h40" stroke="#1f8f79" strokeWidth="4" />
      <path d="M194 24h22v182h-22z" fill="#4c7fb0" />
      {[62, 168].map((y) => <rect key={y} x="194" y={y - 25} width="38" height="46" rx="8" fill="#2c4a6b" />)}
      <g className="el-safe-door" data-open={open || undefined}>
        <path d="M194 26v178H40a14 14 0 0 1-14-14V40a14 14 0 0 1 14-14Z" fill="#6da3d6" />
        <rect x="40" y="40" width="132" height="150" rx="10" fill="none" stroke="#4c7fb0" strokeWidth="6" />
        <g className="el-safe-wheel" data-open={open || undefined}>
          <circle cx="102" cy="120" r="34" fill="#2c4a6b" /><circle cx="102" cy="115" r="34" fill="#dfe7f0" />
          <path d="M102 87v56M78 101l48 28M126 101l-48 28" stroke="#7f8fa3" strokeWidth="9" strokeLinecap="round" />
          <circle cx="102" cy="115" r="12" fill="#2c4a6b" />
        </g>
        {[62, 168].map((y) => (
          <g key={y} className="el-bolt" style={{ '--bolt': bolt } as CSSProperties}>
            <rect x="146" y={y - 11} width="82" height="26" rx="8" fill="#a87006" /><rect x="146" y={y - 15} width="82" height="26" rx="8" fill="#ffc53d" />
          </g>
        ))}
      </g>
    </>
  )
}
export const Safe = ({ bolt, open, style }: Placed & { bolt: number; open: boolean }) => (
  <Art style={style} box="0 0 240 250" className="el-safe"><SafeShape bolt={bolt} open={open} /></Art>
)

export const Bell = ({ on, style }: Placed & { on: boolean }) => (
  <Art style={style} box="0 0 180 180" className="el-bell">
    <g data-on={on || undefined}>
      <path className="el-rays" d="M22 50Q6 80 22 112M158 50Q174 80 158 112" />
      <g className="el-bell-body">
        <circle cx="90" cy="146" r="16" className="el-bell-edge" />
        <path className="el-bell-edge" d="M90 28a46 46 0 0 1 46 46v28l14 24a8 8 0 0 1-7 12H37a8 8 0 0 1-7-12l14-24V74a46 46 0 0 1 46-46Z" transform="translate(0 8)" />
        <circle cx="90" cy="24" r="11" className="el-bell-edge" />
        <path className="el-bell-face" d="M90 28a46 46 0 0 1 46 46v28l14 24a8 8 0 0 1-7 12H37a8 8 0 0 1-7-12l14-24V74a46 46 0 0 1 46-46Z" />
        <path d="M64 78a26 26 0 0 1 18-25" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="9" strokeLinecap="round" />
      </g>
    </g>
  </Art>
)

export const Lamp = ({ on, style }: Placed & { on: boolean }) => (
  <Art style={style} box="0 0 180 180" className="el-lamp">
    <g data-on={on || undefined}>
      <circle className="el-halo" cx="90" cy="90" r="88" />
      <path className="el-bulb" d="M90 26a50 50 0 0 1 31 89c-5 4-7 8-7 13v2a9 9 0 0 1-9 9H75a9 9 0 0 1-9-9v-2c0-5-2-9-7-13a50 50 0 0 1 31-89Z" />
      <path d="M98 44a34 34 0 0 1 24 26" fill="none" stroke="#1c2430" strokeOpacity="0.55" strokeWidth="9" strokeLinecap="round" />
      <rect className="el-bulb" x="66" y="146" width="48" height="11" rx="5.5" />
    </g>
  </Art>
)

export const Siren = ({ on, style }: Placed & { on: boolean }) => <Art style={style} box="-12 -6 164 154"><SirenShape on={on} /></Art>

/** A key in its lock: lying down is 1. */
export const KeyLock = ({ on, name, onTurn, style }: Placed & { on: boolean; name: 'A' | 'B'; onTurn(): void }) => (
  <button type="button" className="el-at el-key" style={style} aria-pressed={on} aria-label={`Chave ${name}`} onClick={onTurn}>
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="64" r="54" fill="#1a222d" />
      <circle cx="60" cy="56" r="54" fill="#5a6a7f" />
      <circle cx="60" cy="56" r="42" fill="#364252" />
      <g className="el-key-turn">
        <rect x="50" y="18" width="20" height="82" rx="10" className="el-key-edge" />
        <circle cx="60" cy="38" r="25" className="el-key-edge" />
        <rect x="50" y="12" width="20" height="82" rx="10" className="el-key-face" />
        <circle cx="60" cy="32" r="25" className="el-key-face" />
        <circle cx="60" cy="22" r="6" fill="#364252" />
      </g>
      <circle cx="60" cy="56" r="17" fill="#fff" />
      <text className="el-text" x="60" y="64.5" fontSize="25" textAnchor="middle" fill="#1c2430">{name}</text>
    </svg>
  </button>
)

export const PushButton = ({ on, name, onPush, style }: Placed & { on: boolean; name: string; onPush(): void }) => (
  <button type="button" className="el-at el-push" style={style} data-on={on || undefined} aria-label={name} onClick={onPush}>
    <svg viewBox="0 0 100 104" aria-hidden="true">
      <rect x="4" y="12" width="92" height="90" rx="24" fill="#1a222d" />
      <rect x="4" y="4" width="92" height="90" rx="24" fill="#dfe7f0" />
      <circle cx="50" cy="55" r="31" fill="#8f2f20" />
      <circle className="el-push-cap" cx="50" cy="46" r="31" />
    </svg>
  </button>
)

/** Day or night outside: tapping the sky changes it. */
export const Sky = ({ day, onTurn, style }: Placed & { day: boolean; onTurn(): void }) => (
  <button type="button" className="el-at el-sky" style={style} data-day={day || undefined} aria-label={day ? 'É dia: escurecer' : 'É noite: clarear'} onClick={onTurn}>
    <svg viewBox="0 0 150 134" aria-hidden="true">
      <rect x="2" y="12" width="146" height="120" rx="20" fill="#a9b6c4" />
      <rect x="2" y="2" width="146" height="122" rx="20" fill="#fff" />
      <rect className="el-sky-air" x="14" y="14" width="122" height="98" rx="10" />
      <g className="el-moon"><path d="M88 32a30 30 0 1 0 14 46 26 26 0 0 1-14-46Z" fill="#f6f1d6" /><g fill="#fff"><circle cx="34" cy="36" r="4" /><circle cx="114" cy="40" r="4" /><circle cx="30" cy="84" r="3" /></g></g>
      <g className="el-sun"><g stroke="#ffc53d" strokeWidth="8" strokeLinecap="round"><path d="M75 22v7M75 97v7M34 63h7M109 63h7M46 34l5 5M99 87l5 5M104 34l-5 5M51 87l-5 5" /></g><circle cx="75" cy="63" r="23" fill="#ffc53d" /></g>
      <path d="M75 14v98" stroke="#fff" strokeWidth="6" />
    </svg>
  </button>
)

type HouseProps = { door: boolean; window: boolean; onDoor(): void; onWindow(): void; tall: boolean }
/** Tall on wide screens, with the window above the door, and low on phones, side by side. */
export function House({ door, window, onDoor, onWindow, tall }: HouseProps) {
  return (
    <>
      {tall ? (
        <Art style={at(170, 0, 260, 340)} box="0 0 260 340">
          <path d="M190 14h30v60h-30z" fill="#b23c2a" />
          <rect x="22" y="84" width="216" height="252" rx="12" fill="#b99a63" />
          <rect x="22" y="76" width="216" height="252" rx="12" fill="#f6dfb0" />
          <path d="M130 14 250 92H10Z" fill="#b23c2a" stroke="#b23c2a" strokeWidth="18" strokeLinejoin="round" transform="translate(0 8)" />
          <path d="M130 14 250 92H10Z" fill="#f0654f" stroke="#f0654f" strokeWidth="18" strokeLinejoin="round" />
          <circle cx="130" cy="62" r="15" fill="#fff" /><circle cx="130" cy="62" r="8" fill="#28323f" />
          <path d="M34 328v-22a14 14 0 0 1 28 0v22ZM196 328v-28a15 15 0 0 1 30 0v28Z" fill="#2fbf8a" />
        </Art>
      ) : (
        <Art style={at(0, 0, 226, 122)} box="0 0 226 122">
          <rect x="8" y="24" width="210" height="96" rx="8" fill="#b99a63" />
          <rect x="8" y="24" width="210" height="90" rx="8" fill="#f6dfb0" />
          <path d="M22 9H204L218 28H8Z" fill="#b23c2a" stroke="#b23c2a" strokeWidth="12" strokeLinejoin="round" transform="translate(0 4)" />
          <path d="M22 7H204L218 26H8Z" fill="#f0654f" stroke="#f0654f" strokeWidth="12" strokeLinejoin="round" />
        </Art>
      )}
      <button type="button" className="el-at el-opening" style={tall ? at(236, 112, 128, 90) : at(18, 38, 94, 64)} aria-pressed={window} aria-label="Janela da casa" onClick={onWindow}>
        <svg viewBox="0 0 128 90" preserveAspectRatio="none" aria-hidden="true">
          <rect x="2" y="4" width="124" height="84" rx="10" fill="#fff" />
          <rect x="12" y="13" width="104" height="66" rx="4" fill="#28323f" />
          <path d="M12 13h30q-4 34-24 46l-6 2ZM116 13H86q4 34 24 46l6 2Z" fill="#d873c4" />
          <g className="el-pane" data-open={window || undefined}><rect x="12" y="13" width="52" height="66" fill="#8ed0f7" stroke="#fff" strokeWidth="6" /><path d="M24 48 44 28" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></g>
          <g className="el-pane el-pane-right" data-open={window || undefined}><rect x="64" y="13" width="52" height="66" fill="#8ed0f7" stroke="#fff" strokeWidth="6" /><path d="M76 48 96 28" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></g>
        </svg>
      </button>
      <button type="button" className="el-at el-opening" style={tall ? at(258, 212, 84, 116) : at(136, 36, 64, 78)} aria-pressed={door} aria-label="Porta da casa" onClick={onDoor}>
        <svg viewBox="0 0 84 116" preserveAspectRatio="none" aria-hidden="true">
          <path d="M2 116V14A12 12 0 0 1 14 2H70A12 12 0 0 1 82 14V116Z" fill="#fff" />
          <path d="M11 116V16a5 5 0 0 1 5-5H68a5 5 0 0 1 5 5V116Z" fill="#28323f" />
          <g className="el-leaf" data-open={door || undefined}>
            <path d="M11 116V16a5 5 0 0 1 5-5H68a5 5 0 0 1 5 5V116Z" fill="#2f9bf0" />
            <path d="M23 24h38v30H23zM23 66h38v36H23z" fill="none" stroke="#1b6db0" strokeWidth="6" strokeLinejoin="round" />
            <circle cx="62" cy="62" r="6" fill="#ffc53d" />
          </g>
        </svg>
      </button>
    </>
  )
}

const DWELLERS: IconName[] = ['cat', 'flower', 'guitar', 'game-controller']

/** Four windows in a row, one for each switch. With `digits` the lights are written instead of drawn. */
export function Building({ x, y, w, h, lights, digits, model }: { x: number; y: number; w: number; h: number; lights: boolean[]; digits?: boolean; model?: boolean }) {
  const { slot, side, tall, top } = windowsOf(w, h)
  const left = (i: number) => x + w * 0.04 + slot * i + (slot - side) / 2
  return (
    <>
      <Art style={at(x, y, w, h)} box={`0 0 ${w} ${h}`}>
        <rect x={w * 0.02} y={h * 0.1} width={w * 0.96} height={h * 0.9} rx="12" fill="#35508f" />
        <rect x={w * 0.02} y={h * 0.1} width={w * 0.96} height={h * 0.85} rx="12" fill="#5b7fd6" />
        <rect y={h * 0.06} width={w} height={h * 0.12} rx={h * 0.05} fill="#35508f" />
        <rect width={w} height={h * 0.13} rx={h * 0.05} fill="#86a5ee" />
      </Art>
      {lights.map((on, i) => (
        <span key={i} className="el-at el-window" data-on={(on && !digits) || undefined} data-model={model || undefined} style={at(left(i), y + top, side, tall)}>
          {digits ? <b>{Number(on)}</b> : <><i />{!model && <Icon name={DWELLERS[i]} />}</>}
        </span>
      ))}
    </>
  )
}
const windowsOf = (w: number, h: number) => {
  const slot = (w * 0.92) / 4
  return { slot, side: slot * 0.76, tall: h * 0.6, top: h * 0.25 }
}
/** Where the wire of each window goes in. */
export const windowMiddle = (x: number, w: number, i: number) => x + w * 0.04 + windowsOf(w, 0).slot * (i + 0.5)
