/** The five objects on the mat. `lit` (0 to 5) switches on one part per finished challenge. */
type Props = { lit: number }
const FIVE = [0, 1, 2, 3, 4]
const svg = { className: 'h-full w-full overflow-visible', 'aria-hidden': true } as const

export function ComputerArt({ lit }: Props) {
  const icons = ['#ffffff', '#ff8a5c', '#ffc530', '#8fd0ee', '#c3a6ff']
  return (
    <svg viewBox="0 0 300 200" {...svg}>
      <ellipse cx="150" cy="192" rx="120" ry="7" fill="#1e3f6a" />
      <path d="M128 148h44l6 34h-56Z" fill="#8b9bb0" />
      <rect x="98" y="180" width="104" height="9" rx="4.5" fill="#c9d3e0" />
      <rect x="22" y="6" width="256" height="148" rx="11" fill="#1b2432" />
      <rect x="31" y="15" width="238" height="124" rx="4" fill="#2a6d92" />
      <path d="M31 98c40-22 70 8 116-4s76-18 122 0v41a4 4 0 0 1-4 4H35a4 4 0 0 1-4-4Z" fill="#2f6b5c" />
      <path d="M31 118c60-14 120 16 238-2v19a4 4 0 0 1-4 4H35a4 4 0 0 1-4-4Z" fill="#1d4a44" />
      <rect x="31" y="126" width="238" height="13" fill="#101b2b" />
      {FIVE.map((i) => {
        const on = i < lit
        return (
          <g key={i} transform={`translate(${45 + i * 44} 42)`}>
            <path d="M0 3a3 3 0 0 1 3-3h19l12 12v25a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3Z" fill={on ? icons[i] : '#1f5573'} className="light" />
            <path d="M22 0v9a3 3 0 0 0 3 3h9Z" fill={on ? '#14233a' : '#2a6d92'} className="light" opacity={on ? 0.35 : 1} />
            <path d="M7 21h20M7 28h13" stroke={on ? '#14233a' : '#2a6d92'} strokeWidth="3" className="light" />
          </g>
        )
      })}
    </svg>
  )
}

export function SafeArt({ lit }: Props) {
  return (
    <svg viewBox="0 0 220 200" {...svg}>
      <ellipse cx="110" cy="192" rx="98" ry="7" fill="#1e3f6a" />
      <path d="M34 176h26v14H34zM160 176h26v14h-26z" fill="#34404f" />
      <rect x="14" y="6" width="192" height="174" rx="13" fill="#66788d" />
      <path d="M14 160h192v7a13 13 0 0 1-13 13H27a13 13 0 0 1-13-13Z" fill="#4c5c6f" />
      <rect x="29" y="21" width="162" height="138" rx="7" fill="#8fa1b6" stroke="#3f4d5e" strokeWidth="3" />
      <path d="M34 27h152" stroke="#c4d0de" strokeWidth="3" />
      <path d="M22 44h11v24H22zM22 112h11v24H22z" fill="#34404f" />
      <circle cx="88" cy="90" r="38" fill="#34404f" />
      <circle cx="88" cy="90" r="31" fill="#dfe7f0" />
      <circle cx="88" cy="90" r="26.5" fill="none" stroke="#34404f" strokeWidth="6" strokeDasharray="1.6 5.34" />
      <circle cx="88" cy="90" r="12" fill="#34404f" />
      <path d="M88 90 101 72" stroke="#ffc530" strokeWidth="4" strokeLinecap="round" />
      <path d="M56 142h64" stroke="#5f7086" strokeWidth="5" strokeLinecap="round" />
      {FIVE.map((i) => (
        <g key={i} transform={`translate(0 ${34 + i * 24})`}>
          <rect x="142" width="40" height="15" rx="3" fill="#34404f" />
          <rect x={i < lit ? 145 : 159} y="3" width="20" height="9" rx="2" fill={i < lit ? '#ffc530' : '#6d7f94'} className="light" />
        </g>
      ))}
    </svg>
  )
}

const pins = (x: number, y: number, n: number) =>
  Array.from({ length: n }, (_, i) => <rect key={x + i} x={x + 3 + i * 10} y={y + 3} width="4" height="4" fill="#05080d" />)

export function ArduinoArt({ lit }: Props) {
  return (
    <svg viewBox="0 0 300 200" {...svg}>
      <path d="M38 14h200l14 14v24l14 12v98l-14 12v12a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6Z" fill="#1e3f6a" transform="translate(5 7)" />
      <path d="M38 10h200l14 14v24l14 12v98l-14 12v12a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6V16a6 6 0 0 1 6-6Z" fill="#00878a" />
      
      <g fill="none" stroke="#00696c" strokeWidth="2">
        <path d="M96 30v22l14 14h54M122 30v18l10 10h60M212 30v40l-16 16M126 176v-22l-12-12V96M186 176v-14l10-10M236 176v-24l-14-14" />
      </g>
      <rect x="10" y="32" width="58" height="42" rx="2" fill="#c7d0da" stroke="#7f8d9d" strokeWidth="2" />
      <path d="M18 42h34M18 64h34" stroke="#97a5b4" strokeWidth="3" />
      <rect x="18" y="128" width="48" height="36" rx="3" fill="#1a212c" />
      <path d="M18 134h40" stroke="#465066" strokeWidth="3" />
      <g>
        <rect x="88" y="16" width="70" height="10" fill="#1a212c" />
        <rect x="162" y="16" width="80" height="10" fill="#1a212c" />
        <rect x="112" y="178" width="60" height="10" fill="#1a212c" />
        <rect x="182" y="178" width="60" height="10" fill="#1a212c" />
        {pins(88, 16, 7)}{pins(162, 16, 8)}{pins(112, 178, 6)}{pins(182, 178, 6)}
      </g>
      <path d="M130 124h116" stroke="#c7d0da" strokeWidth="38" strokeDasharray="4 6" />
      <rect x="126" y="110" width="122" height="28" rx="2" fill="#1a212c" />
      <circle cx="134" cy="124" r="4" fill="#39434f" />
      <circle cx="88" cy="104" r="9" fill="#c7d0da" /><circle cx="88" cy="104" r="5" fill="#97a5b4" />
      <rect x="76" y="40" width="14" height="14" fill="#c7d0da" /><circle cx="83" cy="47" r="4" fill="#d93a32" />
      <text x="196" y="160" fontSize="17" fontWeight="800" fill="#fff" textAnchor="middle">UNO</text>
      {FIVE.map((i) => (
        <g key={i} transform={`translate(${116 + i * 28} 78)`}>
          <circle r="15" fill="#ffc530" opacity={i < lit ? 0.45 : 0} className="light" />
          <rect x="-9" y="-6" width="18" height="12" rx="1.5" fill="#dfe7f0" />
          <rect x="-5" y="-6" width="10" height="12" fill={i < lit ? '#ffc530' : '#8a6f34'} className="light" />
        </g>
      ))}
    </svg>
  )
}

export function RobotArt({ lit }: Props) {
  return (
    <svg viewBox="0 0 360 180" {...svg}>
      {FIVE.map((i) => (
        <g key={i} transform={`translate(${14 + i * 67} 124)`}>
          <path d="M10 0h62l-10 38H0Z" fill="#1e3f6a" transform="translate(3 6)" />
          <path d="M10 0h62l-10 38H0Z" fill={i < lit ? '#ffc530' : '#dfe7f0'} className="light" />
          <path d="m28 9 14 9-19 10" fill="none" stroke={i < lit ? '#8a5f05' : '#8b9bb0'} strokeWidth="5" className="light" />
        </g>
      ))}
      <g style={{ transform: `translateX(${Math.max(0, lit - 1) * 67}px)`, transition: 'transform 600ms cubic-bezier(0.77,0,0.175,1)' }}>
        <path d="M58 24V10" stroke="#34404f" strokeWidth="4" /><circle cx="58" cy="8" r="6" fill="#d93a32" />
        <rect x="26" y="24" width="64" height="44" rx="9" fill="#f4f7fb" stroke="#34404f" strokeWidth="3" />
        <rect x="34" y="33" width="48" height="24" rx="6" fill="#14233a" />
        <circle cx="48" cy="45" r="5.5" fill="#7fe0c0" /><circle cx="68" cy="45" r="5.5" fill="#7fe0c0" />
        <rect x="20" y="72" width="76" height="46" rx="8" fill="#e4572e" stroke="#34404f" strokeWidth="3" />
        <path d="M34 86h22M34 97h14" stroke="#ffd2c4" strokeWidth="4" strokeLinecap="round" />
        <circle cx="78" cy="93" r="7" fill="#ffc530" />
        <circle cx="34" cy="126" r="15" fill="#1b2432" /><circle cx="34" cy="126" r="6" fill="#8b9bb0" />
        <circle cx="82" cy="126" r="15" fill="#1b2432" /><circle cx="82" cy="126" r="6" fill="#8b9bb0" />
      </g>
    </svg>
  )
}

export function BrowserArt({ lit }: Props) {
  const tabs = ['#ff8a5c', '#ffc530', '#7fd6b3', '#8fd0ee', '#c3a6ff']
  return (
    <svg viewBox="0 0 320 200" {...svg}>
      <rect x="15" y="17" width="298" height="180" rx="10" fill="#1e3f6a" />
      <rect x="10" y="10" width="298" height="180" rx="10" fill="#34404f" />
      {FIVE.map((i) => (
        <path key={i} d={`M${18 + i * 55} 38V24a7 7 0 0 1 7-7h37a7 7 0 0 1 7 7v14Z`} fill={i < lit ? tabs[i] : '#56657a'} className="light" />
      ))}
      <rect x="10" y="38" width="298" height="24" fill="#dfe7f0" />
      <rect x="54" y="43" width="222" height="14" rx="7" fill="#fff" />
      <path d="m26 45-5 5 5 5M38 45l5 5-5 5" fill="none" stroke="#66788d" strokeWidth="3" />
      <path d="M10 62h298v118a10 10 0 0 1-10 10H20a10 10 0 0 1-10-10Z" fill="#fff" />
      <path d="M28 84h112" stroke="#14233a" strokeWidth="13" />
      <path d="M28 105h122M28 118h98" stroke="#c9d3e0" strokeWidth="6" />
      <rect x="28" y="140" width="76" height="28" rx="6" fill="#3467a6" /><path d="M46 154h40" stroke="#fff" strokeWidth="5" />
      <rect x="174" y="78" width="116" height="92" rx="4" fill="#ffd9a0" />
      <circle cx="256" cy="104" r="12" fill="#e4572e" />
      <path d="m174 158 36-42 26 28 16-16 38 38a4 4 0 0 1-4 4H178a4 4 0 0 1-4-4Z" fill="#2f6b5c" />
    </svg>
  )
}
