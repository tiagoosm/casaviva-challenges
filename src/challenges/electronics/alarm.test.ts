import { expect, test } from 'vitest'
import { combinations } from './circuit'
import { complaint, exposingTrial, nextTrial, SOURCES, works } from './alarm'

const PIECES = ['E', 'OU', 'NAO']

test('only OU followed by E works among everything the tray allows', () => {
  const good = PIECES.flatMap((first) => PIECES.filter((p) => p !== first).map((last) => ({ first, last }))).filter(works)
  expect(good).toEqual([{ first: 'OU', last: 'E' }])
})
test('every wrong assembly is caught by some use of the house', () => {
  for (const first of PIECES) for (const last of PIECES) {
    if (first === last) continue
    const caught = combinations(SOURCES).some((s) => complaint({ first, last }, s))
    expect(caught).toBe(!works({ first, last }))
  }
})
test('a wrong assembly that looks fine is sent to the use that shows the fault', () => {
  expect(exposingTrial({ first: 'E', last: 'OU' })).toBe('Agora ligue o alarme e deixe tudo fechado.')
  expect(exposingTrial({ first: 'NAO', last: 'E' })).toBe('Agora ligue o alarme e deixe tudo fechado.')
  expect(exposingTrial({ first: 'OU', last: 'E' })).toBeNull()
})
test('the trials do not claim what the siren is doing', () => {
  for (const seen of [[], ['100'], ['100', '101']]) expect(nextTrial(seen)).not.toMatch(/Quieto|Tocou/)
})
test('the sentence tells what happened', () => {
  expect(complaint({ first: 'E', last: 'OU' }, { door: false, window: false, armed: true })).toContain('tudo fechado')
  expect(complaint({ first: 'E', last: 'OU' }, { door: true, window: true, armed: false })).toContain('desligado')
  expect(complaint({ first: 'NAO', last: 'E' }, { door: false, window: true, armed: true })).toContain('NÃO')
})
test('the trials ask for the alarm off, the door alone and the window alone', () => {
  expect(nextTrial([])).toBeTruthy()
  expect(nextTrial(['101', '011'])).toContain('desligado')
  expect(nextTrial(['101', '011', '110'])).toBeNull()
  expect(nextTrial(['101', '011', '010'])).toBeNull()
})
