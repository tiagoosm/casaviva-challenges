import type { ReactNode } from 'react'
import { BinArt } from './art'
import { Wallpaper } from './Wallpaper'

type Props = {
  children: ReactNode
  /** Buttons for the programs in the taskbar. */
  tasks?: ReactNode
  /** Drop target props for the trash. Without them there is no trash. */
  trash?: object
  trashFull?: boolean
  detail?: number
}

export function Desktop({ children, tasks, trash, trashFull = false, detail = 3 }: Props) {
  return (
    <div className="monitor">
      <div className="screen">
        <Wallpaper detail={detail} />
        <div className="workspace">{children}</div>
        <div className={`taskbar ${tasks || trash ? '' : 'taskbar-slim'}`}>
          <StartMark />
          {tasks}
          {trash && (
            <button type="button" {...trash} className="icon ml-auto flex-row! justify-center px-2!">
              <BinArt full={trashFull} />
              <span>Lixeira</span>
            </button>
          )}
          {!trash && <span className="ml-auto pr-2 text-sm">{new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>}
        </div>
      </div>
    </div>
  )
}

const StartMark = () => (
  <svg viewBox="0 0 20 20" className="mx-1 hidden w-5 shrink-0 sm:block" aria-hidden="true">
    <path d="M10 18V9M5.5 12.500a6 6 0 0 1 0-8.500M14.5 12.500a6 6 0 0 0 0-8.5" fill="none" stroke="#8fd0ee" strokeWidth="2" strokeLinecap="round" />
    <circle cx="10" cy="8" r="2" fill="#ffc530" />
  </svg>
)

export function Window({ title, onClose, className = '', children }: { title: string; onClose?: () => void; className?: string; children: ReactNode }) {
  return (
    <section className={`window ${className}`} aria-label={title}>
      <div className="window-bar">
        <span className="flex-1 truncate">{title}</span>
        {onClose && (
          <button type="button" onClick={onClose} aria-label={`Fechar ${title}`} className="grid size-11 place-items-center rounded-tr-[9px] hover:bg-stop hover:text-white">
            <svg viewBox="0 0 16 16" width="16" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="2.2" /></svg>
          </button>
        )}
      </div>
      {children}
    </section>
  )
}
