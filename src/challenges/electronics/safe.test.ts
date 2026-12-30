import { expect, test } from 'vitest'
import { COMBINATIONS, fault, PIECES, sentence } from './safe'

test('E, E and NÃO open it, whichever E goes where, and nothing else does', () => {
  const good: string[] = []
  for (const keys of PIECES) for (const quiet of PIECES) for (const last of PIECES) {
    if (new Set([keys, quiet, last]).size < 3) continue
    if (fault({ keys, quiet, last }) === -1) good.push(`${keys} ${quiet} ${last}`)
  }
  expect(good.sort()).toEqual(['E NAO E2', 'E2 NAO E'])
})
test('the sentence names the combination and what the safe did', () => {
  const at = (a: boolean, b: boolean, alarm: boolean) => COMBINATIONS.findIndex((c) => c.a === a && c.b === b && c.alarm === alarm)
  expect(sentence(at(false, false, false))).toBe('Com tudo desligado, o cofre abriu e não devia.')
  expect(sentence(at(true, false, false))).toBe('Com a chave A ligada, o cofre abriu e não devia.')
  expect(sentence(at(true, true, true))).toBe('Com a chave A, a chave B e o alarme ligados, o cofre abriu e não devia.')
  expect(sentence(at(true, true, false))).toBe('Com a chave A e a chave B ligadas, o cofre não abriu.')
})
