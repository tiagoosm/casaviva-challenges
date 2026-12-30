import { expect, test } from 'vitest'
import { PITCH, positionOf } from './board'
import { home, keepInside, layoutFor, toBench, toScreen, zoom } from './camera'

const phone = { width: 344, height: 340 }
const desktop = { width: 1088, height: 400 }

test('phones stack the boards, computers put them side by side', () => {
  expect(layoutFor(phone)).toBe('tall')
  expect(layoutFor({ width: 344, height: 248 })).toBe('tall')
  expect(layoutFor(desktop)).toBe('wide')
})
test('a phone starts with the breadboard and the numbered pins in view', () => {
  const camera = home(phone, 'tall')
  for (const hole of ['a1', 'a24', '13', '0', 'GND1']) {
    const { x, y } = toScreen(camera, positionOf(hole, 'tall'))
    expect(x).toBeGreaterThan(0)
    expect(x).toBeLessThan(phone.width)
    expect(y).toBeGreaterThan(0)
    expect(y).toBeLessThan(phone.height)
  }
  expect(PITCH * camera.scale).toBeGreaterThan(11)
})
test('zooming keeps what is under the finger', () => {
  const start = home(phone, 'tall')
  const finger = { x: 170, y: 190 }
  const before = toBench(start, finger)
  const after = toBench(zoom(start, 2, finger, phone, 'tall'), finger)
  expect(after.x).toBeCloseTo(before.x)
  expect(after.y).toBeCloseTo(before.y)
})
test('the bench cannot be pushed out of the view', () => {
  const camera = keepInside({ x: 9999, y: -9999, scale: 2 }, phone, 'tall')
  const corner = toBench(camera, { x: 0, y: phone.height })
  expect(corner.x).toBeCloseTo(-4)
  expect(corner.y).toBeCloseTo(560)
})
