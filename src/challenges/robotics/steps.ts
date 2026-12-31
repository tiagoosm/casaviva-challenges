import type { Challenge } from '../types'
import { AlarmChallenge, LightChallenge, RepairChallenge, ResistorChallenge, TrafficChallenge } from './challenges'
import { ALARM_BUILD } from './tasks'

export const robotics: Challenge[] = [
  {
    id: 'robotica-1',
    intro: {
      title: 'O caminho da corrente',
      text: 'LED é uma luzinha. Ele acende quando a corrente sai do Arduino, passa por ele e volta. O caminho não pode ter falha.',
      points: [
        ['Pino 13', 'é de onde a corrente sai'],
        ['GND', 'é por onde ela volta'],
        ['LED', 'tem lado certo: a perna comprida é o +'],
        ['Placa branca', 'os 5 furos de cada coluna já são ligados por dentro'],
      ],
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
      text: 'Corrente demais queima o LED. O resistor segura uma parte dela. Ele fica no caminho, entre o LED e um dos fios.',
      points: [
        ['Faixas', 'as cores dizem quanto ele segura. Leia as três na ordem'],
        ['Segura pouco', 'o LED queima'],
        ['Segura demais', 'o LED quase não acende'],
        ['Lados', 'o resistor funciona dos dois lados'],
      ],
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
      text: 'Quando um circuito não funciona, siga a corrente desde o pino. O defeito está onde ela para.',
      points: [
        ['Ligar', 'mostra até onde a corrente chega'],
        ['Fio', 'a ponta dele precisa cair na mesma coluna da peça'],
        ['LED', 'só acende em um sentido, com o + do lado do pino'],
      ],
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
      text: 'O Arduino liga cada pino na sua vez. Com um LED em cada pino, você faz um semáforo.',
      points: [
        ['Pinos', 'vermelho no 10, amarelo no 11, verde no 12'],
        ['Resistor', 'cada LED precisa do seu'],
        ['Linha azul', 'é toda ligada por dentro. Leve a volta dos três LEDs até ela'],
        ['GND', 'um fio só liga a linha azul nele'],
      ],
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
      text: 'Um pino pode mandar energia ou receber um aviso. Aqui o botão avisa, e o Arduino liga o alarme.',
      points: [
        ['Botão', 'apertado, junta os dois lados. Ponha um fio em cada lado'],
        ['Pino 2', 'recebe o aviso do botão'],
        ['Buzzer', 'é a peça que apita, no pino 8. Ele tem lado +'],
        ['LED', 'no pino 13, com o resistor junto'],
      ],
    },
    title: 'Alarme de botão',
    icon: 'bell',
    ...ALARM_BUILD,
    solved: 'Alarme disparado!',
    explanation: 'O botão avisa o Arduino pelo pino 2. O Arduino responde ligando o LED e o buzzer.',
    Component: AlarmChallenge,
  },
]
