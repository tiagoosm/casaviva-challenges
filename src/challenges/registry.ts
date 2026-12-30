import { CleanupChallenge } from './computing/CleanupChallenge'
import { ExtensionsChallenge } from './computing/ExtensionsChallenge'
import { FilesChallenge } from './computing/FilesChallenge'
import { PasswordChallenge } from './computing/PasswordChallenge'
import { ScamChallenge } from './computing/ScamChallenge'
import type { Category, Step } from './types'

const planned = (category: string, list: [string, Step['icon']][]): Step[] =>
  list.map(([title, icon], i) => ({ id: `${category}-${i + 1}`, title, icon }))

export const CATEGORIES: Category[] = [
  {
    id: 'informatica',
    title: 'Informática',
    steps: [
      {
        id: 'informatica-1',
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
        icon: 'desktop',
        solved: 'Computador salvo!',
        title: 'Salve o computador',
        command: 'Jogue fora o anexo perigoso, guarde os arquivos e troque a senha fraca.',
        hint: 'Abra o E-mail e a Senha na barra de baixo. O anexo perigoso termina em .exe.',
        explanation: 'Você limpou um computador inteiro: anexo perigoso fora, arquivos no lugar e senha forte.',
        Component: CleanupChallenge,
      },
    ],
  },
  {
    id: 'eletronica',
    title: 'Eletrônica',
    steps: planned('eletronica', [
      ['Liga e desliga', 'toggle-left'],
      ['Duas chaves', 'lightbulb'],
      ['Campainha e luz', 'bell'],
      ['O alarme', 'siren'],
      ['O cofre', 'vault'],
    ]),
  },
  {
    id: 'robotica',
    title: 'Robótica',
    steps: planned('robotica', [
      ['Acenda o LED', 'lightning'],
      ['Proteja o LED', 'shield'],
      ['Ache o erro', 'wrench'],
      ['Semáforo', 'traffic-signal'],
      ['Alarme de botão', 'bell'],
    ]),
  },
  {
    id: 'python',
    title: 'Python',
    steps: planned('python', [
      ['Coloque em ordem', 'list-numbers'],
      ['Repita', 'repeat'],
      ['Se chover', 'umbrella'],
      ['Troca de cores', 'traffic-signal'],
      ['Saia do labirinto', 'path'],
    ]),
  },
  {
    id: 'web',
    title: 'Web',
    steps: planned('web', [
      ['Troque o título', 'text-t'],
      ['Cor de fundo', 'palette'],
      ['Falta um botão', 'cursor-click'],
      ['O botão funciona', 'hand-pointing'],
      ['Meu cartão', 'identification-card'],
    ]),
  },
]
