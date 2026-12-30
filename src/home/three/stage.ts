/** One hidden WebGL renderer that photographs each object and copies the picture to its own 2D canvas. */
import {
  AmbientLight, BackSide, Color, type Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, NeutralToneMapping, PerspectiveCamera,
  PlaneGeometry, PMREMGenerator, PointLight, Scene, SpotLight, BoxGeometry, type Texture, WebGLRenderer,
} from 'three'
import { drawn } from './kit'

export type Model = { build(lit: number): Group; yaw: number }

const FOV = 26
const HALF_WIDTH = 2.05
const HALF_HEIGHT = 1.74
const CENTER_Y = 1.1

let renderer: WebGLRenderer | null | undefined
let studio: Texture

/** Dark room with soft boxes: what the metal and plastic reflect. */
function buildStudio(r: WebGLRenderer) {
  const room = new Scene()
  room.add(new Mesh(new BoxGeometry(20, 12, 20), new MeshBasicMaterial({ color: '#1b1e23', side: BackSide })))
  const panel = (w: number, h: number, power: number, x: number, y: number, z: number, tint = '#ffffff') => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(tint).multiplyScalar(power) }))
    m.position.set(x, y, z)
    m.lookAt(0, 0, 0)
    room.add(m)
  }
  panel(9, 5, 7, -5, 5.5, 4)
  panel(3, 8, 5, 8, 1, 2, '#dfeaff')
  panel(10, 1.2, 9, 0, 4, -8)
  panel(9, 4, 2.6, 1, 2.5, 9)
  panel(8, 3, 1.4, 0, -4, 8)
  const generator = new PMREMGenerator(r)
  const texture = generator.fromScene(room, 0.03).texture
  generator.dispose()
  return texture
}

function getRenderer() {
  if (renderer !== undefined) return renderer
  try {
    const r = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
    r.toneMapping = NeutralToneMapping
    r.shadowMap.enabled = true
    r.domElement.addEventListener('webglcontextlost', () => (renderer = null))
    studio = buildStudio(r)
    renderer = r
  } catch {
    renderer = null // no WebGL on this machine: the page keeps the flat drawings
  }
  return renderer
}

export type Shot = { draw(turn: number, tilt: number, lift: number): boolean; dispose(): void }

export function photograph(canvas: HTMLCanvasElement, model: Model, lit: number): Shot | null {
  const gl = getRenderer()
  const target = canvas.getContext('2d')
  if (!gl || !target) return null

  const scene = new Scene()
  scene.environment = studio
  scene.environmentIntensity = 1
  scene.add(new AmbientLight('#cfd8e6', 0.25))

  const key = new SpotLight('#fff4e6', 250, 0, 0.42, 0.7)
  key.position.set(-4.2, 7.4, 6)
  key.target.position.set(0, 0.8, 0)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.radius = 5
  key.shadow.bias = -0.0004
  key.shadow.normalBias = 0.02
  key.shadow.camera.near = 4
  key.shadow.camera.far = 16
  const rim = new PointLight('#9fc4ff', 60)
  rim.position.set(3.6, 3.6, -3.4)
  scene.add(key, key.target, rim)

  // A pool of light on the bench that fades into the page colour.
  const fade = drawn(256, 256, (c) => {
    const g = c.createRadialGradient(128, 128, 10, 128, 128, 128)
    // Smoothstep falloff: a straight ramp leaves a visible ring on a dark page.
    for (let i = 0; i <= 12; i++) {
      const t = 1 - i / 12
      const v = Math.round(255 * t * t * (3 - 2 * t) * t)
      g.addColorStop(i / 12, `rgb(${v},${v},${v})`)
    }
    c.fillStyle = g
    c.fillRect(0, 0, 256, 256)
  })
  const floor = new Mesh(new PlaneGeometry(5.6, 4.4), new MeshStandardMaterial({ color: '#4a5058', roughness: 0.6, metalness: 0.1, transparent: true, alphaMap: fade }))
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)

  const object = model.build(lit)
  scene.add(object)
  const camera = new PerspectiveCamera(FOV, 1, 1, 40)

  return {
    draw(turn, tilt, lift) {
      if (!renderer) return false
      const ratio = Math.min(devicePixelRatio, 2)
      const w = Math.round(canvas.clientWidth * ratio)
      const h = Math.round(canvas.clientHeight * ratio)
      if (!w || !h) return true
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      const slope = Math.tan((FOV * Math.PI) / 360)
      camera.aspect = w / h
      const distance = Math.max(HALF_HEIGHT / slope, HALF_WIDTH / (slope * camera.aspect))
      camera.position.set(0, CENTER_Y + distance * 0.26, distance * 0.966)
      camera.lookAt(0, CENTER_Y, 0)
      camera.updateProjectionMatrix()
      object.rotation.set(tilt, model.yaw + turn, 0)
      object.position.y = lift
      gl.setSize(w, h, false)
      gl.render(scene, camera)
      target.clearRect(0, 0, w, h)
      target.drawImage(gl.domElement, 0, 0)
      return true
    },
    dispose() {
      scene.traverse((o) => {
        const m = o as Mesh
        if (!m.isMesh) return
        m.geometry.dispose()
        for (const material of [m.material].flat()) {
          ;(material as MeshStandardMaterial).map?.dispose()
          material.dispose()
        }
      })
      fade.dispose()
      key.shadow.dispose()
    },
  }
}
