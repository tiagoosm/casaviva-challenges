import { CATEGORIES } from '../challenges/registry'
import type { Category } from '../challenges/types'
import { doneCount, type Progress } from '../progress/progress'
import { useScreenTitle } from '../shell/useScreenTitle'
import { Icon } from '../ui/Icon'
import { useWide } from '../ui/useWide'
import { Logo } from './Logo'
import { Trail } from './Trail'

/** The first screen has only the category cards. Choosing one opens its trail on a screen of its own. */
export function Home({ chosen, progress }: { chosen?: Category; progress: Progress }) {
  const isWide = useWide()
  const title = useScreenTitle(chosen?.id ?? 'home')

  if (chosen)
    return (
      <main className={`flex flex-1 flex-col pb-3 look-${CATEGORIES.indexOf(chosen)}`}>
        <div className="flex min-h-14 items-center gap-2 px-3 pt-2 sm:px-8">
          <a href="#/" aria-label="Voltar" className="press grid size-11 place-items-center"><Icon name="caret-left" className="w-7" /></a>
          <h1 ref={title} tabIndex={-1} className="text-[27px] leading-none font-extrabold">{chosen.title}</h1>
        </div>
        <Trail category={chosen} progress={progress} narrow={!isWide} />
      </main>
    )

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 pt-3 pb-6 lg:pt-6 lg:pb-10">
      <h1 ref={title} tabIndex={-1} className="sr-only">Desafios do Inatel cas@viva</h1>
      <div className="mb-3 self-start lg:mb-5"><Logo /></div>
      <ul className="flex flex-1 flex-col gap-[18px]">
        {CATEGORIES.map((c, i) => (
          <li key={c.id} className={`flex min-h-16 flex-1 lg:max-h-32 look-${i}`}>
            <a href={`#/${c.id}`} className="card">
              {c.title}
              <span className="card-count">{doneCount(progress, c.steps.map((s) => s.id))} de 5</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
