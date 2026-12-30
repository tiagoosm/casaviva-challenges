import { useEffect, useRef } from 'react'

/** Moves focus to the title of a new screen, so screen readers announce it. */
export function useScreenTitle(key: string) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [key])
  return ref
}
