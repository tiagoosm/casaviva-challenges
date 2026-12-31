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
      text: 'Toda página da internet é escrita em código, e o navegador transforma o código em tela. As marcas entre < e > se chamam tags.',
      code: true,
      points: [
        ['<h1>', 'aqui começa o título'],
        ['</h1>', 'aqui ele termina. A barra quer dizer "fim"'],
      ],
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
      text: 'No código, cada cor é uma palavra em inglês. Para dar para ler, fundo escuro pede texto claro.',
      code: true,
      points: [
        ['background', 'a cor do fundo'],
        ['color', 'a cor do texto'],
        ['navy', 'azul-escuro'],
        ['black', 'preto'],
        ['white', 'branco'],
        ['gold', 'dourado'],
        ['tomato', 'vermelho'],
      ],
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
      text: 'Quase toda tag vem em par, e o que fica no meio faz parte dela.',
      code: true,
      points: [
        ['<button>', 'começa o botão'],
        ['</button>', 'termina o botão. Se faltar, ele engole o resto da página'],
        ['Oi', 'o que fica no meio é o que o botão mostra'],
      ],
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
      text: 'Um botão sozinho só mostra um texto. Quem faz alguma coisa acontecer é a ação escrita no código dele.',
      code: true,
      points: [
        ['onclick', 'quer dizer "ao clicar"'],
        ['girar()', 'é uma ação: o foguete roda no lugar'],
        ['sumir()', 'outra ação: o foguete desaparece'],
      ],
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
      text: 'Você já conhece todas as partes. Escolha as peças e veja a página mudar.',
      code: true,
      points: [
        ['background', 'a cor do cartão'],
        ['<h1>', 'o título que você escreve'],
        ['<img>', 'o desenho'],
        ['<button>', 'o botão, com texto e ação'],
      ],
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
