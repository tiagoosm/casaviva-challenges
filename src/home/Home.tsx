import type { CSSProperties } from 'react'
import { CATEGORIES } from '../challenges/registry'
import type { Category } from '../challenges/types'
import { doneCount, type Progress } from '../progress/progress'
import { useScreenTitle } from '../shell/useScreenTitle'
import { Icon } from '../ui/Icon'
import { useWide } from '../ui/useWide'
import { Logo } from './Logo'
import { Scene } from './Scene'
import { Trail } from './Trail'

function Lights({ category, progress }: { category: Category; progress: Progress }) {
  return (
    <span className="lights">
      {category.steps.map((s) => <i key={s.id} data-on={progress.results[s.id] === 'done' || undefined} />)}
      <span className="sr-only">, {doneCount(progress, category.steps.map((s) => s.id))} de 5 feitos</span>
    </span>
  )
}

/** The first screen has only the category cards. Choosing one opens its trail on a screen of its own. */
export function Home({ chosen, progress }: { chosen?: Category; progress: Progress }) {
  const isWide = useWide()
  const title = useScreenTitle(chosen?.id ?? 'home')

  if (chosen)
    return (
      <main className={`flex flex-1 flex-col overflow-x-clip lg:flex-row look-${CATEGORIES.indexOf(chosen)}`}>
        <div className="cover">
          <a href="#/" aria-label="Voltar" className="press grid size-12 shrink-0 place-items-center text-ink"><Icon name="caret-left" className="w-8" /></a>
          <div className="kit-foot !pl-0 lg:!p-0">
            <h1 ref={title} tabIndex={-1} className="tape">{chosen.title}</h1>
            <Lights category={chosen} progress={progress} />
          </div>
          <p className="cover-text">{chosen.about}</p>
          <Scene category={chosen.id} />
        </div>
        <div className="flex flex-1 pt-4 pb-3"><Trail category={chosen} progress={progress} narrow={!isWide} /></div>
      </main>
    )

  return (
    <main className="flex flex-1 flex-col overflow-x-clip">
      <h1 ref={title} tabIndex={-1} className="sr-only">Desafios do Inatel cas@viva</h1>
      <div className="bg-white px-4 py-2 lg:px-10"><Logo /></div>
      <ul className="mx-auto grid w-full max-w-7xl flex-1 auto-rows-[minmax(92px,1fr)] gap-[22px] px-4 pt-6 pb-7 lg:grid-cols-6 lg:grid-rows-2 lg:gap-x-8 lg:gap-y-12 lg:px-10 lg:pt-11 lg:pb-9">
        {CATEGORIES.map((c, i) => (
          <li key={c.id} className={`flex min-h-0 look-${i} ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`} style={{ '--i': i } as CSSProperties}>
            <a href={`#/${c.id}`} className="kit">
              <span className="kit-foot">
                <span className="tape">{c.title}</span>
                <Lights category={c} progress={progress} />
              </span>
              <Scene category={c.id} />
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
