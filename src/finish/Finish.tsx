import type { CSSProperties } from 'react'
import logo from '../assets/logo.png'
import { CATEGORIES } from '../challenges/registry'
import { doneCount, type Progress } from '../progress/progress'
import { useScreenTitle } from '../shell/useScreenTitle'
import { Icon } from '../ui/Icon'
import { useWide } from '../ui/useWide'

const PHONE = { width: 340, left: 28, step: 53, top: 46, row: 72, ribbon: 330, gap: 13 }
const WIDE = { width: 560, left: 34, step: 88, top: 50, row: 86, ribbon: 544, gap: 17 }

/** Five cables, one per category, that become a ribbon and plug into the logo. */
export function Finish({ progress }: { progress: Progress }) {
  const title = useScreenTitle('fim')
  const L = useWide() ? WIDE : PHONE
  const ids = CATEGORIES.flatMap((c) => c.steps.map((s) => s.id))
  const done = doneCount(progress, ids)
  const all = done === ids.length
  const x = (i: number) => L.left + i * L.step
  const y = (row: number) => L.top + row * L.row
  const end = y(4) + 74

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center gap-5 px-2.5 pt-4 pb-6 lg:flex-row lg:justify-between lg:gap-10 lg:px-8">
      <section className="w-full max-w-[420px] px-2">
        <h1 ref={title} tabIndex={-1} className="text-[34px] leading-[1.05] font-extrabold lg:text-[52px]">
          {all ? 'Você fez os 25 desafios!' : done === 0 ? 'Nenhum desafio feito ainda.' : `Você fez ${done} de ${ids.length} desafios.`}
        </h1>
        <p className="mt-3 text-lg leading-snug lg:text-2xl">
          {all ? 'Todos os cabos acesos: arquivos, circuitos, robôs, código e páginas.' : `Quer acender ${done ? 'mais ' : ''}um cabo? Toque em qualquer desafio apagado.`}
        </p>
        <p className="mt-3 text-lg leading-snug font-bold text-wire lg:text-2xl">Gostou? No 9º ano você pode entrar no cas@viva.</p>
        <a href="#/" className="btn mt-5 max-sm:w-full">Voltar aos desafios</a>
      </section>
      <div className="relative shrink-0" style={{ width: L.width, height: end + 62 }}>
        <svg className="absolute inset-0 size-full" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {CATEGORIES.map((c, row) => {
            const ribbon = L.ribbon - row * L.gap
            const bend = `H${ribbon - 16}Q${ribbon} ${y(row)} ${ribbon} ${y(row) + 16}V${end}`
            const lit = c.steps.map((s) => progress.results[s.id] === 'done')
            return (
              <g key={c.id} className={`look-${row}`}>
                <path d={`M${x(0)} ${y(row)}${bend}`} stroke="var(--color-panel)" strokeWidth="10" />
                {lit.slice(0, 4).map((on, i) => on && <path key={i} d={`M${x(i)} ${y(row)}H${x(i + 1)}`} stroke="var(--c)" strokeWidth="10" />)}
                {lit.every(Boolean) && <path className="plug" pathLength="1" style={{ '--i': row } as CSSProperties} d={`M${x(4)} ${y(row)}${bend}`} stroke="var(--c)" strokeWidth="10" />}
              </g>
            )
          })}
        </svg>
        <ul>
          {CATEGORIES.map((c, row) => (
            <li key={c.id} className={`look-${row}`}>
              <h2 className="absolute text-base leading-none font-bold" style={{ left: x(0) - 22, top: y(row) - 42 }}>{c.title}</h2>
              <ol>
                {c.steps.map((step, i) => {
                  const on = progress.results[step.id] === 'done'
                  return (
                    <li key={step.id}>
                      <a href={`#/${c.id}/${i + 1}`} aria-label={`${step.title}${on ? ', feito' : ''}`} title={step.title} data-on={on || undefined} className="stop" style={{ left: x(i), top: y(row) }}>
                        <Icon name={step.icon} />
                      </a>
                    </li>
                  )
                })}
              </ol>
            </li>
          ))}
        </ul>
        <div className="absolute right-0 grid h-[62px] place-items-center rounded-2xl bg-panel-up px-4" style={{ top: end }}>
          <img src={logo} alt="Inatel cas@viva" className="h-10 w-auto" />
        </div>
      </div>
    </main>
  )
}
