import { useRef, useState } from 'react'
import { useDrag } from '../../drag/useDrag'
import { Icon } from '../../ui/Icon'
import type { ChallengeProps } from '../types'
import { EMPTY, hasText, MAX_TITLE, missing, missingText, OPTIONS, titleSize, type Card, type Kind } from './card'
import { Sticker, type StickerName } from './stickers'
import { Code, Line, Slot, Studio } from './Studio'

const KINDS: { id: Kind; tab: string; place: string }[] = [
  { id: 'color', tab: 'Cor', place: 'É uma cor. Ela vai em background.' },
  { id: 'art', tab: 'Desenho', place: 'É um desenho. Ele vai em src.' },
  { id: 'action', tab: 'Ação', place: 'É uma ação. Ela vai em onclick.' },
  { id: 'label', tab: 'Texto', place: 'É o texto do botão. Ele vai antes de </button>.' },
]
const PAPERS = ['#ff5b8a', '#2f9bf0', '#fff', '#8b5cf0', '#2fbf8a', '#ff8a1f']

export function CardChallenge({ onError, say, onProgress, onSolved }: ChallengeProps) {
  const [card, setCard] = useState(EMPTY)
  const [kind, setKind] = useState<Kind>('color')
  const [play, setPlay] = useState({ action: '', times: 0 })
  const [finale, setFinale] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  function change(next: Card) {
    setCard(next)
    onProgress((5 - missing(next).length) / 6) // the last step is saying it is ready
  }
  // Only one kind of piece is on the tray at a time, so one tap is enough to place it.
  const drag = useDrag((id, target) => {
    if (target !== kind && target !== 'page') return say(KINDS.find((k) => k.id === kind)!.place)
    change({ ...card, [kind]: id })
    if (kind === 'art' || kind === 'action') setPlay({ ...play, action: '' }) // wait for the next press
  }, kind)

  function finish() {
    const parts = missing(card)
    if (parts.length) {
      if (parts[0] === 'title') input.current?.focus()
      else setKind(parts[0])
      return onError(missingText(parts))
    }
    setPlay({ action: card.action, times: play.times + 1 })
    setFinale(true)
    onSolved()
  }
  const slot = (id: Kind, label: string, text = card[id]) => (
    <Slot drag={drag} id={id} label={label} value={text} onIdle={() => setKind(id)} />
  )
  const chosen = (id: string) => ({ ...drag.piece(id), 'aria-pressed': card[kind] === id })
  const color = OPTIONS.color.find((c) => c.id === card.color)?.hex

  return (
    <Studio
      file="cartao.html"
      address="meucartao.example"
      drag={drag}
      finale={finale}
      pageLook="wb-card"
      pageStyle={{ background: color }}
      corner={<button type="button" className="btn wb-ready" onClick={finish}>Pronto!</button>}
      code={
        <>
          <Line part="bg"><Code>{'<body style="background:'}</Code>{slot('color', 'Cor do fundo')}<Code>{'">'}</Code></Line>
          <Line part="title">
            <Code>{'<h1>'}</Code>
            <input
              ref={input}
              className="wb-input"
              value={card.title}
              maxLength={MAX_TITLE}
              onChange={(e) => change({ ...card, title: e.target.value })}
              placeholder="escreva um título"
              aria-label="Título do cartão"
              autoComplete="off"
              spellCheck={false}
            />
            <Code>{'</h1>'}</Code>
          </Line>
          <Line part="art"><Code>{'<img src="'}</Code>{slot('art', 'Desenho', card.art && `${card.art}.png`)}<Code>{'">'}</Code></Line>
          <Line part="button">
            <Code>{'<button onclick="'}</Code>{slot('action', 'Ação do botão', card.action && `${card.action}()`)}<Code>{'">'}</Code>
          </Line>
          <Line part="button" indent>{slot('label', 'Texto do botão')}<Code>{'</button>'}</Code></Line>
        </>
      }
      tray={
        <div className="wb-tray wb-kinds">
          <div className="wb-kind-tabs" role="group" aria-label="Tipos de peça">
            {KINDS.map(({ id, tab }) => (
              <button key={id} type="button" aria-pressed={kind === id} onClick={() => setKind(id)} className="wb-kind">
                {tab}
                {card[id] && <Icon name="check-fat" className="w-4" />}
              </button>
            ))}
          </div>
          <div className="wb-options" role="group" aria-label="Peças">
            {kind === 'color' && OPTIONS.color.map(({ id, name, hex }) => (
              <button key={id} type="button" {...chosen(id)} className="tag wb-paint" aria-label={name}>
                <i className="wb-dot" style={{ background: hex }} /><small>{name}</small>
              </button>
            ))}
            {kind === 'art' && OPTIONS.art.map(({ id, name }) => (
              <button key={id} type="button" {...chosen(id)} className="tag wb-thumb" aria-label={name}><Sticker name={id} /></button>
            ))}
            {kind === 'label' && OPTIONS.label.map((text) => <button key={text} type="button" {...chosen(text)} className="tag">{text}</button>)}
            {kind === 'action' && OPTIONS.action.map((id) => <button key={id} type="button" {...chosen(id)} className="tag">{id}()</button>)}
          </div>
        </div>
      }
    >
      <div data-part="art" className="wb-art">
        {card.art ? (
          <>
            <svg viewBox="0 0 200 200" className="wb-blob" aria-hidden="true"><circle cx="100" cy="100" r="100" /></svg>
            <div key={`${card.art}${play.times}`} className="wb-sticker" data-do={play.action || undefined}><Sticker name={card.art as StickerName} /></div>
          </>
        ) : (
          <button type="button" className="wb-hole" onClick={() => setKind('art')}>desenho</button>
        )}
      </div>
      <div className="wb-words">
        {hasText(card.title) ? (
          <h2 data-part="title" className="wb-h1" data-size={titleSize(card.title.trim())}>{card.title}</h2>
        ) : (
          <button type="button" data-part="title" className="wb-hole" onClick={() => input.current?.focus()}>título</button>
        )}
        {card.label ? (
          <button
            type="button"
            data-part="button"
            className="wb-button"
            onClick={() => (card.action ? setPlay({ action: card.action, times: play.times + 1 }) : say('O botão ainda não faz nada. Escolha uma ação.'))}
          >
            {card.label}
          </button>
        ) : (
          <button type="button" data-part="button" className="wb-hole wb-hole-pill" onClick={() => setKind('label')}>botão</button>
        )}
      </div>
      {play.action === 'festa' && (
        <div key={play.times} className="wb-confetti" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 100}%`, background: PAPERS[i % PAPERS.length], animationDelay: `${(i * 53) % 400}ms` }} />
          ))}
        </div>
      )}
    </Studio>
  )
}
