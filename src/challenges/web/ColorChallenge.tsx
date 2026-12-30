import { useState } from 'react'
import { useDrag } from '../../drag/useDrag'
import type { ChallengeProps } from '../types'
import { colorOf, COLORS, verdict, type Page } from './colors'
import { Cinema, Stars } from './stickers'
import { Code, DROPPED_ON_PAGE, Line, Slot, Studio, Tray } from './Studio'

export const DAY = { command: 'Deixe o fundo azul-escuro.', hint: 'O fundo fica na linha background. O azul-escuro se chama navy.' }
const NIGHT = { command: 'Troque a cor do texto.', hint: 'O texto fica na linha color. No escuro, use uma cor clara.' }
const PROPERTIES = [
  { id: 'background', label: 'Cor do fundo', part: 'bg' },
  { id: 'color', label: 'Cor do texto', part: 'text' },
] as const

export function ColorChallenge({ onError, say, onProgress, onStage, onSolved }: ChallengeProps) {
  const [page, setPage] = useState<Page>({ background: 'white', color: 'black' })
  const [before, setBefore] = useState('white')

  const drag = useDrag((color, property) => {
    if (property === 'page') return say(DROPPED_ON_PAGE)
    const next = { ...page, [property]: color }
    const { name } = colorOf(color)
    const result = verdict(next)
    setBefore(page.background)
    setPage(next)
    onProgress({ day: 0, hidden: 0.5, right: 1 }[result])
    onStage(result === 'day' ? DAY : NIGHT)
    if (result === 'right') onSolved()
    else if (property === 'color') onError(result === 'day' ? `color mudou a cor do texto para ${name}. O fundo continuou igual.` : `Com o texto ${name}, ainda não dá para ler no escuro.`)
    else if (result === 'day') onError(`O fundo ficou ${name}. À noite, o céu é azul-escuro.`)
    else say('Virou noite! Mas cadê o texto?')
  })

  const fill = colorOf(page.background).hex
  return (
    <Studio
      file="cores.css"
      address="cinemanapraca.example"
      drag={drag}
      pageLook="wb-cinema"
      pageStyle={{ background: colorOf(before).hex, color: colorOf(page.color).hex }}
      code={
        <>
          <Line><Code>{'body {'}</Code></Line>
          {PROPERTIES.map(({ id, label, part }) => (
            <Line key={id} part={part} indent>
              <Code>{`${id}:`}</Code>
              <Slot drag={drag} id={id} label={label} value={page[id]} onIdle={() => say('Escolha uma cor das peças e troque por esta.')}>
                <i className="wb-dot" style={{ background: colorOf(page[id]).hex }} />{page[id]}
              </Slot>
              <Code>;</Code>
            </Line>
          ))}
          <Line><Code>{'}'}</Code></Line>
        </>
      }
      tray={
        <Tray>
          {COLORS.map(({ id, name, hex }) => (
            <button key={id} type="button" {...drag.piece(id)} className="tag wb-paint" aria-label={`${id}, ${name}`}>
              <i className="wb-dot" style={{ background: hex }} />
              {id}
              <small>{name}</small>
            </button>
          ))}
        </Tray>
      }
    >
      <i key={page.background} className="wb-spread" style={{ background: fill }} />
      <Stars />
      <div data-part="text" className="wb-over">
        <h2 className="wb-h1">Cinema na praça</h2>
        <p>Hoje à noite, com pipoca grátis.</p>
      </div>
      <Cinema className="wb-ground" />
    </Studio>
  )
}
