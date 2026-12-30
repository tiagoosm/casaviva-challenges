import type { Line } from './robot'

const inside = <C extends string>(line: Line<C>) => ('body' in line ? line.body : [])

/**
 * Moves a line to the place of another. Between the list and the inside of an `if`
 * the two lines trade places, so an `if` is never left empty.
 * Returns the same list when the move makes no sense.
 */
export function move<C extends string>(lines: Line<C>[], piece: string, target: string): Line<C>[] {
  if (piece === target) return lines
  const at = (id: string) => lines.findIndex((l) => l.id === id)
  const from = at(piece)
  const to = at(target)
  if (from >= 0 && to >= 0) {
    const next = lines.filter((l) => l.id !== piece)
    next.splice(to, 0, lines[from])
    return next
  }
  const all = lines.flatMap((l) => [l, ...inside(l)])
  const a = all.find((l) => l.id === piece)
  const b = all.find((l) => l.id === target)
  if (!a || !b || 'body' in a || 'body' in b) return lines
  const trade = (l: Line<C>): Line<C> => (l === a ? b : l === b ? a : 'body' in l ? { ...l, body: l.body.map(trade) } : l)
  return lines.map(trade)
}
