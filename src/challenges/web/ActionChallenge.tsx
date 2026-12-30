import { Fragment, useState } from 'react'
import { useDrag } from '../../drag/useDrag'
import type { ChallengeProps } from '../types'
import { ACTIONS, attach, BUTTONS, done, press, rewire, right, START, type Action } from './actions'
import { Flame, Stars, Sticker } from './stickers'
import { Code, DROPPED_ON_PAGE, Line, Slot, Studio, Tray } from './Studio'

const EFFECTS: Record<Action, string> = {
  subir: 'o foguete subiu',
  girar: 'o foguete rodou no lugar',
  sumir: 'o foguete desapareceu',
  noite: 'o céu escureceu',
}
const PARTS = ['button', 'button-2'] as const

export function ActionChallenge({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [wiring, setWiring] = useState(['', ''])
  const [world, setWorld] = useState(START)
  const [moves, setMoves] = useState(0) // restarts the rocket's animation

  const drag = useDrag((action, slot) => {
    if (slot === 'page') return say(DROPPED_ON_PAGE)
    const next = attach(wiring, action, Number(slot))
    setWiring(next)
    setWorld(rewire(next, world))
    say(`Agora aperte "${BUTTONS[Number(slot)].text}" na página para testar.`)
  })

  function push(button: number) {
    const action = wiring[button] as Action | ''
    const { text } = BUTTONS[button]
    if (!action) return say(`O botão "${text}" ainda não faz nada. Falta uma ação no onclick.`)
    const next = press(world, action)
    setWorld(next)
    if (action !== 'noite') setMoves(moves + 1)
    if (!right(wiring, button)) return onError(`Você apertou "${text}" e ${EFFECTS[action]}.`)
    onProgress((Number(next.rocket === 'subir') + Number(next.night)) / 2)
    if (done(wiring, next)) onSolved()
    else say('Funcionou! O botão fez o que promete.')
  }

  return (
    <Studio
      file="pagina.html"
      address="capivaraespacial.example"
      drag={drag}
      pageLook="wb-space"
      code={
        <>
          <Line part="art"><Code>{'<img src="foguete.png">'}</Code></Line>
          {BUTTONS.map(({ text }, i) => (
            <Fragment key={text}>
              <Line part={PARTS[i]}>
                <Code>{'<button onclick="'}</Code>
                <Slot drag={drag} id={String(i)} piece={wiring[i]} label={`Ação do botão ${text}`} value={wiring[i] && `${wiring[i]}()`} onIdle={() => say('Escolha uma ação das peças e encaixe aqui.')} />
                <Code>{'">'}</Code>
              </Line>
              <Line part={PARTS[i]} indent><Code>{`${text}</button>`}</Code></Line>
            </Fragment>
          ))}
        </>
      }
      tray={
        <Tray>
          {ACTIONS.filter((a) => !wiring.includes(a)).map((a) => (
            <button key={a} type="button" {...drag.piece(a)} className="tag">{a}()</button>
          ))}
        </Tray>
      }
    >
      <div className="wb-night" data-on={world.night || undefined}><Stars /></div>
      <svg viewBox="0 0 360 60" preserveAspectRatio="none" className="wb-hills" aria-hidden="true">
        <path d="M0 26c60-30 120-24 180-8s120 8 180-10v52H0Z" fill="#3fae6e" />
        <path d="M0 44c90-14 270-14 360 0v16H0Z" fill="#2f8f5b" />
      </svg>
      <div className="wb-pad" />
      <div key={moves} data-part="art" className="wb-rocket" data-do={world.rocket || undefined}>
        <Sticker name="foguete">{world.rocket === 'subir' && <Flame />}</Sticker>
      </div>
      <div className="wb-row">
        {BUTTONS.map(({ text }, i) => (
          <button key={text} type="button" data-part={PARTS[i]} className="wb-button" onClick={(e) => {
              e.stopPropagation() // the page around it is a place where pieces fall
              push(i)
            }}>{text}</button>
        ))}
      </div>
    </Studio>
  )
}
