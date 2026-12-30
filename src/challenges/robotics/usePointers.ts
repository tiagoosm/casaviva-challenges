import { useEffect, useRef, type PointerEvent } from 'react'
import type { Point } from './board'

const DRAG_DISTANCE = 6
type Handlers = {
  move(at: Point, start: Point): void
  up(at: Point, moved: boolean): void
  cancel(): void
  /** Two fingers: how much they spread and how far their middle went since the last move. */
  pinch(factor: number, centre: Point, shift: Point): void
}
type Finger = { start: Point; at: Point }

const pointOf = (e: { clientX: number; clientY: number }) => ({ x: e.clientX, y: e.clientY })
const middle = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })

/**
 * One finger moves things, two fingers zoom. Everything is heard on the window,
 * so a piece that leaves the page in mid-drag never leaves the gesture hanging.
 */
export function usePointers(handlers: Handlers) {
  const latest = useRef(handlers)
  const fingers = useRef(new Map<number, Finger>())
  const main = useRef<{ pointer: number; moved: boolean } | null>(null)
  useEffect(() => {
    latest.current = handlers
  })

  useEffect(() => {
    const down = fingers.current
    const move = (e: globalThis.PointerEvent) => {
      const finger = down.get(e.pointerId)
      if (!finger) return
      const others = [...down.entries()].filter(([id]) => id !== e.pointerId)
      const before = finger.at
      finger.at = pointOf(e)
      if (!main.current && others.length === 1) {
        const other = others[0][1].at
        const spread = (p: Point) => Math.max(20, Math.hypot(p.x - other.x, p.y - other.y))
        const [from, to] = [middle(before, other), middle(finger.at, other)]
        latest.current.pinch(spread(finger.at) / spread(before), to, { x: to.x - from.x, y: to.y - from.y })
      }
      if (main.current?.pointer !== e.pointerId) return
      main.current.moved ||= Math.hypot(finger.at.x - finger.start.x, finger.at.y - finger.start.y) >= DRAG_DISTANCE
      if (main.current.moved) latest.current.move(finger.at, finger.start)
    }
    const up = (e: globalThis.PointerEvent) => {
      down.delete(e.pointerId)
      if (main.current?.pointer !== e.pointerId) return
      const { moved } = main.current
      main.current = null
      if (e.type === 'pointerup') latest.current.up(pointOf(e), moved)
      else latest.current.cancel()
    }
    // Chrome reads a quick release as a scroll and swallows the next tap. React listens passively, so this must be native.
    const noScroll = (e: TouchEvent) => {
      if (down.size) e.preventDefault()
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    document.addEventListener('touchmove', noScroll, { passive: false })
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      document.removeEventListener('touchmove', noScroll)
    }
  }, [])

  /** Returns true when this finger is the one that moves things. */
  return (e: PointerEvent): boolean => {
    if (e.button !== 0) return false
    const at = pointOf(e)
    if (main.current) {
      if (main.current.moved) return false // a second finger never disturbs a piece in motion
      main.current = null
      latest.current.cancel()
      fingers.current.set(e.pointerId, { start: at, at })
      return false
    }
    fingers.current.set(e.pointerId, { start: at, at })
    if (fingers.current.size > 1) return false
    e.currentTarget.setPointerCapture(e.pointerId)
    main.current = { pointer: e.pointerId, moved: false }
    return true
  }
}
