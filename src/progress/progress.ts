export type Status = 'done' | 'skipped'
export type Progress = { results: Record<string, Status> }

export const EMPTY: Progress = { results: {} }

export const finish = (p: Progress, id: string): Progress => ({ results: { ...p.results, [id]: 'done' } })

export const skip = (p: Progress, id: string): Progress =>
  p.results[id] ? p : { results: { ...p.results, [id]: 'skipped' } }

/** Used by the monitor screen. Clearing also forgets that it was skipped. */
export function mark(p: Progress, ids: string[], done: boolean): Progress {
  const results = { ...p.results }
  for (const id of ids) {
    if (done) results[id] = 'done'
    else delete results[id]
  }
  return { results }
}

export const doneCount = (p: Progress, ids: string[]) => ids.filter((id) => p.results[id] === 'done').length

/** Where the trail points: the first challenge not tried, then the first one skipped, or -1 when all are done. */
export function nextStep(p: Progress, ids: string[]): number {
  const fresh = ids.findIndex((id) => !p.results[id])
  return fresh >= 0 ? fresh : ids.findIndex((id) => p.results[id] !== 'done')
}

const isStatus = (s: unknown): s is Status => s === 'done' || s === 'skipped'

export function parse(raw: string | null): Progress {
  try {
    const { results } = JSON.parse(raw ?? '') as Partial<Progress>
    if (typeof results !== 'object' || results === null || !Object.values(results).every(isStatus)) return EMPTY
    return { results }
  } catch {
    return EMPTY
  }
}
