import { useEffect, useRef, useState, type ReactNode } from 'react'
import { photograph, type Model } from './three/stage'

const SLOW_FRAME_MS = 45
const ENTER_MS = 900

// Objects are built one at a time, with a pause between them, so the page answers taps meanwhile.
let queue: Promise<unknown> = Promise.resolve()
const nextTurn = () => (queue = queue.then(() => new Promise((done) => setTimeout(done, 20))))

/** A 3D object that turns towards the pointer. Shows `fallback` where WebGL is missing. */
export function Photo3D({ model, lit, order, fallback }: { model: Model; lit: number; order: number; fallback: ReactNode }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const canvas = ref.current!
    let frame = 0
    let gone = false
    let cleanup = () => {}

    // The labels printed on the objects need the bundled fonts.
    const fonts = Promise.all([document.fonts.load('800 40px Hyperlegible'), document.fonts.load('700 40px "Hyperlegible Mono"')])
    void fonts.catch(() => {}).then(nextTurn).then(() => {
      if (gone) return
      const shot = photograph(canvas, model, lit)
      if (!shot) return setFailed(true)

      const now = { turn: 0, tilt: 0, lift: 0 }
      const goal = { turn: 0, tilt: 0, lift: 0 }
      const draw = () => {
        if (!shot.draw(now.turn, now.tilt, now.lift)) setFailed(true)
      }
      draw()
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches

      const resize = new ResizeObserver(draw)
      resize.observe(canvas)
      const host = canvas.closest('li')!

      const settle = () => {
        frame = 0
        let moving = false
        for (const k of ['turn', 'tilt', 'lift'] as const) {
          const gap = goal[k] - now[k]
          now[k] += gap * 0.14
          if (Math.abs(gap) > 0.002) moving = true
        }
        draw()
        if (moving) frame = requestAnimationFrame(settle)
      }
      const wake = () => (frame ||= requestAnimationFrame(settle))
      const follow = (e: PointerEvent) => {
        const r = canvas.getBoundingClientRect()
        goal.turn = ((e.clientX - r.left) / r.width - 0.5) * 1.1
        goal.tilt = ((e.clientY - r.top) / r.height - 0.5) * 0.22
        goal.lift = 0.1
        wake()
      }
      const rest = () => {
        goal.turn = goal.tilt = goal.lift = 0
        wake()
      }
      if (!still) {
        now.turn = -0.9
        const start = performance.now() + order * 70
        let last = 0
        let slow = 0
        const enter = (t: number) => {
          if (last && t - last > SLOW_FRAME_MS) slow += 1
          last = t
          // A weak machine gets a still picture instead of a jerky one.
          const weak = slow > 4
          const p = weak ? 1 : Math.min(1, Math.max(0, (t - start) / ENTER_MS))
          now.turn = -0.9 * (1 - p) ** 4
          draw()
          frame = p < 1 ? requestAnimationFrame(enter) : 0
          if (p === 1 && !weak) {
            host.addEventListener('pointermove', follow)
            host.addEventListener('pointerleave', rest)
          }
        }
        frame = requestAnimationFrame(enter)
      }
      cleanup = () => {
        resize.disconnect()
        host.removeEventListener('pointermove', follow)
        host.removeEventListener('pointerleave', rest)
        shot.dispose()
      }
    })
    return () => {
      gone = true
      cancelAnimationFrame(frame)
      cleanup()
    }
  }, [model, lit, order])

  return failed ? fallback : <canvas ref={ref} className="block h-full w-full" aria-hidden="true" />
}
