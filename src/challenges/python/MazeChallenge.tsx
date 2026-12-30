import { useState } from 'react'
import { useDrag } from '../../drag/useDrag'
import type { ChallengeProps } from '../types'
import { move } from './editing'
import { Editor, Lines, LoopHead, Row } from './Editor'
import { MAZE, MAZE_LINES } from './levels'
import { Room } from './Room'
import { useRobot } from './useRobot'

export function MazeChallenge({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [lines, setLines] = useState(MAZE_LINES)
  const [times, setTimes] = useState(1)
  const robot = useRobot({ world: MAZE, onError, onProgress, onArrive: onSolved })
  const drag = useDrag((piece, target) => {
    const next = move(lines, piece, target)
    if (next === lines) return say('Essas duas não trocam de lugar. Escolha outra linha.')
    robot.stop()
    setLines(next)
  })
  return (
    <div className="py-work">
      <div className="py-scene"><Room {...robot.room} exit /></div>
      <Editor file="labirinto.py" running={robot.running} onRun={() => robot.play([{ id: 'for', times, body: lines }])} onStop={robot.stop}>
        <Row n={1}>
          <LoopHead
            times={times}
            onChange={(n) => {
              robot.stop()
              setTimes(n)
            }}
          />
        </Row>
        <Lines lines={lines} drag={drag} active={robot.active} bad={robot.bad} first={2} depth={1} />
      </Editor>
    </div>
  )
}
