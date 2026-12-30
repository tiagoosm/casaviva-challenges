import { firstFault, output, type Circuit, type Gate, type Signals } from './circuit'

export type SocketId = 'bell' | 'lamp'
export const CIRCUITS: Record<SocketId, Circuit> = { bell: { bell: ['front', 'back'] }, lamp: { lamp: ['light'] } }

const wanted: Record<SocketId, (s: Signals) => boolean> = { bell: (s) => s.front || s.back, lamp: (s) => !s.light }

export const works = (socket: SocketId, gate: Gate | null) =>
  firstFault(CIRCUITS[socket], { [socket]: gate }, CIRCUITS[socket][socket], wanted[socket]) === -1

/** What the student sees going wrong right now, or null. */
export function complaint(socket: SocketId, gate: Gate | null, s: Signals) {
  if (!gate) return null
  const inputs = CIRCUITS[socket][socket].map((name) => s[name])
  const on = output(gate, inputs)
  if (on === wanted[socket](s)) {
    const everyInput = inputs.length > 1 && inputs.every(Boolean)
    return everyInput && !works(socket, gate) ? 'Tocou, mas só com os dois botões juntos.' : null
  }
  if (socket === 'bell') return on ? 'A campainha está tocando sem ninguém apertar.' : 'Apertou o botão e a campainha não tocou.'
  return on ? 'A luz acendeu de dia.' : 'A luz ficou apagada no escuro.'
}

/** Every use the student has to see working, and the socket behind it. */
export const PROOFS: Record<string, SocketId> = { front: 'bell', back: 'bell', day: 'lamp', night: 'lamp' }
