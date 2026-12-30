import { DoorChallenge } from './DoorChallenge'
import { MazeChallenge } from './MazeChallenge'
import { OrderChallenge } from './OrderChallenge'
import { RepeatChallenge } from './RepeatChallenge'
import { TrafficChallenge } from './TrafficChallenge'
import type { Challenge } from '../types'

export const python: Challenge[] = [
  {
    id: 'python-1',
    icon: 'list-numbers',
    solved: 'Na ordem certa!',
    title: 'Coloque em ordem',
    command: 'Mude a ordem das linhas e leve o robô até a bateria.',
    hint: 'Siga o caminho pontilhado. O X mostra onde ele bate, e a linha marcada é a culpada.',
    explanation: 'O computador lê de cima para baixo, uma linha por vez. Mudou a ordem, mudou o caminho.',
    Component: OrderChallenge,
  },
  {
    id: 'python-2',
    icon: 'repeat',
    solved: 'Um for resolve!',
    title: 'Repita',
    command: 'Quatro linhas iguais? Empilhe todas em uma só.',
    hint: 'Leve uma linha para cima da outra até sobrar uma. Depois acerte o número e rode.',
    explanation: 'O for repete o que está dentro dele. Para ir mais longe, basta mudar um número.',
    Component: RepeatChallenge,
  },
  {
    id: 'python-3',
    icon: 'door',
    solved: 'Passou nos dois!',
    title: 'Porta fechada',
    command: 'Complete o if para passar nos dois corredores.',
    hint: 'O robô só precisa agir quando a porta está fechada. E o que ele faz com ela?',
    explanation: 'O if faz uma pergunta. O que está dentro dele só acontece quando a resposta é sim.',
    Component: DoorChallenge,
  },
  {
    id: 'python-4',
    icon: 'traffic-signal',
    solved: 'Travessia segura!',
    title: 'Troca de cores',
    command: 'Comece com o verde e faça o robô atravessar sem susto.',
    hint: 'Primeiro os carros passam, depois recebem o aviso, depois param. Só então o robô vai.',
    explanation: 'Verde, amarelo, vermelho: o amarelo dá tempo de frear. Em um programa, a ordem evita acidentes.',
    Component: TrafficChallenge,
  },
  {
    id: 'python-5',
    icon: 'path',
    solved: 'Livre!',
    title: 'Saia do labirinto',
    command: 'Arrume o código e tire o robô do labirinto.',
    hint: 'Cada volta do for desce um degrau: porta, andar, virar, andar, virar. Só abra a porta se ela estiver fechada.',
    explanation: 'Você juntou ordem, for e if. Com sete linhas, o robô fez o caminho inteiro sozinho.',
    Component: MazeChallenge,
  },
]
