import { useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useDrag } from '../../drag/useDrag'
import type { ChallengeProps } from '../types'
import { FileArt } from './desktop/art'
import { Desktop, Window } from './desktop/Desktop'
import { KIND_NAMES, kindOf, type Kind } from './files'

const STUBS: { id: string; kind: Kind }[] = [
  { id: 'foto-praia', kind: 'photo' },
  { id: 'musica-rap', kind: 'music' },
  { id: 'texto-aula', kind: 'text' },
  { id: 'video-gol', kind: 'video' },
]
const ENDINGS = ['.mp4', '.jpg', '.pdf', '.mp3']

export function ExtensionsChallenge({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [plugged, setPlugged] = useState<Record<string, string>>({})
  const [arrived, setArrived] = useState(false)

  const drag = useDrag((ending, id) => {
    const stub = STUBS.find((s) => s.id === id)
    if (!stub || plugged[id]) return
    const kind = kindOf(id + ending)
    if (kind !== stub.kind) {
      onError(`${ending} é final de ${KIND_NAMES[kind as Kind]}. O arquivo ${id} continuou em branco.`)
      return
    }
    const next = { ...plugged, [id]: ending }
    setPlugged(next)
    onProgress(Object.keys(next).length / 6) // the download window is the last third
    if (Object.keys(next).length < STUBS.length) return
    setArrived(true)
    say('Chegaram 3 arquivos. Um deles está escondendo o fim do nome. Puxe a borda da coluna Nome.')
  })

  if (arrived) return <Downloads onError={onError} say={say} onProgress={onProgress} onSolved={onSolved} />

  return (
    <Desktop>
      <div className="flex h-full flex-col justify-between gap-4 p-3 sm:p-6">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {STUBS.map(({ id, kind }) => {
            const ending = plugged[id]
            return (
              <li key={id}>
                <button type="button" {...drag.target(id)} className="icon stub h-full w-full">
                  {ending ? <span key="on" className="stub-art wake"><FileArt kind={kind} /></span> : <span className="stub-art"><FileArt kind="blank" /></span>}
                  <span className="mt-1 flex items-center font-mono text-sm font-semibold whitespace-nowrap text-ink sm:text-lg">
                    {id}
                    <span className={`ml-0.5 rounded-md px-1 font-bold ${ending ? 'bg-wire text-ink' : 'border-2 border-dashed border-[#7d8da0] text-transparent'}`}>
                      {ending ?? '.???'}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        <div className="mx-auto flex justify-center gap-2 rounded-2xl bg-[#1b2836] p-3 sm:gap-4 sm:px-6">
          {ENDINGS.filter((e) => !Object.values(plugged).includes(e)).map((e) => (
            <button key={e} type="button" {...drag.piece(e)} className="tag px-2! sm:px-4! sm:text-xl!">{e}</button>
          ))}
        </div>
      </div>
    </Desktop>
  )
}

const ARRIVALS = [
  { name: 'praia.jpg', size: '2 MB' },
  { name: 'foto.jpg.exe', size: '9 MB' },
  { name: 'show.mp3', size: '4 MB' },
]
const WIDEST = 6 // extra characters the Nome column can gain
const SHOWS_ALL = 3.2 // enough for the longest name

function Downloads({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [extra, setExtra] = useState(0)
  const [grab, setGrab] = useState<{ x: number; extra: number } | null>(null)
  const [deleted, setDeleted] = useState(false)
  const revealed = extra >= SHOWS_ALL

  const drag = useDrag((name) => {
    if (!revealed) say('Veja o nome inteiro primeiro. Puxe a borda da coluna Nome.')
    else if (kindOf(name) !== 'program') onError(`${name} é mesmo ${KIND_NAMES[kindOf(name) as Kind]}. Pode ficar.`)
    else {
      setDeleted(true)
      onSolved()
    }
  })

  function widen(value: number) {
    const next = Math.min(WIDEST, Math.max(0, value))
    setExtra(next)
    if (next < SHOWS_ALL || revealed) return
    onProgress(5 / 6)
    say('Agora o nome inteiro apareceu. Jogue na lixeira o que não é foto nem música.')
  }
  const handle = {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      e.currentTarget.setPointerCapture(e.pointerId)
      setGrab({ x: e.clientX, extra })
    },
    onPointerMove(e: PointerEvent) {
      if (grab) widen(grab.extra + (e.clientX - grab.x) / 8)
    },
    onPointerUp(e: PointerEvent) {
      // A tap, with no pull, opens the column all the way.
      if (grab && Math.abs(e.clientX - grab.x) < 4) widen(WIDEST)
      setGrab(null)
    },
    onPointerCancel: () => setGrab(null),
    onKeyDown(e: KeyboardEvent) {
      if (e.key === 'ArrowRight') widen(extra + 2)
      if (e.key === 'ArrowLeft') widen(extra - 2)
    },
  }
  // 9.3 characters fit "praia.jpg" whole and cut "foto.jpg.exe" right after ".jpg".
  const columns = { gridTemplateColumns: `calc(${9.3 + extra}ch + 58px) 1fr` }

  return (
    <Desktop trash={drag.target('trash')} trashFull={deleted}>
      <div className="flex h-full items-start justify-center p-2 pt-4 sm:pt-10">
        <Window title="Arquivos recebidos" className="w-full max-w-xl">
          <div className="grid border-b-2 border-line bg-white font-mono text-sm font-bold sm:text-base" style={columns}>
            <span className="relative py-3 pl-3">
              Nome
              <span
                role="slider"
                tabIndex={0}
                aria-label="Largura da coluna Nome"
                aria-valuemin={0}
                aria-valuemax={WIDEST}
                aria-valuenow={Math.round(extra)}
                {...handle}
                className="absolute inset-y-0 -right-5 grid w-11 cursor-col-resize touch-none place-items-center"
              >
                <svg viewBox="0 0 28 28" width="28" aria-hidden="true">
                  <rect x="1" y="3" width="26" height="22" rx="8" fill="#ffc53d" />
                  <path d="M14 7v14M9 10l-4 4 4 4M19 10l4 4-4 4" fill="none" stroke="#14233a" strokeWidth="2.2" />
                </svg>
              </span>
            </span>
            <span className="py-3 pl-7">Tamanho</span>
          </div>
          <ul className="min-h-44">
            {ARRIVALS.filter((a) => !deleted || kindOf(a.name) !== 'program').map(({ name, size }) => {
              const kind = kindOf(name)
              const looksLike = kind === 'program' && !revealed ? 'photo' : kind
              return (
                <li key={name}>
                  <button
                    type="button"
                    {...drag.piece(name)}
                    aria-label={revealed ? name : `${name.slice(0, 8)}, nome cortado`}
                    className="grid min-h-14 w-full items-center bg-white font-mono text-sm sm:text-base data-held:bg-wire"
                    style={columns}
                  >
                    <span className="flex min-w-0 items-center gap-2 pl-3 [&>svg]:size-9 [&>svg]:shrink-0">
                      <FileArt key={looksLike} kind={looksLike as Kind} />
                      <span className="w-full truncate text-left">{name}</span>
                    </span>
                    <span className="pl-7 text-left text-ink-soft">{size}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </Window>
      </div>
    </Desktop>
  )
}
