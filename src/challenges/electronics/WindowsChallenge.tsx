import { useState } from 'react'
import { Icon } from '../../ui/Icon'
import type { ChallengeProps } from '../types'
import { Building, windowMiddle } from './art'
import { at, Bench, Bit, Drawing, Switch, useLater, useWide, Wire } from './bench'
import { DIGITS_STAGE, matches, mistake, ORDER, ROUNDS } from './windows'

const LAYOUTS = {
  wide: { w: 1000, h: 440, house: { x: 320, y: 6, w: 670, h: 230 }, card: at(0, 10, 280, 226), model: { x: 18, y: 70, w: 244, h: 142 }, name: at(0, 22, 280, 38), wire: [225, 325], bit: 278, thin: false, switch: [322, 72, 118], check: at(244, -8, 56, 56) },
  phone: { w: 340, h: 500, house: { x: 0, y: 146, w: 340, h: 164 }, card: at(0, 0, 340, 126), model: { x: 122, y: 14, w: 204, h: 98 }, name: at(6, 8, 110, 110), wire: [300, 392], bit: 345, thin: true, switch: [386, 68, 111], check: at(294, -4, 46, 46) },
} as const

export function WindowsChallenge({ onError, say, onProgress, onStage, onSolved }: ChallengeProps) {
  const [lights, setLights] = useState([false, false, false, false])
  const [turn, setTurn] = useState(0)
  const [matched, setMatched] = useState(false)
  const { later } = useLater()
  const L = LAYOUTS[useWide() ? 'wide' : 'phone']
  const round = ROUNDS[turn]

  function flip(i: number) {
    if (matched) return
    const next = lights.map((light, j) => (j === i ? !light : light))
    setLights(next)
    const wrong = mistake(round, next, i)
    if (wrong) return onError(wrong)
    if (!matches(round, next)) return say('')
    setMatched(true)
    onProgress((turn + 1) / ROUNDS.length)
    if (turn + 1 === ROUNDS.length) return later(500, onSolved)
    say('Ficou igual!')
    later(1200, () => {
      setMatched(false)
      setTurn(turn + 1)
      if (ROUNDS[turn + 1].shown === 'digits') onStage(DIGITS_STAGE)
      say('')
    })
  }

  const [top, width, height] = L.switch
  return (
    <Bench w={L.w} h={L.h}>
      <Drawing w={L.w} h={L.h}>
        {lights.map((on, i) => {
          const x = windowMiddle(L.house.x, L.house.w, i)
          return (
            <g key={i}>
              <Wire d={`M${x} ${L.wire[1]}V${L.wire[0]}`} on={on} thin={L.thin} />
              <Bit x={x} y={L.bit} on={on} r={L.thin ? 16 : 21} />
            </g>
          )
        })}
      </Drawing>
      <div className="el-at el-frame" style={L.card} />
      <p className="el-at el-name" style={L.name}>Deixe assim</p>
      <div role="img" aria-label={`Deixe assim: ${round.lights.map((on) => (round.shown === 'digits' ? Number(on) : on ? 'acesa' : 'apagada')).join(', ')}`}>
        <Building {...L.model} lights={round.lights} digits={round.shown === 'digits'} model />
      </div>
      {matched && <span className="el-at el-match" style={L.check}><Icon name="check-fat" /></span>}
      <Building {...L.house} lights={lights} />
      {lights.map((on, i) => (
        <Switch key={i} up on={on} name={`Interruptor da ${ORDER[i]} janela`} onFlip={() => flip(i)} locked={matched} style={at(windowMiddle(L.house.x, L.house.w, i) - width / 2, top, width, height)} />
      ))}
    </Bench>
  )
}
