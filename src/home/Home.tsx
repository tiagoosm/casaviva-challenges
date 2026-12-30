import type { ReactNode } from 'react'
import { CATEGORIES } from '../challenges/registry'
import type { Category } from '../challenges/types'
import { doneCount, type Progress } from '../progress/progress'
import { useSecondsLeft } from '../shell/Clock'
import { useScreenTitle } from '../shell/useScreenTitle'
import { Icon } from '../ui/Icon'
import { ResetGame } from '../ui/ResetGame'
import { useWide } from '../ui/useWide'
import { Logo } from './Logo'
import { Trail } from './Trail'

/** Quiet while there is time to play, a full button once the time is up. */
function ResultLink({ progress }: { progress: Progress }) {
  const over = useSecondsLeft(progress) === 0
  return (
    <a href="#/fim" className={over ? 'btn look-0' : 'press flex min-h-11 items-center px-1 font-bold text-mut underline-offset-4 hover:underline'}>
      Ver resultado
    </a>
  )
}

type Props = { chosen?: Category; progress: Progress; clock: ReactNode; onReset(): void }

/** Large screens show the cards and the trail together. Small ones show the cards, then the trail. */
export function Home({ chosen, progress, clock, onReset }: Props) {
  const isWide = useWide()
  // With the cards still on screen, choosing one must not pull focus away from it.
  const title = useScreenTitle(isWide ? 'wide' : (chosen?.id ?? 'home'))
  const category = chosen ?? CATEGORIES[0]
  const look = `look-${CATEGORIES.indexOf(category)}`

  const trail = (
    <section className={`flex min-w-0 flex-1 flex-col ${look}`} aria-label={`Desafios de ${category.title}`}>
      <div className="flex min-h-14 items-center gap-2 px-3 pt-2 sm:px-8">
        {!isWide && <a href="#/" aria-label="Voltar" className="press grid size-11 place-items-center"><Icon name="caret-left" className="w-7" /></a>}
        {!isWide && <h1 ref={title} tabIndex={-1} className="text-[27px] leading-none font-extrabold">{category.title}</h1>}
        <span className="ml-auto">{clock}</span>
      </div>
      <Trail key={category.id} category={category} progress={progress} narrow={!isWide} />
    </section>
  )
  if (chosen && !isWide) return <main className="flex flex-1 flex-col pb-3">{trail}</main>

  return (
    <main className="flex flex-1">
      <section className="flex w-full flex-col px-4 pt-3 pb-2 lg:w-[clamp(340px,33vw,460px)] lg:shrink-0 lg:bg-side lg:px-7 lg:pt-4">
        <h1 ref={isWide || !chosen ? title : undefined} tabIndex={-1} className="sr-only">Desafios do Inatel cas@viva</h1>
        <div className="mb-3 flex items-center justify-between">
          <Logo />
          {!isWide && clock}
        </div>
        <ul className="flex flex-1 flex-col gap-[18px]">
          {CATEGORIES.map((c, i) => (
            <li key={c.id} className={`flex min-h-16 flex-1 lg:max-h-28 look-${i}`}>
              <a href={`#/${c.id}`} className="card" aria-current={isWide ? c === category : undefined} data-lit={!isWide || c === category || undefined}>
                {c.title}
                <span className="card-count">{doneCount(progress, c.steps.map((s) => s.id))} de 5</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex min-h-14 flex-wrap items-center justify-between gap-x-4">
          <ResetGame onReset={onReset} />
          <ResultLink progress={progress} />
        </div>
      </section>
      {isWide && trail}
    </main>
  )
}
