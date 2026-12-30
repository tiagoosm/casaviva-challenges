import { isPlayable, type Category } from '../challenges/types'
import { nextStep, type Progress } from '../progress/progress'
import { Icon } from '../ui/Icon'

const GAP = 106
const TOP = 52
/** Where each stop sits across the trail, and the side its name goes to. */
const WIDE = { width: 620, x: [190, 320, 420, 320, 200], side: ['r', 'r', 'l', 'l', 'r'] }
const NARROW = { width: 336, x: [66, 196, 268, 268, 90], side: ['r', 'l', 'l', 'l', 'r'] }

function cable(x: number[], from: number, to: number) {
  let d = `M${x[from]} ${TOP + from * GAP}`
  for (let i = from + 1; i <= to; i++) {
    const y = TOP + i * GAP
    d += `C${x[i - 1]} ${y - GAP + 58} ${x[i]} ${y - 58} ${x[i]} ${y}`
  }
  return d
}

/** The five challenges on a cable that lights up as they are finished. Any of them can be opened. */
export function Trail({ category, progress, narrow }: { category: Category; progress: Progress; narrow: boolean }) {
  const { width, x, side } = narrow ? NARROW : WIDE
  const { steps } = category
  const next = steps.some(isPlayable) ? nextStep(progress, steps.map((s) => s.id)) : -1
  return (
    <div className="relative m-auto shrink-0" style={{ width, height: TOP + GAP * 4 + 62 }}>
      <svg className="absolute inset-0 size-full" fill="none" strokeLinecap="round" strokeWidth="20" aria-hidden="true">
        <path d={cable(x, 0, 4)} stroke="var(--color-panel)" />
        {steps.slice(0, 4).map((s, i) =>
          progress.results[s.id] === 'done' ? (
            <g key={s.id}>
              <path d={cable(x, i, i + 1)} stroke="var(--cd)" />
              <path className="spark" pathLength="1" d={cable(x, i, i + 1)} stroke="var(--c)" strokeWidth="8" />
            </g>
          ) : null,
        )}
      </svg>
      <ol>
        {steps.map((step, i) => {
          const done = progress.results[step.id] === 'done'
          const look = {
            className: 'node',
            'data-state': done ? 'done' : i === next ? 'next' : undefined,
            'data-side': side[i],
            style: { left: x[i], top: TOP + i * GAP },
          }
          const inside = (
            <>
              <Icon name={done ? 'check-fat' : step.icon} />
              <span className="node-name">{step.title}</span>
              {done && <span className="sr-only">, feito</span>}
            </>
          )
          return <li key={step.id}>{isPlayable(step) ? <a href={`#/${category.id}/${i + 1}`} {...look}>{inside}</a> : <span {...look} data-state="soon">{inside}</span>}</li>
        })}
      </ol>
    </div>
  )
}
