import { expect, test } from 'vitest'
import { move } from './editing'
import type { Line } from './robot'

const line = (id: string): Line => ({ id, code: 'robo.andar()' })
const flat = (lines: Line[]): string => lines.map((l) => ('body' in l ? `${l.id}[${flat(l.body)}]` : l.id)).join(' ')
const FLAT = ['a', 'b', 'c', 'd'].map(line)
const NESTED: Line[] = [line('a'), { id: 'if', door: 'fechada', body: [line('in')] }, line('b')]

test('a moved line takes the place of the one it is dropped on', () => {
  expect(flat(move(FLAT, 'a', 'c'))).toBe('b c a d')
  expect(flat(move(FLAT, 'd', 'a'))).toBe('d a b c')
  expect(flat(FLAT)).toBe('a b c d')
})
test('the if moves with what is inside it', () => {
  expect(flat(move(NESTED, 'if', 'a'))).toBe('if[in] a b')
})
test('a line trades places with the one inside the if, both ways', () => {
  expect(flat(move(NESTED, 'b', 'in'))).toBe('a if[b] in')
  expect(flat(move(NESTED, 'in', 'a'))).toBe('in if[a] b')
})
test('the if and its own line cannot trade places', () => {
  expect(move(NESTED, 'if', 'in')).toBe(NESTED)
  expect(move(NESTED, 'in', 'if')).toBe(NESTED)
  expect(move(NESTED, 'a', 'a')).toBe(NESTED)
})
