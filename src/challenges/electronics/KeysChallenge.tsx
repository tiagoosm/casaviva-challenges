import { useState, type CSSProperties } from 'react'
import type { ChallengeProps } from '../types'
import { KeyLock, Safe } from './art'
import { at, Bench, Bit, Combinations, Drawing, useLater, useWide, Wire } from './bench'
import { combinations } from './circuit'
import { SocketArt } from './gates'
import { aloneStage, react, START } from './keys'

const COLUMNS = combinations(['a', 'b'])
const LAYOUTS = {
  wide: {
    w: 1000, h: 440, thin: false, down: false,
    keys: { a: at(30, 20, 130, 130), b: at(30, 190, 130, 130) },
    wires: ['M130 85H242V128H268', 'M130 255H242V212H268', 'M532 170H690'],
    bits: [[202, 85], [202, 255], [612, 170]], r: 21,
    gate: at(268, 62, 264, 216), lead: 14 / 1.5, safe: at(676, 6, 310, 323), combos: at(280, 322, 240, 88),
  },
  phone: {
    w: 340, h: 430, thin: true, down: true,
    keys: { a: at(0, 0, 104, 104), b: at(110, 0, 104, 104) },
    wires: ['M52 96V126H82V136', 'M162 96V126H132V136', 'M107 280V304H258V270'],
    bits: [[52, 116], [162, 116], [182, 304]], r: 15,
    gate: at(42, 130, 130, 158), lead: 10 / 0.9, safe: at(172, 108, 168, 175), combos: at(60, 328, 220, 96),
  },
} as const

export function KeysChallenge({ onError, say, onProgress, onStage, onSolved }: ChallengeProps) {
  const [a, setA] = useState(false)
  const [b, setB] = useState(false)
  const [seen, setSeen] = useState(START.seen)
  const { later, cancel } = useLater()
  const L = LAYOUTS[useWide() ? 'wide' : 'phone']
  const open = a && b

  function turn(nextA: boolean, nextB: boolean) {
    cancel()
    setA(nextA)
    setB(nextB)
    const result = react(seen, `${Number(nextA)}${Number(nextB)}`)
    setSeen(result.seen)
    onProgress((result.seen.length - 1) / 4)
    if (result.stage) onStage(aloneStage(result.stage))
    if (result.solved) return later(650, onSolved) // the door opens first
    if (result.wrong) onError(result.text)
    else say(result.text)
  }

  const now = Number(a) * 2 + Number(b)
  return (
    <Bench w={L.w} h={L.h}>
      <Drawing w={L.w} h={L.h}>
        {[a, b, open].map((on, i) => (
          <g key={i}>
            <Wire d={L.wires[i]} on={on} depth={i === 2 ? 1 : 0} thin={L.thin} />
            <Bit x={L.bits[i][0]} y={L.bits[i][1]} on={on} r={L.r} />
          </g>
        ))}
      </Drawing>
      <div className="el-at" style={{ ...L.gate, '--lead': L.lead } as CSSProperties}><SocketArt gate="E" inputs={[a, b]} on={open} down={L.down} /></div>
      <Safe bolt={Number(a) + Number(b)} open={open} style={L.safe} />
      <KeyLock name="A" on={a} onTurn={() => turn(!a, b)} style={L.keys.a} />
      <KeyLock name="B" on={b} onTurn={() => turn(a, !b)} style={L.keys.b} />
      <Combinations
        rows={[{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }]}
        columns={COLUMNS}
        opened={COLUMNS.map((c) => (seen.includes(`${Number(c.a)}${Number(c.b)}`) ? c.a && c.b : null))}
        now={now}
        column={40}
        style={L.combos}
      />
    </Bench>
  )
}
