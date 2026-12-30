import { distance, holesOf, HOLES, isPin, nearestHole, netOf, PITCH, positionOf, type Hole, type Layout, type Point } from './board'
import { isResistor, type Part, type PartKind } from './circuit'

export type Stock = Partial<Record<PartKind, number>>
export type Problem = 'nowhere' | 'taken' | 'far' | 'arduino'
/** The bench after a move, or why the move was not possible. */
export type Move = { parts: Part[]; id: string } | { problem: Problem }

/** Where the legs of a new part are, seen from its first leg. */
const LEGS: Record<PartKind, Point[]> = {
  wire: [{ x: 0, y: 0 }],
  'led-red': [{ x: 0, y: 0 }, { x: PITCH, y: 0 }],
  'led-yellow': [{ x: 0, y: 0 }, { x: PITCH, y: 0 }],
  'led-green': [{ x: 0, y: 0 }, { x: PITCH, y: 0 }],
  r220: [{ x: 0, y: 0 }, { x: 6 * PITCH, y: 0 }],
  r22: [{ x: 0, y: 0 }, { x: 6 * PITCH, y: 0 }],
  r10k: [{ x: 0, y: 0 }, { x: 6 * PITCH, y: 0 }],
  buzzer: [{ x: 0, y: 0 }, { x: 2 * PITCH, y: 0 }],
  button: [{ x: 0, y: 0 }, { x: 2 * PITCH, y: 0 }, { x: 0, y: 2 * PITCH }, { x: 2 * PITCH, y: 2 * PITCH }],
}
export const legsOf = (kind: PartKind) => LEGS[kind]
/** How far apart the two legs can bend. */
const reachOf = (kind: PartKind) => (kind === 'wire' ? Infinity : isResistor(kind) ? 9.5 * PITCH : 6.5 * PITCH)

/** A finger lands within this distance of the hole it wanted. */
const SNAP = 15
const FIT = 34

const isTaken = (parts: Part[], hole: Hole, except?: string) => parts.some((p) => p.id !== except && p.legs.includes(hole))
const shapeOf = (part: Part, layout: Layout) => {
  const first = positionOf(part.legs[0]!, layout)
  return part.legs.map((h) => ({ x: positionOf(h!, layout).x - first.x, y: positionOf(h!, layout).y - first.y }))
}

/** The closest place where every leg finds a free breadboard hole. */
function fit(parts: Part[], shapes: Point[][], point: Point, layout: Layout, except?: string): Hole[] | null {
  const options = HOLES.filter((h) => !isPin(h) && !isTaken(parts, h, except))
    .map((hole) => ({ hole, from: distance(positionOf(hole, layout), point) }))
    .filter((o) => o.from <= FIT)
    .sort((a, b) => a.from - b.from)
  for (const { hole } of options) {
    const first = positionOf(hole, layout)
    for (const shape of shapes) {
      const legs = shape.map(({ x, y }) => nearestHole({ x: first.x + x, y: first.y + y }, layout, 2))
      if (legs.every((h) => h && !isPin(h) && !isTaken(parts, h, except))) return legs as Hole[]
    }
  }
  return null
}

function place(parts: Part[], part: Part, shapes: Point[][], point: Point, layout: Layout): Move {
  const hole = nearestHole(point, layout, FIT)
  if (hole && isPin(hole)) return { problem: 'arduino' }
  const legs = fit(parts, shapes, point, layout, part.id)
  if (!legs) return { problem: hole ? 'taken' : 'nowhere' }
  return { parts: [...parts.filter((p) => p.id !== part.id), { ...part, legs }], id: part.id }
}

function freeId(parts: Part[], kind: PartKind) {
  let n = 1
  while (parts.some((p) => p.id === `${kind}-${n}`)) n++
  return `${kind}-${n}`
}

export function add(parts: Part[], kind: PartKind, point: Point, layout: Layout): Move {
  const id = freeId(parts, kind)
  if (kind === 'wire') return moveEnd([...parts, { id, kind, legs: [null, null] }], id, 0, point, layout)
  // Where there is no room on the right, the part turns to the left.
  const turned = LEGS[kind].map(({ x, y }) => ({ x: -x, y }))
  return place(parts, { id, kind, legs: [] }, [LEGS[kind], turned], point, layout)
}

/** Moves the whole part, keeping its shape. The point is where its first leg goes. */
export function movePart(parts: Part[], id: string, point: Point, layout: Layout): Move {
  const part = parts.find((p) => p.id === id)!
  return place(parts, part, [shapeOf(part, layout)], point, layout)
}

export function moveEnd(parts: Part[], id: string, leg: number, point: Point, layout: Layout): Move {
  const part = parts.find((p) => p.id === id)!
  const wanted = nearestHole(point, layout, SNAP)
  if (!wanted) return { problem: 'nowhere' }
  if (part.kind !== 'wire' && isPin(wanted)) return { problem: 'arduino' }
  if (part.legs.includes(wanted) && part.legs[leg] !== wanted) return { parts: flip(parts, id), id }
  // The other holes of the same strip do the same job as a taken one.
  const hole = isTaken(parts, wanted)
    ? part.legs[leg] === wanted
      ? wanted
      : holesOf(netOf(wanted))
          .filter((h) => !isPin(h) && !isTaken(parts, h) && distance(positionOf(h, layout), point) < 5 * PITCH)
          .sort((a, b) => distance(positionOf(a, layout), point) - distance(positionOf(b, layout), point))[0]
    : wanted
  if (!hole) return { problem: 'taken' }
  const other = part.legs[1 - leg]
  if (other && distance(positionOf(other, layout), positionOf(hole, layout)) > reachOf(part.kind)) return { problem: 'far' }
  const legs = part.legs.map((h, i) => (i === leg ? hole : h))
  return { parts: [...parts.filter((p) => p.id !== id), { ...part, legs }], id }
}

export const flip = (parts: Part[], id: string) => parts.map((p) => (p.id === id ? { ...p, legs: [...p.legs].reverse() } : p))
export const remove = (parts: Part[], id: string) => parts.filter((p) => p.id !== id)

/** What the tray still has, in the order of the stock. */
export const left = (stock: Stock, parts: Part[]) =>
  (Object.entries(stock) as [PartKind, number][]).map(([kind, total]) => [kind, total - parts.filter((p) => p.kind === kind).length] as const)
