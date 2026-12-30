export type Status = 'done' | 'skipped'
export type Progress = { results: Record<string, Status>; startedAt: number | null }

export const EMPTY: Progress = { results: {}, startedAt: null }
export const TOTAL_SECONDS = 55 * 60

export const finish = (p: Progress, id: string): Progress => ({ ...p, results: { ...p.results, [id]: 'done' } })

export const skip = (p: Progress, id: string): Progress =>
  p.results[id] ? p : { ...p, results: { ...p.results, [id]: 'skipped' } }

/** Used by the monitor screen. Clearing also forgets that it was skipped. */
export function mark(p: Progress, ids: string[], done: boolean): Progress {
  const results = { ...p.results }
  for (const id of ids) {
    if (done) results[id] = 'done'
    else delete results[id]
  }
  return { ...p, results }
}

export const doneCount = (p: Progress, ids: string[]) => ids.filter((id) => p.results[id] === 'done').length

/** Where the trail points: the first challenge not tried, then the first one skipped, or -1 when all are done. */
export function nextStep(p: Progress, ids: string[]): number {
  const fresh = ids.findIndex((id) => !p.results[id])
  return fresh >= 0 ? fresh : ids.findIndex((id) => p.results[id] !== 'done')
}

export function secondsLeft(p: Progress, now: number): number {
  if (p.startedAt === null) return TOTAL_SECONDS
  // A computer clock can jump backwards, so the elapsed time is never negative.
  const elapsed = Math.max(0, Math.floor((now - p.startedAt) / 1000))
  return Math.max(0, TOTAL_SECONDS - elapsed)
}

const isStatus = (s: unknown): s is Status => s === 'done' || s === 'skipped'

export function parse(raw: string | null): Progress {
  try {
    const { results, startedAt } = JSON.parse(raw ?? '') as Partial<Progress>
    if (typeof results !== 'object' || results === null || !Object.values(results).every(isStatus)) return EMPTY
    return { results, startedAt: typeof startedAt === 'number' ? startedAt : null }
  } catch {
    return EMPTY
  }
}
