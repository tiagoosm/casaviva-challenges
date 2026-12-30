import type { ReactNode } from 'react'
import { Icon } from '../../../ui/Icon'
import { BinArt } from './art'
import { Wallpaper } from './Wallpaper'

type Props = {
  children: ReactNode
  /** Buttons for the programs in the taskbar. */
  tasks?: ReactNode
  /** Drop target props for the trash. Without them there is no trash. */
  trash?: object
  trashFull?: boolean
  /** 0 to 3: draws a wallpaper that goes from coarse blocks to sharp. Without it the screen is plain. */
  detail?: number
}

export function Desktop({ children, tasks, trash, trashFull = false, detail }: Props) {
  return (
    <div className="monitor">
      <div className="screen">
        {detail !== undefined && <Wallpaper detail={detail} />}
        <div className="workspace">{children}</div>
        {(tasks || trash) && <div className="taskbar">
          {tasks}
          {trash && (
            <button type="button" {...trash} className="icon ml-auto flex-row! justify-center px-1! font-bold max-sm:[&>svg]:size-10 sm:px-2!">
              <BinArt full={trashFull} />
              <span>Lixeira</span>
            </button>
          )}
        </div>}
      </div>
      <div className="chin"><i /></div>
    </div>
  )
}

export function Window({ title, onClose, className = '', children }: { title: string; onClose?: () => void; className?: string; children: ReactNode }) {
  return (
    <section className={`window ${className}`} aria-label={title}>
      <div className="window-bar">
        <span className="flex-1 truncate">{title}</span>
        {onClose && (
          <button type="button" onClick={onClose} aria-label={`Fechar ${title}`} className="press mr-1 grid size-11 place-items-center rounded-full">
            <Icon name="x" className="w-5" />
          </button>
        )}
      </div>
      {children}
    </section>
  )
}
