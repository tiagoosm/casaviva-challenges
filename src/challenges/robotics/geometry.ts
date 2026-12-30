import { BOTTOM_PINS, distance, isPin, PLACES, positionOf, type Hole, type Layout, type Point } from './board'
import { isLed, isResistor, type Part, type Result, type Step } from './circuit'

/** A part with the exact place of each leg, which can be in mid-air while it is being moved. */
export type Drawn = { part: Part; points: Point[] }

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

export function drawn(part: Part, layout: Layout): Drawn {
  const points = part.legs.map((hole, leg) => {
    if (hole) return positionOf(hole, layout)
    // A loose end rests in the space between the two boards, clearly out of any hole.
    const other = part.legs[1 - leg]
    const near = other ? positionOf(other, layout) : { x: 0, y: 0 }
    const { bread } = PLACES[layout]
    return layout === 'wide' ? { x: bread.x - 21, y: clamp(near.y, 90, 250) } : { x: clamp(near.x + 24, 20, 350), y: bread.y + 287 }
  })
  return { part, points }
}

/** Which way a wire leaves its hole: up, down, or straight to the other end. */
function lean(hole: Hole | null, other: Hole | null, layout: Layout): number {
  if (!hole) return 0
  if (isPin(hole)) return BOTTOM_PINS.includes(hole) ? 1 : -1
  if (layout === 'tall') return other && isPin(other) ? 1 : -1
  return other && BOTTOM_PINS.includes(other) ? 1 : -1
}

export function wireCurve({ part, points: [a, b] }: Drawn, layout: Layout): [Point, Point, Point, Point] {
  const [from, to] = part.legs
  const far = distance(a, b)
  const between = !(from && isPin(from)) && !(to && isPin(to))
  const lift = between ? 12 + far * 0.3 : layout === 'wide' ? 26 + far * 0.13 : 10 + far * 0.4
  return [a, { x: a.x, y: a.y + lean(from, to, layout) * lift }, { x: b.x, y: b.y + lean(to, from, layout) * lift }, b]
}
export const curveAt = ([a, b, c, d]: Point[], t: number): Point => {
  const mix = (k: 'x' | 'y') => (1 - t) ** 3 * a[k] + 3 * (1 - t) ** 2 * t * b[k] + 3 * (1 - t) * t * t * c[k] + t ** 3 * d[k]
  return { x: mix('x'), y: mix('y') }
}
const xy = ({ x, y }: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`
export const curvePath = ([a, b, c, d]: Point[]) => `M${xy(a)}C${xy(b)} ${xy(c)} ${xy(d)}`

const middle = (points: Point[]) => ({
  x: points.reduce((s, p) => s + p.x, 0) / points.length,
  y: points.reduce((s, p) => s + p.y, 0) / points.length,
})
/** Where the legs enter the body of an LED or a buzzer, which stands above its holes. */
export const standOf = (points: Point[]) => ({ x: middle(points).x, y: Math.min(...points.map((p) => p.y)) - 18 })
/** The side of the + leg: -1 for left. */
export const plusSide = ([plus, minus]: Point[]) => (plus.x > minus.x ? 1 : -1)

const RESISTOR = 25
export function resistorBody([a, b]: Point[]) {
  const far = distance(a, b) || 1
  const [ux, uy] = [(b.x - a.x) / far, (b.y - a.y) / far]
  // Legs too close for the body to lie between them: it stands aside and the legs bend.
  const aside = far < RESISTOR * 2 + 8 ? 15 : 0
  const centre = { x: middle([a, b]).x + Math.abs(uy) * aside, y: middle([a, b]).y - Math.abs(ux) * aside }
  const tip = (side: number) => ({ x: centre.x + ux * RESISTOR * side, y: centre.y + uy * RESISTOR * side })
  return { centre, angle: (Math.atan2(uy, ux) * 180) / Math.PI, tips: [tip(-1), tip(1)] }
}

/** The part of the drawing a finger expects to touch. */
export function bodyCentre({ part, points }: Drawn): Point {
  if (isLed(part.kind)) return { x: standOf(points).x, y: standOf(points).y - 23 }
  if (part.kind === 'buzzer') return { x: standOf(points).x, y: standOf(points).y - 20 }
  if (part.kind === 'button') return middle(points)
  return resistorBody(points).centre
}

export type Hit = { id: string; leg: number | null }
/** What is under a finger. `reach` is the slack around ends, in bench units. */
export function hitTest(parts: Drawn[], point: Point, reach: number, layout: Layout): Hit | null {
  let best: Hit | null = null
  let bestDistance = reach
  const consider = (d: number, id: string, leg: number | null) => {
    if (d < bestDistance) [best, bestDistance] = [{ id, leg }, d]
  }
  for (const one of parts) {
    const { part, points } = one
    if (part.kind === 'wire') {
      const curve = wireCurve(one, layout)
      for (let i = 1; i < 24; i++) consider(distance(curveAt(curve, i / 24), point) + 5, part.id, i < 12 ? 0 : 1)
    }
    if (part.kind !== 'button') points.forEach((p, leg) => consider(distance(p, point), part.id, leg))
    if (part.kind === 'wire') continue
    const size = part.kind === 'button' ? 20 : isResistor(part.kind) ? 10 : 23
    const centres = isResistor(part.kind) ? [bodyCentre(one), ...resistorBody(points).tips] : [bodyCentre(one)]
    for (const c of centres) consider(Math.max(0, distance(c, point) - size) + 2, part.id, null)
  }
  return best
}

function stepPath({ part, from, to }: Step, all: Drawn[], layout: Layout): string {
  const one = all.find((d) => d.part.id === part.id)!
  const [a, b] = [one.points[from], one.points[to]]
  if (part.kind === 'wire') {
    const curve = wireCurve(one, layout)
    const [, c1, c2] = from === 0 ? curve : [...curve].reverse()
    return `L${xy(a)}C${xy(c1)} ${xy(c2)} ${xy(b)}`
  }
  if (part.kind === 'button') return `L${xy(a)}L${xy(b)}`
  if (isResistor(part.kind)) {
    const { tips } = resistorBody(one.points)
    return `L${xy(a)}L${xy(tips[from])}L${xy(tips[to])}L${xy(b)}`
  }
  const { x, y } = standOf(one.points)
  const side = plusSide(one.points) * 7
  return `L${xy(a)}L${x + side} ${y}V${y - 18}H${x - side}V${y}L${xy(b)}`
}

/** The whole way of the current as one line, ending where it stops. */
export function currentPath({ load, path, stop }: Result, all: Drawn[], layout: Layout): string {
  let line = `M${xy(positionOf(load.pin, layout))}` + path.map((step) => stepPath(step, all, layout)).join('')
  if (stop && 'part' in stop.at && stop.at.leg !== undefined) {
    const { part: id, leg } = stop.at
    line += stepPath({ part: all.find((d) => d.part.id === id)!.part, from: 1 - leg, to: leg }, all, layout)
  }
  return line
}

export function stopPoint({ stop }: Result, all: Drawn[], layout: Layout): Point | null {
  if (!stop) return null
  if ('hole' in stop.at) return positionOf(stop.at.hole, layout)
  const { part: id, leg } = stop.at
  const one = all.find((d) => d.part.id === id)!
  if (leg !== undefined) return one.points[leg]
  // Beside the part, so that the part itself can still be seen.
  const { x, y } = bodyCentre(one)
  return { x: x + 24, y: y - 16 }
}
