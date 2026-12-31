import type { Challenge } from '../types'
import { GOAL_STAGE } from './alarm'
import { AlarmChallenge } from './AlarmChallenge'
import { HouseChallenge } from './HouseChallenge'
import { GatesLab } from './GatesLab'
import { KeysChallenge } from './KeysChallenge'
import { SafeChallenge } from './SafeChallenge'
import { WindowsChallenge } from './WindowsChallenge'

export const electronics: Challenge[] = [
  {
    id: 'eletronica-1',
    intro: {
      title: 'Tudo é 0 ou 1',
      text: 'Dentro do computador, cada fio está ligado ou desligado. Para escrever isso, usamos dois números.',
      points: [
        ['1', 'ligado: a janela acende'],
        ['0', 'desligado: a janela fica apagada'],
        ['0110', 'apagada, acesa, acesa, apagada. Leia da esquerda para a direita'],
      ],
    },
    title: 'Liga e desliga',
    icon: 'toggle-left',
    command: 'Deixe o prédio igual ao desenho.',
    hint: 'Cada interruptor acende a janela que está acima dele.',
    solved: 'Prédio aceso!',
    explanation: 'Para o computador, ligado é 1 e desligado é 0. Você acabou de escrever 1011 com luz.',
    Component: WindowsChallenge,
  },
  {
    id: 'eletronica-2',
    intro: {
      title: 'A porta E',
      text: 'Este cofre tem uma porta lógica: a peça que recebe os sinais e decide se eles passam. A daqui é a porta E.',
      points: [
        ['Entradas', 'são as chaves A e B. Chave virada vale 1'],
        ['Regra', 'a porta E só deixa passar quando A e B valem 1'],
        ['Saída', 'quando vale 1, puxa o ferrolho e abre o cofre'],
      ],
    },
    title: 'Duas chaves',
    icon: 'lightbulb',
    command: 'Abra o cofre.',
    hint: 'Toque nas duas chaves e deixe as duas em 1.',
    solved: 'Abriu!',
    explanation: 'Esta é a porta E. Ela só deixa o sinal passar quando a chave A e a chave B estão ligadas.',
    Component: KeysChallenge,
  },
  {
    id: 'eletronica-3',
    intro: {
      title: 'Qual porta usar?',
      text: 'Pense no que cada coisa da casa precisa fazer. Depois escolha a porta que tem essa regra.',
      points: [
        ['E', 'passa só com os dois sinais ligados'],
        ['OU', 'passa com um sinal ou com os dois'],
        ['NÃO', 'troca o sinal: 0 vira 1, e 1 vira 0'],
        ['Janela', 'com sol o sinal vale 1, no escuro vale 0'],
      ],
    },
    title: 'Campainha e luz',
    icon: 'bell',
    command: 'Campainha: qualquer botão toca. Luz: acende no escuro.',
    hint: 'OU passa com um botão ou com o outro. NÃO troca: sem sol, ela liga.',
    solved: 'Casa funcionando!',
    explanation: 'A porta OU liga com qualquer um dos dois sinais. A porta NÃO faz o contrário: recebe 0 e entrega 1.',
    Component: HouseChallenge,
  },
  {
    id: 'eletronica-4',
    intro: {
      title: 'Uma porta depois da outra',
      text: 'A saída de uma porta pode ser a entrada da próxima. Assim você junta duas regras em uma.',
      points: [
        ['OU', 'passa com um sinal ou com os dois'],
        ['E', 'passa só com os dois sinais ligados'],
        ['Sinais', 'porta aberta, janela aberta e alarme ligado valem 1'],
      ],
    },
    title: 'O alarme',
    icon: 'siren',
    ...GOAL_STAGE,
    solved: 'Casa protegida!',
    explanation: 'A saída de uma porta lógica pode entrar em outra: (porta OU janela) E alarme.',
    Component: AlarmChallenge,
  },
  {
    id: 'eletronica-5',
    intro: {
      title: 'Três portas, um cofre',
      text: 'São três sinais: chave A, chave B e alarme. Resolva um pedaço da regra de cada vez, seguindo os fios.',
      points: [
        ['E', 'passa só com os dois sinais ligados'],
        ['OU', 'passa com um sinal ou com os dois'],
        ['NÃO', 'troca o sinal: bom para quando algo precisa estar desligado'],
      ],
    },
    title: 'O cofre',
    icon: 'vault',
    command: 'O cofre abre com as duas chaves e sem alarme.',
    hint: 'O alarme passa pela peça NÃO. As duas chaves passam por uma peça E. No fim, outra peça E.',
    solved: 'Cofre aprovado!',
    explanation: 'Passou nas 8 combinações: chave A E chave B E NÃO alarme. Todo computador é feito de portas assim.',
    Component: SafeChallenge,
  },
]

/** Played before the challenges: every gate drives its own LED, and nothing can go wrong. */
export const gatesLab: Challenge = {
  id: 'eletronica-portas',
  title: 'Teste as portas',
  icon: 'flask',
  intro: {
    title: 'O que é uma porta lógica',
    text: 'É uma peça que recebe sinais e decide se a energia passa. Cada porta tem uma regra. Ligue e desligue A e B e descubra a regra de cada uma.',
    points: [
      ['A e B', 'são os dois interruptores, ligados em todas as portas'],
      ['1', 'ligado'],
      ['0', 'desligado'],
      ['LED', 'acende quando a porta deixa passar'],
    ],
  },
  command: 'Ligue e desligue A e B. Quais LEDs acendem?',
  hint: 'Tente os dois desligados, só o A, só o B e os dois ligados.',
  solved: 'Você testou tudo!',
  explanation: 'Agora cada porta mostra a sua regra. Nos desafios você vai usar três: E, OU e NÃO. As outras são misturas delas.',
  Component: GatesLab,
}
