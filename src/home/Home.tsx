import { useRef } from 'react'
import { CATEGORIES } from '../challenges/registry'
import { doneCount, type Progress } from '../progress/progress'

/** Each object has its own size and place on the mat, like things left on a bench. */
const PLACE = [
  'lg:col-span-5 lg:row-start-1',
  'lg:col-span-3 lg:row-start-1 lg:mt-5',
  'lg:col-span-4 lg:row-start-1 lg:-mt-1',
  'lg:col-span-6 lg:row-start-2 lg:mr-6',
  'lg:col-span-5 lg:row-start-2 lg:-mt-3',
]

export function Home({ progress, onReset }: { progress: Progress; onReset(): void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-3 pt-3 pb-4 sm:px-6">
      <h1 className="sr-only">Desafios do Inatel cas@viva</h1>
      <div className="mat flex flex-1 p-3 sm:p-6 lg:px-10">
        <svg viewBox="0 0 150 60" className="cord hidden lg:block" aria-hidden="true">
          <circle cx="22" cy="30" r="11" fill="#dfe7f0" /><circle cx="22" cy="30" r="5" fill="#8b9bb0" />
          <path d="M22 30c34 0 30 20 58 18s36-24 70-18" fill="none" stroke="#1b2432" strokeWidth="5" />
        </svg>
        <ul className="grid w-full flex-1 content-around gap-x-8 gap-y-0 sm:gap-y-3 sm:grid-cols-2 lg:grid-cols-12">
        {CATEGORIES.map(({ id, title, Art, challenges }, i) => {
          const done = doneCount(progress, challenges.map((c) => c.id))
          const ready = challenges.length > 0
          const inside = (
            <>
              <span className="block h-24 w-[45%] shrink-0 sm:h-40 sm:w-full lg:h-[clamp(120px,23.5vh,270px)]"><Art lit={done} /></span>
              <span className="block sm:mt-2 sm:flex sm:items-baseline sm:justify-center sm:gap-3">
                <span className="block text-2xl font-extrabold">{title}</span>
                <span className="block font-bold">{ready ? `${done} de 5` : 'Em breve'}</span>
              </span>
            </>
          )
          const look = 'flex items-center gap-5 rounded-xl p-2 text-white sm:block'
          return (
            <li key={id} className={PLACE[i]}>
              {ready ? <a href={`#/${id}`} className={`press object ${look}`}>{inside}</a> : <div className={look}>{inside}</div>}
            </li>
          )
        })}
      </ul>
      </div>
      <button type="button" className="press mt-4 min-h-11 self-center rounded-lg bg-mat-edge px-4 font-bold text-white" onClick={() => dialog.current?.showModal()}>
        Começar do zero
      </button>
      <dialog ref={dialog} className="m-auto w-[min(92vw,26rem)] rounded-xl bg-sheet p-5 text-ink backdrop:bg-[rgb(16_27_43/0.7)]">
        <h2 className="text-xl font-extrabold">Apagar tudo e começar do zero?</h2>
        <p className="mt-2">Os pontos, os desafios feitos e o tempo deste aparelho serão apagados.</p>
        <form method="dialog" className="mt-5 flex flex-wrap gap-3">
          <button className="btn btn-main" onClick={onReset}>Apagar tudo</button>
          <button className="btn btn-quiet">Continuar jogando</button>
        </form>
      </dialog>
    </main>
  )
}
