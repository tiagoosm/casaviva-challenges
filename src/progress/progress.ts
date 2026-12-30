export type Result = { points: number; status: 'done' | 'skipped' }
export type Progress = { results: Record<string, Result>; startedAt: number | null }

export const EMPTY: Progress = { results: {}, startedAt: null }
export const TOTAL_SECONDS = 55 * 60

export const pointsFor = (errors: number) => (errors === 0 ? 100 : errors === 1 ? 80 : 60)

export function finish(p: Progress, id: string, errors: number): Progress {
  const points = Math.max(pointsFor(errors), p.results[id]?.points ?? 0)
  return { ...p, results: { ...p.results, [id]: { points, status: 'done' } } }
}

export function skip(p: Progress, id: string): Progress {
  if (p.results[id]) return p
  return { ...p, results: { ...p.results, [id]: { points: 0, status: 'skipped' } } }
}

export const total = (p: Progress) => Object.values(p.results).reduce((sum, r) => sum + r.points, 0)

export const doneCount = (p: Progress, ids: string[]) => ids.filter((id) => p.results[id]?.status === 'done').length

export function secondsLeft(p: Progress, now: number): number {
  if (p.startedAt === null) return TOTAL_SECONDS
  // A computer clock can jump backwards, so the elapsed time is never negative.
  const elapsed = Math.max(0, Math.floor((now - p.startedAt) / 1000))
  return Math.max(0, TOTAL_SECONDS - elapsed)
}

const isResult = (r: unknown): r is Result => {
  const { points, status } = (r ?? {}) as Partial<Result>
  return typeof points === 'number' && (status === 'done' || status === 'skipped')
}

export function parse(raw: string | null): Progress {
  try {
    const { results, startedAt } = JSON.parse(raw ?? '') as Partial<Progress>
    if (typeof results !== 'object' || results === null || !Object.values(results).every(isResult)) return EMPTY
    return { results, startedAt: typeof startedAt === 'number' ? startedAt : null }
  } catch {
    return EMPTY
  }
}
