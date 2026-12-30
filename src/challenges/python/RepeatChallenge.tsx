import { useEffect, useRef, useState } from 'react'
import { useDrag } from '../../drag/useDrag'
import type { ChallengeProps } from '../types'
import { Code } from './Code'
import { Editor, LoopHead, Row, type Mark } from './Editor'
import { CORRIDOR_FAR, CORRIDOR_NEAR, PILES, stack, STEP } from './levels'
import type { Line } from './robot'
import { Room } from './Room'
import { useRobot } from './useRobot'

const FAR_STAGE = {
  command: 'A bateria foi para mais longe. Mude só o número!',
  hint: 'Conte os quadrados do robô até a bateria. Cada volta do for anda um quadrado.',
}

export function RepeatChallenge({ onError, say, onProgress, onStage, onSolved }: ChallengeProps) {
  const [piles, setPiles] = useState(PILES)
  const [times, setTimes] = useState(1)
  const [far, setFar] = useState(false)
  const folded = piles.length === 1
  const editor = useRef<HTMLDivElement>(null)

  const robot = useRobot({
    world: far ? CORRIDOR_FAR : CORRIDOR_NEAR,
    bar: far ? [0.6, 0.4] : folded ? [0.3, 0.3] : [0, 0],
    onError,
    onProgress,
    onArrive() {
      if (!folded) return say('Chegou, mas com 4 linhas iguais. Empilhe todas em uma só.')
      if (far) return onSolved()
      robot.stop()
      setFar(true)
      onProgress(0.6)
      onStage(FAR_STAGE)
      say('Funcionou com um for! Agora o caminho cresceu, e o código continua do mesmo tamanho.')
    },
  })
  const drag = useDrag((piece, target) => {
    const next = stack(piles, piece, target)
    if (next === piles) return say('Solte em cima de outra linha.')
    robot.stop()
    setPiles(next)
    onProgress((PILES.length - next.length) / 10)
    if (next.length === 1) say('Virou um for! Escolha no número quantas vezes o robô anda.')
  })
  // The last pile turns into the loop, so the keyboard goes on to the number.
  useEffect(() => {
    if (folded) editor.current!.querySelector<HTMLElement>('.py-step:last-child')!.focus({ preventScroll: true })
  }, [folded])

  const program: Line[] = folded
    ? [{ id: 'for', times, body: [STEP] }]
    : piles.flatMap(({ id, count }) => Array.from({ length: count }, () => ({ id, code: 'robo.andar()' as const })))
  const mark = (id: string): Mark => (robot.bad === id ? 'bad' : robot.active === id ? 'active' : undefined)

  return (
    <div className="py-work" ref={editor}>
      <div className="py-scene py-long"><Room {...robot.room} /></div>
      <Editor file="robo.py" running={robot.running} onRun={() => robot.play(program)} onStop={robot.stop}>
        {folded ? (
          <>
            <Row n={1}>
              <LoopHead
                times={times}
                onChange={(n) => {
                  robot.stop()
                  setTimes(n)
                }}
              />
            </Row>
            <Row n={2} depth={1} mark={mark(STEP.id)}><div className="py-fixed py-fold"><Code>robo.andar()</Code></div></Row>
          </>
        ) : (
          piles.map(({ id, count }, i) => {
            const placing = drag.held !== null && drag.held !== id
            return (
              <Row key={id} n={i + 1} mark={mark(id)}>
                <button
                  type="button"
                  data-line={id}
                  data-count={count}
                  {...(placing ? drag.target(id) : drag.piece(id))}
                  className="py-block py-pile"
                  aria-label={`${placing ? 'Empilhar em' : 'Linha'} ${i + 1}: robo.andar()${count > 1 ? `, ${count} iguais` : ''}`}
                >
                  <Code>robo.andar()</Code>
                  {count > 1 && <span className="py-count">{count} iguais</span>}
                </button>
              </Row>
            )
          })
        )}
      </Editor>
    </div>
  )
}
