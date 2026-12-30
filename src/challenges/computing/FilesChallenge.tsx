import { useState } from 'react'
import type { ChallengeProps } from '../types'
import { Desktop } from './desktop/Desktop'
import { Filing } from './desktop/Filing'
import { FILES } from './files'

export function FilesChallenge({ onError, onSolved }: ChallengeProps) {
  const [filed, setFiled] = useState<string[]>([])
  return (
    <Desktop>
      <Filing
        files={FILES}
        filed={filed}
        onError={onError}
        onFiled={(id) => {
          setFiled([...filed, id])
          if (filed.length + 1 === FILES.length) onSolved()
        }}
      />
    </Desktop>
  )
}
