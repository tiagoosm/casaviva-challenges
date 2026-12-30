import { ArduinoArt, BrowserArt, ComputerArt, RobotArt, SafeArt } from '../home/objects'
import { CleanupChallenge } from './computing/CleanupChallenge'
import { ComputingMenu } from './computing/ComputingMenu'
import { ExtensionsChallenge } from './computing/ExtensionsChallenge'
import { FilesChallenge } from './computing/FilesChallenge'
import { PasswordChallenge } from './computing/PasswordChallenge'
import { ScamChallenge } from './computing/ScamChallenge'
import type { Category } from './types'

export const CATEGORIES: Category[] = [
  {
    id: 'informatica',
    title: 'Informática',
    Art: ComputerArt,
    Menu: ComputingMenu,
    challenges: [
      {
        id: 'informatica-1',
        title: 'Cada um na sua pasta',
        command: 'Leve cada arquivo para a pasta certa.',
        hint: 'O desenho do arquivo combina com o desenho da pasta.',
        explanation: 'Pasta serve para achar rápido depois. E cada tipo de arquivo abre em um programa diferente.',
        Component: FilesChallenge,
      },
      {
        id: 'informatica-2',
        title: 'O fim do nome',
        command: 'Encaixe em cada arquivo o final que falta.',
        hint: '.jpg é foto, .mp3 é música, .pdf é texto e .mp4 é vídeo. O que termina em .exe é programa.',
        explanation: 'O final do nome diz o que o arquivo é. Só vale o último: foto.jpg.exe é um programa fingindo ser foto.',
        Component: ExtensionsChallenge,
      },
      {
        id: 'informatica-3',
        title: 'Senha forte',
        command: 'Monte uma senha que o cadeado aguente por séculos.',
        hint: 'Tire o 123456. Junte duas palavras, um número e um símbolo.',
        explanation: 'Senha longa e misturada dá trabalho demais para adivinhar. As mais usadas são testadas primeiro.',
        Component: PasswordChallenge,
      },
      {
        id: 'informatica-4',
        title: 'Mensagem estranha',
        command: 'Isto é um golpe: toque no que parece suspeito.',
        hint: 'Procure pressa, prêmio, link, pedido de senha e quem mandou.',
        explanation: 'Pressa, prêmio e pedido de senha são sinais de golpe. Na dúvida, não toque no link e mostre a um adulto.',
        Component: ScamChallenge,
      },
      {
        id: 'informatica-5',
        title: 'Salve o computador',
        command: 'Jogue fora o anexo perigoso, guarde os arquivos e troque a senha fraca.',
        hint: 'Abra o E-mail e a Senha na barra de baixo. O anexo perigoso termina em .exe.',
        explanation: 'Você limpou um computador inteiro: anexo perigoso fora, arquivos no lugar e senha forte.',
        Component: CleanupChallenge,
      },
    ],
  },
  { id: 'eletronica', title: 'Eletrônica', Art: SafeArt, challenges: [] },
  { id: 'robotica', title: 'Robótica', Art: ArduinoArt, challenges: [] },
  { id: 'python', title: 'Python', Art: RobotArt, challenges: [] },
  { id: 'web', title: 'Web', Art: BrowserArt, challenges: [] },
]
