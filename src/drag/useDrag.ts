import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { IDLE, step, type DragEvent } from './step'

const targetAt = (x: number, y: number) =>
  document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-target]')?.dataset.target ?? null

/** A copy follows the pointer, so windows that clip their content never cut the piece. */
function makeGhost(el: HTMLElement) {
  const box = el.getBoundingClientRect()
  const ghost = el.cloneNode(true) as HTMLElement
  ghost.classList.add('drag-ghost')
  ghost.removeAttribute('data-piece')
  ghost.setAttribute('aria-hidden', 'true')
  Object.assign(ghost.style, { left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px` })
  document.body.append(ghost)
  return ghost
}

export function useDrag(onDrop: (piece: string, target: string) => void, only?: string) {
  const [state, setState] = useState(IDLE)
  const live = useRef(IDLE)
  const ghost = useRef<HTMLElement | null>(null)

  useEffect(() => {
    // Chrome reads a quick release as a scroll fling and swallows the next tap to stop it.
    // Cancelling the move prevents that. React listens passively, so this must be a native listener.
    const noFling = (e: TouchEvent) => {
      if ((e.target as Element).closest('[data-piece], [role="slider"]')) e.preventDefault()
    }
    document.addEventListener('touchmove', noFling, { passive: false })
    // If the piece leaves the page in mid-drag, its own handlers never hear the release.
    const released = (e: globalThis.PointerEvent) => {
      if (live.current.press?.pointer !== e.pointerId) return
      send({ type: 'cancel', pointer: e.pointerId })
      dropGhost(false)
    }
    window.addEventListener('pointerup', released)
    window.addEventListener('pointercancel', released)
    return () => {
      document.removeEventListener('touchmove', noFling)
      window.removeEventListener('pointerup', released)
      window.removeEventListener('pointercancel', released)
      ghost.current?.remove()
    }
  }, [])

  function send(event: DragEvent) {
    const next = step(live.current, event, only)
    live.current = next.state
    setState(next.state)
    if (next.drop) onDrop(next.drop.piece, next.drop.target)
    return next.drop
  }

  function dropGhost(goHome: boolean) {
    const el = ghost.current
    ghost.current = null
    if (!el) return
    if (!goHome) return el.remove()
    const back = el.animate([{ transform: el.style.transform }, { transform: 'none' }], {
      duration: 180,
      easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
    })
    back.onfinish = back.oncancel = () => el.remove()
  }

  const piece = (id: string) => ({
    'data-piece': id,
    'data-held': state.held === id || undefined,
    'data-dragging': (state.dragging && state.held === id) || undefined,
    'aria-pressed': state.held === id,
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if (e.button !== 0) return
      e.currentTarget.setPointerCapture(e.pointerId)
      send({ type: 'down', piece: id, pointer: e.pointerId, x: e.clientX, y: e.clientY })
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      const press = live.current.press
      if (press?.pointer !== e.pointerId) return
      send({ type: 'move', pointer: e.pointerId, x: e.clientX, y: e.clientY, over: targetAt(e.clientX, e.clientY) })
      if (!live.current.dragging) return
      ghost.current ??= makeGhost(e.currentTarget)
      ghost.current.style.transform = `translate(${e.clientX - press.x}px, ${e.clientY - press.y}px) scale(1.06)`
    },
    onPointerUp(e: PointerEvent<HTMLElement>) {
      if (live.current.press?.pointer !== e.pointerId) return
      const drop = send({ type: 'up', pointer: e.pointerId, over: targetAt(e.clientX, e.clientY) })
      dropGhost(!drop)
    },
    onPointerCancel(e: PointerEvent<HTMLElement>) {
      if (live.current.press?.pointer !== e.pointerId) return
      send({ type: 'cancel', pointer: e.pointerId })
      dropGhost(true)
    },
    onClick(e: MouseEvent) {
      e.stopPropagation() // a piece can sit inside a target
      if (e.detail !== 0) return // pointers were handled above
      dropGhost(false)
      send({ type: 'pick', piece: id })
    },
  })

  const target = (id: string) => ({
    'data-target': id,
    'data-over': state.over === id || undefined,
    'data-ready': state.held !== null || undefined,
    /** Returns nothing: use `held` to know whether the tap was a drop. */
    onClick: () => void send({ type: 'target', target: id }),
  })

  return { piece, target, held: state.held }
}
