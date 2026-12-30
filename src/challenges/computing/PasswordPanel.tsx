import { useEffect, useRef, useState } from 'react'
import { useDrag } from '../../drag/useDrag'
import { PIECES, strength, STRENGTH_LABEL, type Piece, type Strength } from './password'

const GUESSES = ['123456', 'senha', 'abc123', 'futebol', '111111', 'brasil', 'qwerty', 'ana2013', 'gatinho', '000000']
const SHACKLE: Record<Strength, number> = { instant: 5, days: 11, centuries: 19 }

function Padlock({ level, open, shaking }: { level: Strength; open: boolean; shaking: boolean }) {
  return (
    <svg viewBox="-6 -8 112 128" className={`h-28 sm:h-32 ${open ? 'lock-open' : ''} ${shaking ? 'lock-shake' : ''}`} role="img" aria-label={open ? 'Cadeado aberto' : 'Cadeado fechado'}>
      <path className="shackle" d="M26 60V36a24 24 0 0 1 48 0v24" fill="none" stroke="#8b9bb0" strokeWidth={SHACKLE[level]} />
      <rect x="8" y="56" width="84" height="60" rx="9" fill="#ffc53d" />
      <path d="M8 104h84v3a9 9 0 0 1-9 9H17a9 9 0 0 1-9-9Z" fill="#d79d14" />
      <path d="M16 63h68" stroke="#ffe08a" strokeWidth="3" strokeLinecap="round" />
      <path d="M50 73a8 8 0 0 1 4.5 14.600V101h-9V87.600A8 8 0 0 1 50 73Z" fill="#14233a" />
    </svg>
  )
}

type Props = { value: Piece[]; onChange(value: Piece[]): void; onTested(level: Strength): void }

export function PasswordPanel({ value, onChange, onTested }: Props) {
  const [guess, setGuess] = useState<string | null>(null)
  const [fell, setFell] = useState(false)
  const field = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setInterval>>(undefined)
  const level = strength(value)
  const testing = guess !== null

  useEffect(() => () => clearInterval(timer.current), [])

  function change(next: Piece[]) {
    if (testing) return
    setFell(false)
    onChange(next)
    field.current?.focus({ preventScroll: true }) // the piece just pressed is about to move away
  }
  const drag = useDrag((text) => {
    const piece = PIECES.find((p) => p.text === text)
    if (piece && !value.some((p) => p.text === text)) change([...value, piece])
  }, 'field')

  const idle = !testing && value.length > 0
  function test() {
    if (!idle) return
    let round = 0
    setFell(false)
    setGuess(GUESSES[0])
    timer.current = setInterval(() => {
      round += 1
      if (round < 16) return setGuess(GUESSES[round % GUESSES.length])
      clearInterval(timer.current)
      setGuess(null)
      setFell(level !== 'centuries')
      onTested(level)
    }, 80)
  }

  return (
    <div className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-[1fr_190px] sm:gap-5 sm:p-4">
      <div className="flex min-w-0 flex-col gap-3">
        <div>
          <p id="pw-label" className="mb-1 font-bold">Nova senha</p>
          <div ref={field} tabIndex={-1} role="group" {...drag.target('field')} aria-labelledby="pw-label" className="flex min-h-16 flex-wrap items-center gap-1 rounded-2xl border-[3px] border-line bg-white p-2 data-over:border-wire data-over:bg-[#fff6da]">
            {value.length === 0 && <span className="px-1 text-ink-soft">Coloque peças aqui</span>}
            {value.map((p) => (
              <button key={p.text} type="button" onClick={() => change(value.filter((v) => v !== p))} aria-label={`Tirar ${p.text}`} className="wake press flex min-h-11 items-center gap-2 rounded-xl bg-[#dbe7f5] px-3 font-mono text-lg font-bold">
                {p.text}
                <svg viewBox="0 0 12 12" width="11" aria-hidden="true"><path d="m2 2 8 8M10 2l-8 8" stroke="#46566d" strokeWidth="2" /></svg>
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {PIECES.filter((p) => !value.some((v) => v.text === p.text)).map((p) => (
            <button key={p.text} type="button" {...drag.piece(p.text)} className="tag">{p.text}</button>
          ))}
        </div>
        <p className="mt-auto text-base text-ink-soft">Aqui é só treino. Nunca use sua senha de verdade.</p>
      </div>
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#e4ebf3] p-3 sm:flex-col">
        <Padlock level={level} open={fell} shaking={testing} />
        <div className="flex flex-1 flex-col items-stretch gap-2 text-center sm:w-full sm:flex-none">
          <p className="font-bold" aria-live="polite">{value.length === 0 ? 'Sem senha' : STRENGTH_LABEL[level]}</p>
          <p className="h-8 rounded-lg bg-ink font-mono leading-8 text-wire" aria-hidden="true">{guess ?? (fell ? 'abriu' : '')}</p>
          <button type="button" className="btn px-4!" aria-disabled={!idle} onClick={test}>Tentar abrir</button>
        </div>
      </div>
    </div>
  )
}
