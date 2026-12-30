import { ActionChallenge } from './ActionChallenge'
import { ButtonChallenge } from './ButtonChallenge'
import { CardChallenge } from './CardChallenge'
import { ColorChallenge } from './ColorChallenge'
import { TitleChallenge } from './TitleChallenge'
import type { Challenge } from '../types'

export const web: Challenge[] = [
  {
    id: 'web-1',
    title: 'Troque o título',
    icon: 'text-t',
    command: 'Acerte o título pelo desenho.',
    hint: 'Quem está no desenho? E em cima de quê? São as três palavras entre <h1> e </h1>.',
    solved: 'Agora combina!',
    explanation: 'O que fica entre <h1> e </h1> aparece como título. Mudou o código, mudou a página.',
    Component: TitleChallenge,
  },
  {
    id: 'web-2',
    title: 'Cor de fundo',
    icon: 'palette',
    command: 'Deixe o fundo azul-escuro.',
    hint: 'O fundo fica na linha background. O azul-escuro se chama navy.',
    solved: 'Sessão lotada!',
    explanation: 'background muda o fundo e color muda o texto. Fundo escuro pede texto claro, senão ninguém lê.',
    Component: ColorChallenge,
  },
  {
    id: 'web-3',
    title: 'Falta um botão',
    icon: 'cursor-click',
    command: 'Coloque o botão que falta.',
    hint: 'As duas peças ficam na mesma linha vazia: primeiro <button>, depois </button>.',
    solved: 'Botão no lugar!',
    explanation: '<button> abre e </button> fecha. Tudo o que fica no meio vira parte do botão.',
    Component: ButtonChallenge,
  },
  {
    id: 'web-4',
    title: 'O botão funciona',
    icon: 'hand-pointing',
    command: 'Faça os botões funcionarem.',
    hint: 'Um foguete lançado vai para cima. E as estrelas só aparecem no escuro.',
    solved: 'Capivara no espaço!',
    explanation: 'O texto é só o que o botão mostra. Quem decide o que acontece no clique é o onclick.',
    Component: ActionChallenge,
  },
  {
    id: 'web-5',
    title: 'Meu cartão',
    icon: 'identification-card',
    command: 'Monte o seu cartão.',
    hint: 'O cartão precisa de título, cor, desenho e um botão com texto e ação.',
    solved: 'Seu cartão está pronto!',
    explanation: 'Título, cor, imagem e botão: você montou uma página inteira. Aperte o botão dela!',
    Component: CardChallenge,
  },
]
