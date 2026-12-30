import { useState } from 'react'
import type { ChallengeProps } from '../types'
import { KeyLock, Safe } from './art'
import { at, Bench, Bit, Combinations, Drawing, Socket, Switch, Tray, useLater, usePlugs, useWide, Wire } from './bench'
import { run, type Signals } from './circuit'
import { CIRCUIT, COMBINATIONS, fault, PIECES, sentence } from './safe'

const LAYOUTS = {
  wide: {
    w: 1000, h: 440, thin: false, down: false, r: 17, column: 58,
    tray: { x: 0, y: 6, w: 126, h: 424 },
    a: at(160, 0, 100, 100), b: at(160, 104, 100, 100), alarm: at(166, 232, 98, 60), name: at(160, 292, 110, 28),
    keys: { x: 432, y: 104, scale: 0.8 }, quiet: { x: 432, y: 262, scale: 0.8 }, last: { x: 622, y: 183, scale: 0.8 },
    wires: { a: 'M256 47H338V82H362', b: 'M256 151H338V126H362', alarm: 'M262 262H362', keys: 'M502 104H526V161H552', quiet: 'M502 262H526V205H552', last: 'M692 183H766' },
    bits: { a: [298, 47], b: [298, 151], alarm: [312, 262], last: [728, 183] },
    safe: at(752, 26, 246, 256), combos: at(150, 322, 590, 110), test: at(770, 330, 210, 80),
  },
  phone: {
    w: 340, h: 516, thin: true, down: true, r: 12, column: 37,
    tray: { x: 0, y: 432, w: 238, h: 78 },
    a: at(8, 0, 74, 74), b: at(106, 0, 74, 74), alarm: at(224, 18, 102, 60), name: at(224, -8, 102, 26),
    keys: { x: 94, y: 156, scale: 0.6 }, quiet: { x: 275, y: 156, scale: 0.6 }, last: { x: 94, y: 274, scale: 0.6 },
    wires: { a: 'M45 68V98H77V106', b: 'M143 68V98H111V106', alarm: 'M275 70V106', keys: 'M94 206V214H77V224', quiet: 'M275 206V214H111V224', last: 'M94 324V332H156V280H190' },
    bits: { a: [45, 86], b: [143, 86], alarm: [275, 90], last: [156, 302] },
    safe: at(182, 224, 112, 117), combos: at(0, 345, 340, 81), test: at(248, 440, 92, 62),
  },
} as const

const PACE = 800

export function SafeChallenge({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [sources, setSources] = useState<Signals>(COMBINATIONS[0])
  const [opened, setOpened] = useState<(boolean | null)[]>(BLANK)
  const [bad, setBad] = useState(-1)
  const [running, setRunning] = useState(false)
  const { later, cancel } = useLater()
  const L = LAYOUTS[useWide() ? 'wide' : 'phone']

  const { plugs, drag } = usePlugs({ keys: null, quiet: null, last: null }, (next) => {
    clear()
    const filled = Object.values(next).filter(Boolean).length
    onProgress(filled / 5)
    say(filled === 3 ? 'Tudo encaixado. Toque em Testar.' : '')
  })
  const full = Object.values(plugs).every(Boolean)

  /** Any change by hand ends the test. */
  function clear() {
    cancel()
    setRunning(false)
    setBad(-1)
    setOpened(BLANK)
  }
  function flip(name: string) {
    clear()
    setSources({ ...sources, [name]: !sources[name] })
    if (running) say('')
  }
  function test() {
    if (running) return
    if (!full) return say('Primeiro encaixe uma porta em cada lugar vazio.')
    clear()
    setRunning(true)
    say('Testando as 8 combinações...')
    tryOut(0, fault(plugs))
  }
  function tryOut(i: number, wrong: number) {
    setSources(COMBINATIONS[i])
    later(PACE, () => {
      const safe = run(CIRCUIT, plugs, COMBINATIONS[i]).last
      setOpened((o) => o.map((was, j) => (j === i ? safe : was)))
      if (i === wrong) {
        setBad(i)
        setRunning(false)
        return onError(sentence(i))
      }
      if (i + 1 < COMBINATIONS.length) return tryOut(i + 1, wrong)
      setSources({ a: true, b: true, alarm: false })
      later(PACE, () => {
        setRunning(false)
        onSolved()
      })
    })
  }

  const wires = run(CIRCUIT, plugs, sources)
  const socket = { circuit: CIRCUIT, plugs, wires, drag, down: L.down }
  return (
    <Bench w={L.w} h={L.h}>
      <Drawing w={L.w} h={L.h}>
        {(Object.keys(L.wires) as (keyof typeof L.wires)[]).map((name) => (
          <Wire key={name} d={L.wires[name]} on={wires[name]} depth={name === 'last' ? 2 : name in CIRCUIT ? 1 : 0} thin={L.thin} />
        ))}
        {(Object.keys(L.bits) as (keyof typeof L.bits)[]).map((name) => <Bit key={name} x={L.bits[name][0]} y={L.bits[name][1]} on={wires[name]} r={L.r} />)}
      </Drawing>
      <Safe bolt={wires.last ? 2 : 0} open={wires.last} style={L.safe} />
      <KeyLock name="A" on={sources.a} onTurn={() => flip('a')} style={L.a} />
      <KeyLock name="B" on={sources.b} onTurn={() => flip('b')} style={L.b} />
      <p className="el-at el-name" style={L.name}>Alarme</p>
      <Switch on={sources.alarm} name="Alarme" onFlip={() => flip('alarm')} style={L.alarm} />
      <Socket id="keys" name="Encaixe das chaves" {...socket} {...L.keys} />
      <Socket id="quiet" name="Encaixe do alarme" {...socket} {...L.quiet} />
      <Socket id="last" name="Encaixe do cofre" {...socket} {...L.last} depth={1} />
      <Combinations rows={ROWS} columns={COMBINATIONS} opened={opened} now={COMBINATIONS.findIndex((c) => c.a === sources.a && c.b === sources.b && c.alarm === sources.alarm)} bad={bad} column={L.column} style={L.combos} />
      <Tray pieces={PIECES} plugs={plugs} drag={drag} down={L.down} {...L.tray} />
      <div className="el-at el-test" style={L.test}>
        <button type="button" className="btn" aria-disabled={!full || running || undefined} onClick={test}>Testar</button>
      </div>
    </Bench>
  )
}

const BLANK = COMBINATIONS.map(() => null)
const ROWS = [{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }, { key: 'alarm', label: 'alarme' }]
