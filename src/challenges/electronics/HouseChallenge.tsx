import { useRef, useState } from 'react'
import type { ChallengeProps } from '../types'
import { Bell, Lamp, PushButton, Sky } from './art'
import { at, Bench, Bit, Drawing, Mute, Socket, Tray, useLater, usePlugs, useWide, Wire } from './bench'
import { gateOf, run } from './circuit'
import { CIRCUITS, complaint, PROOFS, works, type SocketId } from './house'
import { play } from './sound'

const PIECES = ['E', 'OU', 'NAO']
const LAYOUTS = {
  wide: {
    w: 1000, h: 440, thin: false, down: false, r: 19,
    tray: { x: 0, y: 6, w: 136, h: 424 },
    front: at(200, 4, 92, 96), back: at(200, 116, 92, 96), sky: at(180, 262, 170, 152),
    bell: { x: 530, y: 110, scale: 1 }, lamp: { x: 530, y: 338, scale: 1 },
    wires: { front: 'M292 48H392V82H442', back: 'M292 160H392V138H442', light: 'M350 338H442', bell: 'M618 110H790', lamp: 'M618 338H790' },
    bits: { front: [342, 48], back: [342, 160], light: [396, 338], bell: [676, 110], lamp: [676, 338] },
    bellArt: at(724, 16, 186, 186), lampArt: at(724, 244, 186, 186), mute: at(935, 6, 60, 60),
  },
  phone: {
    w: 340, h: 500, thin: true, down: true, r: 14,
    tray: { x: 0, y: 404, w: 340, h: 90 },
    front: at(4, 0, 72, 75), back: at(92, 0, 72, 75), sky: at(204, 0, 110, 98),
    bell: { x: 84, y: 197, scale: 0.72 }, lamp: { x: 259, y: 197, scale: 0.72 },
    wires: { front: 'M40 70V118H64V134', back: 'M128 70V118H104V134', light: 'M259 92V134', bell: 'M84 260V290', lamp: 'M259 260V290' },
    bits: { front: [40, 96], back: [128, 96], light: [259, 116], bell: [84, 272], lamp: [259, 272] },
    bellArt: at(28, 284, 112, 112), lampArt: at(203, 284, 112, 112), mute: at(145, 312, 52, 52),
  },
} as const

const RING = 900
const SOCKETS: SocketId[] = ['bell', 'lamp']

export function HouseChallenge({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [sources, setSources] = useState({ front: false, back: false, light: true })
  const pressed = useRef({ front: 0, back: 0 })
  const [proofs, setProofs] = useState<string[]>([])
  const { later } = useLater()
  const ending = useLater()
  const L = LAYOUTS[useWide() ? 'wide' : 'phone']

  const { plugs, drag } = usePlugs({ bell: null, lamp: null }, (next) => {
    const changed = SOCKETS.filter((id) => next[id] !== plugs[id])
    // What was seen working stands only while the gate that did it stays there.
    const kept = proofs.filter((p) => works(PROOFS[p], gateOf(next[PROOFS[p]])))
    if (changed.includes('lamp') && works('lamp', gateOf(next.lamp))) kept.push(sources.light ? 'day' : 'night')
    record(kept)
    if (changed.includes('bell') && run(CIRCUITS.bell, next, sources).bell) play('bell')
    const wrong = changed.map((id) => complaint(id, gateOf(next[id]), sources)).find(Boolean)
    if (wrong) return onError(wrong)
    const filled = changed.find((id) => next[id])
    say(filled ? TRY[filled] : '')
  })

  function record(next: string[]) {
    const all = [...new Set(next)]
    ending.cancel()
    setProofs(all)
    onProgress(all.length / 4)
    if (all.length === 4) ending.later(700, onSolved)
  }

  function use(socket: SocketId, now: typeof sources, proof: string) {
    const gate = gateOf(plugs[socket])
    if (!gate) return say('O sinal parou no encaixe vazio. Falta uma porta.')
    const wrong = complaint(socket, gate, now)
    if (wrong) return onError(wrong)
    if (works(socket, gate)) {
      record([...proofs, proof])
      const bellReady = socket === 'bell' && ['front', 'back'].every((p) => p === proof || proofs.includes(p))
      say(bellReady ? 'Campainha pronta. Agora a luz.' : WORKED[proof])
    }
  }

  function push(button: 'front' | 'back') {
    const now = { ...sources, [button]: true }
    setSources(now)
    const count = ++pressed.current[button]
    later(RING, () => pressed.current[button] === count && setSources((s) => ({ ...s, [button]: false })))
    if (run(CIRCUITS.bell, plugs, now).bell) play('bell')
    use('bell', now, button)
  }
  function turnSky() {
    const now = { ...sources, light: !sources.light }
    setSources(now)
    use('lamp', now, now.light ? 'day' : 'night')
  }

  const wires = { ...run(CIRCUITS.bell, plugs, sources), ...run(CIRCUITS.lamp, plugs, sources) }
  const socket = { plugs, wires, drag, down: L.down }
  return (
    <Bench w={L.w} h={L.h}>
      <Drawing w={L.w} h={L.h}>
        {(Object.keys(L.wires) as (keyof typeof L.wires)[]).map((name) => (
          <g key={name}>
            <Wire d={L.wires[name]} on={wires[name]} depth={name in CIRCUITS ? 1 : 0} thin={L.thin} />
            <Bit x={L.bits[name][0]} y={L.bits[name][1]} on={wires[name]} r={L.r} />
          </g>
        ))}
      </Drawing>
      <Bell on={wires.bell} style={L.bellArt} />
      <Lamp on={wires.lamp} style={L.lampArt} />
      <PushButton name="Primeiro botão da campainha" on={sources.front} onPush={() => push('front')} style={L.front} />
      <PushButton name="Segundo botão da campainha" on={sources.back} onPush={() => push('back')} style={L.back} />
      <Sky day={sources.light} onTurn={turnSky} style={L.sky} />
      <Socket id="bell" name="Encaixe da campainha" circuit={CIRCUITS.bell} {...socket} {...L.bell} />
      <Socket id="lamp" name="Encaixe da luz" circuit={CIRCUITS.lamp} {...socket} {...L.lamp} />
      <Tray pieces={PIECES} plugs={plugs} drag={drag} down={L.down} {...L.tray} />
      <Mute style={L.mute} />
    </Bench>
  )
}

const TRY = { bell: 'Agora aperte os botões da campainha.', lamp: 'Agora toque na janela para mudar o dia.' }
const WORKED: Record<string, string> = {
  front: 'Tocou! E com o outro botão?',
  back: 'Tocou! E com o outro botão?',
  day: 'De dia, a luz fica apagada.',
  night: 'Escureceu e a luz acendeu!',
}
