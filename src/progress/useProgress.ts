import { useCallback, useEffect, useState } from 'react'
import { EMPTY, finish, mark, parse, skip, type Progress } from './progress'

const KEY = 'casaviva-v1'

function load(): Progress {
  try {
    return parse(localStorage.getItem(KEY))
  } catch {
    return EMPTY // storage blocked by the browser: play without saving
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(progress))
    } catch {
      // same as above
    }
  }, [progress])

  return {
    progress,
    start: useCallback(() => setProgress((p) => (p.startedAt === null ? { ...p, startedAt: Date.now() } : p)), []),
    finish: useCallback((id: string) => setProgress((p) => finish(p, id)), []),
    skip: useCallback((id: string) => setProgress((p) => skip(p, id)), []),
    mark: useCallback((ids: string[], done: boolean) => setProgress((p) => mark(p, ids, done)), []),
    reset: useCallback(() => setProgress(EMPTY), []),
  }
}
