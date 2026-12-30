import { useState } from 'react'
import type { ChallengeProps } from '../types'
import { House, Siren } from './art'
import { at, Bench, Bit, Drawing, Mute, Socket, Switch, Tray, useLater, usePlugs, useWide, Wire } from './bench'
import { CIRCUIT, complaint, exposingTrial, GOAL_STAGE, keyOf, nextTrial, TEST_STAGE, trialsDone } from './alarm'
import { run, type Plugs } from './circuit'
import { play } from './sound'

const PIECES = ['E', 'OU', 'NAO']
const LAYOUTS = {
  wide: {
    w: 1000, h: 440, thin: false, down: false, r: 18,
    tray: { x: 0, y: 6, w: 136, h: 424 },
    first: { x: 590, y: 200, scale: 0.9 }, last: { x: 772, y: 244, scale: 0.9 },
    wires: { door: 'M410 262H490V225H511', window: 'M410 157H490V175H511', armed: 'M330 394H678V269H693', first: 'M669 200H681V219H693', last: 'M851 244H905' },
    bits: { door: [450, 262], window: [450, 157], armed: [500, 394] },
    armed: at(196, 354, 134, 82), name: at(340, 408, 110, 30), siren: at(866, 172, 128, 120), mute: at(935, 6, 60, 60),
  },
  phone: {
    w: 340, h: 500, thin: true, down: true, r: 13,
    tray: { x: 0, y: 404, w: 340, h: 90 },
    first: { x: 112, y: 209, scale: 0.62 }, last: { x: 212, y: 330, scale: 0.62 },
    wires: { window: 'M65 112V146H95V156', door: 'M168 112V146H129V156', armed: 'M288 92V262H229V277', first: 'M112 262V269H195V277', last: 'M212 383V391H100' },
    bits: { window: [65, 134], door: [168, 134], armed: [288, 160] },
    armed: at(236, 30, 104, 64), name: at(236, 0, 104, 30), siren: at(18, 296, 112, 105), mute: at(284, 318, 52, 52),
  },
} as const

export function AlarmChallenge({ onError, say, onProgress, onStage, onSolved }: ChallengeProps) {
  const [sources, setSources] = useState({ door: false, window: false, armed: false })
  const [seen, setSeen] = useState<string[]>([])
  const { later, cancel } = useLater()
  const wide = useWide()
  const L = LAYOUTS[wide ? 'wide' : 'phone']

  const { plugs, drag } = usePlugs({ first: null, last: null }, (next) => look(next, sources, []))

  /** Looks at the house after any change: a fault counts, and each use that works is one step ahead. */
  function look(plugged: Plugs, now: typeof sources, before: string[]) {
    cancel()
    if (run(CIRCUIT, plugged, now).last && !run(CIRCUIT, plugs, sources).last) play('siren')
    const fault = exposingTrial(plugged)
    onStage(fault ? GOAL_STAGE : TEST_STAGE) // the rule stays on screen until the circuit follows it
    const full = Object.values(plugged).every(Boolean)
    const filled = Object.values(plugged).filter(Boolean).length
    if (!full) {
      setSeen([])
      onProgress(filled / 5)
      const open = now.door || now.window || now.armed
      return say(open ? 'O sinal parou no encaixe vazio. Falta uma porta.' : '')
    }
    const wrong = complaint(plugged, now)
    if (wrong) return onError(wrong)
    if (fault) return say(fault)
    const all = [...before, keyOf(now)]
    setSeen(all)
    onProgress((2 + trialsDone(all)) / 5)
    const ask = nextTrial(all)
    if (ask) say(ask)
    else later(800, onSolved)
  }
  function flip(name: keyof typeof sources) {
    const now = { ...sources, [name]: !sources[name] }
    setSources(now)
    look(plugs, now, seen)
  }

  const wires = run(CIRCUIT, plugs, sources)
  const socket = { circuit: CIRCUIT, plugs, wires, drag, down: L.down }
  return (
    <Bench w={L.w} h={L.h}>
      <Drawing w={L.w} h={L.h}>
        <Wire d={L.wires.armed} on={wires.armed} thin={L.thin} />
        <Wire d={L.wires.door} on={wires.door} thin={L.thin} />
        <Wire d={L.wires.window} on={wires.window} thin={L.thin} />
        <Wire d={L.wires.first} on={wires.first} depth={1} thin={L.thin} />
        <Wire d={L.wires.last} on={wires.last} depth={2} thin={L.thin} />
        {(Object.keys(L.bits) as (keyof typeof L.bits)[]).map((name) => <Bit key={name} x={L.bits[name][0]} y={L.bits[name][1]} on={wires[name]} r={L.r} />)}
      </Drawing>
      <House tall={wide} door={sources.door} window={sources.window} onDoor={() => flip('door')} onWindow={() => flip('window')} />
      <p className="el-at el-name" style={L.name}>Alarme</p>
      <Switch on={sources.armed} name="Alarme ligado" onFlip={() => flip('armed')} style={L.armed} />
      <Siren on={wires.last} style={L.siren} />
      <Socket id="first" name="Primeiro encaixe" {...socket} {...L.first} />
      <Socket id="last" name="Segundo encaixe" {...socket} {...L.last} depth={1} />
      <Tray pieces={PIECES} plugs={plugs} drag={drag} down={L.down} {...L.tray} />
      <Mute style={L.mute} />
    </Bench>
  )
}
