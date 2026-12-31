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
export type Challenge = {
  id: string
  title: string
  icon: IconName
  /** What the idea is, read before playing. It must not give the answer away. */
  intro: { title: string; text: string }
  command: string
  hint: string
  /** Two or three words shown when it is solved, above the explanation. */
  solved: string
  explanation: string
  Component: ComponentType<ChallengeProps>
}
export type Category = {
  id: string
  title: string
  /** One sentence about the subject, shown on the category screen. */
  about: string
  steps: Challenge[]
}
