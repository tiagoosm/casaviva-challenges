import { useLayoutEffect, useRef, type ReactNode } from 'react'
import type { useDrag } from '../../drag/useDrag'
import { Icon } from '../../ui/Icon'
import { Code } from './Code'
import type { Line } from './robot'
import './python.css'

type EditorProps = { file: string; running: boolean; onRun(): void; onStop(): void; children: ReactNode; tray?: ReactNode }

/** The code window, with one button that runs and stops. */
export function Editor({ file, running, onRun, onStop, children, tray }: EditorProps) {
  const box = useRef<HTMLElement>(null)
  const started = useRef(0)
  const last = useRef(new Map<string, { x: number; y: number }>())

  // Lines glide to their new place, so the student sees what moved.
  useLayoutEffect(() => {
    const now = new Map<string, { x: number; y: number }>()
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    for (const el of box.current!.querySelectorAll<HTMLElement>('[data-line]')) {
      const place = { x: el.offsetLeft, y: el.offsetTop }
      const before = last.current.get(el.dataset.line!)
      now.set(el.dataset.line!, place)
      if (still || !before || (before.x === place.x && before.y === place.y)) continue
      el.animate([{ transform: `translate(${before.x - place.x}px, ${before.y - place.y}px)` }, { transform: 'none' }], { duration: 220, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' })
    }
    last.current = now
  })

  return (
    <section ref={box} className="py-editor" aria-label="Código">
      <header className="py-head">
        <span className="py-file"><Icon name="file-text" />{file}</span>
        <button
          type="button"
          className={`btn py-run ${running ? 'btn-quiet' : ''}`}
          onClick={() => {
            if (running && Date.now() - started.current < 400) return // a double tap must not stop what it just started
            started.current = Date.now()
            // On a small phone the page may be scrolled: show the code and the scene together.
            if (!running) box.current!.parentElement!.scrollIntoView({ block: 'nearest' })
            if (running) onStop()
            else onRun()
          }}
        >
          <Icon name={running ? 'stop' : 'play'} />
          {running ? 'Parar' : 'Rodar'}
        </button>
      </header>
      <ol className="py-lines">{children}</ol>
      {tray}
    </section>
  )
}

export type Mark = 'active' | 'bad' | undefined

/** One numbered line. `depth` counts levels of four spaces. */
export const Row = ({ n, depth = 0, mark, children }: { n: number; depth?: number; mark?: Mark; children: ReactNode }) => (
  <li className="py-row" data-mark={mark} data-nested={depth > 0 || undefined} style={{ '--depth': depth } as React.CSSProperties} aria-current={mark === 'active' ? 'step' : undefined}>
    <span className="py-number" aria-hidden="true">{mark === 'bad' ? <Icon name="x" /> : mark === 'active' ? <Icon name="play" /> : n}</span>
    {mark === 'bad' && <span className="sr-only">O programa parou aqui.</span>}
    <div className="py-body">{children}</div>
  </li>
)

export function LoopHead({ times, onChange }: { times: number; onChange(times: number): void }) {
  const step = (by: number, label: string, sign: string, limit: number) => (
    <button type="button" className="py-step" aria-label={label} aria-disabled={times === limit} onClick={() => times !== limit && onChange(times + by)}>
      {sign}
    </button>
  )
  return (
    <div className="py-fixed py-loop">
      <Code>for i in range(</Code>
      <span className="py-dial" role="group" aria-label="Quantas vezes repetir">
        {step(-1, 'Uma vez a menos', '−', 1)}
        <output className="py-times">{times}</output>
        {step(1, 'Uma vez a mais', '+', 9)}
      </span>
      <Code>):</Code>
    </div>
  )
}

type LinesProps<C extends string> = {
  lines: Line<C>[]
  drag: ReturnType<typeof useDrag>
  active?: string
  bad?: string
  first?: number
  depth?: number
}

/** Lines the student moves: pick one, then the place where it goes. */
export function Lines<C extends string>({ lines, drag, active, bad, first = 1, depth = 0 }: LinesProps<C>) {
  let n = first
  const row = (line: Line<C>, level: number) => {
    const number = n++
    const text = 'code' in line ? line.code : 'door' in line ? `if porta == "${line.door}":` : ''
    const placing = drag.held !== null && drag.held !== line.id
    return (
      <Row key={line.id} n={number} depth={level} mark={line.id === bad ? 'bad' : line.id === active ? 'active' : undefined}>
        <button
          type="button"
          data-line={line.id}
          {...(placing ? drag.target(line.id) : drag.piece(line.id))}
          className="py-block"
          aria-label={placing ? `Colocar no lugar da linha ${number}: ${text}` : `Linha ${number}: ${text}`}
        >
          <Code>{text}</Code>
        </button>
      </Row>
    )
  }
  return lines.flatMap((line) => [row(line, depth), ...('body' in line ? line.body.map((l) => row(l, depth + 1)) : [])])
}
