import { useState } from 'react'
import { useDrag } from '../../drag/useDrag'
import type { ChallengeProps } from '../types'
import { move } from './editing'
import { Editor, Lines } from './Editor'
import { ORDER_LINES, ORDER_ROOM } from './levels'
import { run } from './robot'
import { Room } from './Room'
import { useRobot } from './useRobot'

export function OrderChallenge({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [lines, setLines] = useState(ORDER_LINES)
  const robot = useRobot({ world: ORDER_ROOM, onError, onProgress, onArrive: onSolved })
  const drag = useDrag((piece, target) => {
    const next = move(lines, piece, target)
    if (next === lines) return say('A linha já está aí. Escolha outro lugar.')
    robot.stop()
    setLines(next)
  })
  const plan = run(lines, ORDER_ROOM)
  const end = plan.at(-1)!
  return (
    <div className="py-work">
      <div className="py-scene"><Room {...robot.room} plan={plan} /></div>
      <Editor file="robo.py" running={robot.running} onRun={() => robot.play(lines)} onStop={robot.stop}>
        <Lines lines={lines} drag={drag} active={robot.active} bad={robot.running ? undefined : end.problem && end.line} />
      </Editor>
    </div>
  )
}
