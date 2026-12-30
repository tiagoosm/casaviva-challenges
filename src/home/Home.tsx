import { useRef, useSyncExternalStore, type ReactNode } from 'react'
import logo from '../assets/logo.png'
import { CATEGORIES } from '../challenges/registry'
import { isPlayable, type Category } from '../challenges/types'
import { doneCount, type Progress } from '../progress/progress'
import { useScreenTitle } from '../shell/useScreenTitle'
import { Icon } from '../ui/Icon'
import { Trail } from './Trail'

const wide = matchMedia('(min-width: 1024px)')
const watchWide = (notify: () => void) => {
  wide.addEventListener('change', notify)
  return () => wide.removeEventListener('change', notify)
}

type Props = { chosen?: Category; progress: Progress; clock: ReactNode; onReset(): void }

/** Large screens show the cards and the trail together. Small ones show the cards, then the trail. */
export function Home({ chosen, progress, clock, onReset }: Props) {
  const isWide = useSyncExternalStore(watchWide, () => wide.matches)
  const dialog = useRef<HTMLDialogElement>(null)
  // With the cards still on screen, choosing one must not pull focus away from it.
  const title = useScreenTitle(isWide ? 'wide' : (chosen?.id ?? 'home'))
  const keep = useRef<HTMLButtonElement>(null)
  const category = chosen ?? CATEGORIES[0]
  const look = `look-${CATEGORIES.indexOf(category)}`
  const ready = category.steps.some(isPlayable)

  const trail = (
    <section className={`flex min-w-0 flex-1 flex-col ${look}`} aria-label={`Desafios de ${category.title}`}>
      <div className="flex min-h-14 items-center gap-2 px-3 pt-2 sm:px-8">
        {!isWide && <a href="#/" aria-label="Voltar" className="press grid size-11 place-items-center"><Icon name="caret-left" className="w-7" /></a>}
        {!isWide && <h1 ref={title} tabIndex={-1} className="text-[27px] leading-none font-extrabold">{category.title}</h1>}
        {!ready && <p className="font-bold text-mut max-lg:hidden">Estes desafios ainda estão sendo feitos.</p>}
        <span className="ml-auto">{clock}</span>
      </div>
      {!ready && !isWide && <p className="px-5 font-bold text-mut">Estes desafios ainda estão sendo feitos.</p>}
      <Trail key={category.id} category={category} progress={progress} narrow={!isWide} />
    </section>
  )
  if (chosen && !isWide) return <main className="flex flex-1 flex-col pb-3">{trail}</main>

  return (
    <main className="flex flex-1">
      <section className="flex w-full flex-col px-4 pt-3 pb-2 lg:w-[clamp(340px,33vw,460px)] lg:shrink-0 lg:bg-side lg:px-7 lg:pt-4">
        <h1 ref={isWide || !chosen ? title : undefined} tabIndex={-1} className="sr-only">Desafios do Inatel cas@viva</h1>
        <div className="mb-3 flex items-center justify-between">
          <img src={logo} alt="Inatel cas@viva" className="h-10 w-auto lg:h-11" />
          {!isWide && clock}
        </div>
        <ul className="flex flex-1 flex-col gap-[18px]">
          {CATEGORIES.map((c, i) => (
            <li key={c.id} className={`flex min-h-16 flex-1 lg:max-h-28 look-${i}`}>
              <a href={`#/${c.id}`} className="card" aria-current={isWide ? c === category : undefined} data-lit={!isWide || c === category || undefined}>
                {c.title}
                <span className="card-count">{c.steps.some(isPlayable) ? `${doneCount(progress, c.steps.map((s) => s.id))} de 5` : 'Em breve'}</span>
              </a>
            </li>
          ))}
        </ul>
        <button type="button" className="press mt-3 min-h-11 self-start px-1 font-bold text-mut underline-offset-4 hover:underline" onClick={() => {
            dialog.current?.showModal()
            keep.current?.focus() // never start on the button that erases
          }}>
          Começar do zero
        </button>
      </section>
      {isWide && trail}
      <dialog ref={dialog} aria-labelledby="reset-title" className="m-auto w-[min(92vw,27rem)] rounded-3xl bg-white p-6 text-ink backdrop:bg-[rgb(16_22_30/0.75)]">
        <h2 id="reset-title" className="text-2xl leading-tight font-extrabold">Apagar tudo e começar do zero?</h2>
        <p className="mt-2 text-lg leading-snug">Os desafios feitos e o tempo deste aparelho serão apagados.</p>
        <form method="dialog" className="mt-5 flex flex-wrap gap-3">
          <button className="btn" onClick={onReset}>Apagar tudo</button>
          <button ref={keep} className="btn btn-quiet">Continuar jogando</button>
        </form>
      </dialog>
    </main>
  )
}
