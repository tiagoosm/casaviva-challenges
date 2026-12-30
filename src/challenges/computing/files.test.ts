import { expect, test } from 'vitest'
import { FILES, KINDS, kindOf, mismatch, opens } from './files'

test('a folder only opens files of its own kind', () => {
  const pairs = KINDS.flatMap((folder) => KINDS.map((file) => [folder, file] as const))
  expect(pairs.filter(([folder, file]) => opens(folder, file))).toEqual(KINDS.map((k) => [k, k]))
})
test('every kind has at least one file to put away', () => {
  for (const kind of KINDS) expect(FILES.some((f) => f.kind === kind)).toBe(true)
})
test('every wrong pair explains what happened', () => {
  expect(mismatch('music', 'photo')).toBe('O tocador de música não toca foto.')
  for (const a of KINDS) for (const b of KINDS) if (a !== b) expect(mismatch(a, b)).not.toMatch(/undefined|—/)
})
test('the last ending decides what the file is', () => {
  expect(kindOf('ferias.jpg')).toBe('photo')
  expect(kindOf('show.mp3')).toBe('music')
  expect(kindOf('trabalho.pdf')).toBe('text')
  expect(kindOf('gol.mp4')).toBe('video')
  expect(kindOf('foto.jpg.exe')).toBe('program')
  expect(kindOf('FOTO.JPG')).toBe('photo')
  expect(kindOf('foto')).toBe('unknown')
  expect(kindOf('jpg')).toBe('unknown')
})
