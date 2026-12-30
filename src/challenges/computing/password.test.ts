import { expect, test } from 'vitest'
import { PIECES, strength, weakness, type Piece } from './password'

const use = (...texts: string[]): Piece[] => texts.map((t) => PIECES.find((p) => p.text === t)!)

test('common or short passwords fall at once', () => {
  expect(strength([])).toBe('instant')
  expect(strength(use('123456'))).toBe('instant')
  expect(strength(use('girafa'))).toBe('instant')
  expect(strength(use('girafa', 'chuva', '47', '!', '123456'))).toBe('instant')
})
test('two words alone last some days', () => {
  expect(strength(use('girafa', 'chuva'))).toBe('days')
})
test('words, digits and a symbol together last centuries, in any order', () => {
  expect(strength(use('girafa', 'chuva', '47', '!'))).toBe('centuries')
  expect(strength(use('!', 'chuva', '47', 'girafa'))).toBe('centuries')
})
test('the weakness names the piece that gave it away', () => {
  expect(weakness(use('girafa', '123456'))).toContain('123456')
  expect(weakness(use('girafa'))).toContain('curta')
  expect(weakness(use('girafa', 'chuva'))).toContain('números')
  expect(weakness(use('girafa', 'chuva', '47'))).toContain('símbolo')
})
