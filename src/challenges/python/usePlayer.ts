import { useEffect, useRef, useState } from 'react'

const GET_READY_MS = 180
const TOTAL_MS = 3800

/** Shows the steps of a run one by one. `at` is -1 while the scene goes back to its start. */
export function usePlayer<S>(onEnd: (steps: S[]) => void, slowest = 480) {
  const [film, setFilm] = useState<{ steps: S[]; at: number; running: boolean } | null>(null)
  const end = useRef(onEnd)
  useEffect(() => void (end.current = onEnd))

  const pace = film ? Math.min(slowest, Math.max(200, TOTAL_MS / film.steps.length)) : slowest
  useEffect(() => {
    if (!film?.running) return
    const { steps, at } = film
    const timer = setTimeout(
      () => {
        if (at + 1 < steps.length) return setFilm({ steps, at: at + 1, running: true })
        setFilm({ steps, at, running: false })
        end.current(steps)
      },
      at < 0 ? GET_READY_MS : pace,
    )
    return () => clearTimeout(timer)
  }, [film, pace])

  return {
    play: (steps: S[]) => setFilm({ steps, at: -1, running: true }),
    stop: () => setFilm(null),
    running: film?.running ?? false,
    /** The steps already shown, the current one last. */
    shown: film ? film.steps.slice(0, film.at + 1) : [],
    pace,
  }
}
export type Player<S> = ReturnType<typeof usePlayer<S>>
