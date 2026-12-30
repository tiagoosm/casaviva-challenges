import { useRef } from 'react'

/** The button and the question that must be answered before anything is erased. */
export function ResetGame({ onReset }: { onReset(): void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const keep = useRef<HTMLButtonElement>(null)
  return (
    <>
      <button
        type="button"
        className="press min-h-11 px-1 font-bold text-mut underline-offset-4 hover:underline"
        onClick={() => {
          dialog.current?.showModal()
          keep.current?.focus() // never start on the button that erases
        }}
      >
        Começar do zero
      </button>
      <dialog ref={dialog} aria-labelledby="reset-title" className="m-auto w-[min(92vw,27rem)] rounded-3xl bg-white p-6 text-ink backdrop:bg-[rgb(16_22_30/0.75)]">
        <h2 id="reset-title" className="text-2xl leading-tight font-extrabold">Apagar tudo e começar do zero?</h2>
        <p className="mt-2 text-lg leading-snug">Os desafios feitos e o tempo deste aparelho serão apagados.</p>
        <form method="dialog" className="mt-5 flex flex-wrap gap-3">
          <button className="btn" onClick={onReset}>Apagar tudo</button>
          <button ref={keep} className="btn btn-quiet">Continuar jogando</button>
        </form>
      </dialog>
    </>
  )
}
