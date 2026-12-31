import { useState } from 'react'
import type { ChallengeProps } from '../types'
import { Switch, Wire } from './bench'
import { GATE_NAMES, output, type Gate } from './circuit'
import { GateArt } from './gates'
import { GATES, legsOf, nextTry, signalsOf, TRIES, triesOf } from './lab'

const Led = ({ on }: { on: boolean }) => (
  <g className="el-led" data-on={on || undefined}>
    <circle className="el-led-halo" cx="0" cy="-34" r="42" />
    <path className="el-led-cap" d="M-22 -10V-36A22 22 0 0 1 22 -36V-10Z" />
    <rect className="el-led-base" x="-27" y="-14" width="54" height="13" rx="4" />
    <path d="M-11 -20V-36" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity={on ? 0.95 : 0.4} />
  </g>
)

/** One gate with its own LED. The tries fill in as the student flips the switches. */
function Tester({ gate, rule, now, seen }: { gate: Gate; rule: string; now: string; seen: string[] }) {
  const legs = legsOf(gate)
  const inputs = signalsOf(now).slice(0, legs)
  const on = output(gate, inputs)
  const known = (t: string) => seen.some((s) => s.startsWith(t))
  return (
    <li className="el-tester" data-gate={gate} aria-label={`Porta ${GATE_NAMES[gate]}: LED ${on ? 'aceso' : 'apagado'}`}>
      <svg viewBox="0 0 340 146" aria-hidden="true">
        {inputs.map((live, i) => {
          const y = legs === 1 ? 78 : 50 + i * 56
          return (
            <g key={i}>
              <Wire d={`M44 ${y}H120`} on={live} />
              <circle cx="26" cy={y} r="21" className="el-leg" data-on={live || undefined} />
              <text className="el-text" x="26" y={y + 9} fontSize="25" textAnchor="middle" fill={live ? '#10161e' : '#dfe7f0'}>{'AB'[i]}</text>
            </g>
          )
        })}
        <Wire d="M196 78H290V112" on={on} depth={1} />
        <path d="M312 112V134" className="el-lead" style={{ strokeWidth: 8 }} />
        <g transform="translate(160 78)"><GateArt gate={gate} /></g>
        <g transform="translate(300 116)"><Led on={on} /></g>
      </svg>
      <div className="el-tries" aria-hidden="true">
        {triesOf(gate).map((t) => (
          <span key={t} data-now={now.startsWith(t) || undefined}>
            {t}
            <i data-on={(known(t) && output(gate, signalsOf(t))) || undefined}>{known(t) ? '' : '?'}</i>
          </span>
        ))}
      </div>
      {seen.length === TRIES.length && <p className="el-rule">{rule}</p>}
    </li>
  )
}

export function GatesLab({ say, onProgress, onSolved }: ChallengeProps) {
  const [now, setNow] = useState('00')
  const [seen, setSeen] = useState(['00'])

  function flip(which: 0 | 1) {
    const next = [...now].map((n, i) => (i === which ? String(1 - Number(n)) : n)).join('')
    const all = seen.includes(next) ? seen : [...seen, next]
    setNow(next)
    setSeen(all)
    onProgress((all.length - 1) / 3)
    say(nextTry(all))
    if (all.length === TRIES.length) onSolved()
  }

  return (
    <div className="el-lab">
      <div className="el-panel">
        {(['A', 'B'] as const).map((name, i) => (
          <div key={name}>
            <b>{name}</b>
            <Switch name={`Interruptor ${name}`} on={now[i] === '1'} onFlip={() => flip(i as 0 | 1)} style={{ position: 'static', width: 98, height: 60 }} />
            <b data-on={now[i] === '1' || undefined}>{now[i]}</b>
          </div>
        ))}
      </div>
      <ul>{GATES.map((g) => <Tester key={g.gate} {...g} now={now} seen={seen} />)}</ul>
    </div>
  )
}
