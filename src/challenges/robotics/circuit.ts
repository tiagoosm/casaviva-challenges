import { isPin, netOf, RAILS, type Hole } from './board'

export type PartKind = 'wire' | 'led-red' | 'led-yellow' | 'led-green' | 'r220' | 'r22' | 'r10k' | 'button' | 'buzzer'
/**
 * Where each leg is, or null when it is loose. LED and buzzer: [+, −].
 * Button: [left, right, left, right]; pressing it joins left and right.
 */
export type Part = { id: string; kind: PartKind; legs: (Hole | null)[] }
/** What one Arduino pin has to drive. */
export type Load = { pin: Hole; kind: PartKind; resistor: boolean }
export type Step = { part: Part; from: number; to: number }
export type Reason =
  | 'empty-pin' | 'other-pin' | 'short' | 'joined' | 'loose' | 'missing' | 'open' | 'no-return' | 'wrong-return'
  | 'reversed' | 'same-strip' | 'skipped' | 'wrong-part' | 'no-resistor' | 'strong' | 'weak' | 'always-pressed' | 'power-short'
export type Place = { hole: Hole } | { part: string; leg?: number }
export type Result = { load: Load; path: Step[]; stop?: { reason: Reason; at: Place } }

const OHMS: Partial<Record<PartKind, number>> = { r22: 22, r220: 220, r10k: 10_000 }
export const isLed = (kind: PartKind) => kind.startsWith('led')
export const isResistor = (kind: PartKind) => kind in OHMS
const isPolar = (kind: PartKind) => isLed(kind) || kind === 'buzzer'
const crossesButton = ({ part, from, to }: Step) => part.kind === 'button' && from % 2 !== to % 2
/** Something that does work, not just a way through. */
const isLoad = (step: Step) => isPolar(step.part.kind) || crossesButton(step)
const isPlain = (step: Step) => !isLoad(step) && !isResistor(step.part.kind)

const legNet = (part: Part, leg: number) => (part.legs[leg] ? netOf(part.legs[leg]) : null)
const endHole = (path: Step[], start: Hole) => {
  const last = path.at(-1)
  return last ? last.part.legs[last.to]! : start
}

function conducts(step: Step, pressed: boolean) {
  if (isPolar(step.part.kind)) return step.from === 0
  return pressed || !crossesButton(step)
}

/** Every way the current can go from a net until it reaches GND or cannot go on. */
function walk(parts: Part[], start: string, pressed: boolean): Step[][] {
  const paths: Step[][] = []
  function go(net: string, path: Step[], seen: string[]) {
    let moved = false
    if (net !== 'GND')
      for (const part of parts)
        for (let from = 0; from < part.legs.length; from++)
          for (let to = 0; to < part.legs.length; to++) {
            const next = legNet(part, to)
            const step = { part, from, to }
            if (legNet(part, from) !== net || !next || seen.includes(next) || !conducts(step, pressed)) continue
            moved = true
            go(next, [...path, step], [...seen, next])
          }
    if (!moved) paths.push(path)
  }
  go(start, [], [start])
  return paths
}

const byLength = (a: Step[], b: Step[]) => a.length - b.length
const ohmsOf = (path: Step[]) => path.reduce((sum, { part }) => sum + (OHMS[part.kind] ?? 0), 0)

function checkLoad(parts: Part[], load: Load, pins: Hole[]): Result {
  const { pin, kind } = load
  const stop = (reason: Reason, at: Place, path: Step[] = []): Result => ({ load, path, stop: { reason, at } })
  const wires = parts.filter((p) => p.kind === 'wire')
  /** Whether wires alone join two nets. */
  const reaches = (a: string, b: string) => a === b || walk(wires, a, false).some((path) => path.some((s) => legNet(s.part, s.to) === b))
  const power = ['5V', '3V3', 'VIN'].find((p) => reaches(p, 'GND'))
  if (power) return stop('power-short', { hole: power })
  const holes = parts.flatMap((p) => p.legs)
  if (!holes.includes(pin)) {
    const stray = holes.find((h) => h && isPin(h) && netOf(h) !== 'GND' && !pins.includes(h))
    return stray ? stop('other-pin', { hole: stray }) : stop('empty-pin', { hole: pin })
  }

  const end = (path: Step[]) => netOf(endHole(path, pin))
  const isTarget = (step: Step) => step.part.kind === kind && isLoad(step)
  const isStranger = (step: Step) => isLoad(step) && !isTarget(step)
  const resting = walk(parts, pin, false).sort(byLength)
  const paths = kind === 'button' ? walk(parts, pin, true).sort(byLength) : resting

  const joined = resting.find((path) => path.every(isPlain) && end(path) !== pin && pins.includes(end(path)))
  if (joined) return stop('joined', { hole: end(joined) }, joined)
  const straight = resting.find((path) => end(path) === 'GND' && (kind === 'button' ? !path.some(isLoad) : path.every(isPlain)))
  if (straight) {
    const button = kind === 'button' && straight.find((s) => s.part.kind === 'button')
    return button ? stop('always-pressed', { part: button.part.id }, straight) : stop('short', { hole: endHole(straight, pin) }, straight)
  }

  const complete = paths.filter((path) => end(path) === 'GND')
  for (const path of complete) {
    const stranger = path.find(isStranger)
    if (stranger) return stop('wrong-part', { part: stranger.part.id }, path)
  }

  // Following the current: which nets does it touch, and through which path?
  const touched = new Map([[pin, [] as Step[]]])
  for (const path of paths) path.forEach((_, i) => {
    const part = path.slice(0, i + 1)
    if (part.some(isStranger)) return
    if (!touched.has(end(part))) touched.set(end(part), part)
  })
  // With both sides on GND nothing is left to push the current through the part.
  const isWorking = (step: Step) => isTarget(step) && !(isPolar(kind) && reaches(legNet(step.part, 0)!, 'GND'))
  /** Turned around, would this part be on a way from the pin to GND? */
  const turningHelps = (part: Part) => {
    const turned = { ...part, legs: [...part.legs].reverse() }
    return walk(parts.map((p) => (p === part ? turned : p)), pin, false).some((path) => end(path) === 'GND' && path.some((s) => s.part === turned && isWorking(s)))
  }
  const targets = parts.filter((p) => p.kind === kind)
  for (const part of targets) {
    const [plus, minus] = [legNet(part, 0), legNet(part, 1)]
    if (!plus || !minus) continue
    const way = touched.get(plus) ?? touched.get(minus)
    if (way && reaches(plus, minus)) return stop('same-strip', { part: part.id }, way)
    if (isPolar(kind) && !touched.has(plus) && touched.has(minus) && (!complete.length || turningHelps(part))) return stop('reversed', { part: part.id }, touched.get(minus))
  }

  const good = complete.filter((path) => path.some(isWorking))
  if (good.length) {
    const at = { part: good[0].find(isTarget)!.part.id }
    const ohms = good.map(ohmsOf)
    if (load.resistor && Math.min(...ohms) < 150) return stop(Math.min(...ohms) ? 'strong' : 'no-resistor', at, good[ohms.indexOf(Math.min(...ohms))])
    if (load.resistor && Math.min(...ohms) > 1500) return stop('weak', at, good[0])
    return { load, path: good[0] }
  }
  const skipped = complete.find((path) => !path.some(isTarget)) ?? complete[0]
  if (skipped) return stop('skipped', { hole: endHole(skipped, pin) }, skipped)

  // A dead end: show the longest useful way the current found.
  const passed = (path: Step[]) => path.some(isTarget)
  const enough = (path: Step[]) => passed(path) && (!load.resistor || ohmsOf(path) > 0)
  const rank = (path: Step[]) => (passed(path) ? 100 : 0) + (enough(path) ? 50 : 0) + path.length
  let path = [...paths].sort((a, b) => rank(b) - rank(a))[0]
  // From a shared rail the current would wander into the other branches, so the rail is where it stops.
  const rail = path.findIndex((_, i) => enough(path.slice(0, i + 1)) && end(path.slice(0, i + 1)) in RAILS)
  if (rail >= 0) path = path.slice(0, rail + 1)

  const stranger = path.find(isStranger)
  if (stranger) return stop('wrong-part', { part: stranger.part.id }, path)
  const last = endHole(path, pin)
  const loose = parts.find((p) => p.legs.includes(null) && p.legs.some((h) => h && netOf(h) === netOf(last)))
  if (loose) return stop('loose', { part: loose.id, leg: loose.legs.indexOf(null) }, path)
  if (isPin(last) && last !== pin) return stop('wrong-return', { hole: last }, path)
  if (passed(path)) return stop('no-return', { hole: last }, path)
  return stop(targets.length ? 'open' : 'missing', { hole: last }, path)
}

export const check = (parts: Part[], loads: Load[]): Result[] => {
  const pins = loads.map((l) => l.pin)
  return loads.map((load) => checkLoad(parts, load, pins))
}

/** Nets joined to the start by wires and resistors, ignoring any direction. */
function around(parts: Part[], start: string): Set<string> {
  return new Set([start, ...walk(parts.filter((p) => p.kind === 'wire' || isResistor(p.kind)), start, false).flatMap((path) => path.map((s) => legNet(s.part, s.to)!))])
}

const usedNets = (parts: Part[]) => [...new Set(parts.flatMap((p) => p.legs).filter((h) => h !== null).map(netOf))]

/** From 0 to 1: each load counts its way in, its way out, its direction, and working for real. */
export function progressOf(parts: Part[], loads: Load[]): number {
  const results = check(parts, loads)
  const scores = loads.map((load, i) => {
    if (!results[i].stop) return 4
    const fromPin = around(parts, load.pin)
    const fromGround = new Set(usedNets(parts).filter((net) => around(parts, net).has('GND')))
    const best = parts.filter((p) => p.kind === load.kind).map((p) => {
      const nets = p.legs.map((_, leg) => legNet(p, leg))
      const wayIn = nets.some((n) => n && fromPin.has(n))
      const wayOut = nets.some((n) => n && fromGround.has(n) && !fromPin.has(n))
      const straight = wayIn && wayOut && (p.kind === 'button' || fromPin.has(nets[0]!))
      return +wayIn + +wayOut + +straight
    })
    return Math.max(0, ...best)
  })
  return scores.reduce((a, b) => a + b, 0) / (loads.length * 4)
}
