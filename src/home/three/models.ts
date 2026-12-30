/**
 * The five objects, modelled in code. Each stands on y = 0, faces +z and is about 3.6 wide.
 * `lit` (0 to 5) switches on one part per finished challenge.
 */
import {
  BoxGeometry, CatmullRomCurve3, ExtrudeGeometry, Group, InstancedMesh, Matrix4, MeshBasicMaterial,
  PlaneGeometry, Shape, ShapeGeometry, SphereGeometry, TubeGeometry, Vector3,
} from 'three'
import { paint } from '../../challenges/computing/desktop/Wallpaper'
import { ball, box, DARK, drawn, facing, halo, light, mat, mesh, ORANGE, ring, steel, tube } from './kit'

const FIVE = [0, 1, 2, 3, 4]

export function computer(lit: number) {
  const g = new Group()
  const shell = mat('#d9dde2', 0.38, 0.25)
  const colors = ['#ffc94d', '#ff7a59', '#ffffff', '#6cc6f5', '#b79bff']
  const screen = drawn(1024, 600, (c) => {
    c.save()
    c.scale(10.24, 10.24)
    paint(c)
    c.restore()
    c.fillStyle = '#0d131c'
    c.fillRect(0, 548, 1024, 52)
    c.fillStyle = ORANGE
    c.fillRect(18, 562, 24, 24)
    FIVE.forEach((i) => {
      const x = 92 + i * 180
      c.globalAlpha = i < lit ? 1 : 0.28
      c.fillStyle = i < lit ? colors[i] : '#ffffff'
      c.beginPath()
      c.roundRect(x, 90, 116, 116, 20)
      c.fill()
      c.fillStyle = '#16181b'
      c.fillRect(x + 26, 124, 64, 11)
      c.fillRect(x + 26, 146, 64, 11)
      c.fillRect(x + 26, 168, 38, 11)
      c.globalAlpha = 1
    })
  })
  const top = new Group()
  top.position.set(0, 1.72, -0.35)
  top.rotation.x = -0.06
  top.add(box(3.1, 1.95, 0.16, shell, 0, 0, 0, 0.07))
  top.add(box(2.98, 1.83, 0.06, mat('#0c0e11', 0.18), 0, 0, 0.075, 0.03))
  const glass = mesh(new PlaneGeometry(2.8, 1.64), new MeshBasicMaterial({ map: screen, toneMapped: false }), 0, 0, 0.108)
  glass.castShadow = false
  top.add(glass)
  g.add(top)
  g.add(box(0.5, 0.95, 0.1, shell, 0, 0.5, -0.5, 0.04), box(1.15, 0.07, 0.72, shell, 0, 0.035, -0.42, 0.03))

  // Keyboard: one instanced mesh for every key.
  g.add(box(2.3, 0.1, 0.8, shell, -0.22, 0.05, 0.75, 0.05))
  const keys = new InstancedMesh(box(0.15, 0.07, 0.13, mat('#2c3138', 0.55), 0, 0, 0, 0.025).geometry, mat('#2c3138', 0.55), 52)
  const place = new Matrix4()
  for (let row = 0, n = 0; row < 4; row++) for (let col = 0; col < 13; col++) keys.setMatrixAt(n++, place.setPosition(-1.24 + col * 0.17, 0.125, 0.5 + row * 0.155))
  keys.castShadow = keys.receiveShadow = true
  g.add(keys, box(0.95, 0.07, 0.11, mat('#2c3138', 0.55), -0.22, 0.125, 1.1, 0.025))
  const mouse = ball(0.2, shell, 1.4, 0.03, 0.8)
  mouse.scale.set(0.8, 0.6, 1.25)
  g.add(mouse, box(0.025, 0.05, 0.09, mat(ORANGE), 1.4, 0.14, 0.68, 0.012))
  g.children.forEach((c) => (c.position.z -= 0.35))
  g.scale.setScalar(0.92)
  return g
}

export function safe(lit: number) {
  const g = new Group()
  const paintwork = mat('#6a7b8e', 0.38, 0.35)
  const inner = mat('#14171b', 0.7, 0.2)
  const brass = mat('#d9a441', 0.28, 0.95)
  const [w, h, d, t] = [2.5, 2.35, 1.7, 0.16]
  // Hollow body, because the door really opens when all five are done.
  g.add(
    box(w, t, d, paintwork, 0, 0.14 + t / 2, 0, 0.05), box(w, t, d, paintwork, 0, 0.14 + h - t / 2, 0, 0.05),
    box(t, h, d, paintwork, -w / 2 + t / 2, 0.14 + h / 2, 0, 0.05), box(t, h, d, paintwork, w / 2 - t / 2, 0.14 + h / 2, 0, 0.05),
    box(w - 0.1, h - 0.1, 0.1, inner, 0, 0.14 + h / 2, -d / 2 + 0.08),
  )
  for (const x of [-0.95, 0.95]) for (const z of [-0.6, 0.6]) g.add(tube(0.13, 0.16, mat('#121417', 0.8), x, 0.08, z))
  if (lit === 5) {
    for (let i = 0; i < 9; i++) g.add(box(0.5, 0.17, 0.26, brass, -0.5 + (i % 3) * 0.5, 0.42 + Math.floor(i / 3) * 0.18, 0.1, 0.03))
    g.add(halo('#ffc24d', 2.6, 0, 0.8, 0.4))
  }

  const door = new Group()
  door.position.set(-w / 2 + t + 0.02, 0.14 + h / 2, d / 2 - 0.02)
  const dw = w - t * 2 - 0.04
  const at = (x: number) => x + dw / 2
  door.add(box(dw, h - t * 2 - 0.04, 0.2, mat('#8c9caf', 0.34, 0.35), at(0), 0, 0, 0.05))
  door.add(box(dw - 0.24, h - t * 2 - 0.28, 0.05, mat('#76879a', 0.38, 0.35), at(0), 0, 0.105, 0.03))
  // Combination dial with real tick marks
  door.add(facing(tube(0.47, 0.09, steel('#c7ced6', 0.25), at(-0.36), 0.34, 0.16)), facing(tube(0.35, 0.16, mat('#15181c', 0.35), at(-0.36), 0.34, 0.2, 0.33)))
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2
    const long = i % 6 === 0
    const tick = mesh(new BoxGeometry(0.018, long ? 0.09 : 0.055, 0.01), mat('#15181c'), at(-0.36) + Math.sin(a) * 0.405, 0.34 + Math.cos(a) * 0.405, 0.209)
    tick.rotation.z = -a
    door.add(tick)
  }
  door.add(box(0.03, 0.17, 0.02, mat(ORANGE, 0.4, 0, { emissive: ORANGE, emissiveIntensity: 0.5 }), at(-0.36), 0.52, 0.285, 0.008))
  // Three-spoke wheel
  const wheel = new Group()
  wheel.position.set(at(-0.36), -0.5, 0.27)
  wheel.add(ring(0.31, 0.045, brass), facing(tube(0.1, 0.2, brass)))
  for (let i = 0; i < 3; i++) {
    const spoke = tube(0.03, 0.62, brass)
    spoke.rotation.z = (i / 3) * Math.PI
    wheel.add(spoke)
  }
  door.add(wheel)
  FIVE.forEach((i) => {
    const y = 0.66 - i * 0.33
    door.add(facing(tube(0.13, 0.05, steel('#8f99a5'), at(0.62), y, 0.14)), facing(tube(0.09, 0.09, light('#ffb02e', i < lit), at(0.62), y, 0.15)))
    if (i < lit) door.add(halo('#ffb02e', 0.55, at(0.62), y, 0.24))
  })
  for (const y of [-0.65, 0.65]) door.add(tube(0.075, 0.36, steel('#8f99a5'), 0, y, 0.09))
  door.rotation.y = lit === 5 ? -1.25 : 0
  g.add(door)
  return g
}

export function arduino(lit: number) {
  const g = new Group()
  const board = new Group()
  const outline = new Shape()
  const pts: [number, number][] = [[-1.7, -1.3], [1.62, -1.3], [1.62, -1.12], [1.8, -0.94], [1.8, 0.7], [1.62, 0.88], [1.62, 1.16], [1.48, 1.3], [-1.7, 1.3]]
  pts.forEach(([x, y], i) => (i ? outline.lineTo(x, y) : outline.moveTo(x, y)))
  const px = (x: number) => ((x + 1.8) / 3.6) * 1440
  const py = (y: number) => ((1.3 - y) / 2.6) * 1040
  const top = drawn(1440, 1040, (c) => {
    c.fillStyle = '#00828a'
    c.fillRect(0, 0, 1440, 1040)
    c.strokeStyle = '#0a969d'
    c.lineWidth = 7
    c.lineJoin = 'round'
    for (let i = 0; i < 12; i++) {
      c.beginPath()
      c.moveTo(560 + i * 62, 90)
      c.lineTo(560 + i * 62, 170 + (i % 5) * 30)
      c.lineTo(500 + i * 58, 240 + (i % 5) * 30)
      c.lineTo(500 + i * 58, 520)
      c.stroke()
      c.beginPath()
      c.moveTo(640 + i * 54, 960)
      c.lineTo(640 + i * 54, 860 - (i % 4) * 28)
      c.lineTo(600 + i * 54, 820 - (i % 4) * 28)
      c.lineTo(600 + i * 54, 700)
      c.stroke()
    }
    c.fillStyle = '#eef6f6'
    c.font = '800 118px "Hyperlegible", sans-serif'
    c.fillText('UNO', 1010, 500)
    c.font = '700 27px "Hyperlegible Mono", monospace'
    c.textAlign = 'center'
    ;['13', '12', '11', '10', '9', '8', '7', '6', '5', '4', '3', '2', '1', '0'].forEach((n, i) => c.fillText(n, px(-0.42 + i * 0.145 + (i > 5 ? 0.09 : 0)), 138))
    ;['5V', 'GND', 'GND', 'VIN'].forEach((n, i) => c.fillText(n, px(-0.02 + i * 0.16), 925))
    ;['A0', 'A1', 'A2', 'A3', 'A4', 'A5'].forEach((n, i) => c.fillText(n, px(0.76 + i * 0.145), 925))
    for (const [x, y] of [[-1.5, 1.12], [1.62, 0.52], [1.62, -0.76], [-1.42, -1.14]]) {
      c.fillStyle = '#d5dadf'
      c.beginPath()
      c.arc(px(x), py(y), 30, 0, 7)
      c.fill()
      c.fillStyle = '#101215'
      c.beginPath()
      c.arc(px(x), py(y), 19, 0, 7)
      c.fill()
    }
  })
  const solid = new ExtrudeGeometry(outline, { depth: 0.07, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 })
  // Extruded faces use shape coordinates as UV; map them onto the drawing.
  const uv = solid.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) + 1.8) / 3.6, (uv.getY(i) + 1.3) / 2.6)
  board.add(mesh(solid, [mat('#ffffff', 0.4, 0.05, { map: top }), mat('#00636a', 0.5)]))

  const black = mat('#15181c', 0.42)
  const chrome = steel('#d3d8de', 0.24)
  const z = 0.08
  board.add(box(0.86, 0.62, 0.55, chrome, -1.58, 0.62, z + 0.27, 0.03), box(0.03, 0.44, 0.36, mat('#0b0c0e'), -2, 0.62, z + 0.27, 0.01))
  board.add(box(0.72, 0.5, 0.5, black, -1.48, -0.84, z + 0.25, 0.05))
  const jack = tube(0.17, 0.05, mat('#050607'), -1.85, -0.84, z + 0.25)
  jack.rotation.z = Math.PI / 2
  board.add(jack)
  // Main chip with its legs
  board.add(box(1.75, 0.36, 0.17, black, 0.6, -0.52, z + 0.14, 0.025), facing(tube(0.045, 0.01, mat('#33383f'), -0.17, -0.52, z + 0.227)))
  const legs = new InstancedMesh(new BoxGeometry(0.05, 0.52, 0.09), chrome, 14)
  for (let i = 0; i < 14; i++) legs.setMatrixAt(i, new Matrix4().setPosition(-0.2 + i * 0.123, -0.52, z + 0.045))
  board.add(legs)
  for (const y of [-0.12, 0.12]) board.add(facing(tube(0.115, 0.24, chrome, -0.92, y - 0.22, z + 0.12)), facing(tube(0.1, 0.02, black, -0.92, y - 0.22, z + 0.245)))
  board.add(box(0.36, 0.14, 0.1, chrome, -0.52, 0.18, z + 0.05, 0.05), box(0.2, 0.2, 0.09, chrome, -0.86, 1.05, z + 0.045, 0.02), facing(tube(0.06, 0.08, mat(ORANGE), -0.86, 1.05, z + 0.12)))
  // Pin headers
  const holes = new InstancedMesh(new BoxGeometry(0.07, 0.07, 0.01), mat('#000000', 0.9), 26)
  let n = 0
  const header = (x: number, y: number, count: number) => {
    board.add(box(count * 0.145, 0.15, 0.3, black, x + ((count - 1) * 0.145) / 2, y, z + 0.15, 0.015))
    for (let i = 0; i < count; i++) holes.setMatrixAt(n++, new Matrix4().setPosition(x + i * 0.145, y, z + 0.302))
  }
  header(-0.42, 1.17, 6)
  header(0.54, 1.17, 8)
  header(-0.02, -1.17, 5)
  header(0.76, -1.17, 6)
  holes.count = n
  board.add(holes)
  // Five LEDs stand in the header, one per challenge.
  const colors = ['#ff3b30', '#ffb02e', '#35d07f', '#3aa0ff', '#ffffff']
  FIVE.forEach((i) => {
    const x = -0.35 + i * 0.44
    const on = i < lit
    const lens = mat(colors[i], 0.18, 0, on ? { emissive: colors[i], emissiveIntensity: 1.7 } : { transparent: true, opacity: 0.72 })
    const led = new Group()
    led.position.set(x, 1.17, z + 0.3)
    for (const leg of [-0.05, 0.05]) led.add(facing(tube(0.012, 0.3, chrome, leg, 0, 0.14)))
    led.add(facing(tube(0.125, 0.05, lens, 0, 0, 0.3)), facing(tube(0.105, 0.17, lens, 0, 0, 0.39)), ball(0.105, lens, 0, 0, 0.475))
    if (on) led.add(halo(colors[i], 1, 0, 0, 0.48))
    board.add(led)
  })
  const wire = (color: string, points: [number, number, number][]) =>
    board.add(mesh(new TubeGeometry(new CatmullRomCurve3(points.map((p) => new Vector3(...p))), 40, 0.034, 10), mat(color, 0.4)))
  wire('#e23b32', [[0.27, -1.17, 0.36], [0.3, -1.2, 0.85], [0.95, -1.05, 1.05], [1.34, -1.12, 0.8], [1.34, -1.17, 0.36]])
  wire('#f1c232', [[0.42, -1.17, 0.36], [0.4, -1.3, 0.7], [0.75, -1.35, 0.85], [1.05, -1.17, 0.36]])

  board.rotation.x = -0.95
  board.position.y = 1.1
  board.scale.setScalar(0.95)
  g.add(board)
  return g
}

export function robot(lit: number) {
  const g = new Group()
  const white = mat('#eceff2', 0.3, 0.05)
  const joint = mat(DARK, 0.5, 0.3)
  const chevron = new Shape()
  ;[[-0.16, 0.2], [0.02, 0.2], [0.18, 0], [0.02, -0.2], [-0.16, -0.2], [0, 0]].forEach(([x, y], i) => (i ? chevron.lineTo(x, y) : chevron.moveTo(x, y)))
  FIVE.forEach((i) => {
    const on = i < lit
    const x = -1.6 + i * 0.8
    g.add(box(0.72, 0.09, 1.3, on ? light(ORANGE, true, 0.65) : mat('#4b535e', 0.55), x, 0.045, 0, 0.04))
    const arrow = mesh(new ShapeGeometry(chevron), mat(on ? '#ffffff' : '#9aa4b0', 0.5), x, 0.094, 0.36)
    arrow.rotation.x = -Math.PI / 2
    g.add(arrow)
  })
  const r = new Group()
  r.position.set(-1.6 + Math.max(0, lit - 1) * 0.8, 0.09, -0.05)
  r.rotation.y = 0.35
  // Tracks
  for (const x of [-0.5, 0.5]) {
    r.add(box(0.26, 0.42, 1.02, mat('#191c20', 0.75), x, 0.21, 0, 0.2))
    for (const z of [-0.3, 0, 0.3]) {
      const hub = tube(0.12, 0.29, steel('#9aa3ae'), x, 0.2, z)
      hub.rotation.z = Math.PI / 2
      r.add(hub)
    }
  }
  r.add(box(0.92, 0.72, 0.72, mat(ORANGE, 0.34, 0.05), 0, 0.72, 0, 0.16), box(0.5, 0.32, 0.05, white, 0, 0.74, 0.36, 0.05))
  r.add(box(0.3, 0.05, 0.03, joint, -0.05, 0.8, 0.39, 0.015), box(0.2, 0.05, 0.03, joint, -0.1, 0.69, 0.39, 0.015), facing(tube(0.04, 0.03, light('#35d07f', true), 0.16, 0.69, 0.39)))
  r.add(tube(0.13, 0.16, joint, 0, 1.13, 0))
  r.add(box(1.12, 0.76, 0.78, white, 0, 1.56, 0, 0.22), box(0.92, 0.5, 0.12, mat('#0b0d10', 0.12, 0.2), 0, 1.55, 0.36, 0.14))
  for (const x of [-0.2, 0.2]) {
    const eye = mesh(new SphereGeometry(0.095, 24, 16), light('#6ff2d0', true, 1.5), x, 1.57, 0.41)
    eye.scale.set(1, 1.2, 0.3)
    r.add(eye, halo('#6ff2d0', 0.42, x, 1.57, 0.5))
    const ear = tube(0.15, 0.12, joint, x * 2.95, 1.56, 0)
    ear.rotation.z = Math.PI / 2
    r.add(ear)
    const arm = box(0.16, 0.56, 0.18, white, x * 2.75, 0.74, 0.12, 0.08)
    arm.rotation.x = -0.45
    r.add(arm, ball(0.12, joint, x * 2.75, 0.5, 0.26))
  }
  r.add(tube(0.02, 0.3, joint, 0.25, 2.07, 0), ball(0.075, light(ORANGE, true, 0.9), 0.25, 2.25, 0))
  g.add(r)
  return g
}

export function browser(lit: number) {
  const g = new Group()
  const page = new Group()
  page.position.set(0, 1.36, 0)
  page.rotation.x = -0.05
  const tabs = ['#ff5f52', '#ffb02e', '#35d07f', '#3aa0ff', '#b48cff']
  page.add(box(3.4, 2.3, 0.14, mat('#2f353d', 0.35, 0.3), 0, 0, 0, 0.09))
  FIVE.forEach((i) => page.add(box(0.58, 0.24, 0.12, i < lit ? light(tabs[i], true, 0.55) : mat('#4a525d', 0.5), -1.3 + i * 0.63, 0.93, 0.06, 0.05)))
  page.add(box(3.24, 1.86, 0.06, mat('#f3f5f7', 0.6), 0, -0.13, 0.08, 0.03))
  page.add(box(3.24, 0.27, 0.05, mat('#cfd5dc', 0.5), 0, 0.67, 0.12, 0.02), box(2.3, 0.15, 0.04, mat('#ffffff', 0.5), 0.18, 0.67, 0.16, 0.07))
  for (const x of [-1.45, -1.22]) page.add(facing(tube(0.055, 0.04, mat('#69727d'), x, 0.67, 0.15)))
  // Page blocks sit at different heights, like pieces being put together.
  page.add(box(1.35, 0.24, 0.12, mat('#1d2126', 0.4), -0.74, 0.28, 0.24, 0.04))
  for (const [w, y] of [[1.35, 0.02], [1.2, -0.13], [0.8, -0.28]]) page.add(box(w, 0.075, 0.05, mat('#a5aeb9', 0.6), -1.415 + w / 2, y, 0.16, 0.03))
  page.add(box(0.86, 0.32, 0.2, mat(ORANGE, 0.3), -0.985, -0.66, 0.26, 0.1), box(0.44, 0.06, 0.03, mat('#ffffff', 0.4), -0.985, -0.66, 0.37, 0.02))
  const photo = new Group()
  photo.position.set(0.83, -0.2, 0.32)
  photo.rotation.y = -0.08
  photo.add(box(1.36, 1.16, 0.08, mat('#8ed0ef', 0.45), 0, 0, 0, 0.05), facing(tube(0.16, 0.07, light('#ffc94d', true, 0.35), 0.34, 0.28, 0.07)))
  const hill = (points: [number, number][], color: string, z: number) => {
    const s = new Shape()
    points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)))
    photo.add(mesh(new ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }), mat(color, 0.6), 0, 0, z))
  }
  hill([[-0.64, -0.54], [-0.64, -0.2], [-0.22, 0.24], [0.2, -0.2], [0.5, -0.54]], '#2f8f6a', 0.05)
  hill([[-0.2, -0.54], [0.3, 0], [0.64, -0.3], [0.64, -0.54]], '#1f6b50', 0.11)
  page.add(photo)
  g.add(page)
  // Stand
  g.add(box(1.5, 0.1, 0.8, mat(DARK, 0.4, 0.3), 0, 0.05, 0, 0.05), box(0.36, 0.3, 0.12, mat(DARK, 0.4, 0.3), 0, 0.2, -0.05, 0.04))
  return g
}
