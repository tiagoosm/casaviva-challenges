import { useState } from 'react'
import type { ChallengeProps } from '../types'
import { START } from './cleanup'
import { Desktop, Window } from './desktop/Desktop'
import { strength, weakness, type Strength } from './password'
import { PasswordPanel } from './PasswordPanel'

const PART: Record<Strength, number> = { instant: 0, days: 0.4, centuries: 0.8 }

export function PasswordChallenge({ onError, onProgress, onSolved }: ChallengeProps) {
  const [value, setValue] = useState(START.password)
  return (
    <Desktop>
      <div className="flex h-full items-start justify-center p-2 sm:p-3">
        <Window title="Trocar senha" className="w-full max-w-2xl">
          <PasswordPanel value={value} onChange={(next) => {
              setValue(next)
              onProgress(PART[strength(next)])
            }} onTested={(level) => (level === 'centuries' ? onSolved() : onError(weakness(value)))} />
        </Window>
      </div>
    </Desktop>
  )
}
