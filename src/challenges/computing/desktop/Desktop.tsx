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
        <div className="taskbar">
          {tasks}
          {trash && (
            <button type="button" {...trash} className="icon ml-auto min-w-24 flex-row! justify-center px-2!">
              <BinArt full={trashFull} />
              <span>Lixeira</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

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
