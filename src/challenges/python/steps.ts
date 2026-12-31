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
      text: 'É uma lista de ordens que o computador segue de cima para baixo, uma linha por vez. Python é uma língua para escrever essas ordens.',
      code: true,
      points: [
        ['robo.andar()', 'anda uma casa para a frente'],
        ['robo.virar_esquerda()', 'gira para a esquerda, sem sair do lugar'],
        ['robo.virar_direita()', 'gira para a direita, sem sair do lugar'],
      ],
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
      text: 'Quando a mesma ordem aparece várias vezes, o Python tem um atalho: o for.',
      code: true,
      points: [
        ['for i in range(3):', 'faz 3 vezes o que está dentro. O número entre parênteses diz quantas'],
        ['    robo.andar()', 'a linha mais para a direita é a que está dentro do for'],
      ],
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
      text: 'Com o if, o programa faz uma pergunta antes de agir. Aqui ele pergunta como está a porta.',
      code: true,
      points: [
        ['if', 'quer dizer "se"'],
        ['porta', 'guarda "aberta" ou "fechada"'],
        ['==', 'quer dizer "é igual a"'],
        ['linha de dentro', 'só acontece se a resposta for sim. Se for não, o robô pula'],
      ],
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
      text: 'Cada linha muda a luz ou move o robô. Os carros obedecem à luz que está acesa.',
      code: true,
      points: [
        ['semaforo.verde()', 'os carros passam'],
        ['semaforo.amarelo()', 'os carros começam a frear'],
        ['semaforo.vermelho()', 'os carros param'],
        ['robo.atravessar()', 'o robô vai para a rua'],
      ],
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
      text: 'O labirinto se repete em degraus. Descubra o que o robô faz em um degrau e deixe o for repetir.',
      code: true,
      points: [
        ['for', 'repete o que está dentro dele'],
        ['if', 'só age quando a resposta é sim'],
        ['porta.abrir()', 'abre a porta que está na frente do robô'],
        ['ordem', 'as linhas rodam de cima para baixo'],
      ],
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
