import { useState } from 'react'
import type { ChallengeProps } from '../types'
import { Desktop } from './desktop/Desktop'
import { useFiling } from './desktop/Filing'
import { FILES } from './files'

export function FilesChallenge({ onError, onProgress, onSolved }: ChallengeProps) {
  const [filed, setFiled] = useState<string[]>([])
  const { desk } = useFiling({
    files: FILES,
    filed,
    onError,
    onFiled(id) {
      setFiled([...filed, id])
      onProgress((filed.length + 1) / FILES.length)
      if (filed.length + 1 === FILES.length) onSolved()
    },
  })
  return <Desktop>{desk}</Desktop>
}
