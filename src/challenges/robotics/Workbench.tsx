import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Icon } from '../../ui/Icon'
import type { ChallengeProps } from '../types'
import { Breadboard, Buzzer, Gradients, Led, PushButton, Resistor, Strip, TrayArt, Uno, Wire, type Glow } from './art'
import { add, flip, left, legsOf, moveEnd, movePart, remove, type Move } from './bench'
import { holeName, nearestHole, neighbour, PLACES, positionOf, type Hole, type Point } from './board'
import { home, keepInside, layoutFor, toBench, toScreen, zoom, type Camera, type Size } from './camera'
import { check, isLed, isResistor, progressOf, type Part, type PartKind } from './circuit'
import { bodyCentre, currentPath, drawn, hitTest, stopPoint, type Drawn } from './geometry'
import { capital, explain, PART_NAMES, pickText, PROBLEMS, stripText } from './messages'
import { beep, hush, wakeSound } from './sound'
import { ALARM_BUILD, ALARM_PRESS, type Task } from './tasks'
import { usePointers } from './usePointers'
import './robotics.css'

/** What is in the hand: a new part from the tray, a whole part, or one end of a part. */
type Held = { kind: PartKind; id?: string; leg?: number }
type Gesture = { mode: 'drag' | 'aim' | 'pan'; wasHeld: boolean; under: Held | null; from: Camera; touch: boolean }
/** Where the piece in the hand is pointing, on the screen. */
type Aim = { at: Point; touch: boolean }
type Phase =
  | { name: 'idle' }
  | { name: 'tracing' | 'arrived' | 'stopped'; index: number }
  | { name: 'working'; beat: number }
  | { name: 'armed' | 'alarm' }

const TRACE = 900
const TRAFFIC_BEATS = [1300, 800, 1300]
const LENS = 136
const same = (a: Held | null, b: Held | null) => !!a && !!b && a.id === b.id && a.leg === b.leg && a.kind === b.kind

export function Workbench({ task, onError, say, onProgress, onStage, onSolved }: ChallengeProps & { task: Task }) {
  const [parts, setParts] = useState(task.start)
  const [held, showHeld] = useState<Held | null>(null)
  /** The same as `held`, already right when a quick flick ends before the next drawing. */
  const grip = useRef<Held | null>(null)
  const setHeld = (next: Held | null) => {
    grip.current = next
    showHeld(next)
  }
  const [aim, setAim] = useState<Aim | null>(null)
  const [strip, setStrip] = useState<Hole | null>(null)
  const [cursor, setCursor] = useState<Hole | null>(null)
  const [phase, setPhase] = useState<Phase>({ name: 'idle' })
  const [mute, setMute] = useState(false)
  const [size, setSize] = useState<Size | null>(null)
  const [camera, setCamera] = useState<Camera>({ x: 0, y: 0, scale: 0 })
  const bench = useRef<HTMLDivElement>(null)
  const tray = useRef<HTMLDivElement>(null)
  const gesture = useRef<Gesture | null>(null)
  const solved = useRef(false)
  const lastCursor = useRef<Hole>('c5')

  const layout = layoutFor(size ?? { width: 2, height: 1 })
  const results = useMemo(() => check(parts, task.loads), [parts, task])
  const all = useMemo(() => parts.map((p) => drawn(p, layout)), [parts, layout])

  useEffect(() => {
    say(task.opening)
    return hush
    // Only once, when the challenge opens.
  }, [])

  useLayoutEffect(() => {
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = bench.current!
      setSize({ width, height })
      const start = home({ width, height }, layoutFor({ width, height }))
      setCamera((c) => (c.scale > start.scale * 1.05 ? keepInside(c, { width, height }, layoutFor({ width, height })) : start))
    }
    measure()
    const watcher = new ResizeObserver(measure)
    watcher.observe(bench.current!)
    return () => watcher.disconnect()
  }, [])

  /* ---- changing the circuit ---- */
  function change(next: Part[], message: string) {
    if (solved.current) return
    setParts(next)
    setPhase({ name: 'idle' })
    if (task.ending === 'alarm') onStage(ALARM_BUILD)
    const [before, now] = [progressOf(task.start, task.loads), progressOf(next, task.loads)]
    onProgress(Math.max(0, ((now - before) / (1 - before)) * 0.9))
    say(message)
  }

  function tryMove(grip: Held, point: Point): Move {
    if (!grip.id) return add(parts, grip.kind, point, layout)
    if (grip.leg === undefined) return movePart(parts, grip.id, point, layout)
    return moveEnd(parts, grip.id, grip.leg, point, layout)
  }

  function put(grip: Held, point: Point) {
    const move = tryMove(grip, point)
    if ('problem' in move) {
      setHeld(null)
      if (move.problem !== 'nowhere') say(PROBLEMS[move.problem])
      return
    }
    const part = move.parts.find((p) => p.id === move.id)!
    const loose = part.legs.indexOf(null)
    if (loose >= 0) {
      const there = holeName(part.legs[1 - loose]!)
      change(move.parts, `${capital(there)}. Agora leve a outra ponta até um furo.`)
      setStrip(part.legs[1 - loose])
      setHeld({ kind: part.kind, id: part.id, leg: loose })
      return
    }
    setHeld(null)
    if (grip.leg !== undefined) setStrip(part.legs[grip.leg])
    const next = parts.some((p) => p.kind === 'wire') ? '' : ' Agora pegue um fio.'
    const ready = progressOf(move.parts, task.loads) === 1
    const [a, b] = part.legs.map((h) => holeName(h!))
    if (ready) change(move.parts, 'Aperte Ligar para testar.')
    else if (part.kind === 'wire') change(move.parts, `Fio ligado: ${a} e ${b}.`)
    else if (isLed(part.kind) || part.kind === 'buzzer') change(move.parts, `${isLed(part.kind) ? 'LED' : 'Buzzer'} encaixado. O lado + está no ${a}.${next}`)
    else change(move.parts, `${part.kind === 'button' ? 'Botão' : 'Resistor'} encaixado.${next || ' Ligue os dois lados.'}`)
  }

  function takeOut(id: string) {
    const part = parts.find((p) => p.id === id)!
    setHeld(null)
    change(remove(parts, id), `${capital(PART_NAMES[part.kind])}: de volta na bandeja.`)
  }

  function pick(grip: Held) {
    if (solved.current) return
    setHeld(grip)
    if (phase.name !== 'armed' && phase.name !== 'alarm') setPhase({ name: 'idle' })
    if (!grip.id) say(pickText(grip.kind))
    else if (grip.kind === 'wire') say('Leve esta ponta até outro furo ou aperte Tirar.')
    else if (grip.leg !== undefined) say('Leve esta perna até outro furo.')
    else say(isLed(grip.kind) || grip.kind === 'buzzer' ? 'Mude de lugar, vire ou tire.' : 'Mude de lugar ou tire.')
  }

  /* ---- fingers and mouse ---- */
  const onScreen = (client: Point): Point => {
    const box = bench.current!.getBoundingClientRect()
    return { x: client.x - box.left, y: client.y - box.top }
  }
  const inside = (el: HTMLElement | null, { x, y }: Point) => {
    const box = el!.getBoundingClientRect()
    return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom
  }
  /** A new part is held by the middle of its legs, a whole one by its body, an end by itself. */
  function firstLeg(grip: Held, client: Point, dragging: boolean): Point {
    const point = toBench(camera, onScreen(client))
    if (!dragging || grip.leg !== undefined) return point
    if (!grip.id) {
      const legs = legsOf(grip.kind)
      const last = legs[legs.length - 1]
      return { x: point.x - last.x / 2, y: point.y - last.y / 2 + (last.x && !last.y && !isResistor(grip.kind) ? 16 : 0) }
    }
    const one = all.find((d) => d.part.id === grip.id)!
    const body = bodyCentre(one)
    return { x: point.x + one.points[0].x - body.x, y: point.y + one.points[0].y - body.y }
  }

  const startPointer = usePointers({
    move(at, start) {
      const now = gesture.current
      if (!now) return
      if (now.mode === 'pan') {
        setStrip(null)
        setCamera(keepInside({ ...now.from, x: now.from.x + at.x - start.x, y: now.from.y + at.y - start.y }, size!, layout))
        return
      }
      if (now.mode === 'aim' && now.under) {
        // The finger went down on another piece and is pulling it.
        now.mode = 'drag'
        pick(now.under)
      }
      setAim({ at, touch: now.touch })
    },
    up(at, moved) {
      const now = gesture.current
      gesture.current = null
      setAim(null)
      if (!now) return
      if (now.mode === 'pan') {
        if (moved) return
        const hole = nearestHole(toBench(camera, onScreen(at)), layout, (now.touch ? 20 : 10) / camera.scale)
        setStrip(hole)
        if (hole) say(stripText(hole))
        return
      }
      const held = grip.current
      if (!held) return
      if (now.mode === 'drag' && !moved) {
        if (now.wasHeld) setHeld(null)
        return
      }
      const dragging = now.mode === 'drag'
      if (dragging && inside(tray.current, at)) {
        if (held.id) takeOut(held.id)
        else setHeld(null)
      } else if (inside(bench.current, at)) put(held, firstLeg(held, at, dragging))
      else setHeld(null)
    },
    cancel() {
      if (gesture.current?.mode === 'drag' && !gesture.current.wasHeld) setHeld(null)
      gesture.current = null
      setAim(null)
    },
    pinch(factor, centre, shift) {
      setStrip(null)
      setCamera((c) => zoom({ ...c, x: c.x + shift.x, y: c.y + shift.y }, factor, onScreen(centre), size!, layout))
    },
  })

  function pressTray(e: PointerEvent, kind: PartKind) {
    if (!startPointer(e)) return
    const grip = { kind }
    const wasHeld = same(held, grip)
    gesture.current = { mode: 'drag', wasHeld, under: null, from: camera, touch: e.pointerType !== 'mouse' }
    setCursor(null)
    setStrip(null)
    if (!wasHeld) pick(grip)
  }
  function pressBench(e: PointerEvent) {
    if (!startPointer(e)) return
    const at = { x: e.clientX, y: e.clientY }
    const touch = e.pointerType !== 'mouse'
    const hit = solved.current ? null : hitTest(all, toBench(camera, onScreen(at)), (touch ? 22 : 12) / camera.scale, layout)
    const under = hit && { kind: parts.find((p) => p.id === hit.id)!.kind, id: hit.id, leg: hit.leg ?? undefined }
    setCursor(null)
    setStrip(null)
    if (held && !same(held, under)) {
      gesture.current = { mode: 'aim', wasHeld: true, under, from: camera, touch }
      setAim({ at, touch })
    } else if (under) {
      gesture.current = { mode: 'drag', wasHeld: same(held, under), under, from: camera, touch }
      if (!held) pick(under)
    } else {
      gesture.current = { mode: 'pan', wasHeld: false, under: null, from: camera, touch }
    }
  }
  function hover(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || gesture.current) return
    const at = { x: e.clientX, y: e.clientY }
    if (held) setAim({ at, touch: false })
    else setStrip(nearestHole(toBench(camera, onScreen(at)), layout, 8))
  }

  // Near the border of a zoomed bench, the view follows the piece.
  useEffect(() => {
    if (!aim || !gesture.current || !size) return
    const { x, y } = onScreen(aim.at)
    if (x < 0 || y < 0 || x > size.width || y > size.height) return
    const push = (n: number, room: number) => (n < 26 ? 5 : n > room - 26 ? -5 : 0)
    const [dx, dy] = [push(x, size.width), push(y, size.height)]
    if (!dx && !dy) return
    const timer = setInterval(() => setCamera((c) => keepInside({ ...c, x: c.x + dx, y: c.y + dy }, size, layout)), 24)
    return () => clearInterval(timer)
  }, [aim, size, layout])

  function reveal(point: Point) {
    const { x, y } = toScreen(camera, point)
    const inwards = (n: number, room: number) => Math.min(0, room - 40 - n) + Math.max(0, 40 - n)
    setCamera(keepInside({ ...camera, x: camera.x + inwards(x, size!.width), y: camera.y + inwards(y, size!.height) }, size!, layout))
  }

  /* ---- keyboard: a cursor that walks from hole to hole ---- */
  function onKey(e: KeyboardEvent) {
    const here = cursor ?? lastCursor.current
    const go = (hole: Hole) => {
      e.preventDefault()
      lastCursor.current = hole
      setCursor(hole)
      setStrip(hole)
      reveal(positionOf(hole, layout))
    }
    const owner = parts.find((p) => p.legs.includes(here))
    if (e.key.startsWith('Arrow')) go(cursor ? neighbour(here, e.key, layout) : here)
    else if (e.key === 'Home') go('13')
    else if (e.key === 'End') go('c5')
    else if (e.key === 'Escape') setHeld(null)
    else if (e.key === 'Delete' || e.key === 'Backspace') {
      const id = held?.id ?? owner?.id
      if (id) takeOut(id)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (held) put(held, positionOf(here, layout))
      else if (owner) {
        const loose = owner.legs.indexOf(null)
        pick({ kind: owner.kind, id: owner.id, leg: owner.kind === 'button' ? undefined : loose >= 0 ? loose : owner.legs.indexOf(here) })
      } else say(stripText(here))
    }
  }

  /* ---- power ---- */
  const busy = phase.name === 'tracing' || phase.name === 'arrived'
  function turnOn() {
    if (busy || solved.current) return
    wakeSound()
    setHeld(null)
    setStrip(null)
    setCamera(home(size!, layout))
    setPhase({ name: 'tracing', index: 0 })
  }
  const sound = (seconds: number) => mute || beep(seconds)

  function finish() {
    solved.current = true
    onSolved()
  }
  function advance() {
    if (phase.name === 'tracing') {
      const { stop, load } = results[phase.index]
      if (stop) {
        setPhase({ name: 'stopped', index: phase.index })
        reveal(stopPoint(results[phase.index], all, layout)!)
        onError(explain(results[phase.index], parts))
      } else {
        if (load.kind === 'buzzer') sound(0.35)
        setPhase({ name: 'arrived', index: phase.index })
      }
    } else if (phase.name === 'arrived') {
      if (phase.index + 1 < results.length) setPhase({ name: 'tracing', index: phase.index + 1 })
      else if (task.ending === 'alarm') {
        setPhase({ name: 'armed' })
        onStage(ALARM_PRESS)
        onProgress(0.95)
        say('Tudo ligado. O Arduino está esperando o botão.')
      } else setPhase({ name: 'working', beat: 0 })
    } else if (phase.name === 'working') {
      if (task.ending === 'light') return finish()
      if (phase.beat === TRAFFIC_BEATS.length - 1) finish()
      setPhase({ name: 'working', beat: phase.beat + 1 })
    } else if (phase.name === 'alarm') finish()
  }
  useEffect(() => {
    const wait = { tracing: TRACE, arrived: 450, alarm: 1500, working: task.ending === 'light' ? 700 : TRAFFIC_BEATS[phase.name === 'working' ? phase.beat % 3 : 0] }
    if (!(phase.name in wait) || (solved.current && task.ending === 'light')) return
    const timer = setTimeout(advance, wait[phase.name as keyof typeof wait])
    return () => clearTimeout(timer)
  }, [phase])

  function soundAlarm() {
    if (phase.name === 'alarm') return // pressing again must not start the wait over
    wakeSound()
    sound(1.4)
    setPhase({ name: 'alarm' })
  }

  /* ---- drawing ---- */
  const preview = useMemo(() => {
    if (!held || !aim || !size || (gesture.current?.mode === 'drag' && inside(tray.current, aim.at))) return null
    const dragging = gesture.current?.mode === 'drag'
    if (!inside(bench.current, aim.at)) return null
    const point = firstLeg(held, aim.at, dragging)
    const move = tryMove(held, point)
    if ('parts' in move) return { one: drawn(move.parts.find((p) => p.id === move.id)!, layout), fits: true }
    // In mid-air: the piece follows the finger.
    const old = held.id ? all.find((d) => d.part.id === held.id)! : null
    const shape = old ? old.points : legsOf(held.kind)
    const points = held.leg === undefined ? shape.map((p) => ({ x: p.x - shape[0].x + point.x, y: p.y - shape[0].y + point.y })) : shape.map((p, i) => (i === held.leg ? point : p))
    const legs = held.kind === 'wire' ? (old?.part.legs.map((h, i) => (i === held.leg ? null : h)) ?? [null]) : points.map(() => null)
    return { one: { part: { id: held.id ?? 'wire-1', kind: held.kind, legs }, points }, fits: false }
  }, [held, aim, camera, parts, size, layout])

  const shown = preview ? [...all.filter((d) => d.part.id !== held!.id), preview.one] : all
  const targets = preview?.fits ? preview.one.part.legs.filter((h, i) => h !== null && (held!.leg ?? i) === i) as Hole[] : []
  // A new wire has one end in the hand; the other does not exist yet.
  const complete = shown.filter((d) => d.part.kind !== 'wire' || d.points.length === 2)
  const single = shown.find((d) => d.part.kind === 'wire' && d.points.length === 1)

  const running = 'index' in phase ? results[phase.index] : null
  const flows = running ? [running] : phase.name === 'working' ? [results[phase.beat % results.length]] : phase.name === 'alarm' ? results : []
  const lit = new Set((phase.name === 'tracing' || phase.name === 'stopped' ? [] : flows).map((r) => r.load.kind))
  const stopped = phase.name === 'stopped' ? results[phase.index] : null
  function glowOf(part: Part): Glow {
    if (lit.has(part.kind)) return 'on'
    if (stopped?.stop && 'part' in stopped.stop.at && stopped.stop.at.part === part.id) {
      if (stopped.stop.reason === 'no-resistor' || stopped.stop.reason === 'strong') return 'burnt'
      if (stopped.stop.reason === 'weak') return 'dim'
    }
    return 'off'
  }
  const stopAt = stopped && stopPoint(stopped, all, layout)

  function draw({ part, points }: Drawn) {
    if (part.kind === 'button') return <PushButton points={points} down={phase.name === 'alarm'} />
    if (part.kind === 'buzzer') return <Buzzer points={points} on={lit.has('buzzer')} />
    if (isLed(part.kind)) return <Led kind={part.kind} points={points} glow={glowOf(part)} />
    return <Resistor kind={part.kind} points={points} />
  }
  const isFlat = (d: Drawn) => d.part.kind === 'button' || isResistor(d.part.kind)
  const { uno, bread } = PLACES[layout]
  const handled = held?.id ? all.find((d) => d.part.id === held.id) : null
  const rings = targets.length ? targets.map((h) => positionOf(h, layout)) : handled && !preview ? handled.points.filter((_, i) => (held!.leg ?? i) === i) : []
  const lens = aim?.touch && preview && size ? onScreen(aim.at) : null
  const ghost = held && !held.id && aim && !preview && gesture.current?.mode === 'drag' ? aim.at : null
  const pushButton = (phase.name === 'armed' || phase.name === 'alarm') && all.find((d) => d.part.kind === 'button')
  const canFlip = held?.id && (isLed(held.kind) || held.kind === 'buzzer')
  const stock = left(task.stock, parts)

  return (
    <div className="rb-room">
      <div
        ref={bench}
        className="rb-bench"
        data-held={held ? '' : undefined}
        role="application"
        tabIndex={0}
        aria-label="Bancada com Arduino e protoboard"
        aria-describedby="rb-keys"
        onPointerDown={pressBench}
        onPointerMove={hover}
        onPointerLeave={() => {
          if (gesture.current) return
          setAim(null)
          setStrip(null)
        }}
        onKeyDown={onKey}
        onBlur={() => setCursor(null)}
      >
        {size && (
          <svg width={size.width} height={size.height} aria-hidden="true">
            <Gradients />
            <g transform={`translate(${camera.x} ${camera.y}) scale(${camera.scale})`}>
              <g id="rb-world">
                <g transform={`translate(${uno.x} ${uno.y})`}><Uno on={flows.some((f) => f.load.pin === '13')} /></g>
                <g transform={`translate(${bread.x} ${bread.y})`}><Breadboard /></g>
                {strip && !targets.length && <Strip hole={strip} layout={layout} />}
                {targets.map((h, i) => <Strip key={i} hole={h} layout={layout} />)}
                {stopped?.stop && 'hole' in stopped.stop.at && <Strip hole={stopped.stop.at.hole} layout={layout} />}
                {complete.filter(isFlat).map((d) => <g key={d.part.id}>{draw(d)}</g>)}
                {complete.filter((d) => d.part.kind === 'wire').map((d) => <Wire key={d.part.id} one={d} layout={layout} />)}
                {complete.filter((d) => d.part.kind !== 'wire' && !isFlat(d)).map((d) => <g key={d.part.id}>{draw(d)}</g>)}
                {single && <rect x={single.points[0].x - 4} y={single.points[0].y - 22} width="8" height="26" rx="3" fill="#c9d0d6" />}
                {flows.map((flow) => {
                  const d = currentPath(flow, all, layout)
                  return (
                    <g key={`${flow.load.pin}${phase.name === 'alarm'}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path className="rb-trace" d={d} pathLength={1} stroke="#ffc53d" strokeWidth="4" />
                      {!stopped && phase.name !== 'tracing' && <path className="rb-flow" d={d} stroke="#fff" strokeWidth="4" />}
                    </g>
                  )
                })}
                {rings.map(({ x, y }, i) => (
                  <g key={i} fill="none"><circle cx={x} cy={y} r="7" stroke="#1c2430" strokeWidth="5" /><circle cx={x} cy={y} r="7" stroke="#ffc53d" strokeWidth="2.6" /></g>
                ))}
                {cursor && <rect x={positionOf(cursor, layout).x - 9} y={positionOf(cursor, layout).y - 9} width="18" height="18" rx="5" fill="none" stroke="#1c2430" strokeWidth="3.4" />}
                {stopAt && (
                  <g transform={`translate(${stopAt.x} ${stopAt.y})`}>
                    <g className="rb-stop"><circle r="13" fill="#fff" /><circle r="10.5" fill="#d8321f" /><path d="M-4 -4L4 4M4 -4L-4 4" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></g>
                  </g>
                )}
              </g>
            </g>
          </svg>
        )}
        {pushButton && (
          <button
            type="button"
            className="rb-push"
            aria-label="Apertar o botão do circuito"
            style={{ left: toScreen(camera, bodyCentre(pushButton)).x, top: toScreen(camera, bodyCentre(pushButton)).y }}
            onPointerDown={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            onClick={soundAlarm}
          />
        )}
      </div>
      <p id="rb-keys" className="sr-only">Setas andam pelos furos. Enter pega ou encaixa. Delete tira a peça. Home vai para o pino 13, End volta para a protoboard.</p>
      <p aria-live="polite" className="sr-only">{cursor && `${capital(holeName(cursor))}, ${occupant(parts, cursor)}`}</p>

      <div className="rb-shelf">
        <div ref={tray} className="rb-tray" role="group" aria-label="Bandeja de peças" data-back={held?.id && aim && gesture.current?.mode === 'drag' ? '' : undefined}>
          {stock.map(([kind, count]) => (
            <button
              key={kind}
              type="button"
              className="rb-slot"
              data-kind={kind}
              data-held={same(held, { kind }) || undefined}
              aria-pressed={same(held, { kind })}
              aria-disabled={!count}
              aria-label={`${capital(PART_NAMES[kind])}, ${count} na bandeja`}
              onPointerDown={(e) => count > 0 && pressTray(e, kind)}
              onClick={(e) => {
                if (e.detail !== 0 || !count) return // pointers were handled above
                pick({ kind })
                setCursor(lastCursor.current)
                bench.current!.focus()
              }}
            >
              <span className="rb-slot-art"><TrayArt kind={kind} /></span>
              <span className="rb-slot-name">{trayName(kind, stock.filter(([k]) => isLed(k)).length > 1)}</span>
              {count > 1 && <span className="rb-count">{count}</span>}
            </button>
          ))}
        </div>
        <div className="rb-tools">
          <button type="button" className="rb-tool" aria-label="Afastar" onClick={() => setCamera(zoom(camera, 1 / 1.5, { x: size!.width / 2, y: size!.height / 2 }, size!, layout))}><Icon name="magnifying-glass-minus" /></button>
          <button type="button" className="rb-tool" aria-label="Aproximar" onClick={() => setCamera(zoom(camera, 1.5, handled ? toScreen(camera, handled.points[0]) : { x: size!.width / 2, y: size!.height * 0.45 }, size!, layout))}><Icon name="magnifying-glass-plus" /></button>
          {held?.id ? (
            <>
              {canFlip && (
                <button type="button" className="rb-tool rb-word" onClick={() => {
                  setHeld({ ...held, leg: undefined })
                  change(flip(parts, held.id!), 'Virou: o lado + trocou de furo.')
                }}>Virar</button>
              )}
              <button type="button" className="rb-tool rb-word" onClick={() => {
                takeOut(held.id!)
                bench.current!.focus()
              }}>Tirar</button>
            </>
          ) : (
            task.stock.buzzer && (
              <button type="button" className="rb-tool" aria-label="Som" aria-pressed={!mute} onClick={() => setMute(!mute)}><Icon name={mute ? 'speaker-slash' : 'speaker-high'} /></button>
            )
          )}
          <button type="button" className="btn rb-power" aria-disabled={busy} onClick={turnOn}>Ligar</button>
        </div>
      </div>

      {lens && size && (
        <div className="rb-lens" aria-hidden="true" style={{ left: Math.min(size.width - LENS, Math.max(0, lens.x - LENS / 2)), top: lens.y - LENS - 34 }}>
          <svg viewBox={lensBox(toBench(camera, lens))}><use href="#rb-world" /></svg>
        </div>
      )}
      {ghost && <div className="rb-ghost" aria-hidden="true" style={{ transform: `translate(${ghost.x}px, ${ghost.y}px)` }}><TrayArt kind={held!.kind} /></div>}
    </div>
  )
}

const lensBox = ({ x, y }: Point) => `${x - 30} ${y - 30} 60 60`
const occupant = (parts: Part[], hole: Hole) => {
  const part = parts.find((p) => p.legs.includes(hole))
  return part ? PART_NAMES[part.kind] : 'vazio'
}
/** With LEDs of several colours, the name tells which one it is. */
const trayName = (kind: PartKind, manyLeds: boolean) => (isLed(kind) ? (manyLeds ? capital(PART_NAMES[kind].replace('LED ', '')) : 'LED') : isResistor(kind) ? 'Resistor' : capital(PART_NAMES[kind]))
