import { ActionChallenge } from './ActionChallenge'
import { ButtonChallenge } from './ButtonChallenge'
import { CardChallenge } from './CardChallenge'
import { ColorChallenge, DAY } from './ColorChallenge'
import { TitleChallenge } from './TitleChallenge'
import type { Challenge } from '../types'

export const web: Challenge[] = [
  {
    id: 'web-1',
    intro: {
      title: 'Do que uma página é feita',
      text: 'Toda página da internet é escrita em código, e o navegador transforma o código em tela. As marcas entre < e > se chamam tags. O título da página começa em <h1> e termina em </h1>.',
    },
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
    intro: {
      title: 'As cores também são código',
      text: 'Cada cor da página é uma palavra em inglês no código. background é a cor do fundo, e color é a cor do texto. Troque a palavra e a página muda na hora.',
    },
    title: 'Cor de fundo',
    icon: 'palette',
    ...DAY,
    solved: 'Sessão lotada!',
    explanation: 'background muda o fundo e color muda o texto. Fundo escuro pede texto claro, senão ninguém lê.',
    Component: ColorChallenge,
  },
  {
    id: 'web-3',
    intro: {
      title: 'Uma tag abre, a outra fecha',
      text: 'Quase toda tag vem em par: a primeira abre, e a que tem a barra fecha. O que fica entre as duas faz parte dela. O botão usa <button> e </button>.',
    },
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
    intro: {
      title: 'O que acontece no clique',
      text: 'Um botão sozinho só mostra um texto. Para ele fazer alguma coisa, o código precisa de uma ação no onclick, que em inglês quer dizer "ao clicar".',
    },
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
    intro: {
      title: 'Agora o código é seu',
      text: 'Um cartão é uma página pequena, com título, cor, desenho e botão. Cada peça que você escolher muda o código e a página ao mesmo tempo.',
    },
    title: 'Meu cartão',
    icon: 'identification-card',
    command: 'Monte o seu cartão.',
    hint: 'O cartão precisa de título, cor, desenho e um botão com texto e ação.',
    solved: 'Seu cartão está pronto!',
    explanation: 'Título, cor, imagem e botão: você montou uma página inteira. Aperte o botão dela!',
    Component: CardChallenge,
  },
]
