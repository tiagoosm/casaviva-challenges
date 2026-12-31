import type { Challenge } from '../types'
import { GOAL_STAGE } from './alarm'
import { AlarmChallenge } from './AlarmChallenge'
import { HouseChallenge } from './HouseChallenge'
import { KeysChallenge } from './KeysChallenge'
import { SafeChallenge } from './SafeChallenge'
import { WindowsChallenge } from './WindowsChallenge'

export const electronics: Challenge[] = [
  {
    id: 'eletronica-1',
    intro: {
      title: 'Tudo é 0 ou 1',
      text: 'Dentro do computador, cada fio só pode estar de dois jeitos: ligado ou desligado. Para escrever isso, a gente usa 1 e 0. Aqui, cada interruptor cuida de uma janela.',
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
      title: 'O que é uma porta lógica',
      text: 'É uma peça que recebe sinais e decide se deixa a energia passar. Cada porta lógica tem uma regra. Teste as chaves e descubra a regra desta.',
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
      title: 'As portas OU e NÃO',
      text: 'A porta OU deixa passar quando pelo menos um dos sinais está ligado. A porta NÃO inverte: entra desligado, sai ligado. Escolha a porta certa para cada parte da casa.',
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
      text: 'O que sai de uma porta lógica pode entrar em outra. Lembre: a porta E só passa com os dois sinais ligados, e a porta OU passa com um só.',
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
      text: 'A porta E pede os dois sinais ligados. A OU aceita um só. A NÃO inverte o sinal. Juntando as portas, você escreve a regra que abre o cofre.',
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
