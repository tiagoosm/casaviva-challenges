import type { ReactNode } from 'react'

const round = { strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const line = { fill: 'none', ...round }
const DARK = '#2b2233'

const Capybara = () => (
  <>
    <path d="M34 186c-8-42 10-74 66-74s74 32 66 74Z" fill="#a86d3d" />
    <path d="M58 186c0-26 14-40 42-40s42 14 42 40Z" fill="#c78c55" />
    <circle cx="54" cy="62" r="13" fill="#8a5429" />
    <circle cx="146" cy="62" r="13" fill="#8a5429" />
    <circle cx="55" cy="64" r="6" fill="#5f3717" />
    <circle cx="145" cy="64" r="6" fill="#5f3717" />
    <rect x="44" y="50" width="112" height="106" rx="46" fill="#b97a46" />
    <path d="M58 122c0-22 18-32 42-32s42 10 42 32v6c0 20-16 28-42 28s-42-8-42-28Z" fill="#8a5429" />
    <path d="M82 104c0-6 8-8 18-8s18 2 18 8c0 8-8 12-18 12s-18-4-18-12Z" fill={DARK} />
    <path d="M100 116v10M84 132c5 6 12 6 16-1 4 7 11 7 16 1" stroke={DARK} strokeWidth="5" {...line} />
    <path d="M58 86c4 5 12 5 16 0M126 86c4 5 12 5 16 0" stroke={DARK} strokeWidth="6" {...line} />
    <circle cx="56" cy="104" r="7" fill="#e8937c" />
    <circle cx="144" cy="104" r="7" fill="#e8937c" />
    <circle cx="100" cy="32" r="23" fill="#ff9d2e" />
    <path d="M79 41a23 23 0 0 0 42 0c-10 9-32 9-42 0Z" fill="#e07c10" />
    <path d="M100 14c4-10 14-12 22-9-2 9-12 13-22 9Z" fill="#3aa564" />
    <path d="M52 186a11 11 0 0 1 22 0ZM126 186a11 11 0 0 1 22 0Z" fill="#8a5429" />
  </>
)

const Cat = () => (
  <>
    <path d="M150 178c30 0 34-36 14-42" stroke="#46597a" strokeWidth="16" {...line} />
    <path d="M48 188c-4-46 16-70 52-70s56 24 52 70Z" fill="#5a7096" />
    <path d="M78 188c-2-26 6-40 22-40s24 14 22 40Z" fill="#dfe8f5" />
    <path d="M52 74 50 26l36 22ZM148 74l2-48-36 22Z" fill="#5a7096" stroke="#5a7096" strokeWidth="10" {...round} />
    <path d="m58 58-1-20 16 10ZM142 58l1-20-16 10Z" fill="#ff9db4" stroke="#ff9db4" strokeWidth="4" {...round} />
    <ellipse cx="100" cy="88" rx="60" ry="52" fill="#5a7096" />
    <path d="M90 38h20l-4 22a6 6 0 0 1-12 0Z" fill="#46597a" />
    <ellipse cx="100" cy="112" rx="30" ry="22" fill="#dfe8f5" />
    <path d="M60 90c5-9 17-9 22 0M118 90c5-9 17-9 22 0" stroke={DARK} strokeWidth="6" {...line} />
    <path d="M92 101h16l-8 9Z" fill="#ff7d9c" stroke="#ff7d9c" strokeWidth="4" {...round} />
    <path d="M100 112v4M87 118c4 6 10 5 13-1 3 6 9 7 13 1" stroke={DARK} strokeWidth="4.500" {...line} />
    <path d="M36 88C32 6 168 6 164 88" stroke="#ff5b8a" strokeWidth="12" {...line} />
    <rect x="22" y="70" width="28" height="48" rx="13" fill="#ff5b8a" />
    <rect x="150" y="70" width="28" height="48" rx="13" fill="#ff5b8a" />
    <path d="M22 104v1a13 13 0 0 0 28 0v-1a13 9 0 0 1-28 0ZM150 104v1a13 13 0 0 0 28 0v-1a13 9 0 0 1-28 0Z" fill="#cf3565" />
    <path d="M66 188a13 13 0 0 1 26 0ZM108 188a13 13 0 0 1 26 0Z" fill="#dfe8f5" />
  </>
)

const Dog = () => (
  <>
    <g transform="rotate(-7 100 170)">
      <circle cx="58" cy="180" r="11" fill="#ffc53d" />
      <circle cx="146" cy="180" r="11" fill="#ffc53d" />
      <circle cx="58" cy="180" r="4" fill={DARK} />
      <circle cx="146" cy="180" r="4" fill={DARK} />
      <path d="M18 154c8 11 14 13 26 13h114c12 0 18-2 26-13" stroke="#2f9bf0" strokeWidth="13" {...line} />
      <path d="M48 98C30 92 22 76 28 60" stroke="#c9802f" strokeWidth="15" {...line} />
      <path d="M58 118v36M80 122v32M118 120v34M140 112v42" stroke="#c9802f" strokeWidth="17" {...line} />
      <path d="M58 118v36M118 120v34" stroke="#a9651f" strokeWidth="17" {...line} />
      <path d="M50 154h12M74 154h12M110 154h12M134 154h12" stroke="#f6dcb0" strokeWidth="13" {...line} />
      <rect x="40" y="84" width="112" height="52" rx="26" fill="#dd9340" />
      <path d="M66 136c14-10 50-10 66 0Z" fill="#f6dcb0" />
      <path d="M112 92h42l-6 24a22 20 0 0 1-32-2Z" fill="#ff5b6b" stroke="#ff5b6b" strokeWidth="8" {...round} />
      <circle cx="136" cy="66" r="37" fill="#dd9340" />
      <path d="M134 78c0-14 12-20 26-20 16 0 26 8 26 20s-12 20-26 20-26-6-26-20Z" fill="#f6dcb0" />
      <path d="M150 92c2 16 20 16 20-1Z" fill="#ff6f86" />
      <path d="M148 86c8 8 22 8 28-1" stroke={DARK} strokeWidth="5" {...line} />
      <ellipse cx="180" cy="66" rx="10" ry="8" fill={DARK} />
      <circle cx="146" cy="56" r="7" fill={DARK} />
      <circle cx="148.500" cy="53.500" r="2.400" fill="#fff" />
      <path d="M98 50c2-34 74-34 78-4Z" fill="#8b5cf0" stroke="#8b5cf0" strokeWidth="7" {...round} />
      <path d="M124 25c-4 6-6 13-6 21M146 24c4 6 6 13 7 20" stroke="#6a3fd0" strokeWidth="6" {...line} />
      <path d="M104 56c-16 4-22 24-12 38 12 2 22-12 22-34Z" fill="#a9651f" stroke="#a9651f" strokeWidth="6" {...round} />
    </g>
  </>
)

const Axolotl = () => (
  <>
    <path d="M128 168c34 8 52-10 50-34-14 0-26 6-40 14Z" fill="#ff9dc4" stroke="#ff9dc4" strokeWidth="8" {...round} />
    <path d="M42 60 20 42M38 80 10 76M42 100l-26 12M158 60l22-18M162 80l28-4M158 100l26 12" stroke="#e8407f" strokeWidth="15" {...line} />
    <path d="M62 188c-10-50 6-76 38-76s48 26 38 76Z" fill="#ffb3d1" />
    <path d="M80 188c-4-34 4-48 20-48s24 14 20 48Z" fill="#ffd9e8" />
    <path d="M62 146c-14 0-20 8-20 18M138 146c14 0 20 8 20 18" stroke="#ff9dc4" strokeWidth="14" {...line} />
    <ellipse cx="100" cy="80" rx="68" ry="48" fill="#ffb3d1" />
    <circle cx="60" cy="74" r="9" fill={DARK} />
    <circle cx="140" cy="74" r="9" fill={DARK} />
    <circle cx="63" cy="71" r="3" fill="#fff" />
    <circle cx="143" cy="71" r="3" fill="#fff" />
    <path d="M78 88c8 16 36 16 44 0Z" fill="#c22d64" stroke={DARK} strokeWidth="5" {...round} />
    <ellipse cx="50" cy="94" rx="10" ry="6" fill="#ff7fb0" />
    <ellipse cx="150" cy="94" rx="10" ry="6" fill="#ff7fb0" />
    <path d="M88 44h1M100 40h1M112 44h1" stroke="#ff7fb0" strokeWidth="8" {...line} />
    <path d="M68 188a13 13 0 0 1 26 0ZM106 188a13 13 0 0 1 26 0Z" fill="#ff9dc4" />
  </>
)

export const Flame = () => (
  <>
    <path d="M78 156h44c4 20-10 26-22 42-12-16-26-22-22-42Z" fill="#ff8a1f" />
    <path d="M88 156h24c2 12-6 16-12 26-6-10-14-14-12-26Z" fill="#ffe04d" />
  </>
)
export const Rocket = () => (
  <>
    <path d="M66 104c-24 8-32 26-28 54l32-16ZM134 104c24 8 32 26 28 54l-32-16Z" fill="#e8453c" stroke="#e8453c" strokeWidth="6" {...round} />
    <path d="M100 8c40 32 44 90 28 144H72C56 98 60 40 100 8Z" fill="#f4f7fb" />
    <path d="M100 8c40 32 44 90 28 144h-18c14-54 12-108-10-144Z" fill="#cdd8e6" />
    <path d="M100 8c15 12 25 27 31 44H69c6-17 16-32 31-44Z" fill="#e8453c" />
    <path d="M100 8c15 12 25 27 31 44h-16c-3-17-8-32-15-44Z" fill="#b92b24" />
    <rect x="70" y="146" width="60" height="16" rx="7" fill="#5b6b80" />
    <circle cx="100" cy="92" r="31" fill="#5b6b80" />
    <circle cx="100" cy="92" r="24" fill="#8fd6ff" />
    <path d="M78 101c0-5 1-10 4-14a5 5 0 0 1 6-6h24a5 5 0 0 1 6 6c3 4 4 9 4 14a24 24 0 0 1-44 0Z" fill="#b97a46" />
    <path d="M86 102c0-7 6-10 14-10s14 3 14 10-6 11-14 11-14-4-14-11Z" fill="#8a5429" />
    <ellipse cx="100" cy="96" rx="6" ry="3.500" fill={DARK} />
    <path d="M94 104c3 3 9 3 12 0" stroke={DARK} strokeWidth="2.500" {...line} />
    <circle cx="86" cy="89" r="2.800" fill={DARK} />
    <circle cx="114" cy="89" r="2.800" fill={DARK} />
  </>
)

const X = '#ff6f59'
const SPRITE = ['..xxxx..', '.xxxxxx.', '.xoxxox.', '.xxxxxx.', '.xxxxxx.', '.x.xx.x.']
const Game = () => (
  <g transform="rotate(-6 100 100)">
    <rect x="6" y="50" width="188" height="112" rx="42" fill="#c9402c" />
    <rect x="6" y="42" width="188" height="110" rx="42" fill={X} />
    <rect x="56" y="56" width="88" height="82" rx="12" fill="#1c2430" />
    <rect x="62" y="62" width="76" height="70" rx="7" fill="#2b4a6b" />
    <path d="M62 116h76v9a7 7 0 0 1-7 7H69a7 7 0 0 1-7-7Z" fill="#3fbf7f" />
    {SPRITE.flatMap((row, y) =>
      [...row].map((dot, x) => dot !== '.' && <rect key={`${x}-${y}`} x={76 + x * 6} y={80 + y * 6} width="6.300" height="6.300" fill={dot === 'x' ? '#ffd94d' : DARK} />),
    )}
    <path d="M122 72h8M126 68v8M70 74h6" stroke="#fff" strokeWidth="4" {...line} />
    <path d="M32 80v28M18 94h28" stroke="#fff3e0" strokeWidth="13" {...line} />
    <circle cx="170" cy="80" r="9" fill="#ffd94d" />
    <circle cx="158" cy="104" r="9" fill="#7be0ff" />
    <path d="M24 126h12M162 128h12" stroke="#c9402c" strokeWidth="6" {...line} />
  </g>
)

const DRAWINGS: Record<StickerName, () => ReactNode> = {
  capivara: Capybara,
  gato: Cat,
  cachorro: Dog,
  axolote: Axolotl,
  foguete: Rocket,
  game: Game,
}
export type StickerName = 'capivara' | 'gato' | 'cachorro' | 'axolote' | 'foguete' | 'game'

export function Sticker({ name, className, children }: { name: StickerName; className?: string; children?: ReactNode }) {
  const Drawing = DRAWINGS[name]
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {children}
      <Drawing />
    </svg>
  )
}

const STARS = [[6, 12], [14, 28], [20, 8], [82, 9], [92, 24], [96, 50], [5, 50], [16, 44], [84, 40], [40, 3], [62, 4], [88, 62], [10, 66], [35, 42], [50, 54], [66, 44]]
/** White on purpose: nobody sees them until the page is dark. */
export const Stars = () => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="wb-stars" aria-hidden="true">
    {STARS.map(([x, y], i) => (
      <path key={i} d={`M${x} ${y}h.01`} stroke="#fff" strokeWidth={i % 3 ? 5 : 8} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    ))}
  </svg>
)

/** An open-air film night, seen from behind the audience. */
export const Cinema = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 360 190" preserveAspectRatio="xMidYMax meet" className={className} aria-hidden="true">
    <circle cx="322" cy="34" r="20" fill="#fff" />
    <path d="M-600 150H0c60-22 110-14 180-8s130-10 180 2h600v80H-600Z" fill="#2f8f5b" />
    <path d="M104 118v40M256 118v40" stroke="#5b4636" strokeWidth="10" strokeLinecap="round" />
    <rect x="76" y="12" width="208" height="122" rx="12" fill="#3a2c22" />
    <rect x="85" y="21" width="190" height="104" rx="6" fill="#8fdcff" />
    <path d="M85 98c40-16 80-10 110-2s60 4 80-4v27a6 6 0 0 1-6 6H91a6 6 0 0 1-6-6Z" fill="#ffd36b" />
    <circle cx="246" cy="46" r="13" fill="#fff3b0" />
    <path d="M146 98V70c0-16 10-24 24-24h18c12 0 18 7 18 16v5h-27v7h20v7h-20c0 8 2 12 6 17Z" fill="#3bb273" stroke="#3bb273" strokeWidth="5" strokeLinejoin="round" />
    <path d="M148 92c-14 2-24-4-32-16" stroke="#3bb273" strokeWidth="10" strokeLinecap="round" fill="none" />
    <circle cx="184" cy="57" r="3.500" fill={DARK} />
    <path d="M-600 172H0c70-12 290-12 360 0h600v60H-600Z" fill="#1f6b43" />
    {[[42, '#e8453c'], [92, '#ffc53d'], [142, '#2f9bf0'], [218, '#d873c4'], [268, '#ff8a1f'], [318, '#8b5cf0']].map(([x, fill]) => (
      <g key={x}>
        <path d={`M${Number(x) - 20} 190c0-20 8-26 20-26s20 6 20 26Z`} fill={String(fill)} />
        <circle cx={x} cy="152" r="14" fill={['#4a2c1a', '#7a4a24', '#2b1a12'][Number(x) % 3]} />
      </g>
    ))}
  </svg>
)
