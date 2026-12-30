import { expect, test } from 'vitest'
import { ARRIVALS, ENDINGS, fits, isCut, STUBS, WIDEST } from './extensions'

test('each file name accepts exactly one of the endings', () => {
  for (const { id } of STUBS) expect(ENDINGS.filter((e) => fits(id, e))).toHaveLength(1)
  expect(fits('foto-praia', '.jpg')).toBe(true)
  expect(fits('foto-praia', '.mp4')).toBe(false)
})
test('only the disguised name starts cut, and widening the column shows it', () => {
  expect(ARRIVALS.filter((a) => isCut(a.name, 0)).map((a) => a.name)).toEqual(['foto.jpg.exe'])
  expect(ARRIVALS.some((a) => isCut(a.name, WIDEST))).toBe(false)
})
