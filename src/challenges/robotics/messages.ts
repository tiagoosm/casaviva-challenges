import type { Problem } from './bench'
import { holeName, isPin, netOf, RAILS, type Hole } from './board'
import { isLed, type Part, type PartKind, type Result } from './circuit'

export const PART_NAMES: Record<PartKind, string> = {
  wire: 'fio',
  'led-red': 'LED vermelho',
  'led-yellow': 'LED amarelo',
  'led-green': 'LED verde',
  r220: 'resistor vermelho, vermelho, marrom',
  r22: 'resistor vermelho, vermelho, preto',
  r10k: 'resistor marrom, preto, laranja',
  button: 'botão',
  buzzer: 'buzzer',
}
const short = (kind: PartKind) => (isLed(kind) ? 'LED' : PART_NAMES[kind])
export const capital = (text: string) => text[0].toUpperCase() + text.slice(1)

export function explain({ load, stop }: Result, parts: Part[]): string {
  if (!stop) return ''
  const { pin, kind } = load
  const it = short(kind)
  const at = stop.at
  const hole = 'hole' in at ? holeName(at.hole) : ''
  const found = 'part' in at ? parts.find((p) => p.id === at.part) : undefined
  switch (stop.reason) {
    case 'empty-pin': return `O pino ${pin} está vazio. A corrente sai dele.`
    case 'other-pin': return `O fio está no ${hole}. A corrente sai do pino ${pin}.`
    case 'short': return kind === 'button' ? `O pino ${pin} foi direto para o GND, sem passar pelo botão.` : `A corrente foi direto para o GND, sem passar pelo ${it}.`
    case 'power-short': return `O ${hole.replace('pino ', '')} está ligado direto no GND. Isso desligaria a placa. Tire esse fio.`
    case 'joined': return `Os pinos ${pin} e ${'hole' in at ? at.hole : ''} estão ligados no mesmo grupo de furos. Separe os dois.`
    case 'loose': return 'A corrente parou na ponta solta. Encaixe em um furo.'
    case 'missing': return `A corrente parou aqui. Falta o ${it} neste grupo de furos.`
    case 'open': return 'A corrente parou aqui: nenhuma outra peça usa este grupo de furos.'
    case 'no-return': return `A corrente passou pelo ${it} e parou aqui. Falta o caminho até o GND.`
    case 'wrong-return': return `A corrente chegou no ${hole}. Ela precisa voltar pelo GND.`
    case 'reversed': return `O ${it} está ao contrário. O lado + fica no caminho do pino ${pin}.`
    case 'same-strip': return `As pernas do ${it} estão ligadas entre si. A corrente passa por fora dele.`
    case 'skipped': return `A corrente voltou ao GND sem passar pelo ${it}.`
    case 'wrong-part': return `A corrente do pino ${pin} passou pelo ${found ? PART_NAMES[found.kind] : 'lugar errado'}. Ali vai o ${PART_NAMES[kind]}.`
    case 'no-resistor': return 'Sem resistor no caminho, passou corrente demais e o LED queimou.'
    case 'strong': return 'Este resistor segura pouco: o LED queimou. Confira a cor da última faixa.'
    case 'weak': return 'Este resistor segura demais: o LED quase não acende. Confira as faixas.'
    case 'always-pressed': return 'Os dois fios estão no mesmo lado do botão. Use um lado para cada fio.'
  }
}

export const PROBLEMS: Record<Problem, string> = {
  nowhere: 'Solte em cima de um furo.',
  taken: 'Esse lugar já está ocupado. Use outro furo.',
  far: 'A perna não chega até lá. Use um furo mais perto.',
  arduino: 'No Arduino só entram fios. Esta peça vai na placa branca.',
}

export function pickText(kind: PartKind): string {
  if (kind === 'wire') return 'Leve a ponta do fio até um furo.'
  if (isLed(kind)) return 'Leve o LED para a placa branca. A perna comprida é o lado +.'
  if (kind === 'buzzer') return 'Leve o buzzer para a placa branca. O lado + vem marcado.'
  if (kind === 'button') return 'Leve o botão para o meio da placa branca.'
  return `Faixas: ${PART_NAMES[kind].replace('resistor ', '')}. Leve para a placa branca.`
}

/** What the strip under a hole is joined to. */
export function stripText(hole: Hole): string {
  const net = netOf(hole)
  if (net === 'GND') return 'GND: é por aqui que a corrente volta. Os três são iguais.'
  if (isPin(hole)) return `${capital(holeName(hole))} do Arduino.`
  if (net in RAILS) return 'A linha inteira é ligada por dentro.'
  return 'Estes 5 furos são ligados por dentro.'
}
