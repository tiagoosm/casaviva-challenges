import { useEffect, useRef } from 'react'

/** Screen title with a way back. Takes focus so screen readers announce the new screen. */
export function Heading({ title, back, command }: { title: string; back: string; command?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [title])
  return (
    <div className="flex items-center gap-3 px-3 py-2 text-white sm:px-6">
      <a href={back} aria-label="Voltar" className="press grid size-11 shrink-0 place-items-center rounded-lg bg-mat-edge">
        <svg viewBox="0 0 20 20" width="20" aria-hidden="true"><path d="M12 3 5 10l7 7M5 10h13" fill="none" stroke="currentColor" strokeWidth="2.6" /></svg>
      </a>
      <div className="lg:flex lg:items-baseline lg:gap-4">
        <h1 ref={ref} tabIndex={-1} className="text-xl leading-tight font-extrabold sm:text-2xl">{title}</h1>
        {command && <p className="leading-snug sm:text-lg">{command}</p>}
      </div>
    </div>
  )
}
