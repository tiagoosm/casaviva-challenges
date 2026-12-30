import { useRef } from 'react'
import { CATEGORIES } from '../challenges/registry'
import { doneCount, type Progress } from '../progress/progress'
import { Photo3D } from './Photo3D'
import { arduino, browser, computer, robot, safe } from './three/models'
import type { Model } from './three/stage'

const MODELS: Model[] = [
  { build: computer, yaw: 0.42 },
  { build: safe, yaw: -0.5 },
  { build: arduino, yaw: 0.3 },
  { build: robot, yaw: 0.12 },
  { build: browser, yaw: -0.42 },
]

/** Three objects in front, two behind: the row lengths differ so the bench never reads as a grid of cards. */
const PLACE = ['lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-5 lg:col-start-2', 'lg:col-span-5']

export function Home({ progress, onReset }: { progress: Progress; onReset(): void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-3 pt-1 pb-3 sm:px-6">
      <h1 className="sr-only">Desafios do Inatel cas@viva</h1>
      <ul className="grid w-full flex-1 content-around gap-x-8 gap-y-0 sm:gap-y-3 sm:grid-cols-2 lg:grid-cols-12">
        {CATEGORIES.map(({ id, title, Art, challenges }, i) => {
          const done = doneCount(progress, challenges.map((c) => c.id))
          const ready = challenges.length > 0
          const inside = (
            <>
              <span className="block h-26 w-[48%] shrink-0 sm:h-48 sm:w-full lg:h-[clamp(150px,34vh,340px)]"><Photo3D model={MODELS[i]} lit={done} order={i} fallback={<Art lit={done} />} /></span>
              <span className="relative block sm:-mt-3 sm:flex sm:items-baseline sm:justify-center sm:gap-3">
                <span className="block text-2xl font-extrabold">{title}</span>
                <span className="block font-bold text-[#b9c0c9]">{ready ? `${done} de 5` : 'Em breve'}</span>
              </span>
            </>
          )
          const look = 'flex items-center gap-5 rounded-xl text-white sm:block sm:p-1'
          return (
            <li key={id} className={PLACE[i]}>
              {ready ? <a href={`#/${id}`} className={`press object ${look}`}>{inside}</a> : <div className={look}>{inside}</div>}
            </li>
          )
        })}
      </ul>
      <button type="button" className="press mt-2 min-h-11 self-center rounded-lg bg-mat-edge px-4 font-bold text-white" onClick={() => dialog.current?.showModal()}>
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
