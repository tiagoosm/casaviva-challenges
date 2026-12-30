import { PLACES, TALL_WORK, type Layout, type Point } from './board'

/** A bench point p is drawn at p * scale + (x, y). */
export type Camera = { x: number; y: number; scale: number }
export type Size = { width: number; height: number }
type Box = Point & Size

export const layoutFor = ({ width, height }: Size): Layout => (width > 640 && width / height > 1.3 ? 'wide' : 'tall')

const contain = (box: Box, view: Size) => Math.min(view.width / box.width, view.height / box.height)
const MAX = 3.2

/** Starts showing everything, unless that would be too small to use: then it shows the busy part. */
export function home(view: Size, layout: Layout): Camera {
  const { world } = PLACES[layout]
  const whole = contain(world, view)
  if (layout === 'wide' || whole > 0.85) return keepInside({ x: 0, y: 0, scale: whole }, view, layout)
  const scale = contain(TALL_WORK, view)
  return keepInside({ x: 0, y: -TALL_WORK.y * scale, scale }, view, layout)
}

/** Never lets the bench be lost: it fills the view, or stays in the middle when it is smaller. */
export function keepInside({ x, y, scale }: Camera, view: Size, layout: Layout): Camera {
  const { world } = PLACES[layout]
  const s = Math.min(MAX, Math.max(contain(world, view), scale))
  const axis = (at: number, start: number, length: number, room: number) =>
    length * s <= room ? (room - length * s) / 2 - start * s : Math.min(-start * s, Math.max(room - (start + length) * s, at))
  return { x: axis(x, world.x, world.width, view.width), y: axis(y, world.y, world.height, view.height), scale: s }
}

/** Zooms keeping the bench point under `centre` in the same place of the screen. */
export function zoom(camera: Camera, factor: number, centre: Point, view: Size, layout: Layout): Camera {
  const { world } = PLACES[layout]
  const scale = Math.min(MAX, Math.max(contain(world, view), camera.scale * factor))
  const ratio = scale / camera.scale
  return keepInside({ x: centre.x - (centre.x - camera.x) * ratio, y: centre.y - (centre.y - camera.y) * ratio, scale }, view, layout)
}

export const toBench = (camera: Camera, { x, y }: Point): Point => ({ x: (x - camera.x) / camera.scale, y: (y - camera.y) / camera.scale })
export const toScreen = (camera: Camera, { x, y }: Point): Point => ({ x: x * camera.scale + camera.x, y: y * camera.scale + camera.y })
