import {
  CanvasTexture, CylinderGeometry, type BufferGeometry, type Material, Mesh, MeshStandardMaterial, type MeshStandardMaterialParameters,
  Object3D, SphereGeometry, Sprite, SpriteMaterial, SRGBColorSpace, TorusGeometry,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export const DARK = '#23272d'
export const ORANGE = '#ee7202'

export const mat = (color: string, roughness = 0.45, metalness = 0, more: MeshStandardMaterialParameters = {}) =>
  new MeshStandardMaterial({ color, roughness, metalness, ...more })
export const steel = (color = '#aab2bd', roughness = 0.32) => mat(color, roughness, 0.9)
export const light = (color: string, on: boolean, power = 1.6) =>
  mat(on ? color : '#3a4048', 0.35, 0, on ? { emissive: color, emissiveIntensity: power } : {})

export function mesh(geometry: BufferGeometry, material: Material | Material[], x = 0, y = 0, z = 0) {
  const m = new Mesh(geometry, material)
  m.position.set(x, y, z)
  m.castShadow = m.receiveShadow = true
  return m
}
export const box = (w: number, h: number, d: number, material: Material | Material[], x = 0, y = 0, z = 0, radius = 0.04) =>
  mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(radius, w / 2.01, h / 2.01, d / 2.01)), material, x, y, z)
export const tube = (r: number, h: number, material: Material, x = 0, y = 0, z = 0, top = r) =>
  mesh(new CylinderGeometry(top, r, h, 40), material, x, y, z)
export const ball = (r: number, material: Material, x = 0, y = 0, z = 0) => mesh(new SphereGeometry(r, 32, 20), material, x, y, z)
export const ring = (r: number, thick: number, material: Material, x = 0, y = 0, z = 0) =>
  mesh(new TorusGeometry(r, thick, 16, 48), material, x, y, z)

/** Turns a cylinder so its flat side faces the viewer. */
export function facing<T extends Object3D>(o: T) {
  o.rotation.x = Math.PI / 2
  return o
}

export function drawn(width: number, height: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext('2d')!)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

let haloTexture: CanvasTexture | undefined
/** Soft light around a lamp that is on. */
export function halo(color: string, size: number, x: number, y: number, z: number) {
  haloTexture ??= drawn(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, 'rgba(255,255,255,0.85)')
    g.addColorStop(0.35, 'rgba(255,255,255,0.28)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  })
  const s = new Sprite(new SpriteMaterial({ map: haloTexture, color, transparent: true, depthWrite: false }))
  s.scale.setScalar(size)
  s.position.set(x, y, z)
  return s
}
