import { useEffect, useRef } from 'react'
import logo from '../assets/logo.png'

const HOLD = 3000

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
      className="h-10 w-auto select-none lg:h-11"
      style={{ WebkitTouchCallout: 'none' }}
      onPointerDown={() => {
        release()
        timer.current = setTimeout(() => (location.hash = '#/monitor'), HOLD)
      }}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      onContextMenu={(e) => e.preventDefault()}
    />
  )
}
