import { useState } from 'react'
import { useDrag } from '../../drag/useDrag'
import type { ChallengeProps } from '../types'
import { Sticker } from './stickers'
import { Code, DROPPED_ON_PAGE, Line, Slot, Studio, Tray } from './Studio'
import { fits, GOAL, place, START, takeOut, tray } from './title'

export function TitleChallenge({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [title, setTitle] = useState(START)
  const { words, loose } = title

  const drag = useDrag((word, slot) => {
    if (slot === 'page') return say(DROPPED_ON_PAGE)
    const next = place(title, word, slot)
    setTitle(next)
    onProgress(fits(next) / GOAL.length)
    if (slot === 'loose') return onError(`Fora do <h1>, "${word}" não entra no título. Vira texto pequeno.`)
    if (fits(next) === GOAL.length) return onSolved()
    if (GOAL[Number(slot)] !== word) return onError(`O título ficou "${next.words.join(' ')}". O desenho mostra outra coisa.`)
    if (fits(next) === 2 && next.words[1] !== GOAL[1]) say('Quase! Agora confira a palavrinha do meio.')
  })

  function putBack() {
    if (!loose) return say('Esta linha fica fora do título.')
    setTitle(takeOut(title))
  }

  return (
    <Studio
      file="pagina.html"
      address="bichoradical.example"
      drag={drag}
      pageLook="wb-skate"
      code={
        <>
          <Line part="title">
            <Code>{'<h1>'}</Code>
            {words.map((word, i) => (
              <Slot key={i} drag={drag} id={String(i)} label={`Palavra ${i + 1} do título`} value={word} onIdle={() => say('Escolha uma palavra das peças e troque por esta.')} />
            ))}
            <Code>{'</h1>'}</Code>
          </Line>
          <Line part="text">
            <Slot drag={drag} id="loose" label="Linha fora do título" value={loose ?? ''} onIdle={putBack} />
          </Line>
          <Line part="art"><Code>{'<img src="foto.png">'}</Code></Line>
        </>
      }
      tray={<Tray>{tray(title).map((w) => <button key={w} type="button" {...drag.piece(w)} className="tag">{w}</button>)}</Tray>}
    >
      <h2 data-part="title" className="wb-h1">
        {words.map((word, i) => <span key={word} className="wake inline-block">{word}{i < 2 && <>&nbsp;</>}</span>)}
      </h2>
      {loose && <p data-part="text" className="wb-loose">{loose}</p>}
      <div data-part="art" className="wb-art"><Sticker name="cachorro" /></div>
    </Studio>
  )
}
