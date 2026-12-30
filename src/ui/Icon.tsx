// Phosphor icons (MIT), bundled as text so the page needs no request.
import checkFat from '@phosphor-icons/core/assets/fill/check-fat-fill.svg?raw'
import folder from '@phosphor-icons/core/assets/fill/folder-fill.svg?raw'
import fileImage from '@phosphor-icons/core/assets/fill/file-image-fill.svg?raw'
import key from '@phosphor-icons/core/assets/fill/key-fill.svg?raw'
import envelope from '@phosphor-icons/core/assets/fill/envelope-fill.svg?raw'
import desktop from '@phosphor-icons/core/assets/fill/desktop-fill.svg?raw'
import toggleLeft from '@phosphor-icons/core/assets/fill/toggle-left-fill.svg?raw'
import lightbulb from '@phosphor-icons/core/assets/fill/lightbulb-fill.svg?raw'
import bell from '@phosphor-icons/core/assets/fill/bell-fill.svg?raw'
import siren from '@phosphor-icons/core/assets/fill/siren-fill.svg?raw'
import vault from '@phosphor-icons/core/assets/fill/vault-fill.svg?raw'
import lightning from '@phosphor-icons/core/assets/fill/lightning-fill.svg?raw'
import shield from '@phosphor-icons/core/assets/fill/shield-fill.svg?raw'
import wrench from '@phosphor-icons/core/assets/fill/wrench-fill.svg?raw'
import trafficSignal from '@phosphor-icons/core/assets/fill/traffic-signal-fill.svg?raw'
import listNumbers from '@phosphor-icons/core/assets/fill/list-numbers-fill.svg?raw'
import repeat from '@phosphor-icons/core/assets/fill/repeat-fill.svg?raw'
import umbrella from '@phosphor-icons/core/assets/fill/umbrella-fill.svg?raw'
import path from '@phosphor-icons/core/assets/fill/path-fill.svg?raw'
import textT from '@phosphor-icons/core/assets/fill/text-t-fill.svg?raw'
import palette from '@phosphor-icons/core/assets/fill/palette-fill.svg?raw'
import cursorClick from '@phosphor-icons/core/assets/fill/cursor-click-fill.svg?raw'
import handPointing from '@phosphor-icons/core/assets/fill/hand-pointing-fill.svg?raw'
import identificationCard from '@phosphor-icons/core/assets/fill/identification-card-fill.svg?raw'
import image from '@phosphor-icons/core/assets/fill/image-fill.svg?raw'
import musicNotes from '@phosphor-icons/core/assets/fill/music-notes-fill.svg?raw'
import fileText from '@phosphor-icons/core/assets/fill/file-text-fill.svg?raw'
import filmStrip from '@phosphor-icons/core/assets/fill/film-strip-fill.svg?raw'
import file from '@phosphor-icons/core/assets/fill/file-fill.svg?raw'
import gearSix from '@phosphor-icons/core/assets/fill/gear-six-fill.svg?raw'
import play from '@phosphor-icons/core/assets/fill/play-fill.svg?raw'
import textAlignLeft from '@phosphor-icons/core/assets/fill/text-align-left-fill.svg?raw'
import x from '@phosphor-icons/core/assets/bold/x-bold.svg?raw'
import caretLeft from '@phosphor-icons/core/assets/bold/caret-left-bold.svg?raw'

const ICONS = {
  'check-fat': checkFat,
  folder,
  'file-image': fileImage,
  key,
  envelope,
  desktop,
  'toggle-left': toggleLeft,
  lightbulb,
  bell,
  siren,
  vault,
  lightning,
  shield,
  wrench,
  'traffic-signal': trafficSignal,
  'list-numbers': listNumbers,
  repeat,
  umbrella,
  path,
  'text-t': textT,
  palette,
  'cursor-click': cursorClick,
  'hand-pointing': handPointing,
  'identification-card': identificationCard,
  image,
  'music-notes': musicNotes,
  'file-text': fileText,
  'film-strip': filmStrip,
  file,
  'gear-six': gearSix,
  play,
  'text-align-left': textAlignLeft,
  x,
  'caret-left': caretLeft,
}
export type IconName = keyof typeof ICONS

const inner = (svg: string) => svg.replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '')

export const Icon = ({ name, className }: { name: IconName; className?: string }) => (
  <svg viewBox="0 0 256 256" fill="currentColor" className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: inner(ICONS[name]) }} />
)
