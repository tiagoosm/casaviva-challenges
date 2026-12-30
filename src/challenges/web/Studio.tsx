import { useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react'
import type { useDrag } from '../../drag/useDrag'
import { Icon } from '../../ui/Icon'
import { tokens } from './code'
import './web.css'

type Drag = ReturnType<typeof useDrag>
/** The parts that exist both in the code and on the page. Pointing at one side lights the other. */
export type PartName = 'bg' | 'title' | 'art' | 'text' | 'button' | 'button-2'

type Props = {
  file: string
  address: string
  drag: Drag
  code: ReactNode
  tray: ReactNode
  /** Sits at the end of the editor's tab bar. */
  corner?: ReactNode
  /** The code leaves and the page takes the whole scene. */
  finale?: boolean
  pageStyle?: CSSProperties
  pageLook: string
  children: ReactNode
}

export function Studio({ file, address, drag, code, tray, corner, finale, pageStyle, pageLook, children }: Props) {
  const [lit, setLit] = useState<string>()
  const light = (e: SyntheticEvent) => setLit((e.target as Element).closest<HTMLElement>('[data-part]')?.dataset.part)
  return (
    <div
      className="wb"
      data-lit={finale ? undefined : lit}
      data-finale={finale || undefined}
      onPointerOver={light}
      onFocus={light}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setLit(undefined)}
    >
      {!finale && (
        <div className="wb-left">
          <section className="wb-editor" aria-label="Código da página">
            <div className="wb-tabs">
              <span className="wb-tab"><Icon name="file-text" className="w-5" />{file}</span>
              {corner}
            </div>
            <div className="wb-code">{code}</div>
          </section>
          {tray}
        </div>
      )}
      <section className="wb-browser" aria-label="Página no navegador" key={finale ? 'finale' : 'work'}>
        <div className="wb-bar" aria-hidden="true">
          <Icon name="caret-left" className="w-6" />
          <Icon name="arrow-clockwise" className="w-6" />
          <span className="wb-address">{address}</span>
        </div>
        <div {...drag.target('page')} className={`wb-page ${pageLook}`} style={pageStyle} data-part="bg">{children}</div>
      </section>
    </div>
  )
}

export const Code = ({ children }: { children: string }) => (
  <span className="wb-text">
    {tokens(children).map((t, i) => <span key={i} data-kind={t.kind}>{t.text}</span>)}
  </span>
)

export const Line = ({ part, indent, children }: { part?: PartName; indent?: boolean; children: ReactNode }) => (
  <div className="wb-line" data-part={part} data-indent={indent || undefined}>{children}</div>
)

type SlotProps = {
  drag: Drag
  id: string
  /** The block sitting here, when it can be picked up again. */
  piece?: string
   label: string
  value: string
  onIdle(): void
  children?: ReactNode
}

/** A place in the code where a block fits. Pressed with nothing in hand, it calls `onIdle`. */
export function Slot({ drag, id, piece, label, value, onIdle, children }: SlotProps) {
  const target = drag.target(id)
  // With another block in hand this is only a place to drop it.
  const taken = piece && (drag.held === null || drag.held === piece)
  return (
    <button
      type="button"
      {...target}
      onClick={() => {
        if (!drag.held) onIdle()
        target.onClick()
      }}
      {...(taken ? drag.piece(piece) : {})}
      className="wb-slot"
      data-empty={!value || undefined}
      aria-label={`${label}: ${value || 'vazio'}`}
    >
      <span key={value} className={value ? 'wake wb-slot-in' : 'wb-slot-in'}>{children ?? value}</span>
    </button>
  )
}

export const Tray = ({ children }: { children: ReactNode }) => (
  <div className="wb-tray" role="group" aria-label="Peças">{children}</div>
)

export const DROPPED_ON_PAGE = 'Solte a peça no código. A página muda sozinha.'
