import { useState } from 'react'
import { useDrag } from '../../drag/useDrag'
import type { ChallengeProps } from '../types'
import { Code } from './Code'
import { COMMANDS, CORRIDORS, CORRIDORS_START, fits, passes, runBoth, STATES, type Filling, type Frame, type Slot } from './corridors'
import { Editor, Row, type Mark } from './Editor'
import { outcome } from './robot'
import { Room } from './Room'
import { usePlayer } from './usePlayer'

export function DoorChallenge({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [filling, setFilling] = useState<Partial<Filling>>({})
  const player = usePlayer<Frame>((frames) => {
    const [closed, open] = passes(frames)
    if (closed && open) return onSolved()
    onProgress(open || closed ? 0.6 : 0.4)
    onError(open ? 'A porta aberta deixou passar. Na porta fechada, o robô bateu.' : 'O robô não passou em nenhum dos dois corredores.')
  }, 640)
  const now = player.shown.at(-1) ?? CORRIDORS_START
  const over = !player.running && player.shown.length > 0

  const drag = useDrag((piece, target) => {
    if (!fits(target as Slot, piece)) {
      onError(target === 'state' ? 'Depois do == entra o estado da porta: "aberta" ou "fechada".' : 'Dentro do if entra um comando para a porta.')
      return
    }
    player.stop()
    const next = { ...filling, [target]: piece }
    setFilling(next)
    onProgress(Object.keys(next).length * 0.15)
  })

  function start() {
    const { state, command } = filling
    if (!state || !command) return say('Ainda falta uma peça no código. Encaixe nos espaços vazios.')
    player.play(runBoth({ state, command }))
  }
  const crashed = over ? now.robots.map((r) => r.problem && r.line) : []
  const mark = (id: string): Mark => (crashed.includes(id) ? 'bad' : player.running && now.line === id ? 'active' : undefined)
  const slot = (id: Slot, name: string) => (
    <button
      type="button"
      {...drag.target(id)}
      onClick={() => {
        if (!drag.held) say('Escolha uma peça e encaixe aqui.')
        drag.target(id).onClick()
      }}
      className="py-slot" data-empty={!filling[id] || undefined} aria-label={`${name}: ${filling[id] ?? 'vazio'}`}>
      {filling[id] ? <Code>{filling[id]}</Code> : '?'}
    </button>
  )

  return (
    <div className="py-work">
      <div className="py-scene py-two">
        {CORRIDORS.map((world, i) => {
          const robot = now.robots[i]
          const shown = player.shown.map((f) => f.robots[i])
          return (
            <Room
              key={i}
              world={world}
              now={robot}
              shown={shown}
              pace={player.pace}
              end={over ? outcome(shown, world) : undefined}
              label={`porta = "${robot.open.length ? 'aberta' : 'fechada'}"`}
            />
          )
        })}
      </div>
      <Editor
        file="porta.py"
        running={player.running}
        onRun={start}
        onStop={player.stop}
        tray={
          <div className="py-tray" role="group" aria-label="Peças">
            {[...STATES, ...COMMANDS].map((piece) => (
              <button key={piece} type="button" {...drag.piece(piece)} className="py-block py-chip"><Code>{piece}</Code></button>
            ))}
          </div>
        }
      >
        <Row n={1} mark={mark('if')}>
          <div className="py-fixed"><Code>if porta == </Code>{slot('state', 'Estado da porta')}<Code>:</Code></div>
        </Row>
        <Row n={2} depth={1} mark={mark('command')}><div className="py-fixed">{slot('command', 'Comando dentro do if')}</div></Row>
        <Row n={3}><div className="py-fixed py-text-only"><Code>for i in range(3):</Code></div></Row>
        <Row n={4} depth={1} mark={mark('walk')}><div className="py-fixed py-text-only"><Code>robo.andar()</Code></div></Row>
      </Editor>
    </div>
  )
}
