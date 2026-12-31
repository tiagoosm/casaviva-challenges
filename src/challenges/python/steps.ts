import { DoorChallenge } from './DoorChallenge'
import { MazeChallenge } from './MazeChallenge'
import { OrderChallenge } from './OrderChallenge'
import { RepeatChallenge } from './RepeatChallenge'
import { TrafficChallenge } from './TrafficChallenge'
import type { Challenge } from '../types'

export const python: Challenge[] = [
  {
    id: 'python-1',
    intro: {
      title: 'O que é um programa',
      text: 'Programa é uma lista de ordens que o computador segue, uma linha por vez. Python é uma língua para escrever essas ordens. Aqui, robo.andar() faz o robô andar uma casa.',
    },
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
    intro: {
      title: 'Repetir sem copiar',
      text: 'Quando a mesma ordem aparece várias vezes, o Python tem um atalho: o for. Ele repete a linha de dentro, e o número entre parênteses diz quantas vezes.',
    },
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
    intro: {
      title: 'O programa que decide',
      text: 'Com o if, o programa confere uma coisa antes de agir. Se for verdade, ele faz a linha de dentro. Se não for, ele pula. O sinal == quer dizer "é igual a".',
    },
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
    intro: {
      title: 'Um semáforo em código',
      text: 'Cada linha deste programa muda a cor do semáforo ou manda o robô atravessar. Os carros obedecem à cor que está acesa. Pense no que acontece na rua a cada linha.',
    },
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
    intro: {
      title: 'Agora tudo junto',
      text: 'O for repete, e o if só age quando a resposta é sim. As linhas mais para a direita são as que ficam dentro deles. Este labirinto usa os dois.',
    },
    icon: 'path',
    solved: 'Livre!',
    title: 'Saia do labirinto',
    command: 'Arrume o código e tire o robô do labirinto.',
    hint: 'Cada volta do for desce um degrau: porta, andar, virar, andar, virar. Só abra a porta se ela estiver fechada.',
    explanation: 'Você juntou ordem, for e if. Com sete linhas, o robô fez o caminho inteiro sozinho.',
    Component: MazeChallenge,
  },
]
