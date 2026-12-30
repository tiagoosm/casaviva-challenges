import { useState } from 'react'
import { useDrag } from '../../drag/useDrag'
import type { ChallengeProps } from '../types'
import { Sticker } from './stickers'
import { Code, DROPPED_ON_PAGE, Line, Studio, Tray } from './Studio'
import { BLOCKS, split, verdict, type Block, type Tags } from './tags'

const LINES: Record<Block, string> = {
  title: '<h1>Torneio de games</h1>',
  art: '<img src="game.png">',
  text: '<p>Sábado, 14h, na escola.</p>',
}
const PIECES = { open: '<button>Participar', close: '</button>' }
type Piece = keyof typeof PIECES
const GAPS = [0, 1, 2, 3]
const PLACES = ['Antes do título', 'Depois do título', 'Depois da imagem', 'No fim da página']

const VIEW: Record<Block, React.ReactNode> = {
  title: <h2 key="title" data-part="title" className="wb-h1">Torneio de games</h2>,
  art: <div key="art" data-part="art" className="wb-art"><Sticker name="game" /></div>,
  text: <p key="text" data-part="text">Sábado, 14h, na escola.</p>,
}

export function ButtonChallenge({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [tags, setTags] = useState<Tags>({ open: null, close: null })

  const drag = useDrag((piece, gap) => {
    if (gap === 'page') return say(DROPPED_ON_PAGE)
    const next = { ...tags, [piece]: Number(gap) }
    const result = verdict(next)
    setTags(next)
    onProgress({ stray: 0, unclosed: 0.5, early: 0.5, swallows: 0.5, right: 1 }[result])
    if (result === 'right') onSolved()
    else if (result === 'stray') say('Nada mudou: </button> fecha um botão que ainda não abriu.')
    else if (result === 'early') onError('O </button> ficou antes do botão. Ele precisa vir depois.')
    else if (result === 'swallows') onError('O botão fechou tarde demais e engoliu um pedaço da página.')
    else say(next.open === 3 ? 'O botão apareceu! Agora feche com </button>.' : 'O botão abriu e não fechou: engoliu o resto da página!')
  })

  // A placed tag is also part of its line: with the other tag in hand, it is a place to drop.
  const piece = (id: Piece) => (
    <button key={id} type="button" {...(tags[id] !== null && drag.held !== null && drag.held !== id ? drag.target(String(tags[id])) : drag.piece(id))} data-part="button" className="tag wb-chip">{PIECES[id]}</button>
  )
  const waiting = (Object.keys(PIECES) as Piece[]).filter((id) => tags[id] === null)
  const { before, inside, after } = split(tags)
  const show = (blocks: Block[]) => blocks.map((b) => VIEW[b])

  return (
    <Studio
      file="pagina.html"
      address="torneiodegames.example"
      drag={drag}
      pageLook="wb-games"
      code={GAPS.map((gap) => (
        <div key={gap}>
          <div className="wb-gap" data-target={gap} data-over={drag.target(String(gap))['data-over']}>
            {tags.open === gap && piece('open')}
            {tags.close === gap && piece('close')}
            <button type="button" {...drag.target(String(gap))} className="wb-gap-spot" aria-label={PLACES[gap]} />
          </div>
          {gap < 3 && <Line part={BLOCKS[gap]}><Code>{LINES[BLOCKS[gap]]}</Code></Line>}
        </div>
      ))}
      tray={<Tray>{waiting.map(piece)}</Tray>}
    >
      {show(before)}
      {inside && (
        <div data-part="button" className="wb-button" data-swollen={inside.length > 0 || undefined}>
          <span>Participar</span>
          {show(inside)}
        </div>
      )}
      {show(after)}
    </Studio>
  )
}
