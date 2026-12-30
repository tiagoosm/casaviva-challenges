import { useState } from 'react'
import type { ChallengeProps } from '../types'
import { START } from './cleanup'
import { Desktop, Window } from './desktop/Desktop'
import { weakness } from './password'
import { PasswordPanel } from './PasswordPanel'

export function PasswordChallenge({ onError, onSolved }: ChallengeProps) {
  const [value, setValue] = useState(START.password)
  return (
    <Desktop>
      <div className="flex h-full items-start justify-center p-2 sm:p-3">
        <Window title="Trocar senha" className="w-full max-w-2xl">
          <PasswordPanel value={value} onChange={setValue} onTested={(level) => (level === 'centuries' ? onSolved() : onError(weakness(value)))} />
        </Window>
      </div>
    </Desktop>
  )
}
