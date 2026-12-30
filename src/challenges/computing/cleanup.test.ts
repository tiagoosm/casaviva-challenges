import { expect, test } from 'vitest'
import { CLEANUP_FILES, solvedCount, START, type Cleanup } from './cleanup'
import { PIECES } from './password'

const strong = ['girafa', 'chuva', '47', '!'].map((t) => PIECES.find((p) => p.text === t)!)
const filed = CLEANUP_FILES.map((f) => f.id)
const parts: Partial<Cleanup>[] = [{ attachmentDeleted: true }, { filed }, { password: strong }]

test('starts with nothing solved', () => expect(solvedCount(START)).toBe(0))
test('each problem counts alone', () => {
  for (const part of parts) expect(solvedCount({ ...START, ...part })).toBe(1)
})
test('all three together', () => {
  expect(solvedCount({ attachmentDeleted: true, filed, password: strong })).toBe(3)
})
test('half-done work does not count', () => {
  expect(solvedCount({ ...START, filed: filed.slice(1) })).toBe(0)
  expect(solvedCount({ ...START, password: strong.slice(0, 2) })).toBe(0)
})
