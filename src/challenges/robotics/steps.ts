import type { Challenge } from '../types'
import { AlarmChallenge, LightChallenge, RepairChallenge, ResistorChallenge, TrafficChallenge } from './challenges'
import { ALARM_BUILD } from './tasks'

export const robotics: Challenge[] = [
  {
    id: 'robotica-1',
    title: 'Acenda o LED',
    icon: 'lightning',
    command: 'Ligue o LED: lado + no pino 13, outro lado no GND.',
    hint: 'Um fio vai do pino 13 até a coluna da perna +. Outro vai do GND até a coluna da outra perna.',
    solved: 'O LED acendeu!',
    explanation: 'A corrente sai do pino 13, passa pelo LED e volta pelo GND. Ela só anda se o caminho for completo.',
    Component: LightChallenge,
  },
  {
    id: 'robotica-2',
    title: 'Proteja o LED',
    icon: 'shield',
    command: 'Acenda o LED com o resistor vermelho, vermelho, marrom.',
    hint: 'Uma ponta do resistor na coluna de uma perna do LED, a outra ponta na coluna do fio.',
    solved: 'LED protegido!',
    explanation: 'As faixas dizem o valor: vermelho, vermelho, marrom são 220 ohms. O resistor segura a corrente para o LED não queimar.',
    Component: ResistorChallenge,
  },
  {
    id: 'robotica-3',
    title: 'Ache o erro',
    icon: 'wrench',
    command: 'Este LED não acende. Conserte os 2 defeitos.',
    hint: 'O fio do pino 13 tem que cair na mesma coluna do resistor. Depois toque no LED e aperte Virar.',
    solved: 'Consertado!',
    explanation: 'Siga a corrente desde o pino: onde ela para está o defeito. O LED só acende em um sentido.',
    Component: RepairChallenge,
  },
  {
    id: 'robotica-4',
    title: 'Semáforo',
    icon: 'traffic-signal',
    command: 'Semáforo: vermelho no 10, amarelo no 11, verde no 12.',
    hint: 'Para cada LED: fio do pino até a perna +, resistor da outra perna até a linha azul. Um fio liga a linha azul ao GND.',
    solved: 'Semáforo funcionando!',
    explanation: 'Cada pino acende um LED na sua vez. Todos usam o mesmo caminho de volta, o GND.',
    Component: TrafficChallenge,
  },
  {
    id: 'robotica-5',
    title: 'Alarme de botão',
    icon: 'bell',
    ...ALARM_BUILD,
    solved: 'Alarme disparado!',
    explanation: 'O botão avisa o Arduino pelo pino 2. O Arduino responde ligando o LED e o buzzer.',
    Component: AlarmChallenge,
  },
]
