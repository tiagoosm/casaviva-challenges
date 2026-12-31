import { useEffect, useRef, useState } from 'react'
import type { Challenge, Intro } from '../challenges/types'
import { Icon } from '../ui/Icon'
import { useScreenTitle } from './useScreenTitle'

const HINT_AFTER = 2
const SKIP_AFTER = 3

type Props = { challenge: Challenge; back: string; next: string; onFinish(): void; onSkip(): void }
type Message = { text: string; wrong: boolean; count: number }

const Explanation = ({ intro }: { intro: Intro }) => (
  <>
    {intro.text}
    <ul className="points" data-code={intro.code}>
      {intro.points.map(([key, text, icon]) => (
        <li key={key}>
          <strong>{icon && <Icon name={icon} className="w-5" />}{key}</strong>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  </>
)

export function ChallengeShell({ challenge, back, next, onFinish, onSkip }: Props) {
  const [errors, setErrors] = useState(0)
  const [message, setMessage] = useState<Message>({ text: '', wrong: false, count: 0 })
  const [hint, setHint] = useState(false)
  const [intro, setIntro] = useState(true) // the idea comes before the scene can be touched
  const [started, setStarted] = useState(false)
  const [part, setPart] = useState(0)
  const [solved, setSolved] = useState(false)
  const finished = useRef(false) // two quick correct moves must not finish twice
  const [stage, setStage] = useState({ command: challenge.command, hint: challenge.hint })
  const title = useScreenTitle(stage.command)
  const forward = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    if (solved) forward.current?.focus({ preventScroll: true })
  }, [solved])

  function start() {
    setIntro(false)
    setStarted(true)
    title.current?.focus({ preventScroll: true })
  }
  function show(text: string, wrong: boolean) {
    setHint(false)
    setMessage((m) => ({ text, wrong, count: m.count + 1 }))
  }
  function progress(next: number) {
    // Getting it right clears the last mistake.
    if (next > part && message.wrong) show('', false)
    setPart(next)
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
    : intro
      ? ['intro', challenge.intro.title, <Explanation key="intro" intro={challenge.intro} />]
      : hint
        ? ['quiet', 'Dica', stage.hint]
        : [message.wrong ? 'wrong' : 'quiet', message.wrong ? 'Ainda não' : '', message.text]

  return (
    <main className="flex flex-1 flex-col">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-3 pt-2 sm:gap-5 sm:px-6 sm:pt-3">
        <a href={back} aria-label="Voltar" className="press grid size-11 shrink-0 place-items-center text-mut"><Icon name="x" className="w-7" /></a>
        <div className="bar" role="progressbar" aria-label="Quanto falta" aria-valuenow={Math.round((solved ? 1 : part) * 100)}>
          <i style={{ transform: `scaleX(${solved ? 1 : Math.max(0.05, part)})` }} />
        </div>
        {!intro && !solved && (
          <button type="button" aria-label="Ver a explicação" className="press grid size-11 shrink-0 place-items-center text-mut" onClick={() => setIntro(true)}><Icon name="question" className="w-8" /></button>
        )}
      </div>
      <h1 ref={title} tabIndex={-1} data-waiting={intro || undefined} className="mx-auto w-full max-w-6xl px-4 pt-1 pb-2 text-2xl leading-tight font-extrabold sm:px-8 sm:text-3xl">{stage.command}</h1>
      <p className="turn">Vire o celular em pé para ver tudo.</p>
      <div inert={intro} data-waiting={intro || undefined} className="mx-auto flex min-h-[430px] w-full max-w-6xl flex-1 px-2 sm:px-8">
        <challenge.Component onError={fail} say={(t) => finished.current || show(t, false)} onProgress={progress} onStage={setStage} onSolved={solve} />
      </div>
      <div className="sheet" data-mood={mood}>
        <div className="sheet-in">
          <div className="sheet-actions">
            {solved ? (
              <a ref={forward} href={next} aria-describedby="sheet-text" className="btn max-sm:w-full">Continuar</a>
            ) : intro ? (
              <button type="button" aria-describedby="sheet-text" className="btn max-sm:w-full" onClick={start}>{started ? 'Voltar ao jogo' : 'Começar'}</button>
            ) : (
              <>
                {errors >= HINT_AFTER && <button type="button" className="btn" onClick={() => setHint(!hint)}>{hint ? 'Fechar dica' : 'Dica'}</button>}
                {errors >= SKIP_AFTER && <a href={back} className="btn btn-quiet" onClick={onSkip}>Pular</a>}
              </>
            )}
          </div>
          {/* The live region stays; only what is inside changes, so screen readers read every message. */}
          <div id="sheet-text" aria-live="polite" className="min-w-0 flex-1 text-lg leading-snug font-medium">
            <div key={`${mood}${message.count}`} className="sheet-text">
              {heading && <strong className="sheet-title">{heading}</strong>}
              {text}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
