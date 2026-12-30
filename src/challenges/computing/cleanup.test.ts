import { expect, test } from 'vitest'
import { judge, progressOf, CLEANUP_FILES, solvedCount, START, type Cleanup } from './cleanup'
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

test('the disguised attachment only goes away in the trash', () => {
  expect(judge('boleto.pdf.exe', 'trash')).toBe('delete')
  expect(judge('boleto.pdf.exe', 'music')).toMatchObject({ wrong: true })
})
test('good files are never thrown away', () => {
  expect(judge('convite.pdf', 'trash')).toMatchObject({ wrong: true })
  expect(judge('samba', 'trash')).toMatchObject({ wrong: true })
})
test('leaving the good attachment in a folder is not an error', () => {
  expect(judge('convite.pdf', 'text')).toMatchObject({ wrong: false })
})
test('every filed document moves the progress', () => {
  expect(progressOf(START)).toBe(0)
  expect(progressOf({ ...START, filed: ['time'] })).toBeCloseTo(1 / 12)
  expect(progressOf({ ...START, attachmentDeleted: true })).toBeCloseTo(1 / 3)
})
