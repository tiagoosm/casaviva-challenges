import { CATEGORIES } from '../challenges/registry'
import { doneCount, type Progress } from '../progress/progress'
import { useScreenTitle } from '../shell/useScreenTitle'
import { Icon } from '../ui/Icon'
import { ResetGame } from '../ui/ResetGame'

type Props = { progress: Progress; onMark(ids: string[], done: boolean): void; onReset(): void }

/** For the person running the activity: complete or clear any challenge on this device. */
export function Monitor({ progress, onMark, onReset }: Props) {
  const title = useScreenTitle('monitor')
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 pt-3 pb-6 sm:px-8">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <a href="#/" aria-label="Voltar" className="press grid size-11 place-items-center"><Icon name="caret-left" className="w-7" /></a>
        <h1 ref={title} tabIndex={-1} className="mr-auto text-[27px] leading-none font-extrabold">Monitor</h1>
        <ResetGame onReset={onReset} />
        <p className="w-full text-lg text-mut">Toque em um desafio para marcar ou desmarcar como feito. Todos já ficam abertos para o aluno.</p>
      </header>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((category, i) => {
          const ids = category.steps.map((s) => s.id)
          const all = doneCount(progress, ids) === ids.length
          return (
            <section key={category.id} aria-labelledby={`m-${category.id}`} className={`rounded-3xl bg-panel p-4 look-${i}`}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <h2 id={`m-${category.id}`} className="text-xl font-extrabold">{category.title}</h2>
                <button type="button" className="press min-h-11 px-2 font-bold text-mut underline underline-offset-4" onClick={() => onMark(ids, !all)}>
                  {all ? 'Desmarcar todos' : 'Concluir todos'}
                </button>
              </div>
              <ul className="flex flex-col gap-2">
                {category.steps.map((step) => {
                  const status = progress.results[step.id]
                  const done = status === 'done'
                  return (
                    <li key={step.id}>
                      <button type="button" aria-pressed={done} className="mark" onClick={() => onMark([step.id], !done)}>
                        <span className="mark-box">{done && <Icon name="check-fat" />}</span>
                        {step.title}
                        {status === 'skipped' && <span className="ml-auto text-base font-medium text-mut">pulado</span>}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>
    </main>
  )
}
