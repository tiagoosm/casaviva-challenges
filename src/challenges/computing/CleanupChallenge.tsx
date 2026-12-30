import { useState, type ReactNode } from 'react'
import type { ChallengeProps } from '../types'
import { CLEANUP_FILES, judge, passwordDone, progressOf, solvedCount, START, type Cleanup } from './cleanup'
import { FileArt, KeyArt, MailArt } from './desktop/art'
import { Desktop, Window } from './desktop/Desktop'
import { useFiling } from './desktop/Filing'
import { kindOf, type Kind } from './files'
import { weakness, type Piece, type Strength } from './password'
import { PasswordPanel } from './PasswordPanel'

const ATTACHMENTS = ['convite.pdf', 'boleto.pdf.exe']

export function CleanupChallenge({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [state, setState] = useState<Cleanup>(START)
  const [open, setOpen] = useState<'mail' | 'password' | null>(null)
  // The password on trial only counts after it survives the test.
  const [draft, setDraft] = useState<Piece[]>(START.password)

  function update(change: Partial<Cleanup>, message: string) {
    const next = { ...state, ...change }
    setState(next)
    onProgress(progressOf(next))
    if (solvedCount(next) > solvedCount(state)) say(message)
    if (solvedCount(next) === 3) onSolved()
  }

  const { drag, desk } = useFiling({
    files: CLEANUP_FILES,
    filed: state.filed,
    onError,
    onFiled: (id) => update({ filed: [...state.filed, id] }, 'Arquivos no lugar.'),
    onOther(piece, target) {
      const verdict = judge(piece, target)
      if (verdict === 'delete') update({ attachmentDeleted: true }, 'O anexo era um programa disfarçado. Já foi embora.')
      else if (verdict.wrong) onError(verdict.text)
      else say(verdict.text)
    },
  })
  function tested(level: Strength) {
    if (level === 'centuries') update({ password: draft }, 'Senha forte no lugar da fraca.')
    else if (passwordDone(state)) say('A senha forte já está valendo. Essa ficou só no treino.')
    else onError(weakness(draft))
  }

  const task = (id: 'mail' | 'password', label: string, Icon: () => ReactNode, pending: boolean) => (
    <button
      type="button"
      onClick={() => setOpen(open === id ? null : id)}
      aria-expanded={open === id}
      className="press relative flex min-h-11 items-center gap-1 rounded-lg px-1 font-bold whitespace-nowrap sm:gap-2 sm:px-2 aria-expanded:bg-[#3b4b60] [&>svg]:size-8 sm:[&>svg]:size-9"
    >
      <Icon />
      {label}
      {pending && <span className="absolute -top-1 -left-1 grid size-5 place-items-center rounded-full bg-wire text-sm text-ink" aria-label="tem problema">!</span>}
    </button>
  )

  return (
    <Desktop
      detail={solvedCount(state)}
      trash={drag.target('trash')}
      trashFull={state.attachmentDeleted}
      tasks={
        <>
          {task('mail', 'E-mail', MailArt, !state.attachmentDeleted)}
          {task('password', 'Senha', KeyArt, !passwordDone(state))}
        </>
      }
    >
      {/* The password window is tall, so it takes the place of the files instead of covering them. */}
      {open !== 'password' && desk}
      {open === 'mail' && (
        <Window title="E-mail" onClose={() => setOpen(null)} className="absolute inset-x-2 top-2 z-10 mx-auto max-w-lg">
          <div className="p-4">
            <p className="font-bold">Festa da escola</p>
            <p className="mt-2">Segue o convite. Abra também o boleto, é urgente!</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {ATTACHMENTS.filter((a) => !state.attachmentDeleted || kindOf(a) !== 'program').map((name) => (
                <li key={name}>
                  <button type="button" {...drag.piece(name)} className="flex min-h-14 items-center gap-2 rounded-lg bg-white px-3 font-mono font-bold shadow-[inset_0_0_0_2px_#9fb0c5] data-held:bg-wire [&>svg]:size-9">
                    <FileArt kind={kindOf(name) as Kind} />
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </Window>
      )}
      {open === 'password' && (
        <div className="p-2 pb-4">
          <Window title="Trocar senha" onClose={() => setOpen(null)} className="mx-auto max-w-2xl">
          <PasswordPanel value={draft} onChange={setDraft} onTested={tested} />
        </Window>
        </div>
      )}
    </Desktop>
  )
}
