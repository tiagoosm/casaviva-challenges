/** Every hole of the Arduino and of the breadboard: where it is and what it is joined to inside. */
export type Point = { x: number; y: number }
export type Hole = string
export type Layout = 'wide' | 'tall'

export const COLUMNS = 24
export const PITCH = 14
export const ROWS: Record<string, number> = { a: 62, b: 76, c: 90, d: 104, e: 118, f: 146, g: 160, h: 174, i: 188, j: 202 }
export const RAILS: Record<string, number> = { 't+': 19, 't-': 33, 'b+': 235, 'b-': 249 }
export const BREAD = { width: 370, height: 266 }
export const UNO = { width: 378, height: 256 }
export const columnX = (column: number) => 24 + (column - 1) * PITCH

export const TOP_PINS = ['AREF', 'GND1', '13', '12', '11', '10', '9', '8', '7', '6', '5', '4', '3', '2', '1', '0']
export const BOTTOM_PINS = ['RESET', '3V3', '5V', 'GND2', 'GND3', 'VIN', 'A0', 'A1', 'A2', 'A3', 'A4', 'A5']
export const topPinX = (i: number) => 120 + i * PITCH + (i > 7 ? 8 : 0)
export const bottomPinX = (i: number) => 165 + i * PITCH + (i > 5 ? 16 : 0)

const pins = new Map<Hole, Point>([
  ...TOP_PINS.map((name, i) => [name, { x: topPinX(i), y: 50 }] as const),
  ...BOTTOM_PINS.map((name, i) => [name, { x: bottomPinX(i), y: 242 }] as const),
])
const bread = new Map<Hole, Point>()
for (let c = 1; c <= COLUMNS; c++) {
  for (const row in ROWS) bread.set(`${row}${c}`, { x: columnX(c), y: ROWS[row] })
  if (c % 6) for (const rail in RAILS) bread.set(`${rail}${c}`, { x: columnX(c), y: RAILS[rail] })
}
export const HOLES: Hole[] = [...bread.keys(), ...pins.keys()]
export const isPin = (hole: Hole) => pins.has(hole)

/** Where each board sits. On a phone the breadboard goes on top, next to the numbered pins of the Arduino. */
export const PLACES = {
  wide: { uno: { x: 0, y: 32 }, bread: { x: 420, y: 32 }, world: { x: -4, y: -2, width: 800, height: 326 } },
  tall: { uno: { x: 0, y: 290 }, bread: { x: 4, y: 28 }, world: { x: -4, y: 0, width: 386, height: 560 } },
}
/** The part of the tall bench where almost everything happens. */
export const TALL_WORK = { x: -4, y: 4, width: 386, height: 402 }

export function positionOf(hole: Hole, layout: Layout): Point {
  const place = PLACES[layout]
  const pin = pins.get(hole)
  const { x, y } = pin ?? bread.get(hole)!
  const origin = pin ? place.uno : place.bread
  return { x: x + origin.x, y: y + origin.y }
}

/** The name of the metal strip under a hole. Holes with the same name are joined. */
export function netOf(hole: Hole): string {
  if (isPin(hole)) return hole.startsWith('GND') ? 'GND' : hole
  const rail = hole.slice(0, 2)
  if (rail in RAILS) return rail
  return `${hole[0] <= 'e' ? 'top' : 'bottom'}${hole.slice(1)}`
}
export const holesOf = (net: string) => HOLES.filter((hole) => netOf(hole) === net)

export const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)

export function nearestHole(point: Point, layout: Layout, reach: number): Hole | null {
  let best: Hole | null = null
  let bestDistance = reach
  for (const hole of HOLES) {
    const d = distance(positionOf(hole, layout), point)
    if (d <= bestDistance) [best, bestDistance] = [hole, d]
  }
  return best
}

const ARROWS: Record<string, Point> = { ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 }, ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 } }
/** The next hole in the direction of an arrow key, preferring the same row or column. */
export function neighbour(hole: Hole, key: string, layout: Layout): Hole {
  const arrow = ARROWS[key]
  const from = positionOf(hole, layout)
  let best = hole
  let bestCost = Infinity
  for (const other of HOLES) {
    const to = positionOf(other, layout)
    const along = (to.x - from.x) * arrow.x + (to.y - from.y) * arrow.y
    const across = Math.abs((to.x - from.x) * arrow.y) + Math.abs((to.y - from.y) * arrow.x)
    if (along > 1 && along + across * 3 < bestCost) [best, bestCost] = [other, along + across * 3]
  }
  return best
}

const RAIL_NAMES: Record<string, string> = { 't+': 'linha vermelha de cima', 't-': 'linha azul de cima', 'b+': 'linha vermelha de baixo', 'b-': 'linha azul de baixo' }
export function holeName(hole: Hole): string {
  const net = netOf(hole)
  if (net === 'GND') return 'GND'
  if (isPin(hole)) return `pino ${hole}`
  return RAIL_NAMES[net] ?? `furo ${hole}`
}
