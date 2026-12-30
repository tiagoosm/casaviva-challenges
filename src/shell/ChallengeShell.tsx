import { useRef, useState } from 'react'
import type { Challenge } from '../challenges/types'
import { pointsFor } from '../progress/progress'
import { Heading } from './Heading'

const HINT_AFTER = 2
const SKIP_AFTER = 3

type Props = { challenge: Challenge; back: string; next: string; onFinish(errors: number): void; onSkip(): void }

export function ChallengeShell({ challenge, back, next, onFinish, onSkip }: Props) {
  const [errors, setErrors] = useState(0)
  const [message, setMessage] = useState('')
  const [hint, setHint] = useState(false)
  const [solved, setSolved] = useState(false)
  const finished = useRef(false) // two quick correct moves must not finish twice

  function solve() {
    if (finished.current) return
    finished.current = true
    setSolved(true)
    onFinish(errors)
  }
  function fail(text: string) {
    if (finished.current) return
    setErrors((n) => n + 1)
    setMessage(text)
  }

  return (
    <main className="flex flex-1 flex-col">
      <Heading title={challenge.title} command={challenge.command} back={back} />
      <div className="flex min-h-[430px] flex-1 px-1.5 sm:px-6">
        <challenge.Component onError={fail} say={setMessage} onSolved={solve} />
      </div>
      <div className={`sticky bottom-0 z-30 mt-2 flex min-h-[72px] flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2 sm:px-6 ${solved ? 'bg-sheet' : 'bg-mat-edge text-white'}`}>
        <p aria-live="polite" className="min-w-0 flex-1 basis-56 leading-snug sm:text-lg">
          {solved ? challenge.explanation : hint ? <><strong>Dica:</strong> {challenge.hint}</> : message}
        </p>
        {solved ? (
          <>
            <strong className="wake text-xl text-go">+{pointsFor(errors)} pontos</strong>
            <a href={next} className="btn btn-main">Próximo</a>
          </>
        ) : (
          <>
            {errors >= HINT_AFTER && <button type="button" className="btn btn-main" onClick={() => setHint(!hint)}>{hint ? 'Fechar dica' : 'Dica'}</button>}
            {errors >= SKIP_AFTER && <a href={next} className="btn btn-quiet" onClick={onSkip}>Pular</a>}
          </>
        )}
      </div>
    </main>
  )
}
