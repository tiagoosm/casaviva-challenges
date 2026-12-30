import { useEffect, useState } from 'react'
import { secondsLeft, total, type Progress } from '../progress/progress'

function Clock({ progress }: { progress: Progress }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    if (progress.startedAt === null) return
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [progress.startedAt])
  const left = secondsLeft(progress, now)
  const text = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`
  return <span role="timer" aria-label="Tempo que falta" className="font-mono text-lg font-bold">{text}</span>
}

export function TopBar({ progress }: { progress: Progress }) {
  return (
    <header className="flex min-h-14 items-center gap-5 bg-mat-edge px-3 text-white sm:px-6">
      {/* Brand slot: replace the text with <img src={logo} alt="Inatel cas@viva" className="h-9" /> when the official file arrives. */}
      <a href="#/" className="mr-auto flex min-h-11 items-center text-lg font-extrabold">Inatel cas@viva</a>
      <Clock progress={progress} />
      <span className="font-bold whitespace-nowrap">{total(progress)} pontos</span>
    </header>
  )
}
