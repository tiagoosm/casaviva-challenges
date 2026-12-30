import { useEffect, useState } from 'react'
import { secondsLeft, type Progress } from '../progress/progress'

export function useSecondsLeft(progress: Progress) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    if (progress.startedAt === null) return
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [progress.startedAt])
  return secondsLeft(progress, now)
}

export function Clock({ progress }: { progress: Progress }) {
  const left = useSecondsLeft(progress)
  const text = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`
  return <span role="timer" aria-label="Tempo que falta" className="text-xl font-bold text-mut tabular-nums">{text}</span>
}
