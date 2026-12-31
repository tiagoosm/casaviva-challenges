import { CleanupChallenge } from './CleanupChallenge'
import { ExtensionsChallenge } from './ExtensionsChallenge'
import { FilesChallenge } from './FilesChallenge'
import { PasswordChallenge } from './PasswordChallenge'
import { ScamChallenge } from './ScamChallenge'
import type { Challenge } from '../types'

export const computing: Challenge[] = [
  {
    id: 'informatica-1',
    intro: {
      title: 'Arquivos e pastas',
      text: 'Tudo o que você salva no computador é um arquivo. A pasta é como uma gaveta: guarda juntos os arquivos do mesmo tipo. O desenho mostra o tipo.',
      points: [
        ['Foto', 'uma paisagem com o sol', 'image'],
        ['Música', 'notas musicais', 'music-notes'],
        ['Texto', 'uma folha com linhas', 'file-text'],
        ['Vídeo', 'um pedaço de filme', 'film-strip'],
      ],
    },
    icon: 'folder',
    solved: 'Tudo no lugar!',
    title: 'Cada um na sua pasta',
    command: 'Leve cada arquivo para a pasta certa.',
    hint: 'O desenho do arquivo combina com o desenho da pasta.',
    explanation: 'Pasta serve para achar rápido depois. E cada tipo de arquivo abre em um programa diferente.',
    Component: FilesChallenge,
  },
  {
    id: 'informatica-2',
    intro: {
      title: 'O final do nome',
      text: 'Todo arquivo termina com um ponto e algumas letras. É por esse final, a extensão, que o computador sabe o que o arquivo é.',
      code: true,
      points: [
        ['.jpg', 'é foto'],
        ['.mp3', 'é música'],
        ['.pdf', 'é texto'],
        ['.mp4', 'é vídeo'],
        ['.exe', 'é programa: ao abrir, ele mexe no computador'],
      ],
    },
    icon: 'file-image',
    solved: 'Disfarce descoberto!',
    title: 'O fim do nome',
    command: 'Encaixe em cada arquivo o final que falta.',
    hint: '.jpg é foto, .mp3 é música, .pdf é texto e .mp4 é vídeo. O que termina em .exe é programa.',
    explanation: 'O final do nome diz o que o arquivo é. Só vale o último: foto.jpg.exe é um programa fingindo ser foto.',
    Component: ExtensionsChallenge,
  },
  {
    id: 'informatica-3',
    intro: {
      title: 'O que é uma senha forte',
      text: 'É uma senha que ninguém consegue adivinhar. O ladrão usa um programa que testa milhares de palpites, um atrás do outro. Para ele não acertar, a senha precisa ser:',
      points: [
        ['Comprida', 'cada letra a mais dá muito mais palpites. Junte duas palavras'],
        ['Misturada', 'palavras, número e símbolo na mesma senha'],
        ['Diferente', 'sem 123456, sem "senha", sem seu nome e ano. São os primeiros palpites'],
        ['Exemplo', '"bola" cai na hora. "tigre82?cinema" aguenta muito tempo'],
      ],
    },
    icon: 'key',
    solved: 'O cadeado aguentou!',
    title: 'Senha forte',
    command: 'Monte uma senha que o cadeado aguente por séculos.',
    hint: 'Tire o 123456. Junte duas palavras, um número e um símbolo.',
    explanation: 'Senha longa e misturada dá trabalho demais para adivinhar. As mais usadas são testadas primeiro.',
    Component: PasswordChallenge,
  },
  {
    id: 'informatica-4',
    intro: {
      title: 'O que é um golpe',
      text: 'Golpe é uma mensagem feita para enganar você e pegar sua senha ou seu dinheiro. Ela finge ser de alguém de confiança, mas deixa sinais.',
      points: [
        ['Quem mandou', 'o endereço é estranho, diferente do nome'],
        ['Prêmio', 'você ganhou algo que nunca pediu'],
        ['Pressa', 'dizem que o tempo está acabando'],
        ['Link', 'querem que você toque sem pensar'],
        ['Senha', 'empresa de verdade não pede sua senha'],
      ],
    },
    icon: 'envelope',
    solved: 'Golpe desmontado!',
    title: 'Mensagem estranha',
    command: 'Isto é um golpe: toque no que parece suspeito.',
    hint: 'Procure pressa, prêmio, link, pedido de senha e quem mandou.',
    explanation: 'Pressa, prêmio e pedido de senha são sinais de golpe. Na dúvida, não toque no link e mostre a um adulto.',
    Component: ScamChallenge,
  },
  {
    id: 'informatica-5',
    intro: {
      title: 'Agora tudo junto',
      text: 'Este computador tem três problemas. Você escolhe por onde começar.',
      points: [
        ['E-mail', 'um anexo, o arquivo que vem com a mensagem, é perigoso. O que termina em .exe vai para a lixeira'],
        ['Arquivos', 'cada um vai para a pasta do seu tipo'],
        ['Senha', 'use duas palavras, número e símbolo, sem nada óbvio'],
      ],
    },
    icon: 'desktop',
    solved: 'Computador salvo!',
    title: 'Salve o computador',
    command: 'Jogue fora o anexo perigoso, guarde os arquivos e troque a senha fraca.',
    hint: 'Abra o E-mail e a Senha na barra de baixo. O anexo perigoso termina em .exe.',
    explanation: 'Você limpou um computador inteiro: anexo perigoso fora, arquivos no lugar e senha forte.',
    Component: CleanupChallenge,
  },
]
