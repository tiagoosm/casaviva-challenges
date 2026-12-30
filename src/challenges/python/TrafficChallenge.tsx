import { useState } from 'react'
import { useDrag } from '../../drag/useDrag'
import type { ChallengeProps } from '../types'
import { move } from './editing'
import { Editor, Lines } from './Editor'
import { Street } from './Street'
import { runStreet, STREET_LINES, STREET_START, type StreetLine, type StreetStep } from './traffic'
import { usePlayer } from './usePlayer'

export function TrafficChallenge({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [lines, setLines] = useState(STREET_LINES)
  const player = usePlayer<StreetStep>((steps) => {
    const { problem } = steps.at(-1)!
    if (!problem) return onSolved()
    onProgress((steps.length - 1) / STREET_LINES.length)
    onError(problem)
  }, 950)
  const drag = useDrag((piece, target) => {
    const next = move(lines, piece, target)
    if (next === lines) return say('A linha já está aí. Escolha outro lugar.')
    player.stop()
    setLines(next as StreetLine[])
  })
  const now = player.shown.at(-1) ?? STREET_START
  const over = !player.running && player.shown.length > 0
  return (
    <div className="py-work">
      <div className="py-scene"><Street now={now} pace={player.pace} playing={player.shown.length > 0} done={over && !now.problem} /></div>
      <Editor file="semaforo.py" running={player.running} onRun={() => player.play(runStreet(lines))} onStop={player.stop}>
        <Lines lines={lines} drag={drag} active={player.running ? now.line : undefined} bad={over && now.problem ? now.line : undefined} />
      </Editor>
    </div>
  )
}
