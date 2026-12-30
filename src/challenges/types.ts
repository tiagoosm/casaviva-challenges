import type { ComponentType } from 'react'

export type ChallengeProps = {
  /** A wrong move: counts as an error and shows what happened. */
  onError(message: string): void
  /** Information only, never counts. */
  say(message: string): void
  onSolved(): void
}
export type Challenge = {
  id: string
  title: string
  command: string
  hint: string
  explanation: string
  Component: ComponentType<ChallengeProps>
}
export type MenuProps = { challenges: Challenge[]; isDone(id: string): boolean; onOpen(index: number): void }
export type Category = {
  id: string
  title: string
  Art: ComponentType<{ lit: number }>
  challenges: Challenge[]
  /** The category's own scene, where its challenges are opened. */
  Menu?: ComponentType<MenuProps>
}
