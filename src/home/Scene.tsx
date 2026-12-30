import type { ReactNode } from 'react'
import { SafeShape } from '../challenges/electronics/art'
import { RobotArt } from '../challenges/python/RobotArt'
import { Breadboard, Gradients, Led, Uno } from '../challenges/robotics/art'
import { Flame, Rocket } from '../challenges/web/stickers'

const MONO = { fontFamily: 'var(--font-mono)', fontWeight: 700 }

/** Files flying out of a folder, as in the first challenge. */
const Files = () => (
  <>
    <path d="M92 74a14 14 0 0 1 14-14h56l20 22h112a14 14 0 0 1 14 14v124H92Z" fill="#d99a00" />
    <g transform="rotate(-9 150 90)"><g className="bobbing">
      <rect x="96" y="8" width="106" height="120" rx="8" fill="#fff" />
      <rect x="105" y="17" width="88" height="76" rx="4" fill="#8fdcff" />
      <circle cx="172" cy="37" r="10" fill="#ffc53d" />
      <path d="M105 93V74l24-24 22 24 14-13 28 26v6Z" fill="#2fbf8a" />
      <text x="149" y="114" textAnchor="middle" fontSize="15" fill="#1c2430" style={MONO}>foto.jpg</text>
    </g></g>
    <g transform="rotate(8 260 90)"><g className="bobbing bobbing-late">
      <rect x="206" y="20" width="98" height="116" rx="8" fill="#fff" />
      <rect x="215" y="29" width="80" height="70" rx="4" fill="#8a55d6" />
      <path d="M243 82V48l28-7v34" fill="none" stroke="#fff" strokeWidth="7" strokeLinejoin="round" />
      <circle cx="236" cy="83" r="8" fill="#fff" /><circle cx="264" cy="76" r="8" fill="#fff" />
      <text x="255" y="121" textAnchor="middle" fontSize="15" fill="#1c2430" style={MONO}>rock.mp3</text>
    </g></g>
    <path d="M74 143a12 12 0 0 1 12-13h228a12 12 0 0 1 12 13l-9 67a13 13 0 0 1-13 12H96a13 13 0 0 1-13-12Z" fill="#ffc53d" />
    <path d="M88 146h224" stroke="#ffe08a" strokeWidth="6" strokeLinecap="round" />
  </>
)

/** Two keys turned on, the E gate between them and the safe. */
const Circuit = () => (
  <>
    {[70, 158].map((y) => <path key={y} d={`M66 ${y}h44v${y < 100 ? 24 : -24}h30`} fill="none" stroke="#7a4d00" strokeWidth="17" strokeLinejoin="round" />)}
    <path d="M190 114h60" stroke="#7a4d00" strokeWidth="17" />
    {[70, 158].map((y) => <path key={y} d={`M66 ${y}h44v${y < 100 ? 24 : -24}h30`} fill="none" stroke="#fff3c4" strokeWidth="7" strokeLinejoin="round" />)}
    <path d="M190 114h60" stroke="#fff3c4" strokeWidth="7" />
    {[70, 158].map((y) => (
      <g key={y}>
        <rect x="12" y={y - 26} width="72" height="60" rx="16" fill="#10161e" /><rect x="12" y={y - 32} width="72" height="60" rx="16" fill="#364252" />
        <text x="48" y={y + 11} textAnchor="middle" fontSize="36" fill="#ffd45c" style={MONO}>1</text>
      </g>
    ))}
    <path d="M132 72h32a42 42 0 0 1 0 98h-32Z" fill="#10161e" /><path d="M132 64h32a42 42 0 0 1 0 98h-32Z" fill="#fff" />
    <text x="164" y="127" textAnchor="middle" fontSize="40" fill="#1c2430" style={MONO}>E</text>
    <g className="bolting" transform="translate(236 24) scale(0.68)"><SafeShape bolt={0} open={false} /></g>
  </>
)

const LEDS = [['led-red', 0], ['led-yellow', -2], ['led-green', -1]] as const

const LEGS = [{ x: 18, y: -4 }, { x: 0, y: 0 }]

/** The Arduino runs the traffic light of the fourth challenge. */
const Arduino = () => (
  <>
    <Gradients />
    <g transform="translate(150 62) rotate(5) scale(0.62)"><Breadboard /></g>
    <g transform="translate(-6 34) rotate(-4) scale(0.72)"><Uno on /></g>
    {LEDS.map(([kind], i) => (
      <path key={kind} d={`M${126 + i * 22} 62C${130 + i * 22} ${-6 - i * 8} ${288 + i * 42} ${-4 - i * 6} ${296 + i * 42} 150`} fill="none" stroke={['#f2452f', '#ffc53d', '#aef0c8'][i]} strokeWidth="6" strokeLinecap="round" />
    ))}
    {LEDS.map(([kind, delay], i) => (
      <g key={kind} transform={`translate(${278 + i * 42} ${146 + i * 4}) scale(1.25)`}>
        <Led kind={kind} points={LEGS} />
        <g className="blink" style={{ animationDelay: `${delay}s` }}><Led kind={kind} points={LEGS} glow="on" /></g>
      </g>
    ))}
  </>
)

/** The robot walks in front of the loop that drives it. */
const Robot = () => (
  <>
    <rect x="8" y="28" width="286" height="176" rx="18" fill="#7c2517" /><rect x="8" y="18" width="286" height="176" rx="18" fill="#1c2430" />
    <g fill="#46566d"><circle cx="32" cy="40" r="6" /><circle cx="52" cy="40" r="6" /><circle cx="72" cy="40" r="6" /></g>
    <g fontSize="21" style={MONO}>
      <rect x="20" y="60" width="262" height="38" rx="9" fill="#2f4158" />
      <text x="32" y="86" fill="#ff9d8c">for <tspan fill="#fff">i</tspan> in <tspan fill="#7be0ff">range</tspan><tspan fill="#fff">(</tspan><tspan fill="#ffd45c">4</tspan><tspan fill="#fff">):</tspan></text>
      <text x="58" y="126" fill="#fff">robo.<tspan fill="#7be0ff">andar</tspan>()</text>
      <text x="32" y="164" fill="#7f93ab"># chegou!</text>
    </g>
    <g className="die-cut" transform="translate(330 156) scale(1.38)"><RobotArt turns={2} mood="happy" /></g>
  </>
)

/** The page the student builds, with the rocket that its button launches. */
const Page = () => (
  <>
    <rect x="34" y="30" width="332" height="194" rx="18" fill="#6f2a60" /><rect x="34" y="20" width="332" height="194" rx="18" fill="#fff" />
    <path d="M34 58V38a18 18 0 0 1 18-18h296a18 18 0 0 1 18 18v20Z" fill="#dfe7f0" />
    <g fill="#a9b6c4"><circle cx="56" cy="39" r="6" /><circle cx="75" cy="39" r="6" /><circle cx="94" cy="39" r="6" /></g>
    <rect x="112" y="29" width="236" height="20" rx="10" fill="#fff" />
    <text x="58" y="100" fontSize="30" fill="#1c2430" style={{ fontFamily: 'var(--font-sans)', fontWeight: 800 }}>Rumo à Lua</text>
    <path d="M60 122h130M60 140h100" stroke="#c9d5e2" strokeWidth="9" strokeLinecap="round" />
    <rect x="58" y="164" width="122" height="38" rx="12" fill="#1b6db0" /><rect x="58" y="158" width="122" height="38" rx="12" fill="#2f9bf0" />
    <text x="119" y="185" textAnchor="middle" fontSize="22" fill="#10161e" style={{ fontFamily: 'var(--font-sans)', fontWeight: 800 }}>Lançar</text>
    <g transform="translate(212 -14) rotate(14 100 100)"><g className="bobbing"><Flame /><Rocket /></g></g>
  </>
)

const SCENES: Record<string, () => ReactNode> = { informatica: Files, eletronica: Circuit, robotica: Arduino, python: Robot, web: Page }

export function Scene({ category }: { category: string }) {
  const Drawing = SCENES[category]
  return <svg viewBox="0 0 400 230" className="kit-scene" aria-hidden="true"><Drawing /></svg>
}
