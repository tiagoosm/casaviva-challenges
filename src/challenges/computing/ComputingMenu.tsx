import type { MenuProps } from '../types'
import { BinArt, EndingArt, FolderArt, KeyArt, MailArt } from './desktop/art'
import { Desktop } from './desktop/Desktop'

const ICONS = [
  <FolderArt inside={2} />,
  <EndingArt />,
  <KeyArt />,
  <MailArt />,
  <BinArt full />,
]

export function ComputingMenu({ challenges, isDone, onOpen }: MenuProps) {
  return (
    <Desktop>
      <ul className="grid h-full grid-cols-2 content-center gap-3 p-3 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
        {challenges.map((c, i) => (
          <li key={c.id}>
            <button type="button" onClick={() => onOpen(i)} className="icon h-full w-full py-3! [&>svg]:size-20!">
              {ICONS[i]}
              <span className="icon-name py-1 text-lg! leading-tight!">{c.title}</span>
              <span className={`text-sm font-bold ${isDone(c.id) ? 'rounded-md bg-wire px-2 text-ink' : 'invisible'}`}>Feito</span>
            </button>
          </li>
        ))}
      </ul>
    </Desktop>
  )
}
