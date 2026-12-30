import type { ComponentType } from 'react'
import type { IconName } from '../ui/Icon'

export type ChallengeProps = {
  /** A wrong move: counts as an error and shows what happened. */
  onError(message: string): void
  /** Information only, never counts. */
  say(message: string): void
  /** How much of the challenge is ready, from 0 to 1. */
  onProgress(part: number): void
  /** The challenge moved to a second part with its own command. */
  onStage(stage: { command: string; hint: string }): void
  onSolved(): void
}
/** A stop on the trail. Without a component it is still being built. */
export type Step = { id: string; title: string; icon: IconName }
export type Challenge = Step & {
  command: string
  hint: string
  /** Two or three words shown when it is solved, above the explanation. */
  solved: string
  explanation: string
  Component: ComponentType<ChallengeProps>
}
export type Category = { id: string; title: string; steps: (Step | Challenge)[] }

export const isPlayable = (step: Step | Challenge): step is Challenge => 'Component' in step
