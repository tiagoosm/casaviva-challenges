import type { Challenge } from '../types'
import { AlarmChallenge, LightChallenge, RepairChallenge, ResistorChallenge, TrafficChallenge } from './challenges'
import { ALARM_BUILD } from './tasks'

export const robotics: Challenge[] = [
  {
    id: 'robotica-1',
    intro: {
      title: 'O caminho da corrente',
      text: 'LED é uma luzinha. Para acender, a corrente sai de um pino do Arduino, passa por ele e volta pelo GND. A perna maior é o lado +. Na placa branca, os furos da mesma coluna já são ligados por dentro.',
    },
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
    intro: {
      title: 'Para que serve o resistor',
      text: 'Corrente demais queima o LED. O resistor é uma peça que segura uma parte dela. As faixas coloridas contam quanto ele segura.',
    },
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
    intro: {
      title: 'Como achar um defeito',
      text: 'A corrente precisa de um caminho completo: sai do pino, passa pelas peças e volta pelo GND. Se o caminho tem uma falha, nada acende. Aperte Ligar e veja onde ela para.',
    },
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
    intro: {
      title: 'Um pino para cada luz',
      text: 'O Arduino liga e desliga cada pino separado. Com uma luz em cada pino, elas acendem uma de cada vez, como na rua. Cada LED precisa do seu resistor.',
    },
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
    intro: {
      title: 'O Arduino também escuta',
      text: 'Um pino pode mandar energia ou receber um sinal, como o de um botão apertado. O buzzer é a peça que apita. Quando o botão avisa, o Arduino liga as outras peças.',
    },
    title: 'Alarme de botão',
    icon: 'bell',
    ...ALARM_BUILD,
    solved: 'Alarme disparado!',
    explanation: 'O botão avisa o Arduino pelo pino 2. O Arduino responde ligando o LED e o buzzer.',
    Component: AlarmChallenge,
  },
]
