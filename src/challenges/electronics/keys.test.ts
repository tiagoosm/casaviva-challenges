import { expect, test } from 'vitest'
import { react, START } from './keys'

const turn = (steps: string[]) => steps.reduce((s, now) => react(s.seen, now), START)

test('one key stops halfway, and opening once is not the end', () => {
  expect(turn(['10'])).toMatchObject({ solved: false, wrong: false })
  expect(turn(['10', '00', '10']).wrong).toBe(true) // the same try again counts, for the hint
  expect(turn(['10', '11'])).toMatchObject({ solved: false, wrong: false, stage: 'B' })
  expect(turn(['01', '11'])).toMatchObject({ solved: false, stage: 'A' })
})
test('it ends open, after each key was tried alone', () => {
  expect(turn(['10', '11', '01'])).toMatchObject({ solved: false })
  expect(turn(['10', '11', '01', '11']).solved).toBe(true)
  expect(turn(['10', '00', '01', '11']).solved).toBe(true)
})
test('trying the same key alone again asks for the other one', () => {
  expect(turn(['10', '11', '10'])).toMatchObject({ wrong: true, solved: false })
  expect(turn(['10', '11', '10']).text).toContain('chave B')
})
