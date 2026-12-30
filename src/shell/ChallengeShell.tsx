import { useRef, useState, type ReactNode } from 'react'
import type { Challenge } from '../challenges/types'
import { Icon } from '../ui/Icon'
import { useScreenTitle } from './useScreenTitle'

const HINT_AFTER = 2
const SKIP_AFTER = 3

type Props = { challenge: Challenge; back: string; clock: ReactNode; onFinish(): void; onSkip(): void }
type Message = { text: string; wrong: boolean; count: number }

export function ChallengeShell({ challenge, back, clock, onFinish, onSkip }: Props) {
  const [errors, setErrors] = useState(0)
  const [message, setMessage] = useState<Message>({ text: '', wrong: false, count: 0 })
  const [hint, setHint] = useState(false)
  const [part, setPart] = useState(0)
  const [solved, setSolved] = useState(false)
  const finished = useRef(false) // two quick correct moves must not finish twice
  const title = useScreenTitle(challenge.id)

  function show(text: string, wrong: boolean) {
    setHint(false)
    setMessage((m) => ({ text, wrong, count: m.count + 1 }))
  }
  function solve() {
    if (finished.current) return
    finished.current = true
    setSolved(true)
    onFinish()
  }
  function fail(text: string) {
    if (finished.current) return
    setErrors((n) => n + 1)
    show(text, true)
  }

  const [mood, heading, text] = solved
    ? ['good', challenge.solved, challenge.explanation]
    : hint
      ? ['quiet', 'Dica', challenge.hint]
      : [message.wrong ? 'wrong' : 'quiet', message.wrong ? 'Ainda não' : '', message.text]

  return (
    <main className="flex flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-3 pt-2 sm:gap-5 sm:px-6 sm:pt-3">
        <a href={back} aria-label="Voltar" className="press grid size-11 shrink-0 place-items-center text-mut"><Icon name="x" className="w-7" /></a>
        <div className="bar" role="progressbar" aria-label="Quanto falta" aria-valuenow={Math.round((solved ? 1 : part) * 100)}>
          <i style={{ transform: `scaleX(${solved ? 1 : Math.max(0.05, part)})` }} />
        </div>
        {clock}
      </div>
      <h1 ref={title} tabIndex={-1} className="mx-auto w-full max-w-6xl px-4 pt-1 pb-2 text-2xl leading-tight font-extrabold sm:px-8 sm:text-3xl">{challenge.command}</h1>
      <div className="mx-auto flex min-h-[430px] w-full max-w-6xl flex-1 px-2 sm:px-8">
        <challenge.Component onError={fail} say={(t) => finished.current || show(t, false)} onProgress={setPart} onSolved={solve} />
      </div>
      <div className="sheet" data-mood={mood}>
        <div key={`${mood}${message.count}`} className="sheet-in">
          <p aria-live="polite" className="min-w-0 flex-1 basis-56 text-lg leading-snug font-medium">
            {heading && <strong className="sheet-title">{heading}</strong>}
            {text}
          </p>
          {solved ? (
            <a href={back} className="btn btn-main max-sm:w-full">Continuar</a>
          ) : (
            <>
              {errors >= HINT_AFTER && <button type="button" className="btn btn-main" onClick={() => setHint(!hint)}>{hint ? 'Fechar dica' : 'Dica'}</button>}
              {errors >= SKIP_AFTER && <a href={back} className="btn btn-quiet" onClick={onSkip}>Pular</a>}
            </>
          )}
        </div>
      </div>
    </main>
  )
}
