import type { Challenge } from '../types'
import { AlarmChallenge } from './AlarmChallenge'
import { HouseChallenge } from './HouseChallenge'
import { KeysChallenge } from './KeysChallenge'
import { SafeChallenge } from './SafeChallenge'
import { WindowsChallenge } from './WindowsChallenge'

export const electronics: Challenge[] = [
  {
    id: 'eletronica-1',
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
    title: 'O alarme',
    icon: 'siren',
    command: 'A sirene deve tocar se algo abrir com o alarme ligado.',
    hint: 'Primeiro junte porta e janela: vale uma ou outra. Depois junte com o alarme.',
    solved: 'Casa protegida!',
    explanation: 'A saída de uma porta lógica pode entrar em outra: (porta OU janela) E alarme.',
    Component: AlarmChallenge,
  },
  {
    id: 'eletronica-5',
    title: 'O cofre',
    icon: 'vault',
    command: 'O cofre abre com as duas chaves e sem alarme.',
    hint: 'O alarme passa pela peça NÃO. As duas chaves passam por uma peça E. No fim, outra peça E.',
    solved: 'Cofre aprovado!',
    explanation: 'Passou nas 8 combinações: chave A E chave B E NÃO alarme. Todo computador é feito de portas assim.',
    Component: SafeChallenge,
  },
]
