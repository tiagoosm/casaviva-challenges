export type Gate = 'E' | 'OU' | 'NAO' | 'NAND' | 'NOR' | 'XOR' | 'XNOR'
/** Two pieces can be the same gate: "E" and "E2". */
export type Piece = 'E' | 'OU' | 'NAO' | 'E2'
export type Signals = Record<string, boolean>
/** The piece in each socket. */
export type Plugs = Record<string, string | null>
/** Each socket and the wires that arrive at it, in the order the signal travels. */
export type Circuit = Record<string, string[]>

export const GATE_NAMES: Record<Gate, string> = { E: 'E', OU: 'OU', NAO: 'NÃO', NAND: 'NAND', NOR: 'NOR', XOR: 'XOR', XNOR: 'XNOR' }
export const gateOf = (piece: string | null) => (piece === 'E2' ? 'E' : piece) as Gate | null

/** A leg without a wire counts as 0, and NÃO only has the first leg. */
export function output(gate: Gate | null, inputs: boolean[]): boolean {
  if (gate === 'NAND') return !output('E', inputs)
  if (gate === 'NOR') return !output('OU', inputs)
  if (gate === 'XOR') return inputs[0] !== inputs[1]
  if (gate === 'XNOR') return inputs[0] === inputs[1]
  if (gate === 'E') return inputs.length > 1 && inputs.every(Boolean)
  if (gate === 'OU') return inputs.some(Boolean)
  return gate === 'NAO' && !inputs[0]
}

/** The value on every wire, named after the source or the socket it leaves. */
export function run(circuit: Circuit, plugs: Plugs, sources: Signals): Signals {
  const wires = { ...sources }
  for (const [socket, inputs] of Object.entries(circuit)) wires[socket] = output(gateOf(plugs[socket]), inputs.map((i) => wires[i]))
  return wires
}

export const isBlocked = (circuit: Circuit, socket: string, wires: Signals) => !wires[socket] && circuit[socket].some((i) => wires[i])

export const combinations = (names: string[]): Signals[] =>
  Array.from({ length: 2 ** names.length }, (_, n) =>
    Object.fromEntries(names.map((name, i) => [name, Boolean((n >> (names.length - 1 - i)) & 1)])),
  )

/** The first combination where the last socket does the wrong thing, or -1. */
export function firstFault(circuit: Circuit, plugs: Plugs, names: string[], wanted: (sources: Signals) => boolean) {
  const last = Object.keys(circuit).at(-1) as string
  return combinations(names).findIndex((sources) => run(circuit, plugs, sources)[last] !== wanted(sources))
}

export function move(plugs: Plugs, piece: string, to: string): Plugs {
  const from = Object.keys(plugs).find((socket) => plugs[socket] === piece)
  const next = { ...plugs }
  if (from) next[from] = to === 'tray' ? null : plugs[to]
  if (to !== 'tray') next[to] = piece
  return next
}
