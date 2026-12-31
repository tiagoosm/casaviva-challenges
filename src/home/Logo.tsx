import { useEffect, useRef } from 'react'
import logo from '../assets/logo-color.png'

const HOLD = 3000

/** The monitor opens under the finger, so lifting it must not press the button that is now there. */
function ignoreRelease() {
  const ignore = (e: MouseEvent) => {
    if (e.detail === 0) return // from the keyboard
    e.preventDefault()
    e.stopPropagation()
  }
  addEventListener('click', ignore, { capture: true, once: true })
  addEventListener('pointerdown', () => removeEventListener('click', ignore, true), { capture: true, once: true })
}

/** Holding the logo opens the monitor screen, away from the students' eyes. */
export function Logo() {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const release = () => clearTimeout(timer.current)
  useEffect(() => release, [])
  return (
    <img
      src={logo}
      alt="Inatel cas@viva"
      draggable={false}
      className="h-10 w-auto select-none lg:h-12"
      style={{ WebkitTouchCallout: 'none' }}
      onPointerDown={() => {
        release()
        timer.current = setTimeout(() => {
          ignoreRelease()
          location.hash = '#/monitor'
        }, HOLD)
      }}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      onContextMenu={(e) => e.preventDefault()}
    />
  )
}
